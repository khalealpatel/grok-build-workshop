// Demo mode turns this app into a safe public demo: everything is saved in the
// visitor's own browser (localStorage) and the server never saves anything.
//
// Turn it on by setting NEXT_PUBLIC_DEMO_MODE=1 before `npm run build` or
// `npm run dev`. NEXT_PUBLIC_ variables are baked into the app when it's built.

export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE === "1";
}

export const DEMO_SERVER_WRITE_ERROR =
  "This is the public demo: the server doesn't save anything. Your data stays in your browser.";
