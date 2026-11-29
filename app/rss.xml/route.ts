import { advisories } from "../data";
import { news, posts } from "../content";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const base = process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000");
  const items = [
    ...advisories.map((a) => ({ t: a.title, d: a.date, l: "/#bulletin" })),
    ...news.map((a) => ({ t: a.title, d: a.date, l: "/announcements" })),
    ...posts.map((a) => ({ t: a.title, d: a.date, l: "/blog" })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>FDA Philippines (prototype)</title><link>${base}</link><description>Advisories, announcements and blog posts</description>${items
    .map((i) => `<item><title>${esc(i.t)}</title><link>${base}${i.l}</link><pubDate>${new Date(i.d).toUTCString()}</pubDate></item>`)
    .join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
