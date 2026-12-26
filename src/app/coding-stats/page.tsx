import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { getGitHubProfile } from "@/lib/github";
import {
  getCodingActivity,
  getLanguages,
  getTotalCodingTime,
} from "@/lib/wakatime";

export const metadata: Metadata = {
  title: "Coding Stats",
  description: "View my coding statistics and activity",
};

async function Stats() {
  // Fetch at request time so an API outage can't fail the build.
  await connection();
  const [profile, activity, languages, total] = await Promise.all([
    getGitHubProfile(),
    getCodingActivity(),
    getLanguages(),
    getTotalCodingTime(),
  ]);
  return (
    <p>
      {profile.totalContributions} contributions, {activity.length} days,{" "}
      {languages.length} languages, {total}
    </p>
  );
}

export default function CodingStatsPage() {
  return (
    <main>
      <h1>Coding Stats</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Stats />
      </Suspense>
    </main>
  );
}
