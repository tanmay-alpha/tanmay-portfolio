export type GithubEventCommit = {
  sha?: unknown;
  url?: unknown;
  html_url?: unknown;
  distinct_url?: unknown;
  commit?: {
    message?: unknown;
    author?: { name?: unknown; email?: unknown; date?: unknown } | null;
  };
};

/**
 * Since October 2025 the public Events API no longer includes `commits` in
 * PushEvent payloads; only `head`, `before`, `ref`, `push_id` and
 * `repository_id` remain. Older payloads still carry `commits`, so both
 * shapes are accepted.
 */
export type GithubPushPayload = {
  commits?: unknown;
  head?: unknown;
};

export type Commit = {
  id: string;
  repo: string;
  message: string;
  url: string;
  sha7: string;
  timestamp: string;
  additions: number | null;
  deletions: number | null;
};

function isLikelyBotAuthor(name: string, email: string): boolean {
  const lowerName = name.toLowerCase();
  return (
    name.endsWith("[bot]") ||
    lowerName.includes("github-actions") ||
    (email.toLowerCase().endsWith("@users.noreply.github.com") &&
      lowerName.includes("bot"))
  );
}

export function mapPushEvent(evt: {
  created_at: string;
  repo: { name: string };
  payload: unknown;
}): Commit[] {
  if (!evt || typeof evt !== "object") return [];

  const payload = evt.payload as GithubPushPayload;
  if (!payload || typeof payload !== "object") return [];

  const repo = evt.repo.name;
  if (!Array.isArray(payload.commits)) {
    // Slim payload: the pushed head is the newest commit and the event time
    // is the push time. The message needs another API call, so it is empty.
    if (typeof payload.head !== "string" || payload.head.length === 0) return [];
    const sha = payload.head;
    return [
      {
        id: sha,
        repo,
        message: "",
        url: `https://github.com/${repo}/commit/${sha}`,
        sha7: sha.slice(0, 7),
        timestamp: evt.created_at,
        additions: null,
        deletions: null,
      },
    ];
  }

  return payload.commits
    .filter((candidate): candidate is GithubEventCommit => {
      return (
        !!candidate &&
        typeof candidate === "object" &&
        typeof (candidate as GithubEventCommit).sha === "string"
      );
    })
    .filter((candidate) => {
      const author = candidate.commit?.author;
      const name = typeof author?.name === "string" ? author.name : "";
      const email = typeof author?.email === "string" ? author.email : "";
      return !isLikelyBotAuthor(name, email);
    })
    .map<Commit>((candidate) => {
      const sha = candidate.sha as string;
      const message =
        typeof candidate.commit?.message === "string"
          ? candidate.commit.message.split("\n")[0] ?? ""
          : "";
      const timestamp =
        typeof candidate.commit?.author?.date === "string"
          ? candidate.commit.author.date
          : evt.created_at;
      const browserUrl =
        typeof candidate.html_url === "string"
          ? candidate.html_url
          : typeof candidate.distinct_url === "string"
            ? candidate.distinct_url
            : `https://github.com/${repo}/commit/${sha}`;

      return {
        id: sha,
        repo,
        message,
        url: browserUrl,
        sha7: sha.slice(0, 7),
        timestamp,
        additions: null,
        deletions: null,
      };
    });
}
