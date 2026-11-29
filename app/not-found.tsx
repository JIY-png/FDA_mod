import Link from "next/link";
import { PageHead, Section } from "./PageParts";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" sub="The page you asked for does not exist or has moved." crumb="Not found" />
      <Section id="nf" title="Here is how to get back on track">
        <ul className="list">
          <li><Link href="/">Go to the Home page</Link></li>
          <li><Link href="/search">Search the website</Link></li>
          <li><Link href="/sitemap-page">Browse the site map</Link></li>
          <li><Link href="/contact">Contact us if a link is broken</Link></li>
        </ul>
      </Section>
    </>
  );
}
