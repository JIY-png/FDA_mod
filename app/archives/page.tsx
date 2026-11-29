"use client";
import { useState } from "react";
import { PageHead, Section } from "../PageParts";
import { archives } from "../content";

export default function Archives() {
  const [q, setQ] = useState("");
  const items = archives.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Archives" sub="Searchable library of past issuances, advisories and circulars." />
      <Section id="arch" title="Past issuances">
        <div className="field" style={{ maxWidth: 480, marginBottom: "1rem" }}>
          <label htmlFor="aq">Search the archive</label>
          <input id="aq" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. circular, recall" />
        </div>
        <ul className="list" aria-live="polite">
          {items.map((a) => <li key={a.title}><time dateTime={a.date}>{a.date}</time><strong>{a.title}</strong></li>)}
          {items.length === 0 && <li>No archived items match “{q}”. Try a shorter keyword.</li>}
        </ul>
      </Section>
    </>
  );
}
