"use client";

// React glue for demo mode: reads the demo data from localStorage and
// re-renders whenever it changes, in this tab or in another tab.
// (Folders starting with _ are not pages in Next.js.)

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { DEMO_STORAGE_KEY, loadDemoDb, parseDemoDb, type DemoStorage } from "@/lib/demo-store";
import type { Database } from "@/lib/types";

const CHANGE_EVENT = "aggie-demo-change";

export function demoStorage(): DemoStorage {
  return window.localStorage;
}

/** Call after saving, so every component on this page re-reads the data. */
export function notifyDemoChange(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange); // changes made in other tabs
  window.addEventListener(CHANGE_EVENT, onChange); // changes made in this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const readRaw = () => window.localStorage.getItem(DEMO_STORAGE_KEY);
const readRawOnServer = () => undefined; // the server has no localStorage

/** The demo data, or null while the page is still loading in the browser. */
export function useDemoDb(): Database | null {
  const raw = useSyncExternalStore<string | null | undefined>(subscribe, readRaw, readRawOnServer);
  const db = useMemo(() => parseDemoDb(raw), [raw]);

  useEffect(() => {
    // First visit, or broken data: save the sample event and re-read.
    if (raw !== undefined && !db) {
      loadDemoDb(demoStorage());
      notifyDemoChange();
    }
  }, [raw, db]);

  return db;
}
