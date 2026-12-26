"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { type AppId, apps } from "./apps";
import { useDesk } from "./desk";
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { Palette } from "./palette";
import { AppWindow } from "./window";

export function Shell({
  desktop,
  windows,
}: {
  desktop: ReactNode;
  windows: Record<AppId, ReactNode>;
}) {
  const { open, active } = useDesk();

  const previousActive = useRef(active);
  useEffect(() => {
    if (active && active !== previousActive.current) {
      document
        .querySelector<HTMLElement>(`[data-window="${active}"] .window-body`)
        ?.focus({ preventScroll: true });
    }
    previousActive.current = active;
  }, [active]);

  const [paletteOpen, setPaletteOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setPaletteOpen((isOpen) => !isOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="desk">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <MenuBar onSearch={() => setPaletteOpen(true)} />
      <div className="workspace">
        <div
          id={active ? undefined : "content"}
          className="desktop"
          tabIndex={-1}
          inert={Boolean(active)}
        >
          {desktop}
        </div>
        {apps
          .filter((app) => open.includes(app.id))
          .map((app) => (
            <AppWindow key={app.id} app={app}>
              {windows[app.id]}
            </AppWindow>
          ))}
      </div>
      <Dock />
      <Palette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
