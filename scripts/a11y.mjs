// Usage: npm run build && npm start (other terminal), then: node scripts/a11y.mjs
import { chromium } from "playwright-core";
import fs from "node:fs";
const axe = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const base = process.env.BASE ?? "http://localhost:3000";
const routes = ["/", "/about", "/transparency", "/citizens-charter", "/announcements", "/downloads", "/archives", "/faqs", "/careers", "/bids", "/contact", "/eservices", "/participate", "/blog", "/alerts", "/privacy", "/accessibility", "/sitemap-page", "/search?q=drug", "/nope"];
const browser = await chromium.launch({ channel: "chrome" });
let total = 0;
for (const vp of [{ width: 1280, height: 800 }, { width: 360, height: 740 }]) {
  const page = await (await browser.newContext({ viewport: vp })).newPage();
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: "networkidle" });
    await page.evaluate(axe);
    const res = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] }));
    for (const v of res.violations) {
      total++;
      console.log(`[${vp.width}] ${r} ${v.impact} ${v.id}: ${v.help}\n   ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    }
  }
}
await browser.close();
console.log(total ? `\n${total} violation group(s)` : "\nNo axe violations");
