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
import { type App, type AppId, appForPath, apps } from "./apps";

export type Snap = "left" | "right" | "full";

type Desk = {
  /** Open windows, back to front. */
  open: AppId[];
  /** Open windows that aren't minimised, back to front. */
  visible: AppId[];
  active?: AppId;
  snaps: Partial<Record<AppId, Snap>>;
  /** The page each window shows, including windows that were closed. */
  loaded: Partial<Record<AppId, string>>;
  go: (href: string) => void;
  close: (id: AppId) => void;
  minimise: (id: AppId) => void;
  /** Snaps a window, or puts it back if it is already snapped there. */
  snap: (id: AppId, to: Snap) => void;
  unsnap: (id: AppId) => void;
  /** Splits the screen between the active window and another one. */
  openAlongside: (id: AppId) => void;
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
  const [minimised, setMinimised] = useState<AppId[]>([]);
  const [snaps, setSnaps] = useState<Desk["snaps"]>({});
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    if (current) {
      setStack([...stack.filter((id) => id !== current), current]);
      setMinimised(minimised.filter((id) => id !== current));
    }
  }
  // Going back can restore a state from before a window was loaded.
  const open = stack.filter((id) => loaded[id]);
  const visible = open.filter((id) => !minimised.includes(id));
  const active = current && visible.at(-1);

  // Raising a loaded window skips the router, which is what sets the title.
  useEffect(() => {
    const title = pageTitle(pathname);
    if (title) document.title = title;
  }, [pathname]);

  function go(href: string) {
    if (href === pathname) return;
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

  function showNextAfter(id: AppId) {
    if (id !== active) return;
    const next = visible.filter((visibleId) => visibleId !== id).at(-1);
    go((next && loaded[next]) ?? "/");
  }

  function close(id: AppId) {
    setStack(stack.filter((openId) => openId !== id));
    unsnap(id);
    showNextAfter(id);
  }

  function minimise(id: AppId) {
    setMinimised([...minimised, id]);
    showNextAfter(id);
  }

  function unsnap(id: AppId) {
    setSnaps(({ [id]: _, ...others }) => others);
  }

  function snap(id: AppId, to: Snap) {
    if (snaps[id] === to) unsnap(id);
    else setSnaps({ ...snaps, [id]: to });
  }

  function openAlongside(id: AppId) {
    if (!active) return;
    setSnaps({ ...snaps, [active]: "left", [id]: "right" });
    go(loaded[id] ?? (apps.find((other) => other.id === id) as App).path);
  }

  return (
    <DeskContext
      value={{
        open,
        visible,
        active,
        loaded,
        snaps,
        go,
        close,
        minimise,
        snap,
        unsnap,
        openAlongside,
      }}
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
