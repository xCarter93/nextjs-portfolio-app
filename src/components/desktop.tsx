import Image from "next/image";
import { olderProjects, onetool } from "@/content/projects";
import { site, technologies } from "@/content/site";
import { AppIcon } from "./app-icon";
import { apps } from "./apps";
import { Link } from "./desk";
import { HomeName } from "./home-name";
import { Wallpaper } from "./wallpaper";

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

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
          <p className="home-actions">
            <Link href={`/projects/${onetool.slug}`}>See {onetool.title}</Link>
            <Link href="/contact">Get in touch</Link>
            <a href={site.resume} download>
              Download résumé
            </a>
          </p>
          <p>{site.belief}</p>
          <p className="home-tech">
            Works with {listFormat.format(technologies)}.
          </p>
        </div>
        <section className="home-work" aria-label="Projects">
          <Link href={`/projects/${onetool.slug}`} className="home-feature">
            <span className="home-feature-tab">{onetool.title}</span>
            <Image
              src={onetool.image}
              alt=""
              sizes="(max-width: 767px) 92vw, 45vw"
              preload
            />
            <strong>{onetool.tagline}</strong>
          </Link>
          <p>{onetool.summary}</p>
          <Link href="/projects" className="home-folder">
            <AppIcon id="projects" />
            {olderProjects.length} older projects
          </Link>
        </section>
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
      </main>
    </>
  );
}
