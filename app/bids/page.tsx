import { PageHead, Section } from "../PageParts";
import { bids } from "../content";

export const metadata = { title: "Bids and Awards" };

export default function Bids() {
  return (
    <>
      <PageHead title="Bids and Awards" sub="Bid announcements and purchase information." />
      <Section id="bids" title="Current procurement notices">
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Bids table, scrollable">
          <table>
            <caption>Invitations to bid, RFQs, bulletins and plans (sample)</caption>
            <thead><tr><th scope="col">Reference</th><th scope="col">Title</th><th scope="col">Type</th><th scope="col">Closing date</th></tr></thead>
            <tbody>{bids.map((b) => <tr key={b.ref}><th scope="row">{b.ref}</th><td>{b.title}</td><td>{b.kind}</td><td>{b.closes}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
