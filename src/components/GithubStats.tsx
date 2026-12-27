"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

type Repo = { language: string | null; pushed_at: string; fork: boolean };
type Stats = { repos: number; top: string[]; last: string };

const USER = "buildwithakshidha";
const CACHE_KEY = "gh-stats-v1";
const CACHE_MS = 60 * 60 * 1000;

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}

export default function GithubStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let cancelled = false;

    // Reuse a recent answer so we do not call GitHub on every visit
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as { t: number; s: Stats };
        if (Date.now() - cached.t < CACHE_MS) {
          setStats(cached.s);
          return;
        }
      }
    } catch {
      /* storage can be blocked, ignore */
    }

    (async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`,
          { headers: { Accept: "application/vnd.github+json" } },
        );
        if (!res.ok) return;
        const repos = (await res.json()) as Repo[];
        const own = repos.filter((r) => !r.fork);
        if (own.length === 0) return;

        const counts = new Map<string, number>();
        for (const r of own) {
          if (r.language) {
            counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
          }
        }
        const top = [...counts.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 4)
          .map(([lang]) => lang);
        const last = own.reduce((a, b) => (a.pushed_at > b.pushed_at ? a : b))
          .pushed_at;

        const s: Stats = { repos: own.length, top, last };
        if (!cancelled) setStats(s);
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ t: Date.now(), s }),
          );
        } catch {
          /* ignore */
        }
      } catch {
        /* if GitHub is unreachable, show nothing */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!stats) return null;

  return (
    <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[rgba(0,240,255,0.25)] pt-6 font-mono text-sm text-muted">
      <span className="text-cyan">&gt; github</span>
      <span>{stats.repos} public repos</span>
      {stats.top.length > 0 && <span>{stats.top.join(" · ")}</span>}
      <span>last push {timeAgo(stats.last)}</span>
      <a
        className="chip"
        href={SITE.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        Profile ↗
      </a>
    </div>
  );
}