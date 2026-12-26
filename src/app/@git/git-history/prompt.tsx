"use client";

import { useEffect, useRef, useState } from "react";
import { apps } from "@/components/apps";
import { useDesk } from "@/components/desk";
import { toggleTheme } from "@/components/theme-toggle";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const pagePaths = Object.fromEntries(
  apps.map((app) => [app.path.slice(1), app.path]),
);
const projectPaths = Object.fromEntries(
  projects.map(({ slug }) => [slug, `/projects/${slug}`]),
);

const HELP = [
  "ls              list pages",
  "ls projects     list projects",
  "open <name>     open a page or project",
  "whoami          who runs this PC",
  "theme           switch day / night",
  "clear           clear this output",
].join("\n");

export function Prompt() {
  const { go } = useDesk();
  const [lines, setLines] = useState<
    { id: number; input: string; output: string }[]
  >([]);

  const log = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs for every new line
  useEffect(() => {
    log.current?.scrollTo(0, log.current.scrollHeight);
  }, [lines]);

  function run(input: string) {
    const [command, argument = ""] = input.split(/\s+/);
    if (command === "clear") {
      setLines([]);
      return;
    }
    let output: string;
    if (command === "help") output = HELP;
    else if (command === "ls")
      output = Object.keys(
        argument === "projects" ? projectPaths : pagePaths,
      ).join("\n");
    else if (command === "whoami")
      output = `${site.name}, ${site.role} at ${site.employer}`;
    else if (command === "theme") {
      toggleTheme();
      output = "Switched.";
    } else if (command === "open") {
      const path = pagePaths[argument] ?? projectPaths[argument];
      if (path) go(path);
      output = path ? `Opening ${path}` : `open: ${argument || "?"}: not found`;
    } else output = `${command}: command not found. Try help.`;
    setLines((previous) => [
      ...previous,
      { id: previous.length, input, output },
    ]);
  }

  return (
    <div className="prompt">
      <div
        ref={log}
        role="log"
        aria-label="Terminal output"
        tabIndex={lines.length ? 0 : undefined}
      >
        {lines.map((line) => (
          <pre key={line.id}>
            <b>% {line.input}</b>
            {"\n"}
            {line.output}
          </pre>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const input = String(new FormData(form).get("command")).trim();
          if (input) run(input);
          form.reset();
        }}
      >
        <label htmlFor="command">patrick@pc ~ %</label>
        <input
          id="command"
          name="command"
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type help, then Enter"
        />
      </form>
    </div>
  );
}
