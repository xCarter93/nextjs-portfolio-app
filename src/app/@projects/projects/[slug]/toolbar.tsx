"use client";

import { useEffect, useState } from "react";
import { Link } from "@/components/desk";
import { type Project, projects } from "@/content/projects";

export function Toolbar({ slug }: { slug: Project["slug"] }) {
  const index = projects.findIndex((project) => project.slug === slug);
  const { repo, live } = projects[index];
  const previous = projects.at(index - 1) as Project;
  const next = projects[(index + 1) % projects.length];

  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="viewer-toolbar">
      <Link
        href={`/projects/${previous.slug}`}
        aria-label={`Previous project: ${previous.title}`}
        title={previous.title}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10 3L5 8l5 5" />
        </svg>
      </Link>
      <Link
        href={`/projects/${next.slug}`}
        aria-label={`Next project: ${next.title}`}
        title={next.title}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6 3l5 5-5 5" />
        </svg>
      </Link>
      <span className="viewer-count">
        {index + 1} of {projects.length}
      </span>
      {live && (
        <a href={live} target="_blank" rel="noopener">
          Live site
        </a>
      )}
      <a href={repo} target="_blank" rel="noopener">
        Code
      </a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(location.href);
          setCopied(true);
        }}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
      </button>
    </div>
  );
}
