import { PageHead, Section } from "../PageParts";
import { news, events } from "../content";
import { advisories } from "../data";

export const metadata = { title: "Announcements" };

export default function Announcements() {
  return (
    <>
      <PageHead title="Announcements" sub="Latest news, press releases, events and issuances. Updated regularly." />
      <Section id="news" title="Latest news and press releases">
        <ul className="list">{news.map((n) => <li key={n.title}><time dateTime={n.date}>{n.date} · {n.kind}</time><strong>{n.title}</strong></li>)}</ul>
      </Section>
      <Section id="events" title="Events">
        <ul className="list">{events.map((n) => <li key={n.title}><time dateTime={n.date}>{n.date} · {n.kind}</time><strong>{n.title}</strong></li>)}</ul>
      </Section>
      <Section id="issuances" title="Latest issuances">
        <ul className="list">{advisories.map((a) => <li key={a.id}><time dateTime={a.date}>{a.date} · {a.kind}</time><strong>{a.title}</strong></li>)}</ul>
      </Section>
    </>
  );
}
