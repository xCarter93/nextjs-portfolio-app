# Patrick Carter's portfolio

Live at [xcarter93.com](https://www.xcarter93.com). Next.js, TypeScript and Tailwind CSS.

## Develop

```sh
pnpm install
pnpm dev
```

`.env.local` needs:

| Variable                                                | Used by                   |
| ------------------------------------------------------- | ------------------------- |
| `POSTGRES_PRISMA_URL`                                   | Guest book                |
| `POSTGRES_URL_NON_POOLING`                              | Prisma migrations only    |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Guest book sign-in        |
| `GITHUB_PAT`                                            | Coding stats, git history |
| `RESEND_API_KEY`                                        | Contact form              |

The production Clerk keys only work on xcarter93.com. To sign in on localhost, use the keys of a Clerk development instance.

## Edit

- Copy, jobs and projects live in `src/content`. `onetool` in `projects.ts` is the featured project.
- Live data (GitHub, WakaTime, guest book) lives in `src/lib` and is cached for an hour.

## How the desktop works

Each window is a parallel route (`src/app/@about`, `@work`, ...), so every page is server-rendered with its own URL. `src/components/desk.tsx` tracks which windows are open, minimised or snapped, and raises loaded ones without a server round trip.

To add a window, create its slot, then add it to `src/components/apps.ts`, `src/components/app-icon.tsx`, `src/app/layout.tsx`, `useLoadedPages` in `desk.tsx`, and `pages` in `src/content/site.ts`.

## Spam

The contact form is protected by [Vercel BotID](https://vercel.com/docs/botid). It treats everyone as human in `pnpm dev`, and only runs on Vercel, so sending a message fails under `pnpm start`. The guest book requires sign-in and allows one message a minute.

## Check

```sh
pnpm typecheck
pnpm lint
pnpm build
```
