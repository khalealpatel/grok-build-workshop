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

Point Grok Build at that folder and continue with the next step.

TODO: screenshot + exact steps from Khaleal (how to switch Grok Build to a different folder).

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

4. **Open Grok Build in the `starter` folder.**

   TODO: screenshot + exact steps from Khaleal (installing/opening Grok Build, signing in, and opening the `starter` folder).

5. **Say hi to the agent.** Try a first prompt that changes nothing risky:

   > Read AGENTS.md and lib/types.ts, then explain in 3 sentences what this app is going to be.

**Done looks like:** the browser shows the blank Aggie Check-in page, and Grok Build answered your hello prompt.

**Common mistake:** running `npm install` in the wrong folder. You'll see `npm error enoent Could not read package.json`. Run `cd starter` first (the folder that has `package.json` in it), then try again.

### Prompting tips

- **One thing at a time.** "Add a form to create an event" beats "build the whole app."
- **Say what done looks like.** "...and after I submit, take me to the event's page."
- **Paste errors exactly.** Copy the red text from the browser or terminal and say "I got this error, please fix it."
- **Ask why.** "Explain what you just changed like I've never coded" is a great prompt.
- **Undo is fine.** If a change made things worse, ask the agent to undo it, or jump to a checkpoint.

TODO: screenshot + exact steps from Khaleal (how to accept/reject or undo a change in Grok Build).

---

<!-- Steps 1-4 and deploying are added below as each checkpoint lands. -->
