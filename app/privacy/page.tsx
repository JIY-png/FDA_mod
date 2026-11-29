import { PageHead, Section } from "../PageParts";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy Policy" sub="How this website handles your personal data (Data Privacy Act of 2012, RA 10173)." />
      <Section id="privacy" title="Our commitments">
        <ul className="list">
          <li><strong>What we collect:</strong> only the details you submit in forms (name, email, comments).</li>
          <li><strong>Why:</strong> to process your request, send acknowledgments and publish anonymized consultation results.</li>
          <li><strong>Security:</strong> traffic is encrypted over HTTPS (SSL/TLS). Access is limited to authorized staff.</li>
          <li><strong>Your rights:</strong> access, correct or delete your data by writing to <a href="mailto:dpo@fda.gov.ph">dpo@fda.gov.ph</a>.</li>
          <li><strong>Prototype note:</strong> in this prototype, form data stays in your own browser and is never sent anywhere.</li>
        </ul>
      </Section>
    </>
  );
}
