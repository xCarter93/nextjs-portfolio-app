import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

// Only the guest book needs a session; every other page stays static.
export const config = { matcher: ["/guest-book", "/__clerk/:path*"] };
