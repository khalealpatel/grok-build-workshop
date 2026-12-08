// The shape of the data our app saves. Read this first!

/** A club event that people check in to. */
export type ClubEvent = {
  id: string;
  name: string;
  date: string; // "2026-12-08" (from an <input type="date">)
  location: string;
  createdAt: string; // ISO timestamp
};

/** One person who checked in to one event. */
export type Attendee = {
  id: string;
  eventId: string;
  name: string;
  email: string; // always stored lowercase, so duplicates are easy to spot
  checkedInAt: string; // ISO timestamp
};

/** Everything the app saves, in one object. */
export type Database = {
  events: ClubEvent[];
  attendees: Attendee[];
};
