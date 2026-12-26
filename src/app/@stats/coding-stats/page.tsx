import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { getGitHubProfile } from "@/lib/github";
import {
  getCodingActivity,
  getLanguages,
  getTotalCodingTime,
} from "@/lib/wakatime";
import { ActivityChart, ContributionCalendar, LanguageBars } from "./charts";

export const metadata: Metadata = {
  title: "Coding Stats",
  description: "View my coding statistics and activity",
};

async function GitHub() {
  // Fetch at request time so an API outage can't fail the build.
  await connection();
  const profile = await getGitHubProfile();
  const counts = {
    repositories: profile.repositories,
    followers: profile.followers,
    following: profile.following,
  };
  return (
    <section aria-labelledby="github">
      <div className="stats-profile">
        <Image src={profile.avatarUrl} alt="" width={56} height={56} />
        <div>
          <h2 id="github">
            {profile.totalContributions.toLocaleString("en-US")} contributions
            in the last year
          </h2>
          <p>
            <a href={`https://github.com/${profile.login}`}>@{profile.login}</a>{" "}
            on GitHub:{" "}
            {Object.entries(counts)
              .map(([label, count]) => `${count} ${label}`)
              .join(", ")}
          </p>
        </div>
      </div>
      <ContributionCalendar weeks={profile.weeks} />
    </section>
  );
}

async function WakaTime() {
  await connection();
  const [activity, languages, total] = await Promise.all([
    getCodingActivity(),
    getLanguages(),
    getTotalCodingTime(),
  ]);
  return (
    <>
      <section aria-labelledby="activity">
        <h2 id="activity">Hours coded, last 30 days</h2>
        <p>{total} tracked by WakaTime in total</p>
        <ActivityChart days={activity} />
      </section>
      <section aria-labelledby="languages">
        <h2 id="languages">Languages, last 30 days</h2>
        <p>Share of coding time</p>
        <LanguageBars languages={languages} />
      </section>
    </>
  );
}

export default function CodingStatsPage() {
  return (
    <div className="stats">
      <h1>Coding stats</h1>
      <Suspense fallback={<Loading>Asking GitHub…</Loading>}>
        <GitHub />
      </Suspense>
      <div className="stats-pair">
        <Suspense fallback={<Loading>Asking WakaTime…</Loading>}>
          <WakaTime />
        </Suspense>
      </div>
    </div>
  );
}
