# Stretch 4: Email reminders ⭐⭐ / ⭐⭐⭐

**Goal:** help organizers reach the people who checked in, for a reminder about the next meeting or a thank-you.

## Level 1: no accounts, no API keys ⭐⭐

Use what's already on everyone's laptop: their email app and their calendar.

### Prompt idea

> On the event page, add a "Email attendees" button that opens my email app with all attendee emails in BCC (a mailto: link) and a subject like "Thanks for coming to <event name>!". Also add an "Add to calendar" link on the check-in success screen that downloads an .ics file for the event, so attendees get a reminder from their own calendar. Put the .ics generation in a plain function in lib/ with a test.

### Done looks like

- Clicking "Email attendees" opens Mail/Outlook/Gmail with everyone in **BCC** (not To: people shouldn't see each other's emails).
- The `.ics` file opens in Apple Calendar, Google Calendar, or Outlook with the right name, date, and location.

## Level 2: send real emails ⭐⭐⭐

Sending email from a server needs an email service (Resend, Postmark, SendGrid...). They have free tiers but need an **account and an API key**.

### Prompt idea

> Use Resend to email every attendee a reminder when the organizer clicks "Send reminder". Read the API key from process.env.RESEND_API_KEY in a .env.local file (already in .gitignore) and never put it in the code. Show how many emails were sent and handle errors politely. Only organizers should be able to send.

### Watch out for

- **Never commit API keys.** `.env*` files are in `.gitignore`. On Vercel, add the key under Project → Settings → Environment Variables.
- **Do [sign-in](03-sign-in.md) first.** Otherwise anyone can spam your attendees from your account.
- **Free tiers often only send to your own address** until you verify a domain. Test with your own email first.
- **Ask before emailing.** Add a "Send me event updates" checkbox on the check-in form, and only email people who ticked it.
