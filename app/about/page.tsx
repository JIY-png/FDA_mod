import { PageHead, Section } from "../PageParts";
import { officials, org } from "../content";

export const metadata = { title: "About FDA" };

export default function About() {
  return (
    <>
      <PageHead title="About FDA" sub="Who we are, what we do and who leads us." />
      <Section id="agency" title="Agency">
        <div className="media-split">
          <div>
            <p>The Food and Drug Administration (FDA) of the Philippines protects public health by regulating food, drugs, cosmetics, medical devices, and household hazardous substances.</p>
            <p className="muted">Through transparent licensing, product registration, and post-market surveillance, the agency helps ensure every Filipino has access to safe, effective, and quality-assured health products.</p>
          </div>
          <figure className="feature-figure">
            <img
              src="/images/health-products.jpg"
              alt="Regulated health products arranged on a wooden table: glass medicine bottles, vitamin capsules, a cosmetic cream jar, and a digital thermometer."
              width={640}
              height={360}
              loading="lazy"
            />
            <figcaption>Examples of regulated product categories: medicines, food supplements, cosmetics, and medical devices.</figcaption>
          </figure>
        </div>
      </Section>
      <Section id="mission" title="Mission and Vision">
        <div className="grid">
          <article className="card"><h3>Mission</h3><p>To protect and promote the right to health of the Filipino people by ensuring the safety, efficacy and quality of health products.</p></article>
          <article className="card"><h3>Vision</h3><p>A world-class regulatory agency ensuring safe health products for every Filipino.</p></article>
          <article className="card"><h3>Mandate and functions</h3><p>RA 3720 as amended by RA 9711 (FDA Act of 2009) and EO 175: license establishments, register products, monitor the market.</p></article>
        </div>
      </Section>
      <Section id="structure" title="Organization structure">
        <ul className="list">{org.map((o) => <li key={o}>{o}</li>)}</ul>
      </Section>
      <Section id="officials" title="Key officials">
        <ul className="list">{officials.map((o) => <li key={o.name}><strong>{o.name}</strong><span>{o.role}</span></li>)}</ul>
        <p className="sub">Names are placeholders in this prototype.</p>
      </Section>
    </>
  );
}
