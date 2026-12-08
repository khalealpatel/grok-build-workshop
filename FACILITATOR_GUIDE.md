# Facilitator Guide: Grok Build Night

How to run the 90-minute **Aggie Check-in** build night. The audience is mostly non-CS students who have never built an app, so the goal is a working app that every person deployed themselves. Clean code is not the goal.

- Students follow [STUDENT_GUIDE.md](STUDENT_GUIDE.md).
- Anyone who falls behind jumps to the next folder in [`checkpoints/`](checkpoints/). Say this out loud often. It's the most important rule of the night.

---

## Roles

| Role | How many | Job |
| --- | --- | --- |
| Lead facilitator | 1 | Runs the clock, presents from the front, calls each "checkpoint jump" |
| Co-host org reps | 1 per org | Welcome, intro their org, run sign-in and the demo round |
| Helpers / mentors | 1 per 8 students | Walk the room, fix installs, never take over the keyboard for more than 30 seconds |
| Timekeeper | 1 (can be a helper) | Holds up 5-minute and 1-minute cards during demos |

**Event details (fill in per event):**

| | |
| --- | --- |
| Date and time | [fill in per event: date, start and end time] |
| Room | [fill in per event: building and room number] |
| Co-host orgs | [fill in per event: org names] |
| Lead facilitator | [fill in per event: name] |
| Co-host reps | [fill in per event: one name per org] |
| Helpers | [fill in per event: names] |
| Timekeeper | [fill in per event: name] |
| Food | [fill in per event: what, who orders it, delivery time] |
| Grok Build access for students | [fill in per event: how students get access and any credits] |

---

## Before the night

### One week out

