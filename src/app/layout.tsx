import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAYA | Banking Operations Hub",
  description: "Internal Banking Solutions operations workspace"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
