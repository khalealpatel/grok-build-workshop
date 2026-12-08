import Link from "next/link";

export function NotInThisBrowser() {
  return (
    <div className="card">
      <h1>Event not found in this browser</h1>
      <p className="muted">
        In the demo, events only exist in the browser that created them. To try check-in, open the
        link on the same device, for example in a new tab.
      </p>
      <Link href="/">← Back to all events</Link>
    </div>
  );
}
