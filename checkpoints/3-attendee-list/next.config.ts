import type { NextConfig } from "next";
import os from "node:os";

// Phones open the app at the laptop's Wi-Fi address (like 192.168.1.23:3000).
// The Next.js dev server blocks addresses it doesn't know, so we list this
// laptop's own addresses here. You shouldn't need to touch this file.
const lanAddresses = Object.values(os.networkInterfaces())
  .flat()
  .filter((a) => a && a.family === "IPv4" && !a.internal)
  .map((a) => a!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: lanAddresses,
};

export default nextConfig;
