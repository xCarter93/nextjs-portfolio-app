"use client";

import { useEffect, useId, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { site, socials } from "@/content/site";
import { apps } from "./apps";
import { useDesk } from "./desk";
import { toggleTheme } from "./theme-toggle";

type Command = { label: string; hint: string; href?: string; run?: () => void };

const commands: Command[] = [
  ...apps.map((app) => ({ label: app.title, hint: "Open", href: app.path })),
  ...projects.map((project) => ({
    label: project.title,
    hint: `${project.technology} project`,
    href: `/projects/${project.slug}`,
  })),
  { label: "Show desktop", hint: "Window", href: "/" },
  { label: "Switch day / night", hint: "Appearance", run: toggleTheme },
  { label: "Résumé", hint: "PDF", href: site.resume },
  { label: "Email Patrick", hint: site.email, href: `mailto:${site.email}` },
  ...socials.map((social) => ({
    label: social.name,
    hint: "New tab",
    href: social.url,
  })),
];

export function Palette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { go } = useDesk();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [open]);

  const matches = commands.filter(({ label, hint }) =>
    `${label} ${hint}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    document
      .getElementById(`${listId}-${selected}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [selected, listId]);

  function run(command: Command) {
    onClose();
    if (command.run) command.run();
    else if (command.href?.startsWith("/") && !command.href.endsWith(".pdf"))
      go(command.href);
    else if (command.href) window.open(command.href, "_blank", "noopener");
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Search"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <input
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-activedescendant={
          matches.length ? `${listId}-${selected}` : undefined
        }
        aria-label="Search pages, projects and actions"
        placeholder="Search pages, projects and actions"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setSelected(0);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            setSelected(
              (selected + step + matches.length) % Math.max(matches.length, 1),
            );
          } else if (event.key === "Enter" && matches[selected]) {
            event.preventDefault();
            run(matches[selected]);
          }
        }}
      />
      <div role="listbox" id={listId} aria-label="Results">
        {matches.map((command, index) => (
          // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox input handles keys
          <div
            key={`${command.label}-${command.hint}`}
            id={`${listId}-${index}`}
            role="option"
            tabIndex={-1}
            aria-selected={index === selected}
            onPointerMove={() => setSelected(index)}
            onClick={() => run(command)}
          >
            <span>{command.label}</span>
            <span className="palette-hint">{command.hint}</span>
          </div>
        ))}
      </div>
      {matches.length === 0 && (
        <p className="palette-empty">Nothing matches “{query}”.</p>
      )}
    </dialog>
  );
}
