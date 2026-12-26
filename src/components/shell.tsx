"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { type AppId, apps } from "./apps";
import { useDesk } from "./desk";
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { DesktopContextMenu } from "./menus";
import { Palette } from "./palette";
import { AppWindow } from "./window";

export function Shell({
  desktop,
  windows,
}: {
  desktop: ReactNode;
  windows: Record<AppId, ReactNode>;
}) {
  const { open, active, go, snap, minimise } = useDesk();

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
        return;
      }

      const target = event.target as HTMLElement;
      if (
        !active ||
        event.defaultPrevented ||
        !event.shiftKey ||
        !getSelection()?.isCollapsed ||
        target.closest("input, textarea, dialog, [role^=menu]")
      )
        return;
      if (event.key === "ArrowLeft") snap(active, "left");
      else if (event.key === "ArrowRight") snap(active, "right");
      else if (event.key === "ArrowUp") snap(active, "full");
      else if (event.key === "ArrowDown") minimise(active);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="desk">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <MenuBar onSearch={() => setPaletteOpen(true)} />
      <div className="workspace">
        <DesktopContextMenu
          trigger={
            // biome-ignore lint/a11y/noStaticElementInteractions: pointer shortcut for the dock's Desktop link
            // biome-ignore lint/a11y/useKeyWithClickEvents: same
            <div
              className="desktop"
              // With a window in front, the desktop is one big "show desktop" target.
              onClick={active ? () => go("/") : undefined}
              onContextMenu={(event) => {
                if ((event.target as HTMLElement).closest("a"))
                  event.stopPropagation();
              }}
            />
          }
        >
          <div
            id={active ? undefined : "content"}
            tabIndex={-1}
            inert={Boolean(active)}
          >
            {desktop}
          </div>
        </DesktopContextMenu>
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
