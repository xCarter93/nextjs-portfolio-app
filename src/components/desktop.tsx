import Image from "next/image";
import { projects } from "@/content/projects";
import { site, technologies } from "@/content/site";
import { AppIcon } from "./app-icon";
import { apps } from "./apps";
import { Link } from "./desk";
import { HomeName } from "./home-name";

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });
const ELLIPSES = 44;

export function Wallpaper() {
  return (
    <svg
      className="wallpaper"
      viewBox="-500 -500 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {Array.from({ length: ELLIPSES }, (_, i) => (
        <ellipse
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed geometry
          key={i}
          rx={470 - i * 3}
          ry={150 + i * 3}
          transform={`rotate(${(i * 180) / ELLIPSES})`}
        />
      ))}
    </svg>
  );
}

export function Desktop() {
  return (
    <>
      <Wallpaper />
      <main className="home">
        <div className="home-intro">
          <HomeName />
          <p className="home-role">
            {site.role} at {site.employer}, {site.location}
          </p>
          <p>{site.intro}</p>
          <p>{site.belief}</p>
          <p className="home-actions">
            <Link href="/projects">See the projects</Link>
            <Link href="/contact">Get in touch</Link>
            <a href={site.resume} download>
              Download résumé
            </a>
          </p>
          <p className="home-tech">
            Works with {listFormat.format(technologies)}.
          </p>
        </div>
        <nav className="home-apps" aria-label="Pages">
          <ul>
            {apps.map((app) => (
              <li key={app.id}>
                <Link href={app.path}>
                  <AppIcon id={app.id} />
                  {app.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="home-files" aria-label="Projects">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <Image
                  src={project.image}
                  alt=""
                  sizes="(max-width: 767px) 45vw, 170px"
                />
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
