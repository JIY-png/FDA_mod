"use client";
import { useState } from "react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";
import { useStored } from "../useStored";

type User = { email: string } | null;
type Receipt = { ref: string; dtn: string; email: string; service: string } | null;

function Login({ user, setUser }: { user: User; setUser: (u: User) => void }) {
  const [err, setErr] = useState("");
  if (user)
    return (
      <div className="notice ok" role="status">
        Signed in as <strong>{user.email}</strong>. <button className="btn secondary" onClick={() => setUser(null)}>Log out</button>
      </div>
    );
  return (
    <form className="form" noValidate onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const email = String(f.get("email")).trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
      if (String(f.get("password")).length < 8) return setErr("Password must have at least 8 characters.");
      setErr(""); setUser({ email });
    }}>
      <p className="muted">Public user log-in. First time? Entering a new email creates your demo account.</p>
      <div className="field"><label htmlFor="le">Email</label><input id="le" name="email" type="text" inputMode="email" autoComplete="username" /></div>
      <div className="field"><label htmlFor="lp">Password (min. 8 characters)</label><input id="lp" name="password" type="password" autoComplete="current-password" /></div>
      {err && <p role="alert" className="err">{err}</p>}
      <button className="btn" type="submit">Log in</button>
    </form>
  );
}

function ApplicationForm({ user, onDone, kind }: { user: User; onDone: (r: Receipt) => void; kind: "app" | "report" }) {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [sig, setSig] = useState("");
  const [agree, setAgree] = useState(false);
  if (!user) return <p className="notice">Please log in above to use this online form.</p>;
  const isApp = kind === "app";
  return (
    <form className="form" noValidate onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      if (!String(f.get("subject")).trim()) return setErr(isApp ? "Enter the product or establishment name." : "Enter the product name.");
      if (!ok) return setErr("Please answer the human check correctly.");
      if (isApp && (sig.trim().length < 3 || !agree)) return setErr("Type your full name as e-signature and tick the agreement box.");
      setErr("");
      onDone({
        ref: (isApp ? "APP-" : "ESB-") + Date.now().toString().slice(-8),
        dtn: "DTN-" + Math.floor(1e9 + Math.random() * 9e9),
        email: user.email,
        service: String(f.get("service") ?? "eSumbong report"),
      });
    }}>
      {isApp && (
        <div className="field"><label htmlFor="sv">Service</label>
          <select id="sv" name="service"><option>License to Operate</option><option>Certificate of Product Registration</option><option>Product Notification</option></select>
        </div>
      )}
      <div className="field"><label htmlFor={`s-${kind}`}>{isApp ? "Product / establishment name" : "Product being reported"}</label><input id={`s-${kind}`} name="subject" type="text" /></div>
      <div className="field"><label htmlFor={`d-${kind}`}>{isApp ? "Notes (optional)" : "What happened? Where did you buy it?"}</label><textarea id={`d-${kind}`} name="details" rows={4} /></div>
      {isApp && (
        <fieldset>
          <legend>e-Signature</legend>
          <div className="field"><label htmlFor="sig">Type your full name to sign</label><input id="sig" type="text" value={sig} onChange={(e) => setSig(e.target.value)} autoComplete="name" /></div>
          {sig && <p className="sig" aria-label={`Signature preview: ${sig}`}>{sig}</p>}
          <label className="inline"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> I agree this typed name is my legally binding electronic signature (RA 8792).</label>
        </fieldset>
      )}
      <Captcha onChange={setOk} />
      {err && <p role="alert" className="err">{err}</p>}
      <button className="btn" type="submit">{isApp ? "Submit application" : "Send report"}</button>
    </form>
  );
}

export default function EServices() {
  const [user, setUser] = useStored<User>("user", null);
  const [receipt, setReceipt] = useState<Receipt>(null);
  return (
    <>
      <PageHead title="e-Services" sub="One-stop portal for licensing, registration, product notification and reporting." crumb="e-Services" />
      <Section id="login" title="Log in"><Login user={user} setUser={setUser} /></Section>
      {receipt ? (
        <Section id="confirm" title="Request confirmation">
          <div className="notice ok" role="status">
            <strong>Your request was received.</strong>
            <dl className="result" style={{ border: 0 }}>
              <dt>Service</dt><dd>{receipt.service}</dd>
              <dt>Reference number</dt><dd>{receipt.ref}</dd>
              <dt>Document Tracking Number</dt><dd>{receipt.dtn}</dd>
              <dt>Acknowledgment sent to</dt><dd>{receipt.email}</dd>
            </dl>
            <button className="btn secondary" onClick={() => setReceipt(null)}>Submit another request</button>
          </div>
        </Section>
      ) : (
        <>
          <Section id="apply" title="Online application form"><ApplicationForm user={user} onDone={setReceipt} kind="app" /></Section>
          <Section id="esumbong" title="eSumbong – report an unsafe product"><ApplicationForm user={user} onDone={setReceipt} kind="report" /></Section>
        </>
      )}
      <Section id="links" title="Related portals">
        <ul className="list">
          <li><a href="https://verification.fda.gov.ph" rel="noopener">FDA Verification Portal</a><span>Searchable product and establishment database (also on the Home page).</span></li>
          <li><a href="https://eservices.fda.gov.ph" rel="noopener">FDA eServices (official)</a><span>Live government portal for licensing and registration.</span></li>
        </ul>
      </Section>
    </>
  );
}
