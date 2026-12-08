# Stretch 3: Organizer sign-in ⭐⭐⭐

**Goal:** only the organizer can see the live list and download the CSV. Attendees can still check in without an account.

**Why it matters:** right now **anyone with an event link can download everyone's names and emails.** Fix this before using the app for a real event.

## The simple version (no accounts, no API keys)

Each event gets an **organizer passcode** chosen when it's created. The organizer page and the CSV download ask for it once, then remember it in a cookie.

## Prompt idea

> Protect the organizer pages. When creating an event, ask for an organizer passcode (at least 6 characters). Store only a hash of it, using Node's built-in crypto.scrypt with a random salt; never store the passcode itself. The event page and the /api/events/[id]/attendees and /api/events/[id]/export routes should require the passcode: show a passcode form, and when it's right, set an httpOnly, secure, sameSite cookie for that event. The check-in page must stay open to everyone. Hide the list of events on the home page from people who aren't signed in. Add tests for the hashing and checking functions.

## Done looks like

- In a private window, opening an event page asks for the passcode. The wrong passcode is rejected.
- Opening `/api/events/<id>/export` directly in a private window does **not** download the CSV.
- The right passcode shows the page, and it stays unlocked after refresh.
- The check-in link still works for anyone, with no passcode.
- `.data/db.json` contains a hash and salt, never the passcode itself.

## Watch out for

- **Protect the API routes too**, not just the page. Hiding the button doesn't stop someone typing the URL.
- **Compare hashes with `crypto.timingSafeEqual`**, not `===`.
- **Cookies on localhost:** `secure` cookies need https. Ask the agent to only set `secure` in production.
- **Bigger version:** real accounts (Sign in with Google, magic links) need an auth provider and API keys. Great next project, but not needed here.
