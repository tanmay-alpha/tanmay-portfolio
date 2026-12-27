import { NextResponse, type NextRequest } from "next/server";
import { createRateLimiter, getClientIp } from "@/lib/rate-limit";
import { mapPushEvent, type Commit } from "@/lib/github-commits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GITHUB_USER = "tanmay-alpha";
const EVENTS_URL = `https://api.github.com/users/${GITHUB_USER}/events/public`;
// sort=pushed so the fan-out below hits the most recently pushed repos, not
// the alphabetically first ones (the API's default sort is full_name).
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed&direction=desc`;

// Upstream responses are cached in the Next data cache (explicit
// `next.revalidate` wins over force-dynamic). The route never 500s; it
// returns a { fallback: true, ... } payload on failure so the UI degrades
// quietly.
const REVALIDATE_EVENTS = 300;
const REVALIDATE_REPOS = 600;
const REVALIDATE_COMMITS = 300;

// Per-IP rate limit. The data behind this endpoint is public, but the
// route proxies GitHub's unauthenticated 60 req/hr budget, so clients are
// capped BEFORE they burn it. Set GITHUB_TOKEN to raise the budget to 5,000.
const commitLimiter = createRateLimiter({ max: 30, windowMs: 60_000 });

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "tanmay-portfolio",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function safeFetch(
  url: string,
  init: RequestInit & { next?: { revalidate: number } },
  timeoutMs: number,
): Promise<{ ok: boolean; data: unknown; status: number; error?: string }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal });
    if (!res.ok) return { ok: false, data: null, status: res.status };
    const data = (await res.json()) as unknown;
    return { ok: true, data, status: res.status };
  } catch (err) {
    return {
      ok: false,
      data: null,
      status: 0,
      error: err instanceof Error ? err.message : "fetch failed",
    };
  } finally {
    clearTimeout(timer);
  }
}

export type CommitsResponse = {
  commits: Commit[];
  fetchedAt: string;
  cached: boolean;
  fallback?: boolean;
  /** Why the feed is showing fallback UI. */
  reason?: "rate_limited" | "error" | "empty";
  error?: string;
};

const byNewest = (a: Commit, b: Commit) => (a.timestamp < b.timestamp ? 1 : -1);

function ok(commits: Commit[], fetchedAt: string) {
  return NextResponse.json<CommitsResponse>(
    { commits: commits.slice(0, 10), fetchedAt, cached: false },
    {
      status: 200,
      headers: {
        "Cache-Control": `public, s-maxage=${REVALIDATE_EVENTS}, stale-while-revalidate=60`,
      },
    },
  );
}

function fallback(
  fetchedAt: string,
  reason: NonNullable<CommitsResponse["reason"]>,
  error?: string,
) {
  return NextResponse.json<CommitsResponse>(
    { commits: [], fetchedAt, cached: false, fallback: true, reason, error },
    {
      status: 200,
      headers:
        reason === "rate_limited"
          ? { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30" }
          : undefined,
    },
  );
}

// GitHub signals an exhausted rate limit with 403 or 429.
const RATE_LIMIT_STATUSES = [403, 429];

export async function GET(req: NextRequest) {
  const limit = commitLimiter(getClientIp(req));
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      },
    );
  }
  return getCommits();
}

async function getCommits() {
  const fetchedAt = new Date().toISOString();
  const headers = githubHeaders();

  // 1) Events feed first: one request covers every repo.
  const eventsRes = await safeFetch(
    EVENTS_URL,
    { headers, next: { revalidate: REVALIDATE_EVENTS } },
    6000,
  );

  if (!eventsRes.ok && RATE_LIMIT_STATUSES.includes(eventsRes.status)) {
    return fallback(fetchedAt, "rate_limited", "rate-limited");
  }

  if (eventsRes.ok) {
    if (!Array.isArray(eventsRes.data)) {
      return fallback(fetchedAt, "error", "invalid_events_payload");
    }

    const events = eventsRes.data as Array<{
      type: string;
      created_at: string;
      repo: { name: string };
      payload: unknown;
    }>;

    // Events are newest-first, but commits inside a push are oldest-first.
    // Reverse each, then global-sort by timestamp.
    const fromEvents: Commit[] = events
      .filter((e) => e && e.type === "PushEvent")
      .flatMap((e) => mapPushEvent(e).reverse())
      .sort(byNewest);

    if (fromEvents.length > 0) return ok(fromEvents, fetchedAt);

    // No push events in the 90-day events window: fall through.
  }

  // 2) Latest commit of the most recently pushed public repos.
  const reposRes = await safeFetch(
    REPOS_URL,
    { headers, next: { revalidate: REVALIDATE_REPOS } },
    6000,
  );

  if (!reposRes.ok) {
    if (RATE_LIMIT_STATUSES.includes(reposRes.status)) {
      return fallback(fetchedAt, "rate_limited", "rate-limited");
    }
    return fallback(fetchedAt, "error", `http_${reposRes.status || eventsRes.status || 0}`);
  }

  if (!Array.isArray(reposRes.data)) {
    return fallback(fetchedAt, "error", "invalid_repos_payload");
  }

  const ownRepos = (reposRes.data as Array<{ name: string; fork?: boolean }>)
    .filter((r) => r && r.name && !r.fork)
    .slice(0, 8); // cap fan-out: only the newest commit matters

  const perRepo = await Promise.all(
    ownRepos.map((r) =>
      safeFetch(
        `https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(r.name)}/commits?per_page=1`,
        { headers, next: { revalidate: REVALIDATE_COMMITS } },
        4000,
      ).then((res): Commit | null => {
        if (!res.ok || !Array.isArray(res.data)) return null;
        const c = res.data[0] as
          | {
              sha?: string;
              html_url?: string;
              commit?: { message?: string; author?: { date?: string } | null };
            }
          | undefined;
        if (!c || typeof c.sha !== "string") return null;
        const timestamp = c.commit?.author?.date;
        if (typeof timestamp !== "string") return null;
        return {
          id: c.sha,
          repo: `${GITHUB_USER}/${r.name}`,
          message: (c.commit?.message ?? "").split("\n")[0] ?? "",
          url: c.html_url ?? `https://github.com/${GITHUB_USER}/${r.name}/commit/${c.sha}`,
          sha7: c.sha.slice(0, 7),
          timestamp,
          additions: null,
          deletions: null,
        };
      }),
    ),
  );

  const commits = perRepo.filter((c): c is Commit => c !== null).sort(byNewest);
  if (commits.length > 0) return ok(commits, fetchedAt);

  return fallback(fetchedAt, "empty");
}
