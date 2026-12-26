"use client";

import { AppIcon } from "./app-icon";
import { apps } from "./apps";
import { Link, useDesk } from "./desk";
import { DockContextMenu } from "./menus";

export function Dock() {
  const { active, loaded } = useDesk();
  return (
    <nav className="dock" aria-label="Main">
      <ul>
        <li>
          <Link href="/" aria-current={active ? undefined : "page"}>
            <AppIcon id="home" />
            <span className="dock-label">Desktop</span>
          </Link>
        </li>
        {apps.map((app) => (
          <DockContextMenu key={app.id} app={app}>
            <Link
              href={loaded[app.id] ?? app.path}
              aria-current={active === app.id ? "page" : undefined}
            >
              <AppIcon id={app.id} />
              <span className="dock-label">{app.title}</span>
            </Link>
          </DockContextMenu>
        ))}
      </ul>
    </nav>
  );
}
