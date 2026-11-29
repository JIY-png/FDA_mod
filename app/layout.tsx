import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "./i18n";
import Shell from "./Shell";

export const metadata: Metadata = {
  title: "FDA Philippines – Accessible Redesign Prototype",
  description: "A WCAG 2.1 AA-oriented UI/UX redesign prototype of the Philippine FDA website (non-production, research use).",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
          <Shell>{children}</Shell>
        </LangProvider>
      </body>
    </html>
  );
}
