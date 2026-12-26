import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Martian_Mono } from "next/font/google";
import { DeskProvider } from "@/components/desk";
import { Shell } from "@/components/shell";
import { site, socials } from "@/content/site";
import "./globals.css";
import { Monitoring } from "./monitoring";

const sans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
});
const mono = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.intro,
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6b91a" },
    { media: "(prefers-color-scheme: dark)", color: "#14171e" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.employer },
  sameAs: socials.map((social) => social.url),
};

export default function RootLayout({
  children,
  about,
  work,
  projects,
  stats,
  git,
  guestbook,
  contact,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Restores saved preferences before first paint. */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static string
          dangerouslySetInnerHTML={{
            __html: `for(const k of ["theme","wallpaper"]){const v=localStorage.getItem(k);if(v)document.documentElement.dataset[k]=v}`,
          }}
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: serialised from our own content
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <DeskProvider>
          <Shell
            desktop={children}
            windows={{ about, work, projects, stats, git, guestbook, contact }}
          />
        </DeskProvider>
        <Analytics />
        <SpeedInsights />
        <Monitoring />
      </body>
    </html>
  );
}
