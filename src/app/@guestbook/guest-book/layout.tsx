import { ClerkProvider } from "@clerk/nextjs";

export default function GuestBookLayout({
  children,
}: LayoutProps<"/guest-book">) {
  return <ClerkProvider>{children}</ClerkProvider>;
}
