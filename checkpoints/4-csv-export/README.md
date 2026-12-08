# Aggie Check-in: checkpoint 4 (CSV export), the finished app

Finished state after **Step 4**: everything works, including **Download CSV** on the event page. This folder is the one CI tests and the one to deploy.

```bash
npm install
npm run dev     # run the app at http://localhost:3000
npm test        # run the tests (needs Node 22 or newer)
npm run build   # what Vercel runs when you deploy
```

Next: [Step 5, deploy to Vercel](../../STUDENT_GUIDE.md#step-5-deploy-to-vercel).

## What's tested

| Test file | What it checks |
| --- | --- |
| `tests/checkin.test.ts` | Check-in, input cleanup and validation, duplicate check-in (same email, any capitalization) |
| `tests/csv.test.ts` | CSV export: header, order, commas/quotes, spreadsheet formula protection, file name |
| `tests/events.test.ts` | Creating an event, date formatting |
| `tests/db.test.ts` | Check-ins saved to disk, duplicates still caught after reloading |

## Heads-up before using this for a real event

- **No login.** Anyone who has an event link can open the organizer page and download the CSV with everyone's emails. Do the [sign-in stretch challenge](../../stretch/03-sign-in.md) first.
- **Data on Vercel is temporary.** Vercel only lets the app write to `/tmp`, which can be wiped at any time and isn't shared between servers. Fine for a demo; for real events, switch `lib/db.ts` to a hosted database.
