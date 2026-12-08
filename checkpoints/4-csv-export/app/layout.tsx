import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { isDemoMode } from "@/lib/demo-mode";
import { DemoBanner } from "./_demo/DemoBanner";

export const metadata: Metadata = {
  title: "Aggie Check-in",
  description: "Quick QR check-in for club events.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#500000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/">👍 Aggie Check-in</Link>
        </header>
        {isDemoMode() && <DemoBanner />}
        <main>{children}</main>
      </body>
    </html>
  );
}
