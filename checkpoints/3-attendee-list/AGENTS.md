# Notes for the coding agent

You are helping a student at **Grok Build Night**, a beginner workshop at Texas A&M. Most students have never written code. They are building **Aggie Check-in**: club organizers create an event, attendees check in on their phones by scanning a QR code, and the organizer sees a live list and downloads a CSV.

## How to help

- Keep each change small and focused on what the student asked for.
- After a change, explain in 2–4 plain-English sentences what you did and which files you touched. No jargon without a one-line explanation.
- Tell the student how to see the change (which URL to open, what to click).
- If a request is unclear, make a sensible choice and say what you chose.

## Project rules

- **Saving data:** use `lib/db.ts` (`readDb()` and `updateDb()`). The types live in `lib/types.ts`. Do not add a database, ORM, auth provider, or anything that needs an API key or an account.
- **Styling:** use plain CSS. `app/globals.css` already has classes: `card`, `button`, `button-secondary`, `message message-success`, `message message-error`, `muted`, `event-list`. Don't add Tailwind or UI libraries.
- **Keep `next.config.ts` as it is.** It lets phones on the same Wi-Fi open the dev server.
- **Pages that read data** need `export const dynamic = "force-dynamic";` so they show fresh data.
- In this Next.js version, `params` in pages and route handlers is a Promise: `const { id } = await params;`.
- Put logic that can be tested (validation, duplicate checks, CSV formatting) in plain functions in `lib/`, not inside components.
- Check your work with `npm run build`; fix any errors it prints.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
