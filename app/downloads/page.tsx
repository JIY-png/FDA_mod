"use client";
import { useMemo, useState } from "react";
import { Download, ExternalLink, FileSpreadsheet, FileText, Search } from "lucide-react";
import { PageHead, Section } from "../PageParts";

type Center = "All" | "CDRR" | "CFRR" | "CCHUHSRR" | "CDRRHR" | "General";

type Doc = {
  id: string;
  title: string;
  center: Exclude<Center, "All">;
  centerLabel: string;
  type: string;
  fmt: "PDF" | "XLSX" | "DOCX" | "PPTX";
  size: string;
  desc: string;
  officialUrl: string;
};

const docs: Doc[] = [
  // CDRR
  {
    id: "cdrr-lto",
    title: "Drug Establishment License to Operate (LTO) Application Form & Checklist",
    center: "CDRR",
    centerLabel: "CDRR — Drugs",
    type: "Application Form",
    fmt: "PDF",
    size: "420 KB",
    desc: "Documentary requirements for drug manufacturers, traders, distributors, wholesalers, and retail drugstores/pharmacies.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cdrr-iaf",
    title: "Integrated Application Form (FDA Circular No. 2014-003)",
    center: "CDRR",
    centerLabel: "CDRR — Drugs",
    type: "Spreadsheet Form",
    fmt: "XLSX",
    size: "185 KB",
    desc: "Standardized Excel workbook for Certificate of Product Registration (CPR) initial, renewal, and variation filings.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cdrr-adr",
    title: "Suspected Adverse Drug Reaction (ADR) Reporting Form",
    center: "CDRR",
    centerLabel: "CDRR — Drugs",
    type: "Reporting Form",
    fmt: "DOCX",
    size: "140 KB",
    desc: "Used by healthcare professionals and patients to report adverse reactions to medicines or vaccines.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  // CFRR
  {
    id: "cfrr-lto",
    title: "Food Establishment LTO Documentary Requirements & GMP Checklist",
    center: "CFRR",
    centerLabel: "CFRR — Food",
    type: "Checklist",
    fmt: "PDF",
    size: "390 KB",
    desc: "Step-by-step checklist for food manufacturers, repackers, traders, and distributors complying with Good Manufacturing Practices.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cfrr-cpr",
    title: "Processed Food & Food Supplement CPR Application Requirements",
    center: "CFRR",
    centerLabel: "CFRR — Food",
    type: "Guideline",
    fmt: "PDF",
    size: "510 KB",
    desc: "Requirements for low-, medium-, and high-risk pre-packaged food products, dietary supplements, and bottled water.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  // CCHUHSRR
  {
    id: "cchuhsrr-cpn",
    title: "Cosmetic Product Notification (CPN) Guidelines & Worksheet",
    center: "CCHUHSRR",
    centerLabel: "CCHUHSRR — Cosmetics & HUHS",
    type: "Worksheet",
    fmt: "XLSX",
    size: "210 KB",
    desc: "ASEAN Cosmetic Directive notification worksheet and ingredient/labeling guide for cosmetic products.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cchuhsrr-huhs",
    title: "Household/Urban Hazardous Substances (HUHS) & Urban Pesticides Checklist",
    center: "CCHUHSRR",
    centerLabel: "CCHUHSRR — Cosmetics & HUHS",
    type: "Checklist",
    fmt: "PDF",
    size: "340 KB",
    desc: "Registration requirements, Safety Data Sheet (SDS) format, and hazard labeling rules for household chemical products.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cchuhsrr-tcca",
    title: "Toys and Childcare Articles (TCCA) Safety Notification Form",
    center: "CCHUHSRR",
    centerLabel: "CCHUHSRR — Cosmetics & HUHS",
    type: "Application Form",
    fmt: "DOCX",
    size: "160 KB",
    desc: "Safety assessment and notification template for toys and childcare products sold in the Philippines.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  // CDRRHR
  {
    id: "cdrrhr-csdt",
    title: "Medical Device Registration — ASEAN CSDT Checklist",
    center: "CDRRHR",
    centerLabel: "CDRRHR — Devices & Radiation",
    type: "Checklist",
    fmt: "PDF",
    size: "480 KB",
    desc: "Common Submission Dossier Template (CSDT) checklist for Class A, B, C, and D medical devices and in-vitro diagnostics.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cdrrhr-satk",
    title: "Radiation Facility Self-Assessment Toolkit (SATK) & Annex A–E Templates",
    center: "CDRRHR",
    centerLabel: "CDRRHR — Devices & Radiation",
    type: "SATK Form",
    fmt: "XLSX",
    size: "295 KB",
    desc: "Official Self-Assessment Toolkit and Annex templates for X-ray, dental, and therapeutic radiation facilities.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "cdrrhr-pres",
    title: "Orientation Presentation: Medical Device Notification (CMDN) via eServices",
    center: "CDRRHR",
    centerLabel: "CDRRHR — Devices & Radiation",
    type: "Presentation",
    fmt: "PPTX",
    size: "1.4 MB",
    desc: "Slide deck walking applicants through online CMDN and CMDR filing on the FDA eServices Portal.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  // General
  {
    id: "gen-ra9711",
    title: "Republic Act No. 9711 — Food and Drug Administration Act of 2009 & IRR",
    center: "General",
    centerLabel: "General & Laws",
    type: "Law / IRR",
    fmt: "PDF",
    size: "680 KB",
    desc: "Full legal mandate of the FDA Philippines and its Implementing Rules and Regulations.",
    officialUrl: "https://www.fda.gov.ph/downloadables/",
  },
  {
    id: "gen-charter",
    title: "FDA Citizen's Charter Compendium (Searchable Edition)",
    center: "General",
    centerLabel: "General & Laws",
    type: "Citizen's Charter",
    fmt: "PDF",
    size: "1.1 MB",
    desc: "Complete directory of FDA frontline services, documentary requirements, fees, and processing timelines.",
    officialUrl: "https://www.fda.gov.ph/citizens-charter-2025/",
  },
];

const centers: { value: Center; label: string }[] = [
  { value: "All", label: "All Centers" },
  { value: "CDRR", label: "CDRR (Drugs)" },
  { value: "CFRR", label: "CFRR (Food)" },
  { value: "CCHUHSRR", label: "CCHUHSRR (Cosmetics & HUHS)" },
  { value: "CDRRHR", label: "CDRRHR (Devices & Radiation)" },
  { value: "General", label: "General & Laws" },
];

function makeSampleHref(d: Doc) {
  const text = [
    `FOOD AND DRUG ADMINISTRATION (FDA) PHILIPPINES`,
    `================================================`,
    `Document: ${d.title}`,
    `Center:   ${d.centerLabel}`,
    `Category: ${d.type} (${d.fmt})`,
    ``,
    `Summary:`,
    d.desc,
    ``,
    `Official source: ${d.officialUrl}`,
    `Online filing:   https://eservices.fda.gov.ph/`,
    ``,
    `(Sample reference template from the FDA Redesign Research Prototype)`,
  ].join("\n");
  return "data:text/plain;charset=utf-8," + encodeURIComponent(text);
}

export default function Downloads() {
  const [query, setQuery] = useState("");
  const [center, setCenter] = useState<Center>("All");
  const [fmt, setFmt] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((d) => {
      if (center !== "All" && d.center !== center) return false;
      if (fmt && d.fmt !== fmt) return false;
      if (q && !(d.title + " " + d.desc + " " + d.type + " " + d.centerLabel).toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, center, fmt]);

  return (
    <>
      <PageHead
        title="Downloadables"
        sub="Official FDA application forms, Self-Assessment Toolkits (SATK), checklists, laws, and guidelines organized by regulatory center."
        crumb="Downloadables"
      />

      <Section id="official-banner" title="Official FDA download directory">
        <div className="card eserv-locked">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ flex: "1 1 320px" }}>
              <h3 style={{ margin: 0 }}>Need to submit an official application?</h3>
              <p className="muted" style={{ margin: ".25rem 0 0" }}>
                Official downloadable files are maintained on the live FDA website, and most LTO/CPR filings are submitted online through the FDA eServices Portal.
              </p>
            </div>
            <div className="row">
              <a className="btn" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: ".4rem" }} href="https://www.fda.gov.ph/downloadables/" rel="noopener">
                <span>fda.gov.ph/downloadables</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a className="btn secondary" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: ".4rem" }} href="https://eservices.fda.gov.ph/" rel="noopener">
                <span>FDA eServices Portal</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="docs" title="Browse forms, checklists &amp; SATK">
        <div className="dl-controls">
          <div className="row">
            <div className="field">
              <label htmlFor="dl-q">Search downloadables</label>
              <input
                id="dl-q"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. LTO, SATK, CSDT, Cosmetic, RA 9711…"
              />
            </div>
            <div className="field" style={{ flex: "0 1 180px" }}>
              <label htmlFor="dl-fmt">File format</label>
              <select id="dl-fmt" value={fmt} onChange={(e) => setFmt(e.target.value)}>
                <option value="">All formats</option>
                <option value="PDF">PDF</option>
                <option value="XLSX">XLSX (Excel)</option>
                <option value="DOCX">DOCX (Word)</option>
                <option value="PPTX">PPTX (Slides)</option>
              </select>
            </div>
          </div>

          <div className="chips" role="group" aria-label="Filter by FDA regulatory center" style={{ marginTop: "1rem", marginBottom: 0 }}>
            {centers.map((c) => (
              <button
                key={c.value}
                type="button"
                className="chip tool-chip"
                aria-pressed={center === c.value}
                onClick={() => setCenter(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" aria-live="polite" className="muted" style={{ marginBlock: "1rem" }}>
          <Search size={16} aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: ".35rem" }} />
          Showing <strong>{filtered.length}</strong> of {docs.length} downloadable documents.
        </p>

        {filtered.length === 0 ? (
          <div className="notice">
            <strong>No documents match your filter.</strong>
            <p style={{ margin: ".35rem 0 .75rem" }}>Try clearing the search keyword or selecting “All Centers” and “All formats”.</p>
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setQuery("");
                setCenter("All");
                setFmt("");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid dl-grid">
            {filtered.map((d) => (
              <article className="card dl-card" key={d.id}>
                <div className="dl-badges">
                  <span className="badge ok">{d.center}</span>
                  <span className="badge warn">{d.fmt} · {d.size}</span>
                </div>
                <div className="service-head">
                  <span className="icon" aria-hidden="true">
                    {d.fmt === "XLSX" ? <FileSpreadsheet size={20} /> : <FileText size={20} />}
                  </span>
                  <h3>{d.title}</h3>
                </div>
                <p>{d.desc}</p>
                <div className="dl-actions">
                  <a
                    className="btn secondary theme-btn"
                    style={{ textDecoration: "none" }}
                    href={makeSampleHref(d)}
                    download={`${d.id}-reference.txt`}
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download guide<span className="sr-only">: {d.title} ({d.fmt})</span></span>
                  </a>
                  <a
                    className="more"
                    href={d.officialUrl}
                    rel="noopener"
                  >
                    Official FDA source →
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
