import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { getCommits } from "@/lib/github";
import { Prompt } from "./prompt";

export const metadata: Metadata = {
  title: "Git History",
  description: "View the commit history of this portfolio project",
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "America/New_York",
});
const formatDate = (date: string) => dateFormat.format(new Date(date));

async function Log() {
  // Fetch at request time so an API outage can't fail the build.
  await connection();
  const commits = await getCommits();
  return (
    <>
      <p className="terminal-note">
        {commits.length} commits. Site last updated{" "}
        {formatDate(commits[0].date)}.
      </p>
      <ol>
        {commits.map((commit) => (
          <li key={commit.sha}>
            <a
              href={commit.url}
              aria-label={`Commit ${commit.sha.slice(0, 7)}`}
            >
              {commit.sha.slice(0, 7)}
            </a>
            <span className="commit-subject">{commit.subject}</span>
            <span className="commit-meta">
              {commit.author},{" "}
              <time dateTime={commit.date}>{formatDate(commit.date)}</time>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export default function GitHistoryPage() {
  return (
    <div className="terminal">
      <h1>
        <span aria-hidden="true">patrick@pc ~ % </span>git log
        <span className="sr-only">: history of this site</span>
      </h1>
      <Suspense fallback={<Loading>Fetching commits…</Loading>}>
        <Log />
      </Suspense>
      <Prompt />
    </div>
  );
}
