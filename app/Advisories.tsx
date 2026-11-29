"use client";
import { useState } from "react";
import { advisories } from "./data";

const cats = ["All", "Drugs", "Food", "Cosmetics", "Devices"] as const;

export default function Advisories() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const items = advisories.filter((a) => cat === "All" || a.category === cat);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by category">
        {cats.map((c) => (
          <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <ul className="list" aria-live="polite">
        {items.map((a) => (
          <li key={a.id}>
            <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-PH", { dateStyle: "long" })} · {a.kind} · {a.category}</time>
            <a href="#">{a.title}</a>
          </li>
        ))}
        {items.length === 0 && <li>No items in this category.</li>}
      </ul>
    </>
  );
}
