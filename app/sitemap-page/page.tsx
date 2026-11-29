import { PageHead, Section } from "../PageParts";
import { pages } from "../content";
import Link from "next/link";

export const metadata = { title: "Site Map" };

export default function SiteMap() {
  return (
    <>
      <PageHead title="Site Map" sub="Every page of this website in one list." />
      <Section id="map" title="All pages">
        <ul className="list">
          {pages.map((p) => <li key={p.href}><Link href={p.href}>{p.title}</Link><span>{p.desc}</span></li>)}
        </ul>
      </Section>
    </>
  );
}
