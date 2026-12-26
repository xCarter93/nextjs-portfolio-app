"use client";

import { ContextMenu } from "@base-ui/react/context-menu";
import { Menu } from "@base-ui/react/menu";
import { Menubar } from "@base-ui/react/menubar";
import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  useRef,
} from "react";
import { projects } from "@/content/projects";
import { site, socials } from "@/content/site";
import { type App, type AppId, apps } from "./apps";
import { Link, useDesk } from "./desk";
import {
  DEFAULT_WALLPAPER,
  SYSTEM_THEME,
  setPreference,
  themes,
  usePreference,
  wallpapers,
} from "./preferences";

const technologies = [
  ...new Set(projects.map((project) => project.technology)),
];

function DropMenu({ label, children }: { label: string; children: ReactNode }) {
  // Rendering inside the header keeps open menus within a landmark.
  const container = useRef<HTMLDivElement>(null);
  return (
    <Menu.Root>
      <Menu.Trigger className="menu-trigger">{label}</Menu.Trigger>
      <div ref={container} />
      <Menu.Portal container={container}>
        <Menu.Positioner
          align="start"
          collisionPadding={8}
          className="menu-layer"
        >
          <Menu.Popup className="menu">{children}</Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function PageItem({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Menu.LinkItem closeOnClick render={<Link href={href} />}>
      {children}
    </Menu.LinkItem>
  );
}

function Item({
  shortcut,
  children,
  ...props
}: ComponentProps<typeof Menu.Item> & { shortcut?: string }) {
  return (
    <Menu.Item {...props}>
      {children}
      {shortcut && <kbd>{shortcut}</kbd>}
    </Menu.Item>
  );
}

function PatrickMenu() {
  return (
    <DropMenu label="Patrick">
      <PageItem href="/about">About</PageItem>
      <PageItem href="/work-experience">Work experience</PageItem>
      <PageItem href="/contact">Contact</PageItem>
      <Menu.LinkItem closeOnClick href={site.resume} download>
        Download résumé
      </Menu.LinkItem>
      <Menu.Separator />
      {socials.map((social) => (
        <Menu.LinkItem
          key={social.name}
          closeOnClick
          href={social.url}
          target="_blank"
          rel="noopener"
        >
          {social.name}
        </Menu.LinkItem>
      ))}
    </DropMenu>
  );
}

export function ProjectsMenu() {
  return (
    <DropMenu label="Projects">
      <PageItem href="/projects">All projects</PageItem>
      {technologies.map((technology) => (
        <Menu.Group key={technology}>
          <Menu.GroupLabel>{technology}</Menu.GroupLabel>
          {projects
            .filter((project) => project.technology === technology)
            .map((project) => (
              <PageItem key={project.slug} href={`/projects/${project.slug}`}>
                {project.title}
              </PageItem>
            ))}
        </Menu.Group>
      ))}
    </DropMenu>
  );
}

function WindowMenu() {
  const { open, active, visible, ...desk } = useDesk();
  const behind = visible.at(-2);
  const withActive = (run: (id: AppId) => void) => () => active && run(active);

  return (
    <DropMenu label="Window">
      <Item
        shortcut="⇧ ←"
        disabled={!active}
        onClick={withActive((id) => desk.snap(id, "left"))}
      >
        Snap left
      </Item>
      <Item
        shortcut="⇧ →"
        disabled={!active}
        onClick={withActive((id) => desk.snap(id, "right"))}
      >
        Snap right
      </Item>
      <Item
        shortcut="⇧ ↑"
        disabled={!active}
        onClick={withActive((id) => desk.snap(id, "full"))}
      >
        Maximise or restore
      </Item>
      <Item
        shortcut="⇧ ↓"
        disabled={!active}
        onClick={withActive(desk.minimise)}
      >
        Minimise
      </Item>
      <Item disabled={!active} onClick={withActive(desk.close)}>
        Close
      </Item>
      <Menu.Separator />
      <Item
        disabled={!active || !behind}
        onClick={() => behind && desk.openAlongside(behind)}
      >
        Side by side
      </Item>
      <Item disabled={!active} onClick={() => desk.go("/")}>
        Show desktop
      </Item>
      {open.length > 0 && (
        <>
          <Menu.Separator />
          <Menu.RadioGroup value={active ?? null}>
            {apps
              .filter((app) => open.includes(app.id))
              .map((app) => (
                <Menu.RadioItem
                  key={app.id}
                  value={app.id}
                  closeOnClick
                  onClick={() => desk.go(desk.loaded[app.id] ?? app.path)}
                >
                  {app.title}
                </Menu.RadioItem>
              ))}
          </Menu.RadioGroup>
        </>
      )}
    </DropMenu>
  );
}

function ViewItems() {
  const theme = usePreference("theme") ?? SYSTEM_THEME;
  const wallpaper = usePreference("wallpaper") ?? DEFAULT_WALLPAPER;
  return (
    <>
      <Menu.RadioGroup
        value={theme}
        onValueChange={(value) =>
          setPreference("theme", value === SYSTEM_THEME ? undefined : value)
        }
      >
        {Object.entries(themes).map(([value, label]) => (
          <Menu.RadioItem key={value} value={value}>
            {label}
          </Menu.RadioItem>
        ))}
        <Menu.RadioItem value={SYSTEM_THEME}>Match system</Menu.RadioItem>
      </Menu.RadioGroup>
      <Menu.Separator />
      <Menu.Group>
        <Menu.GroupLabel>Wallpaper</Menu.GroupLabel>
        <Menu.RadioGroup
          value={wallpaper}
          onValueChange={(value) => setPreference("wallpaper", value)}
        >
          {Object.entries(wallpapers).map(([value, label]) => (
            <Menu.RadioItem key={value} value={value}>
              {label}
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      </Menu.Group>
    </>
  );
}

export function MainMenus() {
  return (
    <Menubar className="menus" modal={false}>
      <PatrickMenu />
      <ProjectsMenu />
      <WindowMenu />
      <DropMenu label="View">
        <ViewItems />
      </DropMenu>
    </Menubar>
  );
}

function RightClickMenu({
  trigger,
  children,
  items,
}: {
  trigger: ReactElement;
  children: ReactNode;
  items: ReactNode;
}) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger render={trigger}>{children}</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner className="menu-layer">
          <ContextMenu.Popup className="menu">{items}</ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

export function DesktopContextMenu({
  trigger,
  children,
}: {
  trigger: ReactElement;
  children: ReactNode;
}) {
  return (
    <RightClickMenu trigger={trigger} items={<ViewItems />}>
      {children}
    </RightClickMenu>
  );
}

export function DockContextMenu({
  app,
  children,
}: {
  app: App;
  children: ReactNode;
}) {
  const { active, open, loaded, go, openAlongside, close } = useDesk();
  const href = loaded[app.id] ?? app.path;
  const activeTitle = apps.find(({ id }) => id === active)?.title;
  return (
    <RightClickMenu
      trigger={<li data-open={open.includes(app.id)} />}
      items={
        <>
          <Item onClick={() => go(href)}>Open</Item>
          {activeTitle && active !== app.id && (
            <Item onClick={() => openAlongside(app.id)}>
              Open beside {activeTitle}
            </Item>
          )}
          <Menu.LinkItem closeOnClick href={href} target="_blank">
            Open in new tab
          </Menu.LinkItem>
          <Item
            onClick={() =>
              navigator.clipboard.writeText(new URL(href, location.href).href)
            }
          >
            Copy link
          </Item>
          {open.includes(app.id) && (
            <>
              <Menu.Separator />
              <Item onClick={() => close(app.id)}>Close</Item>
            </>
          )}
        </>
      }
    >
      {children}
    </RightClickMenu>
  );
}
