"use client";

import { useMessages } from "@/components/locale";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ActionIcon } from "@/components/icons";

export function ProjectBackLink({ category }: { category: string }) {
  const t = useMessages();
  const [href, setHref] = useState(t.homePath + "#projects");
  useLayoutEffect(() => {
    const filtered = new URLSearchParams(location.search).get("category") === category;
    setHref(filtered ? `${t.homePath}?category=${encodeURIComponent(category)}#projects` : t.homePath + "#projects");
  }, [category, t.homePath]);

  return (
    <Link href={href} className="icon-button" aria-label={t.back} title={t.back}>
      <ActionIcon name="back" />
    </Link>
  );
}
