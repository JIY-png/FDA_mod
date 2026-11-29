import Link from "next/link";
import { PageHead, Section } from "../PageParts";
import { charter } from "../content";

export const metadata = { title: "Citizen's Charter" };

const centers = [
  {
    id: "drugs",
    title: "Drugs & Medicines (CDRR)",
    desc: "Covers pharmaceutical products, over-the-counter medicines, vaccines, and drug establishments (manufacturers, distributors, drugstores).",
    req: "Valid License to Operate (LTO), Certificate of Product Registration (CPR) application, product dossier, and labeling materials.",
  },
  {
    id: "food",
    title: "Food Products (CFRR)",
    desc: "Covers processed food products, food supplements, bottled water, and food establishments.",
    req: "Food LTO, Certificate of Product Registration (CPR), nutrition facts and ingredient list, and food safety compliance.",
  },
  {
    id: "cosmetics",
    title: "Cosmetics (CCRR)",
    desc: "Covers skincare, makeup, personal care, and hair products placed on the Philippine market.",
    req: "Cosmetic LTO, Cosmetic Product Notification (CPN) through eServices, and ASEAN Cosmetic Directive-compliant labeling.",
  },
  {
    id: "devices",
    title: "Medical Devices (CDRRHR)",
    desc: "Covers medical devices, in-vitro diagnostic kits, radiation-emitting devices, and medical device establishments.",
    req: "Medical Device LTO, Certificate of Medical Device Notification (CMDN) or Registration (CMDR) based on risk class (Class A–D).",
  },
  {
    id: "household",
    title: "Household Hazardous Substances (CCHUHSRR)",
    desc: "Covers household/urban pesticides, toys, childcare articles, and toxic household/urban hazardous substances.",
    req: "Establishment LTO, Certificate of Product Registration (CPR) or Notification, Safety Data Sheet (SDS), and hazard labeling.",
  },
];

export default function Charter() {
  return (
    <>
      <PageHead title="Citizen's Charter" sub="Requirements, fees and processing times in plain language." crumb="Citizen's Charter" />
      <Section id="charter" title="Frontline services">
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Citizen's Charter table, scrollable">
          <table>
            <caption>Sample services (values are placeholders)</caption>
            <thead><tr><th scope="col">Service</th><th scope="col">Requirements</th><th scope="col">Fee</th><th scope="col">Processing time</th></tr></thead>
            <tbody>{charter.map((c) => <tr key={c.service}><th scope="row">{c.service}</th><td>{c.req}</td><td>{c.fee}</td><td>{c.time}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section id="guides" title="Service guides by product category">
        <div className="grid">
          {centers.map((c) => (
            <article className="card" id={c.id} key={c.id}>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <p><strong>Key requirements:</strong> {c.req}</p>
              <div className="row" style={{ marginTop: "auto", gap: ".5rem" }}>
                <Link className="more" href="/eservices#apply">Apply online →</Link>
                <Link className="more" href="/downloads">Forms →</Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
