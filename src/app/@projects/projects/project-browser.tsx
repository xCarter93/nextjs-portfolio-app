"use client";

import Image from "next/image";
import { useState } from "react";
import { Link } from "@/components/desk";
import { type Project, projects } from "@/content/projects";

const technologies = [
  ...new Set(projects.map((project) => project.technology)),
];

export function ProjectBrowser() {
  const [technology, setTechnology] = useState<Project["technology"] | null>(
    null,
  );
  const shown = projects.filter(
    (project) => !technology || project.technology === technology,
  );

  return (
    <div className="browser">
      <div className="browser-bar">
        <h1>Projects</h1>
        <fieldset>
          <legend className="sr-only">Filter by technology</legend>
          {[null, ...technologies].map((option) => (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={technology === option}
              onClick={() => setTechnology(option)}
            >
              {option ?? "All"}{" "}
              <span>
                {
                  projects.filter(
                    (project) => !option || project.technology === option,
                  ).length
                }
              </span>
            </button>
          ))}
        </fieldset>
      </div>
      <ul className="browser-grid">
        {shown.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>
              <Image
                src={project.image}
                alt=""
                sizes="(max-width: 767px) 92vw, 360px"
              />
              <h2>{project.title}</h2>
            </Link>
            <p className="browser-tagline">{project.tagline}</p>
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
