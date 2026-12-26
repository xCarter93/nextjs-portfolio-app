import Link from "next/link";
import { pages, site } from "@/content/site";

export default function Home() {
  return (
    <main>
      <h1>{site.greeting}</h1>
      <p>{site.intro}</p>
      <ul>
        {pages.map((page) => (
          <li key={page.path}>
            <Link href={page.path}>{page.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
