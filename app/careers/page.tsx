import { PageHead, Section } from "../PageParts";
import { jobs } from "../content";

export const metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHead title="Careers" sub="Job opportunities at the FDA." />
      <Section id="jobs" title="Open positions">
        <div className="grid">
          {jobs.map((j) => (
            <article className="card" key={j.title}>
              <h3>{j.title}</h3>
              <p>{j.loc}</p>
              <p>Deadline: <time dateTime={j.deadline}>{j.deadline}</time></p>
              <a className="more" href="mailto:hr@fda.gov.ph?subject=Application">Apply<span className="sr-only"> for {j.title}</span> by email →</a>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
