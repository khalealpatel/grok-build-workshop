import os from "node:os";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/** The laptop's Wi-Fi address, like 192.168.1.23 (or null if offline). */
export function lanAddress(): string | null {
  for (const addresses of Object.values(os.networkInterfaces())) {
    for (const a of addresses ?? []) {
      if (a.family === "IPv4" && !a.internal) return a.address;
    }
  }
  return null;
}

/**
 * The link the QR code points to.
 *
 * If you opened the app at http://localhost:3000, a phone can't use that
 * ("localhost" on a phone means the phone itself). So we swap in the
 * laptop's Wi-Fi address. Phone and laptop must be on the same network.
 */
export function checkInUrl(
  eventId: string,
  host: string | null,
  protocol: string | null,
): string {
  const base = process.env.PUBLIC_URL?.replace(/\/$/, "");
  if (base) return `${base}/events/${eventId}/checkin`;

  let hostname = host ?? "localhost:3000";
  const match = hostname.match(/^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/);
  const name = match?.[1] ?? hostname;
  const port = match?.[2];
  if (LOCAL_HOSTS.has(name)) {
    const lan = lanAddress();
    if (lan) hostname = port ? `${lan}:${port}` : lan;
  }
  const proto = protocol ?? (LOCAL_HOSTS.has(name) || /^\d/.test(name) ? "http" : "https");
  return `${proto}://${hostname}/events/${eventId}/checkin`;
}
