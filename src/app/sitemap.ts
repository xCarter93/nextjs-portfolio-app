import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { pages, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((page) => page.path),
    ...projects.map((project) => `/projects/${project.slug}`),
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
