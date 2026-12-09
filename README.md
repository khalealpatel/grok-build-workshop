# Grok Build Night: Aggie Check-in

[![CI](https://github.com/khalealpatel/grok-build-workshop/actions/workflows/ci.yml/badge.svg)](https://github.com/khalealpatel/grok-build-workshop/actions/workflows/ci.yml)

Everything you need to run a 90-minute build night at Texas A&M, co-hosted by student orgs. Students who have never built an app use **Grok Build**, an AI coding agent, to build and deploy **Aggie Check-in**: a QR check-in app for club events.

**On my portfolio:** [khalealpatel.com/projects/grok-build-workshop](https://khalealpatel.com/projects/grok-build-workshop)

- **Organizers** create an event and put its QR code on the projector.
- **Attendees** scan it and check in from their phone in about 10 seconds.
- **The organizer** watches a live attendee list and downloads it as a CSV.

It runs on a laptop with `npm install && npm run dev`. No API keys, no database to set up, and it deploys to Vercel at the end.

**Try the live demo: [aggie-check-in-demo.vercel.app](https://aggie-check-in-demo.vercel.app)**. It's the finished app in demo mode: everything stays in your browser, so nothing you type is public. On campus Wi-Fi, `.vercel.app` links can fail with a certificate error; open it on cellular instead.

## Who it's for

- **Students:** mostly non-CS majors who have never coded. If you can install an app and type into a chat box, you can do this. → **[Student Guide](STUDENT_GUIDE.md)**
- **Facilitators and co-host orgs:** run of show, room setup, Wi-Fi backup plans, and the demo round. → **[Facilitator Guide](FACILITATOR_GUIDE.md)**

## Agenda at a glance (90 minutes)

| Time | What |
| --- | --- |
| 0:00 | Welcome, co-host orgs, live demo of the finished app |
| 0:08 | **Step 0:** get the starter running, open Grok Build |
| 0:18 | **Step 1:** create an event |
| 0:32 | **Step 2:** QR code check-in |
| 0:51 | **Step 3:** live attendee list |
| 1:02 | **Step 4:** export to CSV |
| 1:10 | **Step 5:** deploy to Vercel |
| 1:17 | Demo round: the whole room checks in to each demo |
| 1:27 | Wrap-up and survey |

Fell behind? Every step has a finished copy in `checkpoints/`. Jump to it and keep going.

## Run the starter

You need [Node.js](https://nodejs.org) 20.9 or newer (the LTS version is best).

```bash
git clone https://github.com/khalealpatel/grok-build-workshop.git
cd grok-build-workshop/starter
npm install
npm run dev
```

Open http://localhost:3000. You'll see a blank Aggie Check-in page; building the rest is tonight's job. No git? Use **Code → Download ZIP** on GitHub instead.

## What's in this repo

| Folder / file | What it is |
| --- | --- |
| [`starter/`](starter) | Checkpoint 0: runs, blank home page. Includes a tiny JSON-file store (`lib/db.ts`) and `AGENTS.md` notes that keep the coding agent on track |
| [`checkpoints/1-event-page/`](checkpoints/1-event-page) | After Step 1: create an event, view its page |
| [`checkpoints/2-qr-checkin/`](checkpoints/2-qr-checkin) | After Step 2: QR code, phone check-in, duplicate check-ins caught |
| [`checkpoints/3-attendee-list/`](checkpoints/3-attendee-list) | After Step 3: live attendee list |
| [`checkpoints/4-csv-export/`](checkpoints/4-csv-export) | After Step 4: CSV export. The finished app, with tests and CI |
| [`STUDENT_GUIDE.md`](STUDENT_GUIDE.md) | Step by step: prompt idea, what done looks like, common mistake |
| [`FACILITATOR_GUIDE.md`](FACILITATOR_GUIDE.md) | Minute-by-minute run of show and what to do when things break |
| [`stretch/`](stretch) | 5 stretch challenges: dark mode, event capacity, sign-in, email reminders, analytics |
| [`templates/`](templates) | Signup form, 5-question post-event survey, feedback note to the product team |

Each app folder is a standalone Next.js + TypeScript project with its own `package.json`.

## Tests and CI

The finished app has 43 tests covering check-in, **duplicate check-in**, and **CSV export**, plus event creation, the data store, and demo mode:

```bash
cd checkpoints/4-csv-export
npm install
npm test
```

GitHub Actions runs `npm ci`, the tests, `next build`, a type check, and a demo-mode build on every push and pull request.

## How it works (for the curious)

- **Next.js 16 + TypeScript**, plain CSS, no UI frameworks.
- **Data** is saved to `.data/db.json` with Node's built-in `fs`, so there's nothing to install and no native modules to compile. On Vercel it lives in `/tmp`, which is temporary: fine for a demo, not for a real event.
- **The QR code** points at the laptop's Wi-Fi address instead of `localhost`, so phones on the same network can open it. Set `PUBLIC_URL` to override.
- **The live list** polls a small JSON API every 3 seconds and never shows emails, since it ends up on a projector.

**Not for real events yet:** there's no login, so anyone with an event link can download its CSV. The [sign-in challenge](stretch/03-sign-in.md) fixes that.

## License

[MIT](LICENSE)

---

Designed for Texas A&M builder nights. Not an official SpaceXSI/Grok resource.
