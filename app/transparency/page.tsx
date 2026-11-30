import { PageHead, Section } from "../PageParts";
import Link from "next/link";

export const metadata = { title: "Transparency Seal" };

const items = [
  ["Mission and Vision", "Published on the About FDA page.", "/about#mission"],
  ["Organizational aims and objectives", "Five-Year Development Plan (2026–2030) and strategic objectives.", "/about#agency"],
  ["Mandate and functions", "RA 3720, EO 175 and RA 9711.", "/about#mission"],
  ["Products and services", "Regulated health products and licensing/registration services.", "/citizens-charter"],
  ["Plans, programs and projects", "Annual Procurement Plan, GAA budget/targets, 5-Year Development Plan.", "/bids"],
  ["Policy and regulation releases", "FDA Circulars, Advisories, Orders and Republic Acts.", "/archives"],
  ["Major Final Outputs / PREXC (NBC 569, s. 2017)", "GAA targets, Budget and Accountability Reports.", "#prexc"],
];

export default function Transparency() {
  return (
    <>
      <PageHead title="Transparency Seal" sub="Official FDA public disclosures, mandate, budgets, and performance reports." />
      <Section id="seal" title="Disclosures">
        <div className="grid">
          {items.map(([t, d, h]) => (
            <article className="card" key={t}><h3>{t}</h3><p>{d}</p><Link className="more" href={h}>View<span className="sr-only"> {t}</span> →</Link></article>
          ))}
        </div>
      </Section>
      <Section id="prexc" title="Major Final Outputs (PREXC)">
        <table>
          <caption>Sample PREXC performance indicators, 2026</caption>
          <thead><tr><th scope="col">Output</th><th scope="col">Target</th><th scope="col">Accomplished</th></tr></thead>
          <tbody>
            <tr><th scope="row">Applications for LTO processed on time</th><td>90%</td><td>93%</td></tr>
            <tr><th scope="row">Products registered within charter time</th><td>85%</td><td>88%</td></tr>
            <tr><th scope="row">Establishments inspected</th><td>3,000</td><td>2,640</td></tr>
          </tbody>
        </table>
      </Section>
    </>
  );
}
