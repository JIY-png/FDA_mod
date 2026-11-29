"use client";
import { useState } from "react";
import { advisories } from "./data";
import { useLang, type Key } from "./i18n";

const cats: { value: "All" | "Drugs" | "Food" | "Cosmetics" | "Devices"; key: Key }[] = [
  { value: "All", key: "catAll" },
  { value: "Drugs", key: "catDrugs" },
  { value: "Food", key: "catFood" },
  { value: "Cosmetics", key: "catCosmetics" },
  { value: "Devices", key: "catDevices" },
];

export default function Advisories() {
  const { t } = useLang();
  const [cat, setCat] = useState<(typeof cats)[number]["value"]>("All");
  const items = advisories.filter((a) => cat === "All" || a.category === cat);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by category">
        {cats.map((c) => (
          <button key={c.value} type="button" className="chip" aria-pressed={cat === c.value} onClick={() => setCat(c.value)}>
            {t(c.key)}
          </button>
        ))}
      </div>
      <ul className="list" aria-live="polite">
        {items.map((a) => (
          <li key={a.id}>
            <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-PH", { dateStyle: "long" })} · {a.kind} · {a.category}</time>
            <a href="#">{a.title}</a>
          </li>
        ))}
        {items.length === 0 && <li>{t("noItems")}</li>}
      </ul>
    </>
  );
}
