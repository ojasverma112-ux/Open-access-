import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenAccess — useful tools, fewer paywalls",
  description: "A community-maintained directory of free and low-cost digital tools.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
