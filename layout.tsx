import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextGenAI — Your intelligent workspace",
  description: "A unified workspace for AI tools, creativity, automation, and productivity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}