"use client";

import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import type { App } from "./apps";
import { Link, useDesk } from "./desk";

type Rect = { x: number; y: number; width: number; height: number };
type Snap = "left" | "right" | "full";

const MIN_WIDTH = 480;
const MIN_HEIGHT = 320;
const EDGE = 12;

export function AppWindow({
  app,
  children,
}: {
  app: App;
  children: ReactNode;
}) {
  const desk = useDesk();
  const active = desk.active === app.id;
  const frame = useRef<HTMLDivElement>(null);
  const grab = useRef<{ x: number; y: number; rect: Rect } | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [snap, setSnap] = useState<Snap | null>(null);
  const [snapPreview, setSnapPreview] = useState<Snap | null>(null);

  function startGrab(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || !frame.current?.offsetParent) return;
    const box = frame.current.getBoundingClientRect();
    const workspace = frame.current.offsetParent.getBoundingClientRect();
    grab.current = {
      x: event.clientX,
      y: event.clientY,
      rect: {
        x: box.x - workspace.x,
        y: box.y - workspace.y,
        width: box.width,
        height: box.height,
      },
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLElement>) {
    const start = grab.current;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!rect && !snap && Math.hypot(dx, dy) < 4) return;

    setSnap(null);
    setSnapPreview(
      event.clientX < EDGE
        ? "left"
        : event.clientX > window.innerWidth - EDGE
          ? "right"
          : event.clientY < EDGE
            ? "full"
            : null,
    );
    setRect({
      ...start.rect,
      x: Math.max(120 - start.rect.width, start.rect.x + dx),
      y: Math.max(0, start.rect.y + dy),
    });
  }

  function resize(event: PointerEvent<HTMLElement>) {
    const start = grab.current;
    if (!start) return;
    setSnap(null);
    setRect({
      ...start.rect,
      width: Math.max(MIN_WIDTH, start.rect.width + event.clientX - start.x),
      height: Math.max(MIN_HEIGHT, start.rect.height + event.clientY - start.y),
    });
  }

  function release() {
    grab.current = null;
    if (snapPreview) setSnap(snapPreview);
    setSnapPreview(null);
  }

  const style = {
    zIndex: desk.open.indexOf(app.id) + 1,
    "--w": `${app.width}px`,
    "--h": `${app.height}px`,
    "--dx": `${app.x}px`,
    "--dy": `${app.y}px`,
    ...(rect && {
      "--left": `${rect.x}px`,
      "--top": `${rect.y}px`,
      "--w": `${rect.width}px`,
      "--h": `${rect.height}px`,
    }),
  } as CSSProperties;

  return (
    <>
      {snapPreview && <div className={`snap-preview snap-${snapPreview}`} />}
      <div
        ref={frame}
        // A <main> element would remount its contents when the role moves on.
        role={active ? "main" : undefined}
        data-window={app.id}
        data-active={active}
        data-placed={rect !== null}
        hidden={!desk.active}
        className={`window ${snap ? `snap-${snap}` : ""}`}
        style={style}
        onPointerDown={
          active ? undefined : () => desk.go(desk.loaded[app.id] ?? app.path)
        }
      >
        {/* biome-ignore lint/a11y/noStaticElementInteractions: dragging is a pointer extra, the buttons do the rest */}
        <div
          className="window-tab"
          onPointerDown={startGrab}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={release}
          onDoubleClick={() => setSnap(snap === "full" ? null : "full")}
        >
          <span className="window-title">{app.title}</span>
          {/* biome-ignore lint/a11y/noStaticElementInteractions: keeps clicks on the buttons from starting a drag */}
          <div
            className="window-controls"
            inert={!active}
            onPointerDown={(event) => active && event.stopPropagation()}
            onDoubleClick={(event) => event.stopPropagation()}
          >
            <Link href="/" aria-label="Show desktop" title="Show desktop">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 12h10" />
              </svg>
            </Link>
            <button
              type="button"
              aria-pressed={snap === "full"}
              aria-label={`Maximise ${app.title}`}
              title="Maximise"
              onClick={() => setSnap(snap === "full" ? null : "full")}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {snap === "full" ? (
                  <path d="M3.5 6h6.5v6.5H3.5zM6 6V3.5h6.5V10H10" />
                ) : (
                  <path d="M3.5 3.5h9v9h-9z" />
                )}
              </svg>
            </button>
            <button
              type="button"
              aria-label={`Close ${app.title}`}
              title="Close"
              onClick={() => desk.close(app.id)}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
        </div>
        <div
          id={active ? "content" : undefined}
          className="window-body"
          inert={!active}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: this is the scroll container
          tabIndex={0}
        >
          {children}
        </div>
        <div
          className="window-resize"
          aria-hidden="true"
          onPointerDown={startGrab}
          onPointerMove={resize}
          onPointerUp={release}
          onPointerCancel={release}
        />
      </div>
    </>
  );
}
