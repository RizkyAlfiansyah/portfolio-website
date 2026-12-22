"use client";

import { useMessages } from "@/components/locale";

import { useLinkStatus } from "next/link";

export function ProjectPending() {
  const t = useMessages();
  const { pending } = useLinkStatus();
  return pending ? (
    <span role="status" className="absolute inset-x-0 bottom-0 bg-ink-light p-3 font-mono text-sm text-ink-dark">
      {t.loading}
    </span>
  ) : null;
}
