import { SignInButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { Suspense } from "react";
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
      <Suspense fallback={<p className="loading">Checking sign-in…</p>}>
        <Sign />
      </Suspense>
      <Suspense fallback={<p className="loading">Opening the book…</p>}>
        <Entries />
      </Suspense>
    </div>
  );
}
