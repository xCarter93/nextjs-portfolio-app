import type { Metadata } from "next";
import { ProjectBrowser } from "./project-browser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web applications built by Patrick Carter with Next.js, React and Node.js",
};

export default function ProjectsPage() {
  return <ProjectBrowser />;
}
