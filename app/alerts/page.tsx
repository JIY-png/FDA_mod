"use client";
import { useState } from "react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";

export default function Alerts() {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <>
      <PageHead title="Email alerts and RSS" sub="Get notified about public consultations and new advisories." crumb="Alerts & RSS" />
      <Section id="rss" title="RSS feed">
        <p>Subscribe in your feed reader: <a href="/rss.xml">/rss.xml</a> (Advisories, announcements and consultations).</p>
      </Section>
      <Section id="email" title="Email alerts for participation">
        <form
          className="form"
          noValidate
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const email = String(f.get("email") ?? "").trim();
            if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address, for example name@example.com.");
            if (!ok) return setErr("Please answer the human check correctly.");
            setErr("");
            setBusy(true);
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ kind: "alert", email }),
              });
              const data = (await res.json()) as { email?: string; error?: string };
              if (!res.ok) return setErr(data.error ?? "Subscription failed.");
              setDone(data.email ?? email);
            } catch {
              setErr("Network error while subscribing.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="field"><label htmlFor="ae">Email address</label><input id="ae" name="email" type="text" inputMode="email" autoComplete="email" /></div>
          <fieldset><legend>Send me alerts about</legend>
            <label className="inline"><input type="checkbox" defaultChecked /> Public consultations</label>
            <label className="inline"><input type="checkbox" defaultChecked /> Health advisories</label>
            <label className="inline"><input type="checkbox" /> Job vacancies</label>
          </fieldset>
          <Captcha onChange={setOk} />
          {err && <p role="alert" className="err">{err}</p>}
          <button className="btn" type="submit" disabled={busy}>{busy ? "Subscribing…" : "Subscribe"}</button>
        </form>
        {done && (
          <div className="notice ok" role="status" style={{ marginTop: "1rem" }}>
            <strong>Subscribed:</strong> {done}.{" "}
            <button
              type="button"
              className="link-btn"
              onClick={async () => {
                await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ kind: "unsubscribe", email: done }),
                });
                setDone("");
              }}
            >
              Unsubscribe
            </button>
          </div>
        )}
      </Section>
    </>
  );
}
