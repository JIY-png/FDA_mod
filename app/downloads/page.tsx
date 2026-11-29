import { PageHead, Section } from "../PageParts";
import { documents } from "../content";

export const metadata = { title: "Downloads" };

const href = (t: string) =>
  "data:text/plain;charset=utf-8," + encodeURIComponent(`${t}\n\nPlaceholder file for the FDA redesign research prototype.`);

export default function Downloads() {
  return (
    <>
      <PageHead title="Downloads" sub="Forms, laws, checklists, guidelines and presentations in PDF, DOCX, XLSX and PPTX." />
      <Section id="docs" title="Forms and documents">
        <ul className="list">
          {documents.map((d) => (
            <li key={d.title}>
              <span>{d.type} · {d.fmt}</span>
              <a href={href(d.title)} download={d.title.replace(/[^\w]+/g, "_") + ".txt"}>{d.title}<span className="sr-only"> ({d.fmt} file, placeholder)</span></a>
            </li>
          ))}
        </ul>
        <p className="sub">Files are placeholders in this prototype.</p>
      </Section>
    </>
  );
}
