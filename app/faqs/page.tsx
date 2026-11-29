import { PageHead, Section } from "../PageParts";
import { faqs } from "../data";

export const metadata = { title: "FAQs" };

export default function Faqs() {
  return (
    <>
      <PageHead title="Frequently Asked Questions" sub="Step-by-step help for common tasks." crumb="FAQs" />
      <Section id="faq" title="Questions and answers">
        {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </Section>
    </>
  );
}
