"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ActionIcon } from "@/components/icons";

export function ProjectBackLink({ category }: { category: string }) {
  const [href, setHref] = useState("/#projects");
  useLayoutEffect(() => {
    const filtered = new URLSearchParams(location.search).get("category") === category;
    setHref(filtered ? `/?category=${encodeURIComponent(category)}#projects` : "/#projects");
  }, [category]);

  return (
    <Link href={href} className="icon-button" aria-label="Back to projects" title="Back to projects">
      <ActionIcon name="back" />
    </Link>
  );
}
