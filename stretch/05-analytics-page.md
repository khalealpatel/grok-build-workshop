# Stretch 5: Analytics page ⭐⭐

**Goal:** a `/analytics` page that helps a club see what's working: which events draw people, when people arrive, and who keeps coming back.

## Prompt idea

> Add an /analytics page with: total events, total check-ins, and average check-ins per event; a bar chart of check-ins per event; a chart of check-ins in 5-minute buckets for one event I pick (to see when people arrive); and "regulars": the number of people (by email) who came to 2 or more events. Draw the charts with plain HTML/CSS or inline SVG, without a chart library. Do the counting in plain functions in lib/analytics.ts and add tests for them. Link to it from the header.

## Done looks like

- Create 3 events and check in a few people, some at more than one event. The numbers on `/analytics` match what you'd count by hand.
- The arrival-time chart shows bars at the times people actually checked in.
- `npm test` passes with new tests for the counting functions.

## Watch out for

- **Time zones:** check-in times are saved in UTC. Ask the agent to show times in the viewer's local time.
- **Privacy:** show counts, not lists of emails, on this page. If you do [sign-in](03-sign-in.md), put analytics behind it.
- **Empty state:** the page should say something friendly when there are no events yet, not crash or divide by zero.
