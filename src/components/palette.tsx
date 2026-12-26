"use client";

import { useEffect, useId, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { site, socials } from "@/content/site";
import { apps } from "./apps";
import { useDesk } from "./desk";
import { toggleTheme } from "./preferences";

type Command = {
  group: string;
  label: string;
  hint?: string;
  href?: string;
  run?: () => void;
};

const commands: Command[] = [
  ...apps.map((app) => ({ group: "Pages", label: app.title, href: app.path })),
  ...projects.map((project) => ({
    group: "Projects",
    label: project.title,
    hint: project.technology,
    href: `/projects/${project.slug}`,
  })),
  { group: "Actions", label: "Show desktop", href: "/" },
  { group: "Actions", label: "Switch day / night", run: toggleTheme },
  { group: "Actions", label: "Résumé", hint: "PDF", href: site.resume },
  {
    group: "Actions",
    label: "Email Patrick",
    hint: site.email,
    href: `mailto:${site.email}`,
  },
  ...socials.map((social) => ({
    group: "Elsewhere",
    label: social.name,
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

  const matches = commands.filter(({ group, label, hint = "" }) =>
    `${group} ${label} ${hint}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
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
        {Object.entries(Object.groupBy(matches, ({ group }) => group)).map(
          ([group, groupMatches = []]) => (
            // biome-ignore lint/a11y/useSemanticElements: a listbox can't contain a fieldset
            <div key={group} role="group" aria-label={group}>
              <p aria-hidden="true">{group}</p>
              {groupMatches.map((command) => {
                const index = matches.indexOf(command);
                return (
                  // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox input handles keys
                  <div
                    key={command.label}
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
                );
              })}
            </div>
          ),
        )}
      </div>
      {matches.length === 0 && (
        <p className="palette-empty">Nothing matches “{query}”.</p>
      )}
      <p className="palette-keys">
        <kbd>↑ ↓</kbd> choose <kbd>Enter</kbd> open <kbd>Esc</kbd> close
      </p>
    </dialog>
  );
}
