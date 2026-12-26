import "server-only";
import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";

export const GUEST_BOOK_TAG = "guest-book";

export const getGuestBookEntries = unstable_cache(
  async () => {
    const entries = await prisma.guestBookEntry.findMany({
      select: {
        id: true,
        message: true,
        createdAt: true,
        user: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return entries.map((entry) => ({
      id: entry.id,
      message: entry.message,
      name: entry.user.name ?? "Anonymous",
      createdAt: entry.createdAt.toISOString(),
    }));
  },
  [GUEST_BOOK_TAG],
  { revalidate: 3600, tags: [GUEST_BOOK_TAG] },
);

export type GuestBookEntry = Awaited<
  ReturnType<typeof getGuestBookEntries>
>[number];
