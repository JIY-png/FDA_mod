"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PageHead, Section } from "../PageParts";
import { pages, documents, archives, news, posts, bids, jobs } from "../content";
import { advisories, faqs, products } from "../data";

type Hit = { title: string; desc: string; href: string };
const index: Hit[] = [
  ...pages.map((p) => ({ title: p.title, desc: p.desc, href: p.href })),
  ...documents.map((d) => ({ title: d.title, desc: `${d.type} (${d.fmt})`, href: "/downloads" })),
  ...archives.map((a) => ({ title: a.title, desc: `Archive ${a.date}`, href: "/archives" })),
  ...news.map((a) => ({ title: a.title, desc: a.kind, href: "/announcements" })),
  ...advisories.map((a) => ({ title: a.title, desc: a.kind, href: "/#bulletin" })),
  ...posts.map((p) => ({ title: p.title, desc: "Blog", href: "/blog" })),
  ...bids.map((b) => ({ title: b.title, desc: b.kind, href: "/bids" })),
  ...jobs.map((j) => ({ title: j.title, desc: "Job vacancy", href: "/careers" })),
  ...faqs.map((f) => ({ title: f.q, desc: f.a, href: "/faqs" })),
  ...products.map((p) => ({ title: p.name, desc: `Product ${p.regNo} – ${p.status}`, href: "/#verify" })),
];

function Results() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const term = (params.get("q") ?? q).trim().toLowerCase();
  const hits = term ? index.filter((h) => (h.title + " " + h.desc).toLowerCase().includes(term)) : [];
  return (
    <>
      <form role="search" aria-label="Search results page" action="/search" className="row" style={{ marginBottom: "1rem" }}>
        <div className="field"><label htmlFor="sq">Search the site</label><input id="sq" name="q" type="text" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <button className="btn" type="submit">Search</button>
      </form>
      <p role="status" aria-live="polite">{term ? `${hits.length} result(s) for “${term}”` : "Type a keyword to search pages, documents, advisories, products and FAQs."}</p>
      <ul className="list">
        {hits.map((h, i) => <li key={i}><Link href={h.href}>{h.title}</Link><span>{h.desc}</span></li>)}
      </ul>
      {term && hits.length === 0 && <div className="notice"><strong>Nothing found.</strong><ul><li>Check spelling or try a simpler word.</li><li>Browse the <Link href="/sitemap-page">site map</Link>.</li></ul></div>}
    </>
  );
}

export default function Search() {
  return (
    <>
      <PageHead title="Search" sub="Search across the entire website." />
      <Section id="results" title="Results">
        <Suspense fallback={<p>Loading…</p>}><Results /></Suspense>
      </Section>
    </>
  );
}

