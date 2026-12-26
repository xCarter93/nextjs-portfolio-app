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

async function Sign() {
  const user = await currentUser();
  if (!user) {
    return (
      <SignInButton mode="modal">
        <button type="button">Sign in to leave a message</button>
      </SignInButton>
    );
  }
  return <SignForm />;
}

export default async function GuestBookPage() {
  const entries = await getGuestBookEntries();
  return (
    <main>
      <h1>Guest Book</h1>
      <Suspense fallback={<p>Checking sign-in…</p>}>
        <Sign />
      </Suspense>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.name}: {entry.message}
          </li>
        ))}
      </ul>
    </main>
  );
}
