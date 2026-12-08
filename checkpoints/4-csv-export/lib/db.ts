// A tiny "database" that saves everything to one JSON file.
//
// Why not a real database? So nobody has to install anything tonight.
// Locally the file lives at .data/db.json (you can open it and look!).
// On Vercel the only writable folder is /tmp, which can be wiped at any
// time, so a deployed copy is fine for a demo but not for a real event.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { Database } from "./types";
import { DEMO_SERVER_WRITE_ERROR, isDemoMode } from "./demo-mode";

function dataDir(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  if (process.env.VERCEL) return "/tmp/aggie-checkin";
  return path.join(process.cwd(), ".data");
}

function dbFile(): string {
  return path.join(dataDir(), "db.json");
}

const EMPTY: Database = { events: [], attendees: [] };

/** Read the whole database. Returns an empty one if nothing is saved yet. */
export function readDb(): Database {
  try {
    const text = fs.readFileSync(dbFile(), "utf8");
    const data = JSON.parse(text) as Partial<Database>;
    return { events: data.events ?? [], attendees: data.attendees ?? [] };
  } catch {
    return structuredClone(EMPTY);
  }
}

/**
 * Change the database and save it.
 *
 *   updateDb((db) => { db.events.push(newEvent); });
 *
 * Everything here is synchronous on purpose: Node runs one piece of
 * synchronous code at a time, so two check-ins arriving at the same
 * moment can't overwrite each other.
 */
export function updateDb<T>(change: (db: Database) => T): T {
  // In demo mode the server must never save anything (see lib/demo-mode.ts).
  if (isDemoMode()) throw new Error(DEMO_SERVER_WRITE_ERROR);
  const db = readDb();
  const result = change(db);
  fs.mkdirSync(dataDir(), { recursive: true });
  // Write to a temp file, then rename: the real file is never half-written.
  const tmp = `${dbFile()}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, dbFile());
  return result;
}

/** A short random id like "k3f9a2c1". */
export function newId(): string {
  return crypto.randomBytes(4).toString("hex");
}
