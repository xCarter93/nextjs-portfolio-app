import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/components/desk";
import { olderProjects, onetool } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: `${onetool.title}: ${onetool.summary}`,
};

export default function ProjectsPage() {
  return (
    <div className="browser">
      <h1>Projects</h1>
      <section className="browser-feature" aria-labelledby="feature">
        <Link href={`/projects/${onetool.slug}`} tabIndex={-1} aria-hidden>
          <Image
            src={onetool.image}
            alt=""
            sizes="(max-width: 767px) 92vw, 680px"
            preload
          />
        </Link>
        <div>
          <h2 id="feature">{onetool.title}</h2>
          <p className="lead">{onetool.tagline}</p>
          <p>{onetool.summary}</p>
          <p className="browser-links">
            <Link href={`/projects/${onetool.slug}`} className="button">
              See how it’s built
            </Link>
            <a href={onetool.live} className="button button-quiet">
              Visit onetool.biz
            </a>
          </p>
        </div>
      </section>
      <section aria-labelledby="older">
        <h2 id="older">Older projects</h2>
        <ul className="browser-grid">
          {olderProjects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <Image
                  src={project.image}
                  alt=""
                  sizes="(max-width: 767px) 45vw, 200px"
                />
                <h3>{project.title}</h3>
              </Link>
              <p>{project.tagline}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
