"use client";

import NextLink from "next/link";
import {
  usePathname,
  useRouter,
  useSelectedLayoutSegments,
} from "next/navigation";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { getProject } from "@/content/projects";
import { pages, site } from "@/content/site";
import { type AppId, appForPath } from "./apps";

type Desk = {
  /** Open windows, back to front. */
  open: AppId[];
  active?: AppId;
  /** The page each window shows, including windows that were closed. */
  loaded: Partial<Record<AppId, string>>;
  go: (href: string) => void;
  close: (id: AppId) => void;
};

const NOT_FOUND_SEGMENT = "/_not-found";

const DeskContext = createContext<Desk | null>(null);

export function useDesk() {
  const desk = useContext(DeskContext);
  if (!desk) throw new Error("useDesk must be used inside DeskProvider");
  return desk;
}

function useLoadedPages() {
  const slots: Record<AppId, string[]> = {
    about: useSelectedLayoutSegments("about"),
    work: useSelectedLayoutSegments("work"),
    projects: useSelectedLayoutSegments("projects"),
    stats: useSelectedLayoutSegments("stats"),
    git: useSelectedLayoutSegments("git"),
    guestbook: useSelectedLayoutSegments("guestbook"),
    contact: useSelectedLayoutSegments("contact"),
  };
  const loaded: Desk["loaded"] = {};
  for (const segments of Object.values(slots)) {
    // Next.js lists its own "(__SLOT__)" group next to the real segments.
    const href = `/${segments.filter((name) => !name.startsWith("(")).join("/")}`;
    const app = appForPath(href);
    if (app) loaded[app.id] = href;
  }
  return loaded;
}

function pageTitle(pathname: string) {
  if (pathname === "/") return `${site.name}, ${site.title}`;
  const title =
    pages.find((page) => page.path === pathname)?.title ??
    getProject(pathname.replace("/projects/", ""))?.title;
  return title && `${title} | ${site.name}`;
}

/**
 * The URL decides which window is in front. Every window is a parallel route,
 * so Next.js keeps the ones behind it mounted while you navigate.
 */
export function DeskProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const loaded = useLoadedPages();
  const app = appForPath(pathname);
  // Missing pages under an app's path load nothing into its slot.
  const current = app && loaded[app.id] === pathname ? app.id : undefined;
  const isNotFound = useSelectedLayoutSegments().includes(NOT_FOUND_SEGMENT);

  const [stack, setStack] = useState<AppId[]>(current ? [current] : []);
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    if (current) setStack([...stack.filter((id) => id !== current), current]);
  }
  // Going back can restore a state from before a window was loaded.
  const open = stack.filter((id) => loaded[id]);

  // Raising a loaded window skips the router, which is what sets the title.
  useEffect(() => {
    const title = pageTitle(pathname);
    if (title) document.title = title;
  }, [pathname]);

  function go(href: string) {
    if (isNotFound) {
      // The error page took the desktop's place, so load the desktop again.
      window.location.assign(href);
    } else if (href === "/" || Object.values(loaded).includes(href)) {
      window.history.pushState(null, "", href);
      window.scrollTo(0, 0);
    } else {
      router.push(href);
    }
  }

  function close(id: AppId) {
    const remaining = open.filter((openId) => openId !== id);
    const next = remaining.at(-1);
    setStack(remaining);
    go((next && loaded[next]) ?? "/");
  }

  return (
    <DeskContext
      value={{ open, active: current && open.at(-1), loaded, go, close }}
    >
      {children}
    </DeskContext>
  );
}

/** A Next.js link that raises the window if its page is already loaded. */
export function Link({
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const { go } = useDesk();
  return (
    <NextLink
      {...props}
      href={href}
      onNavigate={(event) => {
        event.preventDefault();
        go(href);
      }}
    />
  );
}
