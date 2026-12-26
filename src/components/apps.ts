export type AppId =
  "about" | "work" | "projects" | "stats" | "git" | "guestbook" | "contact";

export type App = {
  id: AppId;
  path: string;
  title: string;
  /** Opening size, and offset from the centre of the desktop, in px. */
  width: number;
  height: number;
  x: number;
  y: number;
};

export const apps: App[] = [
  {
    id: "about",
    path: "/about",
    title: "About",
    width: 1120,
    height: 700,
    x: -40,
    y: -6,
  },
  {
    id: "work",
    path: "/work-experience",
    title: "Work",
    width: 1080,
    height: 700,
    x: 30,
    y: 6,
  },
  {
    id: "projects",
    path: "/projects",
    title: "Projects",
    width: 1180,
    height: 710,
    x: 0,
    y: 0,
  },
  {
    id: "stats",
    path: "/coding-stats",
    title: "Coding stats",
    width: 1040,
    height: 700,
    x: 50,
    y: -10,
  },
  {
    id: "git",
    path: "/git-history",
    title: "Git history",
    width: 960,
    height: 640,
    x: -70,
    y: 10,
  },
  {
    id: "guestbook",
    path: "/guest-book",
    title: "Guest book",
    width: 760,
    height: 640,
    x: 110,
    y: -4,
  },
  {
    id: "contact",
    path: "/contact",
    title: "Contact",
    width: 960,
    height: 660,
    x: -20,
    y: 8,
  },
];

export function appForPath(pathname: string) {
  return apps.find(
    (app) => pathname === app.path || pathname.startsWith(`${app.path}/`),
  );
}
