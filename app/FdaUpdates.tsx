"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type UpdateItem = {
  code: string;
  date: string;
  title: string;
  summary: string;
  href: string;
};

type Column = {
  id: string;
  heading: string;
  banner: string;
  moreHref: string;
  items: UpdateItem[];
};

const columns: Column[] = [
  {
    id: "issuances",
    heading: "Latest Issuances",
    banner: "/images/banner-issuances.svg",
    moreHref: "/announcements#issuances",
    items: [
      {
        code: "FDA Circular No. 2026-007",
        date: "20 November 2026",
        title: "Guidelines on the Use of the FDA eServices Portal for Medical Device Notification (CMDN)",
        summary: "Streamlined online filing, digital tracking numbers, and updated documentary checklist for Class A devices.",
        href: "/announcements#issuances",
      },
      {
        code: "FDA Circular No. 2026-005",
        date: "28 October 2026",
        title: "Updated Guidelines on Medical Device Registration and Classification",
        summary: "Clarifies risk classification rules and renewal timelines for registered medical devices.",
        href: "/announcements#issuances",
      },
      {
        code: "FDA Circular No. 2026-003",
        date: "12 October 2026",
        title: "Revised Schedule of Fees for Health Product Registration",
        summary: "Transparent fee schedule aligned with the 2026 Citizen's Charter.",
        href: "/citizens-charter",
      },
    ],
  },
  {
    id: "drafts",
    heading: "Draft for Comments",
    banner: "/images/banner-drafts.svg",
    moreHref: "/participate#consultation",
    items: [
      {
        code: "Public Consultation",
        date: "Deadline: 20 December 2026",
        title: "Draft Circular: Updated Guidelines on Food Supplement Claims and Labeling",
        summary: "Stakeholders and consumers may submit comments or vote directly on the e-Participation page.",
        href: "/participate#consultation",
      },
      {
        code: "Public Consultation",
        date: "Deadline: 31 January 2027",
        title: "Draft Circular: Plain-Language Filipino Labeling for Cosmetic Products",
        summary: "Proposes clearer warning labels and ingredient disclosures for everyday Filipino buyers.",
        href: "/participate#consultation",
      },
    ],
  },
  {
    id: "bids",
    heading: "Bids and Awards",
    banner: "/images/banner-bids.svg",
    moreHref: "/bids",
    items: [
      {
        code: "ITB-2026-014",
        date: "Closing: 12 December 2026",
        title: "Supply and Delivery of Laboratory Reagents for Common Services Laboratory",
        summary: "Invitation to Bid for analytical testing reagents and quality assurance laboratory supplies.",
        href: "/bids",
      },
      {
        code: "RFQ-2026-088",
        date: "Closing: 5 December 2026",
        title: "Small Value Procurement: Transactional SMS Client Notification Service",
        summary: "Request for Quotation for automated application status updates via SMS.",
        href: "/bids",
      },
      {
        code: "BULL-2026-003",
        date: "Closing: 18 December 2026",
        title: "Supplemental Bid Bulletin No. 2 — IT Infrastructure Upgrade",
        summary: "Clarifications on technical specifications and bid submission schedule.",
        href: "/bids",
      },
    ],
  },
];

function UpdateColumn({ col }: { col: Column }) {
  const [idx, setIdx] = useState(0);
  const item = col.items[idx];
  const total = col.items.length;

  return (
    <article className="update-col" aria-labelledby={`col-${col.id}`}>
      <div className="update-bar">
        <h3 id={`col-${col.id}`}>{col.heading}</h3>
        <span className="update-count" aria-live="polite">
          {idx + 1} / {total}
        </span>
      </div>

      <div className="update-card">
        <div className="update-banner">
          <img src={col.banner} alt="" width={640} height={240} loading="lazy" />
          <span className="update-tag">{item.code}</span>
        </div>

        <div className="update-body">
          <time className="update-date">{item.date}</time>
          <h4>{item.title}</h4>
          <p>{item.summary}</p>
        </div>

        <div className="update-controls">
          <Link className="btn secondary update-read" href={item.href}>
            Read More<span className="sr-only">: {item.title}</span>
          </Link>
          <div className="update-arrows" role="group" aria-label={`Browse ${col.heading}`}>
            <button
              type="button"
              className="chip tool-chip"
              aria-label={`Previous ${col.heading} item`}
              onClick={() => setIdx((i) => (i - 1 + total) % total)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="chip tool-chip"
              aria-label={`Next ${col.heading} item`}
              onClick={() => setIdx((i) => (i + 1) % total)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="update-more">
        <Link href={col.moreHref}>View More {col.heading} →</Link>
      </div>
    </article>
  );
}

export default function FdaUpdates() {
  return (
    <section className="block" id="updates" aria-labelledby="updates-h">
      <div className="container">
        <h2 className="title" id="updates-h">Regulatory Updates &amp; Procurement</h2>
        <p className="sub">
          Clean, high-contrast cards with manual navigation—no overlapping poster text or auto-rotating carousels.
        </p>
        <div className="updates-grid">
          {columns.map((col) => (
            <UpdateColumn key={col.id} col={col} />
          ))}
        </div>
      </div>
    </section>
  );
}
