"use client";

import { site } from "@/content/site";
import { useDesk } from "./desk";

export function HomeName() {
  const [greeting] = site.greeting.split(site.name);
  const [firstName, lastName] = site.name.split(" ");
  // Behind a window, that window's page owns the h1.
  const Heading = useDesk().active ? "p" : "h1";
  return (
    <Heading className="home-name">
      <span>{greeting}</span>
      {firstName} <br />
      {lastName}
    </Heading>
  );
}
