import { SignInButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { getGuestBookEntries } from "@/lib/guest-book";
import { SignForm } from "./sign-form";

export const metadata: Metadata = {
  title: "Guest Book",
  description: "Sign my guest book and leave a message",
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "America/New_York",
});

async function Sign() {
  const user = await currentUser();
  if (user) return <SignForm />;
  return (
    <div className="sign-in">
      <p>Anyone can sign. It takes a quick sign-in first.</p>
      <SignInButton mode="modal">
        <button type="button" className="button">
          Sign in to leave a message
        </button>
      </SignInButton>
    </div>
  );
}

async function Entries() {
  // Read at request time so a database outage can't fail the build.
  await connection();
  const entries = await getGuestBookEntries();
  return (
    <ol className="entries">
      {entries.map((entry) => (
        <li key={entry.id}>
          <blockquote>{entry.message}</blockquote>
          <p>
            <b>{entry.name}</b>{" "}
            <time dateTime={entry.createdAt}>
              {dateFormat.format(new Date(entry.createdAt))}
            </time>
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function GuestBookPage() {
  return (
    <div className="guest-book">
      <h1>Guest book</h1>
      <Suspense fallback={<Loading>Checking sign-in…</Loading>}>
        <Sign />
      </Suspense>
      <Suspense fallback={<Loading>Opening the book…</Loading>}>
        <Entries />
      </Suspense>
    </div>
  );
}
