import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./advanced.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DataKnit — The backend cloud for builders",
  description: "Databases, APIs, authentication, storage and realtime infrastructure in one developer-first platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
