"use client";

import { useEffect, useState } from "react";

type Profile = { public_repos: number; followers: number; following: number };

export function GithubActivity({ username }: { username: string }) {
  const [profile, setProfile] = useState<Profile | null>();
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${username}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then(setProfile)
      .catch(() => {
        if (!controller.signal.aborted) setProfile(null);
      });
    return () => controller.abort();
  }, [username]);

  return (
    <div className="space-y-4">
      <div className="flex min-h-8 flex-wrap gap-2" role="status">
        {profile ? (
          <>
            <span className="chip">Public repositories {profile.public_repos}</span>
            <span className="chip">Followers {profile.followers}</span>
            <span className="chip">Following {profile.following}</span>
          </>
        ) : (
          <p className="folio">{profile === undefined ? "Loading GitHub profile…" : "Profile unavailable. Use the GitHub link above."}</p>
        )}
      </div>
      {chartFailed ? (
        <p>Visit my GitHub profile above to see my contributions.</p>
      ) : (
        <div className="border-2 border-[var(--band-line)] bg-card-light p-4 shadow-stamp">
          <img
            src={`https://ghchart.rshah.org/${username}`}
            alt="GitHub contributions over the past year"
            width={722}
            height={112}
            className="h-auto w-full"
            loading="lazy"
            onError={() => setChartFailed(true)}
          />
        </div>
      )}
    </div>
  );
}
