import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card">
      <h1>Not found</h1>
      <p className="muted">We couldn&apos;t find that page or event. Double-check the link.</p>
      <Link href="/">← Back to all events</Link>
    </div>
  );
}
