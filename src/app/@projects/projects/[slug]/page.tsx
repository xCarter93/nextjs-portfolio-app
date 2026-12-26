import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/components/desk";
import { getProject, projects } from "@/content/projects";
import { Toolbar } from "./toolbar";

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
        <Toolbar slug={slug} />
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
            {project.iosApp && (
              <p>
                <a href={project.iosApp}>{project.title} on the App Store</a>
              </p>
            )}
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
        {project.gallery?.map(({ image, caption }) => (
          <figure key={caption} className="viewer-figure">
            <Image src={image} alt="" sizes="(max-width: 767px) 100vw, 900px" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </article>
    </div>
  );
}
