"use client";

import { useEffect, useState } from "react";

type LatestPush = { repo: string; timestamp: string };

type CommitsResponse = {
  commits: LatestPush[];
  fallback?: boolean;
};

function formatRelative(ms: number): string {
  const sec = Math.floor(ms / 1000);
  if (sec < 60) return "just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  const wk = Math.floor(day / 7);
  if (day < 30) return `${wk}w ago`;
  const mo = Math.floor(day / 30);
  if (day < 365) return `${mo}mo ago`;
  const yr = Math.floor(day / 365);
  return `${yr}y ago`;
}

export function LastUpdated() {
  const [push, setPush] = useState<(LatestPush & { label: string }) | null>(null);

  useEffect(() => {
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | undefined;

    fetch("/api/commits")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: CommitsResponse | null) => {
        const latest = data?.fallback ? undefined : data?.commits[0];
        if (cancelled || !latest) return;
        const { repo, timestamp } = latest;
        const then = new Date(timestamp).getTime();
        const update = () =>
          setPush({ repo, timestamp, label: formatRelative(Date.now() - then) });
        update();
        interval = setInterval(update, 60_000);
      })
      .catch(() => {
        // Decorative line: stay empty when the feed is unreachable.
      });

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // The row keeps its height while empty so nothing shifts when it loads.
  return (
    <p className="flex h-11 min-w-0 items-center whitespace-nowrap text-[14px] text-text-3">
      {push && (
        <>
          <span className="shrink-0">Last pushed to&nbsp;</span>
          <a
            href={`https://github.com/${push.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 truncate leading-[44px] text-text-1 underline decoration-border-strong underline-offset-[5px] transition-colors hover:text-accent hover:decoration-current"
          >
            {push.repo.split("/").pop()}
          </a>
          <span className="shrink-0">, {push.label}</span>
        </>
      )}
    </p>
  );
}
