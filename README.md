<h1 align="center">Patrick’s PC</h1>

<p align="center">
  My portfolio is a computer. My initials are PC, so it had to be.
</p>

<p align="center">
  <a href="https://www.xcarter93.com"><b>Use it at xcarter93.com</b></a> ·
  <a href="https://www.onetool.biz">OneTool</a> ·
  <a href="https://www.linkedin.com/in/patrick-carter-306746a8/">LinkedIn</a>
</p>

<p align="center">
  <a href="https://www.xcarter93.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./docs/readme/hero-dark.webp" />
      <img src="./docs/readme/hero-light.webp" alt="The desktop: Patrick Carter’s name in huge type beside an open OneTool window, with a dock of apps below" />
    </picture>
  </a>
</p>

Every page is a window. Open a few, drag them around, snap two side by side, or press <kbd>⌘</kbd> <kbd>K</kbd> and type where you want to go.

<table>
  <tr>
    <td width="50%">
      <img src="./docs/readme/beside.webp" alt="Work experience and Projects open side by side" />
      <p align="center"><b>Side by side</b><br />Right-click an app in the dock to open it beside the one you’re reading.</p>
    </td>
    <td width="50%">
      <img src="./docs/readme/editor.webp" alt="The About page as a code editor, at night" />
      <p align="center"><b>About is a code editor</b><br />With a day mode, a night mode and three wallpapers.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./docs/readme/terminal.webp" alt="Git history as a terminal showing the help command" />
      <p align="center"><b>Git history is a terminal</b><br />It takes commands. Start with <code>help</code>.</p>
    </td>
    <td width="50%">
      <img src="./docs/readme/menus.webp" alt="The Window menu open over the OneTool project page" />
      <p align="center"><b>Real menus</b><br />Snap, maximise and minimise by mouse or keyboard.</p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="./docs/readme/phones.webp" alt="The home screen, OneTool, Work experience and Coding stats on a phone" />
</p>
<p align="center"><b>On a phone,</b> it’s one full-screen app at a time.</p>

## Shortcuts

| Keys                                                      | What happens                       |
| --------------------------------------------------------- | ---------------------------------- |
| <kbd>⌘</kbd> <kbd>K</kbd> or <kbd>Ctrl</kbd> <kbd>K</kbd> | Search pages, projects and actions |
| <kbd>Shift</kbd> <kbd>←</kbd> or <kbd>→</kbd>             | Snap the window to that side       |
| <kbd>Shift</kbd> <kbd>↑</kbd>                             | Maximise or restore                |
| <kbd>Shift</kbd> <kbd>↓</kbd>                             | Minimise                           |

## How it works

Under the desktop is an ordinary website. Each window is a Next.js [parallel route](https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes), so every page is server-rendered, has its own URL and works with the back button. Next.js keeps the windows behind the front one mounted, and [`desk.tsx`](./src/components/desk.tsx) tracks which are open, minimised or snapped.

| Built with                                                                     | For                                  |
| ------------------------------------------------------------------------------ | ------------------------------------ |
| [Next.js 16](https://nextjs.org) and [React 19](https://react.dev)             | Pages and windows                    |
| [Tailwind CSS 4](https://tailwindcss.com) and [Base UI](https://base-ui.com)   | Styling and accessible menus         |
| [Prisma 7](https://www.prisma.io) and Postgres                                 | Guest book                           |
| [Clerk](https://clerk.com)                                                     | Guest book sign-in                   |
| [Resend](https://resend.com) and [Vercel BotID](https://vercel.com/docs/botid) | Contact form and its spam protection |
| GitHub and [WakaTime](https://wakatime.com)                                    | Live coding stats                    |

## Run it

```sh
pnpm install
pnpm dev
```

<details>
<summary><b>Environment variables</b></summary>
<br />

Put these in `.env.local`:

| Variable                                                | Used by                      |
| ------------------------------------------------------- | ---------------------------- |
| `POSTGRES_PRISMA_URL`                                   | Guest book                   |
| `POSTGRES_URL_NON_POOLING`                              | Prisma migrations only       |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Guest book sign-in           |
| `GITHUB_PAT`                                            | Coding stats and git history |
| `RESEND_API_KEY`                                        | Contact form                 |

The production Clerk keys only work on xcarter93.com. To sign in on localhost, use the keys of a Clerk development instance.

</details>

<details>
<summary><b>Change the content</b></summary>
<br />

- Copy, jobs and projects live in [`src/content`](./src/content). `onetool` in `projects.ts` is the featured project.
- GitHub, WakaTime and guest book reads live in [`src/lib`](./src/lib) and are cached for an hour.

</details>

<details>
<summary><b>Add a window</b></summary>
<br />

1. Create its slot, such as `src/app/@music/music/page.tsx`, with a `default.tsx` that returns `null`.
2. Add it to `src/components/apps.ts` and draw its icon in `app-icon.tsx`.
3. Add the slot to `src/app/layout.tsx` and to `useLoadedPages` in `desk.tsx`.
4. Add its title to `pages` in `src/content/site.ts`.

</details>

<details>
<summary><b>Check your work</b></summary>
<br />

```sh
pnpm typecheck
pnpm lint
pnpm build
```

BotID treats everyone as human in `pnpm dev` and only runs on Vercel, so the contact form fails under `pnpm start`.

</details>
