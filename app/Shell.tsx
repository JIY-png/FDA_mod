"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang, type Key } from "./i18n";
import AccessibilityPanel from "./AccessibilityPanel";
import KeyboardShortcuts from "./KeyboardShortcuts";
import ReadAloud from "./ReadAloud";

type TextSize = "normal" | "large" | "xlarge";

const nav: { href: string; key: Key }[] = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/transparency", key: "transparency" },
  { href: "/eservices", key: "services" },
  { href: "/announcements", key: "announcements" },
  { href: "/downloads", key: "downloads" },
  { href: "/participate", key: "participate" },
  { href: "/contact", key: "contact" },
];

function PstClock() {
  const { t } = useLang();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const fmt = (o: Intl.DateTimeFormatOptions) => (now ? new Intl.DateTimeFormat("en-PH", { timeZone: "Asia/Manila", ...o }).format(now) : "…");
  return (
    <span className="pst">
      <span>{t("pst")}: </span>
      <strong>{fmt({ hour: "2-digit", minute: "2-digit", second: "2-digit" })}</strong>{" "}
      <span>{fmt({ dateStyle: "full" })}</span>
    </span>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>("normal");
  const [dark, setDark] = useState(false);

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [path]);

  useEffect(() => {
    const savedSize = localStorage.getItem("text-size") as TextSize | null;
    if (savedSize === "normal" || savedSize === "large" || savedSize === "xlarge") setTextSize(savedSize);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDark(true);
    else if (savedTheme === "light") setDark(false);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
    localStorage.setItem("text-size", textSize);
  }, [textSize]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <>
      <a className="skip" href="#main">{t("skip")}</a>
      <aside className="gov-bar" aria-label="Government notice">
        <div className="container">
          <span>Republic of the Philippines · <a href="https://www.gov.ph" rel="noopener">GOVPH</a></span>
          <PstClock />
        </div>
      </aside>
      <header className="site-header">
        <div className="container">
          <Link className="brand" href="/">
            <img className="brand-logo" src="/images/fda-logo.svg" alt="" width={112} height={48} />
            <span><strong>Food and Drug Administration</strong><span>Philippines</span></span>
          </Link>
          <div className="tools">
            <form action="/search" role="search" aria-label="Site search" className="hsearch">
              <label htmlFor="hq" className="sr-only">{t("search")}</label>
              <input id="hq" name="q" type="text" placeholder={t("search") + "…"} />
              <button className="btn" type="submit">{t("searchBtn")}</button>
            </form>
            <div className="lang" role="group" aria-label={t("language")}>
              <button type="button" className="chip" aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">English</button>
              <button type="button" className="chip" aria-pressed={lang === "fil"} onClick={() => setLang("fil")} lang="fil">Filipino</button>
            </div>
            <div className="a11y-tools">
              <div className="textsize" role="group" aria-label="Text size">
                <button type="button" className="chip tool-chip" aria-pressed={textSize === "normal"} onClick={() => setTextSize("normal")}>A<span className="sr-only"> default text size</span></button>
                <button type="button" className="chip tool-chip" aria-pressed={textSize === "large"} onClick={() => setTextSize("large")}>A+<span className="sr-only"> large text size</span></button>
                <button type="button" className="chip tool-chip" aria-pressed={textSize === "xlarge"} onClick={() => setTextSize("xlarge")}>A++<span className="sr-only"> extra large text size</span></button>
              </div>
              <button
                type="button"
                className="chip tool-chip theme-btn"
                aria-pressed={dark}
                onClick={() => setDark((d) => !d)}
              >
                {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                <span>{dark ? "Light" : "Dark"}</span>
              </button>
              <ReadAloud />
              <AccessibilityPanel onOpenShortcuts={() => setShortcutsOpen(true)} />
            </div>
          </div>
        </div>
        <div className="navbar">
          <div className="container menubtn">
            <button className="btn" aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen(!open)}>
              {open ? t("closeMenu") : t("menu")}
            </button>
          </div>
          <nav aria-label="Main" className="container" id="mainnav" data-open={open}>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>{t(n.key)}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <nav aria-label="Back to top"><a className="totop" href="#main">{t("backToTop")} ↑</a></nav>
      <KeyboardShortcuts open={shortcutsOpen} setOpen={setShortcutsOpen} />
      <footer>
        <div className="container fgrid">
          <div>
            <h2>FDA Philippines</h2>
            <address>
              Civic Drive, Filinvest Corporate City, Alabang, Muntinlupa City 1781<br />
              Trunkline: (02) 8857-1900 · Fax: (02) 8842-5106<br />
              <a href="mailto:info@fda.gov.ph">info@fda.gov.ph</a>
            </address>
            <p>
              Follow us:{" "}
              <a href="https://www.facebook.com/FDAPhilippines" rel="noopener">Facebook</a> ·{" "}
              <a href="https://x.com/FDAPhilippines" rel="noopener">X</a> ·{" "}
              <a href="https://www.youtube.com/" rel="noopener">YouTube</a>
            </p>
          </div>
          <div>
            <h2>{t("quickLinks")}</h2>
            <ul>
              <li><Link href="/sitemap-page">Site Map</Link></li>
              <li><Link href="/accessibility">Accessibility Statement</Link></li>
              <li><Link href="/citizens-charter">Citizen&apos;s Charter</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/bids">Bids and Awards</Link></li>
              <li><Link href="/archives">Archives</Link></li>
              <li><Link href="/alerts">Email alerts &amp; RSS</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h2>{t("govLinks")}</h2>
            <ul>
              <li><a href="https://www.gov.ph" rel="noopener">GOVPH</a></li>
              <li><a href="https://doh.gov.ph" rel="noopener">Department of Health</a></li>
              <li><a href="https://dict.gov.ph" rel="noopener">DICT</a></li>
              <li><a href="https://www.dost.gov.ph" rel="noopener">DOST</a></li>
              <li><a href="https://arta.gov.ph" rel="noopener">ARTA</a></li>
              <li><a href="https://www.egov.ph" rel="noopener">eGovPH</a></li>
              <li><a href="https://www.who.int" rel="noopener">WHO (international)</a></li>
            </ul>
          </div>
        </div>
        <div className="container fnote">
          <p>
            Research prototype for “Web Accessibility Audit and Heuristic Evaluation of the Official Philippine FDA Website”,
            Davao del Norte State College. Not affiliated with or deployed on www.fda.gov.ph. Sample data only. Served over HTTPS (SSL/TLS) when deployed.
            Logo:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Food_and_Drug_Administration_(FDA)_Philippines.svg" rel="noopener">
              Food and Drug Administration (Philippines)
            </a>
            , Public domain, via Wikimedia Commons.
          </p>
        </div>
      </footer>
    </>
  );
}



