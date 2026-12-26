"use client";

import { useSyncExternalStore } from "react";
import { apps } from "./apps";
import { Link, useDesk } from "./desk";
import { MainMenus, ProjectsMenu } from "./menus";
import { toggleTheme } from "./preferences";

const bostonTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  hour: "numeric",
  minute: "2-digit",
});

function subscribeToClock(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

export function MenuBar({ onSearch }: { onSearch: () => void }) {
  const { active } = useDesk();
  const time = useSyncExternalStore(
    subscribeToClock,
    () => bostonTime.format(new Date()),
    () => "",
  );

  return (
    <header className="menu-bar">
      <Link href="/" className="menu-logo">
        PC<span className="sr-only">, show desktop</span>
      </Link>
      <MainMenus />
      <div className="menu-title">
        {active === "projects" ? (
          <ProjectsMenu />
        ) : (
          (apps.find((app) => app.id === active)?.title ?? "Desktop")
        )}
      </div>
      <div className="menu-actions">
        <button type="button" onClick={onSearch}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5L14 14" />
          </svg>
          Search
          <kbd>⌘K</kbd>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between day and night"
          title="Day / night"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="5.5" />
            <path d="M8 2.5a5.5 5.5 0 010 11z" fill="currentColor" />
          </svg>
        </button>
        <time className="menu-clock" title="Time in Boston">
          {time && `Boston ${time}`}
        </time>
      </div>
    </header>
  );
}
