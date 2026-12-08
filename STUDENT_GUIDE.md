# Student Guide: build Aggie Check-in with Grok Build

Tonight you'll build a real app without writing code by hand. You'll describe what you want to **Grok Build** (an AI coding agent), check what it made, and keep going.

**Aggie Check-in** lets a club:

1. create an event,
2. put a QR code on screen that people scan to check in on their phone,
3. watch a live list of who's here,
4. download the list as a spreadsheet (CSV).

## How each step works

Every step below has the same parts:

- **Prompt idea:** what to ask the agent. Use your own words; it's an idea, not a password.
- **Done looks like:** how to check it worked.
- **Common mistake:** what trips people up, and the fix.
- **Behind? Jump in:** each step has a finished copy in `checkpoints/`. If you fall behind, switch to it and keep going. Nobody is graded.

> **Golden rule:** after every change, look at the app in your browser. If it's broken, paste the error into Grok Build and say "fix this."

### Jumping to a checkpoint

If you get stuck, stop the app (`Ctrl + C` in the terminal), then:

```bash
cd ../checkpoints/1-event-page   # or 2-qr-checkin, 3-attendee-list, 4-csv-export
npm install
npm run dev
```

Then switch Grok Build to that folder:

1. In Grok Build's left sidebar, click the **folder-plus icon** next to **Repositories**.
2. Pick the checkpoint's folder (for example `checkpoints/1-event-page`).
3. In the **repo dropdown** above the prompt box, pick that folder.

Continue with the next step from there.

---

## Step 0: Get set up

**Goal:** the starter app runs on your laptop and Grok Build is open in the `starter` folder.

