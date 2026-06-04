import type { NextConfig } from "next";
import os from "os";

const devOrigins = ["localhost", "127.0.0.1","192.168.1.20", "192.168.1.8", "192.168.1.10"];
try {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        devOrigins.push(net.address);
      }
    }
  }
} catch (e) {
  console.error("Failed to detect network interfaces for allowedDevOrigins", e);
}

const nextConfig: NextConfig = {
  // @ts-ignore - To allow mobile testing on local network
  allowedDevOrigins: Array.from(new Set(devOrigins)),
};

export default nextConfig;
