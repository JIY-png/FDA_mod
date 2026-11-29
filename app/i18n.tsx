"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "fil";

const dict = {
  en: {
    home: "Home", about: "About FDA", transparency: "Transparency", services: "e-Services",
    announcements: "Announcements", downloads: "Downloads", participate: "Participate", contact: "Contact Us",
    search: "Search the site", searchBtn: "Search", language: "Language",
    heroTitle: "Is your medicine, food or cosmetic safe?",
    heroText: "Verify registered health products, read public health advisories and access FDA services — all in one clear place.",
    servicesTitle: "Services", advTitle: "Latest advisories and issuances",
    pst: "Philippine Standard Time", skip: "Skip to main content",
  },
  fil: {
    home: "Tahanan", about: "Tungkol sa FDA", transparency: "Transparency", services: "e-Serbisyo",
    announcements: "Mga Anunsyo", downloads: "Mga Download", participate: "Makilahok", contact: "Makipag-ugnayan",
    search: "Maghanap sa site", searchBtn: "Hanapin", language: "Wika",
    heroTitle: "Ligtas ba ang iyong gamot, pagkain o kosmetiko?",
    heroText: "Tiyakin ang mga rehistradong produktong pangkalusugan, basahin ang mga abisong pangkalusugan at gamitin ang mga serbisyo ng FDA — sa iisang malinaw na lugar.",
    servicesTitle: "Mga Serbisyo", advTitle: "Mga pinakabagong abiso at isyu",
    pst: "Pamantayang Oras ng Pilipinas", skip: "Lumaktaw sa pangunahing nilalaman",
  },
} as const;

export type Key = keyof (typeof dict)["en"];
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict.en[k],
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "en" || saved === "fil") setLangState(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "fil" ? "fil" : "en"; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
