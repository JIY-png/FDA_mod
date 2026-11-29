"use client";
import Link from "next/link";
import VerifyPortal from "./VerifyPortal";
import Advisories from "./Advisories";
import { services } from "./data";
import { news } from "./content";
import { useLang } from "./i18n";
import { ClipboardList, FlaskConical, Pill, SprayCan, Stethoscope, Utensils, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = { Pill, Utensils, SprayCan, Stethoscope, FlaskConical, ClipboardList };

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <section className="hero" id="verify" aria-labelledby="hero-h">
        <div className="container">
          <h1 id="hero-h">{t("heroTitle")}</h1>
          <p>{t("heroText")}</p>
          <VerifyPortal />
        </div>
      </section>

      <section className="block" id="services" aria-labelledby="services-h">
        <div className="container">
          <h2 className="title" id="services-h">{t("servicesTitle")}</h2>
          <p className="sub">Find the right service. Every label is real text, readable by screen readers.</p>
          <div className="grid">
            {services.map((s) => (
              <article className="card service" key={s.title}>
                <div className="icon" aria-hidden="true">{(() => { const I = icons[s.icon] ?? ClipboardList; return <I size={24} strokeWidth={2} />; })()}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Link className="more" href="/citizens-charter">Learn more<span className="sr-only"> about {s.title}</span> →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block alt" id="bulletin" aria-labelledby="adv-h">
        <div className="container">
          <h2 className="title" id="adv-h">{t("advTitle")}</h2>
          <p className="sub">Bulletin board: public notices, advisories and health warnings. Filter by category.</p>
          <Advisories />
        </div>
      </section>

      <section className="block" aria-labelledby="news-h">
        <div className="container">
          <h2 className="title" id="news-h">News and announcements</h2>
          <ul className="list">
            {news.map((n) => (
              <li key={n.title}>
                <time dateTime={n.date}>{n.date} · {n.kind}</time>
                <Link href="/announcements">{n.title}</Link>
              </li>
            ))}
          </ul>
          <p><Link href="/announcements">All announcements →</Link></p>
        </div>
      </section>

      <section className="block" id="report" aria-labelledby="rep-h">
        <div className="container">
          <div className="report">
            <div>
              <h2 id="rep-h">See something unsafe?</h2>
              <p>Report unregistered, counterfeit or harmful products through eSumbong.</p>
            </div>
            <Link className="btn" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }} href="/eservices#esumbong">Report a product</Link>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="quick-h">
        <div className="container">
          <h2 className="title" id="quick-h">Quick access</h2>
          <div className="grid">
            <Link className="card" href="/eservices"><h3>e-Services portal</h3><p>One-stop portal: login and online applications.</p></Link>
            <Link className="card" href="/participate"><h3>Participate</h3><p>Consultations, forum, polls, survey, chat and webcasts.</p></Link>
            <Link className="card" href="/careers"><h3>Careers</h3><p>Current job vacancies.</p></Link>
            <Link className="card" href="/faqs"><h3>FAQs &amp; Help</h3><p>Step-by-step answers to common tasks.</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
