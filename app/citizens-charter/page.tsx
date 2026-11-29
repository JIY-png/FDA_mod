import { PageHead, Section } from "../PageParts";
import { charter } from "../content";

export const metadata = { title: "Citizen's Charter" };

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
    </>
  );
}
