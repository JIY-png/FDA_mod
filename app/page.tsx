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
  const { t, lang } = useLang();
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
          <p className="sub">{t("servicesSub")}</p>
          <div className="grid">
            {services.map((s) => {
              const title = lang === "fil" ? s.filTitle : s.title;
              const text = lang === "fil" ? s.filText : s.text;
              return (
                <article className="card service" key={s.title}>
                  <div className="icon" aria-hidden="true">{(() => { const I = icons[s.icon] ?? ClipboardList; return <I size={24} strokeWidth={2} />; })()}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link className="more" href={s.href}>{t("learnMore")}<span className="sr-only"> about {title}</span> →</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="block alt" id="bulletin" aria-labelledby="adv-h">
        <div className="container">
          <h2 className="title" id="adv-h">{t("advTitle")}</h2>
          <p className="sub">{t("advSub")}</p>
          <Advisories />
        </div>
      </section>

      <section className="block" aria-labelledby="news-h">
        <div className="container">
          <h2 className="title" id="news-h">{t("newsTitle")}</h2>
          <ul className="list">
            {news.map((n) => (
              <li key={n.title}>
                <time dateTime={n.date}>{n.date} · {n.kind}</time>
                <Link href="/announcements">{n.title}</Link>
              </li>
            ))}
          </ul>
          <p><Link href="/announcements">{t("allAnnouncements")} →</Link></p>
        </div>
      </section>

      <section className="block" id="report" aria-labelledby="rep-h">
        <div className="container">
          <div className="report">
            <div>
              <h2 id="rep-h">{t("reportTitle")}</h2>
              <p>{t("reportText")}</p>
            </div>
            <Link className="btn" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }} href="/eservices#esumbong">{t("reportBtn")}</Link>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="quick-h">
        <div className="container">
          <h2 className="title" id="quick-h">{t("quickTitle")}</h2>
          <div className="grid">
            <Link className="card" href="/eservices"><h3>{t("quickEservices")}</h3><p>{t("quickEservicesDesc")}</p></Link>
            <Link className="card" href="/participate"><h3>{t("quickParticipate")}</h3><p>{t("quickParticipateDesc")}</p></Link>
            <Link className="card" href="/careers"><h3>{t("quickCareers")}</h3><p>{t("quickCareersDesc")}</p></Link>
            <Link className="card" href="/faqs"><h3>{t("quickFaqs")}</h3><p>{t("quickFaqsDesc")}</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
