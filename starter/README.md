# Aggie Check-in: starter (checkpoint 0)

This is where you start. It runs, and the home page is blank on purpose.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Then follow [Step 1 in the Student Guide](../STUDENT_GUIDE.md#step-1-create-an-event).

What's already here:

| File | What it does |
| --- | --- |
| `app/page.tsx` | The home page (blank for now) |
| `app/layout.tsx` | The maroon header that's on every page |
| `app/globals.css` | Styles you (and the agent) can reuse: `card`, `button`, `message-success`... |
| `lib/types.ts` | The shape of an event and an attendee |
| `lib/db.ts` | Saves everything to `.data/db.json`. No database to install |
| `AGENTS.md` | Notes the coding agent reads, so it keeps things simple |
| `next.config.ts` | Lets phones on the same Wi-Fi open the app. Leave it alone |
