import type { Metadata } from "next";
import { Link } from "@/components/desk";
import { Wallpaper } from "@/components/wallpaper";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <>
      <Wallpaper />
      <main className="alert">
        <h1>This file isn’t on Patrick’s PC</h1>
        <p>The address may have changed when the site was rebuilt.</p>
        <p>
          <Link href="/">Back to the desktop</Link>
          <Link href="/projects">Browse projects</Link>
        </p>
      </main>
    </>
  );
}
