"use client";
import { useState } from "react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";

export default function Contact() {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <PageHead title="Contact Us" sub="Reach the FDA by phone, fax, email, post or the feedback form." />
      <Section id="details" title="Contact details">
        <div className="grid">
          <article className="card"><h3>Phone / Fax</h3><p>Trunkline: <a href="tel:+63288571900">(02) 8857-1900</a><br />Mobile: <a href="tel:+639171234567">0917-123-4567</a> (sample)<br />Fax: (02) 8842-5106</p></article>
          <article className="card"><h3>Email</h3><p><a href="mailto:info@fda.gov.ph">info@fda.gov.ph</a><br /><a href="mailto:cdrr@fda.gov.ph">cdrr@fda.gov.ph</a> (drugs)<br /><a href="mailto:cfrr@fda.gov.ph">cfrr@fda.gov.ph</a> (food)</p></article>
          <article className="card"><h3>Address</h3><address>Civic Drive, Filinvest Corporate City, Alabang, Muntinlupa City 1781, Philippines</address></article>
        </div>
      </Section>
      <Section id="map" title="Location map">
        {showMap ? (
          <iframe
            title="Map showing the FDA head office in Filinvest Corporate City, Alabang, Muntinlupa"
            className="map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=121.0200%2C14.4080%2C121.0480%2C14.4300&layer=mapnik&marker=14.4190%2C121.0340"
          />
        ) : (
          <button className="btn" type="button" onClick={() => setShowMap(true)}>Show map</button>
        )}
        <p><a href="https://www.openstreetmap.org/?mlat=14.4190&mlon=121.0340#map=16/14.4190/121.0340" rel="noopener">Open larger map</a></p>
      </Section>
      <Section id="feedback" title="Feedback form">
        {sent ? (
          <div className="notice ok" role="status"><strong>Thank you. Your message was received and saved.</strong><p>Reference no.: <b>{sent}</b>.</p></div>
        ) : (
          <form
            className="form"
            noValidate
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const name = String(f.get("name") ?? "").trim();
              const email = String(f.get("email") ?? "").trim();
              const message = String(f.get("msg") ?? "").trim();
              if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) return setErr("Please complete your name, a valid email and your message.");
              if (!ok) return setErr("Please answer the human check correctly.");
              setErr("");
              setBusy(true);
              try {
                const res = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ kind: "feedback", name, email, message }),
                });
                const data = (await res.json()) as { ref?: string; error?: string };
                if (!res.ok || !data.ref) return setErr(data.error ?? "Could not send feedback.");
                setSent(data.ref);
              } catch {
                setErr("Network error while sending feedback.");
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="field"><label htmlFor="n">Name</label><input id="n" name="name" type="text" autoComplete="name" /></div>
            <div className="field"><label htmlFor="e">Email</label><input id="e" name="email" type="text" inputMode="email" autoComplete="email" /></div>
            <div className="field"><label htmlFor="m">Message</label><textarea id="m" name="msg" rows={5} /></div>
            <Captcha onChange={setOk} />
            {err && <p role="alert" className="err">{err}</p>}
            <button className="btn" type="submit" disabled={busy}>{busy ? "Sending…" : "Send feedback"}</button>
          </form>
        )}
      </Section>
    </>
  );
}
