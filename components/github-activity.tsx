"use client";

import { useEffect, useState } from "react";

type GithubActivityProps = {
  username: string;
};

export function GithubActivity({ username }: GithubActivityProps) {
  const [svg, setSvg] = useState<string | null>(null);
  const [fallback, setFallback] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [svgStatus, setSvgStatus] = useState<"idle" | "loading" | "error">("idle");
  const [profile, setProfile] = useState<{
    publicRepos: number;
    followers: number;
    following: number;
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setStatus("loading");
      setSvgStatus("loading");
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-app" },
            cache: "no-store"
          }),
          fetch(`https://api.github.com/users/${username}/repos?per_page=5&sort=updated`, {
            headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-app" },
            cache: "no-store"
          })
        ]);
        if (!profileRes.ok) throw new Error(`profile status ${profileRes.status}`);
        if (!reposRes.ok) throw new Error(`repos status ${reposRes.status}`);
        const profileJson = await profileRes.json();
        if (mounted) {
          setProfile({
            publicRepos: profileJson.public_repos ?? 0,
            followers: profileJson.followers ?? 0,
            following: profileJson.following ?? 0
          });
          setStatus("idle");
        }

        const res = await fetch(`https://github.com/users/${username}/contributions`, {
          headers: { Accept: "text/html" },
          cache: "no-store"
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const html = await res.text();
        const match = html.match(/<svg[^>]*>.*<\/svg>/s);
        if (!match) throw new Error("svg not found");
        if (mounted) {
          setSvg(match[0]);
          setSvgStatus("idle");
        }
      } catch (err) {
        if (mounted) {
          setSvgStatus("error");
          setFallback(true);
          setStatus("idle");
        }
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [username]);

  if (status === "loading" && !svg) {
    return (
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
        Loading contributions…
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {profile ? (
        <div className="flex flex-wrap gap-2">
          <span className="chip">Repositories: {profile.publicRepos}</span>
          <span className="chip">Followers: {profile.followers}</span>
          <span className="chip">Following: {profile.following}</span>
        </div>
      ) : null}

      {svgStatus === "error" || fallback ? (
        <div className="overflow-x-auto border-2 border-line-light bg-card-light p-4 shadow-stamp dark:border-line-dark dark:bg-card-dark">
          <img
            src={`https://ghchart.rshah.org/${username}`}
            alt="GitHub contributions chart"
            width={722}
            height={112}
            className="h-auto w-full max-w-full"
            loading="lazy"
          />
        </div>
      ) : svg ? (
        <div
          className="overflow-x-auto border-2 border-line-light bg-card-light p-4 shadow-stamp dark:border-line-dark dark:bg-card-dark"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
          No contribution data.
        </p>
      )}
    </div>
  );
}
