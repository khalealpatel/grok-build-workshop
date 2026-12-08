# Stretch 2: Event capacity ⭐⭐

**Goal:** an organizer can set a max number of attendees. Once it's full, the check-in page says so and stops accepting check-ins.

**Why it's interesting:** you'll add a rule to the "brain" of the app (`lib/checkin.ts`) and protect it with tests, the way real teams do.

## Prompt idea

> Add an optional capacity to events. On the create-event form, add a "Max attendees" number field (leave blank for no limit) and save it on the event. In lib/checkin.ts, if the event is full, return a new status "full" instead of checking someone in. Someone already checked in should still see "You're already checked in," even when the event is full. Show "23 / 40 checked in" on the organizer page and "Sorry, this event is full" on the check-in page. Add tests for the new rule in tests/checkin.test.ts and make sure npm test passes.

## Done looks like

- Create an event with capacity 2. Check in two people. The third sees "Sorry, this event is full."
- One of the first two checking in again still sees "You're already checked in."
- The organizer page shows `2 / 2`.
- `npm test` passes, with new tests for the "full" case.

## Watch out for

- **Order of checks matters:** check for duplicates *before* checking capacity, or people who already checked in get told the event is full.
- **Old events:** events created before this change don't have a capacity. Make sure they still work (no limit).
- **Changing the type** in `lib/types.ts` means some old code may not compile. Run `npm run build` and fix what it reports.