1. **Check Node.js.** Open a terminal (Mac: Terminal app, Windows: PowerShell) and run:

   ```bash
   node -v
   ```

   You need `v20.9` or newer (v22 or v24 is best). If you get "command not found" or an older version, install the **LTS** version from [nodejs.org](https://nodejs.org), then close and reopen the terminal.

2. **Get the code.** Either:
   - Download the ZIP: on the GitHub page click **Code → Download ZIP**, unzip it, or
   - `git clone https://github.com/khalealpatel/grok-build-workshop.git`

3. **Run the starter:**

   ```bash
   cd grok-build-workshop/starter
   npm install
   npm run dev
   ```

   Open http://localhost:3000. You should see "Aggie Check-in" and "Nothing here yet."

4. **Install Grok Build and open the `starter` folder.** Grok Build is a desktop app.
   1. Download it from [grok.com/product/build](https://grok.com/product/build), install it, and open it.
   2. Sign in. This happens in your web browser; come back to the app when you're done.
   3. Connect GitHub when it asks. Choose **Only select repositories**.
   4. In the left sidebar, click the **folder-plus icon** next to **Repositories** and pick the `starter` folder (inside the `grok-build-workshop` folder you downloaded).
   5. Look at the dropdowns above the prompt box. The **repo** dropdown should show `starter`. Leave the branch dropdown and the third one (it says **This Mac** on a Mac) as they are.

5. **Say hi to the agent.** Click the prompt box (it says "Plan, Build, / for skills, @ for context"). Leave the model picker next to it as it is. You won't need the buttons under the box (Plan New Idea, Multitask, Run in Cloud) for the main steps. Type a first prompt that changes nothing risky and send it:

   > Read AGENTS.md and lib/types.ts, then explain in 3 sentences what this app is going to be.

**Done looks like:** the browser shows the blank Aggie Check-in page, and Grok Build answered your hello prompt.

**Common mistake:** running `npm install` in the wrong folder. You'll see `npm error enoent Could not read package.json`. Run `cd starter` first (the folder that has `package.json` in it), then try again.

### Prompting tips

- **One thing at a time.** "Add a form to create an event" beats "build the whole app."
- **Say what done looks like.** "...and after I submit, take me to the event's page."
- **Paste errors exactly.** Copy the red text from the browser or terminal and say "I got this error, please fix it."
- **Ask why.** "Explain what you just changed like I've never coded" is a great prompt.
- **Undo is fine.** If a change made things worse, ask the agent to undo it, or jump to a checkpoint.

### When a change goes wrong

1. **Ask what changed:** "Which files did you just change, and what did you change in each?"
2. **Ask for an undo:** "Undo your last change and put those files back the way they were." Then refresh the browser and check.
3. **Still broken after two tries?** Don't keep digging. Stop the app and [jump to the checkpoint](#jumping-to-a-checkpoint) for the step you're on.

---

## Step 1: Create an event

**Goal:** an organizer fills in a form (name, date, location) and gets a page for that event.

**Prompt idea:**

> On the home page, add a form to create an event with a name, a date, and an optional location. Save it with lib/db.ts. After I submit, take me to a page for that event at /events/[id] that shows its details. Also list all events on the home page, newest first, with links to their pages.

Then try it: create an event called "Test Night" and click around.

**Done looks like:**

- The home page has a "Create an event" form.
- Submitting it takes you to `/events/` plus a short code, showing the name, date and location.
- Going back home, your event is in the list. Refresh: it's still there.
- Bonus: open `.data/db.json` in your editor and you'll see your event saved as text.

**Common mistake:** the event disappears when you refresh, or only shows in one browser. That means the agent saved it in the browser (localStorage) instead of on the server. Phones can't see your laptop's browser storage, so check-in won't work later. Tell the agent: *"Save events with updateDb from lib/db.ts, not localStorage."*

**Behind? Jump in:** [`checkpoints/1-event-page`](checkpoints/1-event-page)

---

## Step 2: QR code check-in

**Goal:** the event page shows a QR code. Scanning it opens a check-in form on your phone. Checking in twice with the same email doesn't create a duplicate.

**Prompt idea:**

> On the event page, show a big QR code that links to a check-in page at /events/[id]/checkin. Use the qrcode npm package. The link has to work from a phone on the same Wi-Fi, so don't use "localhost" in it: use this laptop's network IP address instead. The check-in page should be phone-friendly and ask for name and email. If the same email checks in twice for the same event (ignore capital letters and spaces), don't add it again: show "You're already checked in." Put the check-in rules in a plain function in lib/checkin.ts.

**Done looks like:**

- The event page shows a QR code and, under it, a link starting with `http://` and numbers like `192.168...` or `10...` (not `localhost`).
- Scanning with your phone's camera opens the check-in form. Submitting shows "You're checked in!"
- Checking in again with the same email (try it in CAPS) says "You're already checked in."
- `.data/db.json` now has an `attendees` list with one entry per person.

**Common mistake:** the phone says "can't connect" or "site can't be reached." Check, in this order:

1. **Does the link under the QR code say `localhost`?** A phone can't reach your laptop that way. Tell the agent: *"The QR link uses localhost. Use the laptop's network IP address instead."*
2. **Is your phone on the same Wi-Fi as your laptop?** Not cellular data, not a different network.
3. **Campus Wi-Fi may block phone-to-laptop connections.** That's not your fault. Click the link under the QR code (or open it in a private window) to test on your laptop, and scan for real after you deploy in Step 5. Your facilitator may have a hotspot too.
4. **Mac only:** if a popup asks to allow incoming connections for `node`, click **Allow**.

**Behind? Jump in:** [`checkpoints/2-qr-checkin`](checkpoints/2-qr-checkin)

---

## Step 3: Live attendee list

**Goal:** the organizer's event page shows who has checked in, and new names pop up by themselves without refreshing.

**Prompt idea:**

> Under the QR code on the event page, show how many people have checked in and a list of their names with the time they checked in, newest first. Make it update by itself every 3 seconds without reloading the page, using a small API route that returns the attendees as JSON. Don't show emails in the list because it will be on a projector. On the home page, show how many people checked in to each event.

**Done looks like:**

- The event page says "0 checked in" and "Nobody yet."
- Check in from your phone (or another browser tab). Within a few seconds the count goes up and the name appears, **without** you refreshing the organizer page.
- No email addresses are on screen.

**Common mistake:** the list only changes when you press refresh. The agent built a list that loads once. Tell it: *"The attendee list should update automatically every 3 seconds without a page reload."* If it then says something about `"use client"`, that's normal: auto-updating needs code that runs in the browser.

**Behind? Jump in:** [`checkpoints/3-attendee-list`](checkpoints/3-attendee-list)

---

## Step 4: Export to CSV

**Goal:** a **Download CSV** button on the event page saves a spreadsheet of everyone who checked in.

**Prompt idea:**

> Add a "Download CSV" button on the event page. It should download a file named after the event with columns Name, Email, and Checked in at, one row per attendee in check-in order. Make sure names with commas or quotes don't break the columns, and that a cell starting with = can't run as a spreadsheet formula. Put the CSV formatting in a plain function in lib/csv.ts and write a few tests for it.

**Done looks like:**

- Clicking **Download CSV** saves a file like `howdy-week-2026-12-10-attendees.csv` (it doesn't just show text in the browser).
- It opens in Excel, Numbers, or Google Sheets (File → Import) with three neat columns.
- Check in someone named `Smith, Jr.` and download again: the name is still in one cell.

**Common mistake:** the button opens a page full of comma-separated text instead of downloading a file. The server isn't telling the browser "this is a download." Tell the agent: *"The CSV opens in the browser. Send it with a Content-Disposition: attachment header so it downloads."*

**Behind? Jump in:** [`checkpoints/4-csv-export`](checkpoints/4-csv-export). This is the finished app, and it has tests: run `npm test` to see 25 green checks (needs Node 22 or newer).

---

## Step 5: Deploy to Vercel

**Goal:** your app has a real `https://` link that works on any phone, on any network.

1. **Make a free Vercel account** at [vercel.com/signup](https://vercel.com/signup) (signing up with GitHub is quickest).
2. **Stop the app** (`Ctrl + C`). Make sure you're in your app's folder, the one with `package.json` in it.
3. **Deploy:**

   ```bash
   npx vercel --prod
   ```

   The first time, it asks you to log in (a browser window opens) and a few setup questions. Press **Enter** to accept each default.
4. When it finishes, it prints a link ending in `.vercel.app`. Open it on your phone using **cellular data**, create an event, scan the QR code, and check in.

Run these commands in your own terminal (Terminal on Mac, PowerShell or Command Prompt on Windows), the same one you used for `npm run dev`.

Grok Build's home screen also offers **Deploy my prototype** ("Put it on a live link anyone can open"). Tonight we use the Vercel steps above so everyone deploys the same way and the troubleshooting below applies.

**Done looks like:** someone not on your Wi-Fi can open your `.vercel.app` link, check in, and you see their name appear.

**Common mistake:** check-ins disappear after a while on the deployed site, or a name doesn't show up right away. That's expected: Vercel only lets the app save to a temporary folder that can be wiped and isn't shared between Vercel's servers. It's fine for tonight's demo. For a real club event, ask the agent to switch `lib/db.ts` to a hosted database (and do the [sign-in challenge](stretch/03-sign-in.md) so strangers can't download your CSV).

Other things that go wrong:

- **"No framework detected" or the build fails right away:** you ran the command in the wrong folder. `cd` into the folder that has `package.json`.
- **Your phone asks you to log in to Vercel:** you opened a preview link. Use the link printed after `npx vercel --prod`.

---

## Finished early?

Pick a challenge from [`stretch/`](stretch/): dark mode, event capacity, sign-in, email reminders, or an analytics page.