- [ ] Send the [signup form](templates/signup-form.md). It asks for laptop OS and whether Node is installed, so you know who needs help.
- [ ] Confirm how students get Grok Build access: [fill in per event: accounts, invites or credits]. Everyone installs the Grok Build desktop app from grok.com/product/build (see the [pre-event email](#two-days-out-pre-event-email)).
- [ ] Have a helper with a Windows laptop do Step 0 of the Student Guide. The Grok Build steps in the guides were written from a walkthrough on a Mac.
- [ ] Book a room with power at every table and a projector. Ask the venue whether the guest Wi-Fi allows device-to-device connections (it often doesn't; see [Wi-Fi](#when-wi-fi-fails)).
- [ ] Recruit helpers. One per 8 students. Each helper does the whole Student Guide on their own laptop before the night.

### Two days out: pre-event email

Send this to everyone who signed up:

> Howdy! Before Grok Build Night, please take 10 minutes to:
> 1. Install Node.js LTS from nodejs.org (any version 20.9 or newer).
> 2. Download the workshop ZIP: github.com/khalealpatel/grok-build-workshop → Code → Download ZIP. Unzip it somewhere easy like Desktop or Documents (Windows: not inside OneDrive).
> 3. In a terminal: `cd` into the `starter` folder, run `npm install`, then `npm run dev`, and open http://localhost:3000.
> 4. Set up Grok Build: download the desktop app from grok.com/product/build, open it, and sign in (it opens your browser). Connect GitHub when asked and choose "Only select repositories". Then click the folder-plus icon next to "Repositories" in the left sidebar and pick the `starter` folder. [fill in per event: how to get access or credits]
>
> Stuck? Come 20 minutes early and we'll fix it with you. Bring your laptop charger.

### Day of: prep the backups (see [When Wi-Fi fails](#when-wi-fi-fails))

- [ ] USB drives with the repo ZIP, the Node.js LTS installers (Mac `.pkg`, Windows `.msi`), and **pre-installed** copies of `starter/` and `checkpoints/4-csv-export/` per platform (`node_modules` is platform-specific: make one on a Mac (Apple silicon) and one on Windows x64).
- [ ] Phone hotspot (charged) for the demo laptop.
- [ ] **Test a deployed `.vercel.app` link in the actual room, on the campus Wi-Fi**, on both a laptop and a phone. If it fails with a certificate error, plan for the [hotspot fallback](#vercelapp-links-fail-with-a-certificate-error-on-campus-wi-fi) for the opening demo, deploy testing, and the demo round.
- [ ] Your own laptop: all five folders installed (`npm install` in each), and `checkpoints/4-csv-export` deployed to Vercel, so the opening demo works with zero Wi-Fi.

---

## Room setup (T-60 to T-0)

- **Projector:** your laptop with the deployed finished app on screen. Create an event called "Grok Build Night" so students can scan in as they arrive. It's the attendance list for the night and a live preview of what they'll build.
- **Second screen or slide:** Wi-Fi name and password, repo URL, and "Behind? Jump to checkpoints/N."
- **Tables:** pairs or groups of 3, with power strips. Mix people who've coded with people who haven't; pairs where one person has done setup are a great fallback.
- **Stuck signal:** a red and a green sticky note (or cup) per seat. Red on the laptop lid = "I need a helper." Helpers sweep for red.
- **Help desk table** near the door, staffed from T-30 for install problems.
- **Survey QR code** printed for the exit ([post-event survey](templates/post-event-survey.md)).

---

## Run of show (90 minutes)

Times are minutes from the start. The checkpoint jumps are firm: say them out loud, even if most of the room isn't done. People who are behind should jump.

| Time | Block | What happens | Who |
| --- | --- | --- | --- |
| **0:00–0:03** | Welcome | Howdy, co-host orgs (30 seconds each), housekeeping: Wi-Fi, bathrooms, red/green notes | Co-host reps |
| **0:03–0:06** | The demo | On the projector: create an event, everyone scans the QR code, the live list fills up, download the CSV. "In 75 minutes you'll have built this and put it on the internet." | Lead |
| **0:06–0:08** | How tonight works | Prompt → check → fix. Show one prompt live. The jump rule: "Behind is normal. Jump to the next checkpoint and keep going." | Lead |
| **0:08–0:18** | **Step 0: Setup** | Node check, `npm install`, `npm run dev`, open Grok Build in `starter`, say hi to the agent. Helpers sweep for red notes. Anyone not running by 0:15 goes to the help desk or pairs up. | Everyone |
| **0:18** | Check-in | "Hands up if you see the blank Aggie Check-in page." Not running? Pair with a neighbor now. | Lead |
| **0:18–0:32** | **Step 1: Create an event** | Show the prompt idea on screen. Students prompt, test, fix. At 0:28, announce "4 minutes." | Everyone |
| **0:32** | **Jump call 1** | "Not done? Stop the app and open `checkpoints/1-event-page`." Show the three commands on screen. | Lead |
| **0:32–0:50** | **Step 2: QR check-in** | The hardest step. At 0:40 demo the phone test live, and say out loud that campus Wi-Fi may block phones: testing with the link in a second tab counts. | Everyone |
| **0:50** | **Jump call 2** | "Open `checkpoints/2-qr-checkin`." | Lead |
| **0:50–0:51** | Stretch break | Stand up, water | — |
| **0:51–1:02** | **Step 3: Live list** | Have neighbors check in to each other's events (via the link). | Everyone |
| **1:02** | **Jump call 3** | "Open `checkpoints/3-attendee-list`." | Lead |
| **1:02–1:10** | **Step 4: CSV export** | Quick win. Show the downloaded file opening in Sheets/Excel. Mention `npm test` in checkpoint 4 for the curious. | Everyone |
| **1:10** | **Jump call 4** | "Open `checkpoints/4-csv-export`. Everyone deploys from here or from their own app." | Lead |
| **1:10–1:17** | **Step 5: Deploy** | `npx vercel --prod`. Helpers focus on Vercel sign-up and login. Ask people to paste their `.vercel.app` link into the demo sign-up (see below). | Everyone |
| **1:17–1:27** | **Demo round** | See [Demo round](#running-the-demo-round). | Co-host reps |
| **1:27–1:30** | Wrap | Survey QR, group photo, next events from each co-host org, thank helpers. | Lead |

**If you're running late:** cut the stretch break, then shorten Step 4 (everyone can jump to checkpoint 4). Never cut deploy or demos. They're what people remember.

**If you're running early:** point people to [`stretch/`](stretch/) and keep the demo round to 10 minutes anyway.

---

## When Wi-Fi fails

Plan for it. Wi-Fi is the most likely thing to go wrong.

### Installs fail or crawl (`npm install` hangs)

1. **Stagger it.** Don't have 60 people run `npm install` at the same second. Start the setup step table by table, or rely on the pre-event email.
2. **USB fallback.** Hand out the drive. Students copy the pre-installed folder **for their OS**, then run `npm run dev` with no install at all.
3. **Pair up.** Two people, one working laptop. Pair programming with an AI agent works well: one prompts, one checks.
4. **Retry quietly:** `npm install --prefer-offline` reuses anything already downloaded.

### Grok Build can't connect

The agent needs internet. If the venue Wi-Fi is down for everyone:

- Switch the demo laptop to your phone hotspot. Keep building on the projector as a group: the room calls out the prompts, you type them.
- Students can still explore the checkpoints: run `checkpoints/4-csv-export` locally and read the code, using the file table in [`starter/README.md`](starter/README.md) as a map.

If only some people can't reach the agent:

1. **Check the laptop is online:** open any website. If that fails, it's the Wi-Fi, not the agent: reconnect, or try a helper's hotspot.
2. **Restart the app:** quit Grok Build completely, reopen it, and try the prompt again.
3. **Still stuck after 2 minutes:** pair them with a neighbor so they keep building. Don't spend the step debugging their connection.

### Phones can't open the check-in link (but the laptop can)

This is **client isolation**: campus and venue Wi-Fi often block devices from talking to each other. It's not the student's fault, and Step 2 still counts as done.

- Test by clicking the link under the QR code (a second tab or a private window acts as "the phone").
- Real phone scanning happens after deploy (Step 5), over the internet.
- If you want phones to work locally anyway: put the laptop **and** the phone on the same phone hotspot, restart `npm run dev`, and reload the event page so the QR code picks up the new address.

### `.vercel.app` links fail with a certificate error on campus Wi-Fi

On Texas A&M campus Wi-Fi, `*.vercel.app` links can be intercepted by Cisco Umbrella (the campus network filter). The page then fails with a certificate or "your connection is not private" error. The app is fine; the network is getting in the way. Don't click through the warning.

- **Test before the event:** open a deployed link in the actual room, on the campus Wi-Fi, before doors open. It's on the Day of checklist above.
- **Fallback:** open the deployed link on **cellular data** or a **phone hotspot**.
  - **Phones** (scanning the QR code): turn Wi-Fi off and use cellular.
  - **Laptops** (testing a deploy in Step 5): join a phone hotspot just long enough to open the link.
  - **Projector laptop:** if the room test failed, put it on your hotspot before the opening demo and the demo round, and keep it there.
- **Tell helpers:** if a student's freshly deployed link shows a certificate error on campus Wi-Fi, their deploy probably worked. Check it on cellular before debugging anything.

### Common install problems

| Symptom | Fix |
| --- | --- |
| `node: command not found` / `'node' is not recognized` | Install Node LTS, then **close and reopen** the terminal |
| `node -v` shows v18 or older | Install the current LTS from nodejs.org |
| `Could not read package.json` | Wrong folder. `cd starter` (or the checkpoint folder) first |
| Windows: `running scripts is disabled on this system` (PowerShell) | Use Command Prompt instead, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once |
| Windows: install is extremely slow or fails with `EPERM` | Folder is inside OneDrive. Move the project to `C:\code` and retry |
| `Port 3000 is in use` | Next.js picks 3001 automatically. Use the URL it prints |
| `EACCES` / permission errors on Mac | Don't use `sudo`. Reinstall Node from nodejs.org (the `.pkg`), then retry |
| Mac popup: "accept incoming network connections" for `node` | Click **Allow** (needed for phones to reach the laptop) |
| `npm warn` messages during install | Usually harmless. Only red `npm error` lines matter |
| Page shows an error after the agent's change | Copy the error text into Grok Build: "I got this error, please fix it." Still stuck after 2 tries? Jump to the checkpoint |

---

## Running the demo round

Ten minutes, 4–6 demos of about 90 seconds each. The goal is to celebrate, not judge.

**Setup (during deploy, 1:10):**

- Put up a short form or shared doc: "Want to demo? Paste your `.vercel.app` link." Take the first 6, favoring people who've never coded and a mix of co-host orgs.
- Demos run from **your** laptop on the projector by opening their link, so nobody swaps HDMI cables. If the room test showed [certificate errors on campus Wi-Fi](#vercelapp-links-fail-with-a-certificate-error-on-campus-wi-fi), put that laptop on your hotspot first, and tell the room to scan with Wi-Fi off.

**Each demo (90 seconds):**

1. The student says their name, major, and one thing they changed or added (a stretch challenge, their own styling, a bug they fixed).
2. They create an event on the projector. **The whole room scans the QR code and checks in.** The live count climbing is the applause.
3. One question from the audience, if there's time.

**Then:**

- Optional prizes by co-host orgs: "Best first app," "Most creative change," "Best bug story."
- Last 3 minutes: survey QR on screen, group photo, next events.

**If a deployed link breaks:** don't debug on stage. Open your own deployed copy and let them narrate what they built. Remind them check-ins on Vercel are temporary (see the Student Guide, Step 5).

---

## After the night

- [ ] Send the [post-event survey](templates/post-event-survey.md) within 24 hours if people didn't fill it out at the door.
- [ ] Fill in the [feedback note to the product team](templates/product-feedback-note.md) while it's fresh: where students got stuck, what they loved, what broke.
- [ ] Share the repo link and the [stretch challenges](stretch/) in the co-host orgs' group chats.
- [ ] Remind students that the app has **no login**: don't use a deployed copy for a real event with real emails until they've done the [sign-in challenge](stretch/03-sign-in.md).
