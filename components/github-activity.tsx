"use client";

import { useContext } from "react";
import { LocaleContext, useMessages } from "@/components/locale";

import { useEffect, useState } from "react";

type Profile = { public_repos: number; followers: number; following: number };

export function GithubActivity({ username }: { username: string }) {
  const locale = useContext(LocaleContext);
  const t = useMessages();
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
    <div className="card space-y-4">
      <div className="flex min-h-8 flex-wrap gap-2" role="status">
        {profile ? (
          <>
            <span className="chip">{t.repos} {profile.public_repos.toLocaleString(locale)}</span>
            <span className="chip">{t.followers} {profile.followers.toLocaleString(locale)}</span>
            <span className="chip">{t.following} {profile.following.toLocaleString(locale)}</span>
          </>
        ) : (
          <p className="folio">{profile === undefined ? t.profile : t.unavailable}</p>
        )}
      </div>
      {chartFailed ? (
        <p>{t.visit}</p>
      ) : (
        <div className="bg-card-light p-2">
          <img
            src={`https://ghchart.rshah.org/${username}`}
            alt={t.chart}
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
