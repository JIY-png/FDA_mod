import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "./i18n";
import Shell from "./Shell";

export const metadata: Metadata = {
  title: "FDA Philippines – Accessible Redesign Prototype",
  description: "A WCAG 2.1 AA-oriented UI/UX redesign prototype of the Philippine FDA website (non-production, research use).",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

const initPrefsScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){r.dataset.theme="dark";}else{r.dataset.theme="light";}var s=localStorage.getItem("text-size");if(s==="normal"||s==="large"||s==="xlarge"){r.dataset.textSize=s;}var l=localStorage.getItem("lang");if(l==="en"||l==="fil"){r.lang=l;}var p=localStorage.getItem("a11y-prefs");if(p){var a=JSON.parse(p);if(a.highContrast)r.dataset.contrast="high";if(a.readableSpacing)r.dataset.readable="true";if(a.highlightLinks)r.dataset.highlightLinks="true";if(a.reduceMotion)r.dataset.reduceMotion="true";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPrefsScript }} />
      </head>
      <body>
        <LangProvider>
          <Shell>{children}</Shell>
        </LangProvider>
      </body>
    </html>
  );
}
