"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export function ArticleToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="rounded-2xl border border-border bg-surface/60 p-5">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ink uppercase">
        <List className="h-3.5 w-3.5 text-blue" />
        On this page
      </div>
      <nav className="mt-3 space-y-1.5" aria-label="Table of contents">
        {headings.map((h) => (
          <a
            key={h.id}
            href={`#${h.id}`}
            className={cn(
              "block rounded-md px-2.5 py-1.5 text-xs leading-snug transition-colors",
              h.level === 3 && "pl-5",
              activeId === h.id
                ? "bg-blue-soft font-semibold text-blue"
                : "text-muted hover:text-ink"
            )}
          >
            {h.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
