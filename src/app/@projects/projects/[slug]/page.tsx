import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/components/desk";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="viewer">
      <nav className="viewer-files" aria-label="Projects">
        <Link href="/projects">All projects</Link>
        <ul>
          {projects.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/projects/${item.slug}`}
                aria-current={item.slug === slug ? "page" : undefined}
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article>
        <Link href="/projects" className="viewer-back">
          All projects
        </Link>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          sizes="(max-width: 767px) 100vw, 940px"
          preload
        />
        <div className="viewer-text">
          <div className="prose">
            <h1>{project.title}</h1>
            <p className="lead">{project.tagline}</p>
            <p>{project.summary}</p>
            <p>{project.description}</p>
            <p className="viewer-links">
              {project.live && (
                <a href={project.live} className="button">
                  Open the live site
                </a>
              )}
              <a href={project.repo} className="button button-quiet">
                View the code on GitHub
              </a>
            </p>
          </div>
          <section aria-labelledby="stack">
            <h2 id="stack">Stack</h2>
            <dl className="stack">
              {project.stack.map((item) => (
                <div key={item.name}>
                  <dt>
                    <a href={item.url}>{item.name}</a>
                  </dt>
                  <dd>{item.use}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </div>
  );
}
