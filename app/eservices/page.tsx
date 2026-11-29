"use client";
import { useEffect, useState } from "react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";

type User = { email: string } | null;
type Receipt = { ref: string; dtn: string; email: string; service: string; subject: string; createdAt: string };

function Login({ user, onAuth }: { user: User; onAuth: (u: User) => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    onAuth(null);
  }

  if (user)
    return (
      <div className="notice ok" role="status">
        Signed in as <strong>{user.email}</strong>.{" "}
        <button className="btn secondary" type="button" onClick={logout}>Log out</button>
      </div>
    );

  return (
    <form
      className="form"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const email = String(f.get("email") ?? "").trim();
        const password = String(f.get("password") ?? "");
        setBusy(true);
        setErr("");
        try {
          const res = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const data = (await res.json()) as { user?: User; error?: string };
          if (!res.ok) return setErr(data.error ?? "Could not sign in.");
          onAuth(data.user ?? null);
        } catch {
          setErr("Network error while signing in.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="muted">Public user log-in (server cookie session). First time? Entering a valid email and 8+ character password creates your session.</p>
      <div className="field"><label htmlFor="le">Email</label><input id="le" name="email" type="text" inputMode="email" autoComplete="username" /></div>
      <div className="field"><label htmlFor="lp">Password (min. 8 characters)</label><input id="lp" name="password" type="password" autoComplete="current-password" /></div>
      {err && <p role="alert" className="err">{err}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Signing in…" : "Log in"}</button>
    </form>
  );
}

function ApplicationForm({ user, onDone, kind }: { user: User; onDone: (r: Receipt) => void; kind: "app" | "report" }) {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [sig, setSig] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!user) return <p className="notice">Please log in above to use this online form.</p>;
  const isApp = kind === "app";

  return (
    <form
      className="form"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = String(f.get("subject") ?? "").trim();
        const service = String(f.get("service") ?? "eSumbong report");
        if (!subject) return setErr(isApp ? "Enter the product or establishment name." : "Enter the product name.");
        if (!ok) return setErr("Please answer the human check correctly.");
        if (isApp && (sig.trim().length < 3 || !agree)) return setErr("Type your full name as e-signature and tick the agreement box.");
        setErr("");
        setBusy(true);
        try {
          const res = await fetch("/api/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ kind, service, subject }),
          });
          const data = (await res.json()) as { submission?: Receipt; error?: string };
          if (!res.ok || !data.submission) return setErr(data.error ?? "Submission failed.");
          onDone(data.submission);
        } catch {
          setErr("Network error while submitting.");
        } finally {
          setBusy(false);
        }
      }}
    >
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
      <button className="btn" type="submit" disabled={busy}>{busy ? "Submitting…" : isApp ? "Submit application" : "Send report"}</button>
    </form>
  );
}

export default function EServices() {
  const [user, setUser] = useState<User>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [history, setHistory] = useState<Receipt[]>([]);

  async function loadHistory() {
    const res = await fetch("/api/submissions");
    if (res.ok) {
      const data = (await res.json()) as { items: Receipt[] };
      setHistory(data.items);
    }
  }

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((d: { user: User }) => {
        setUser(d.user);
        if (d.user) loadHistory();
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHead title="e-Services" sub="One-stop portal for licensing, registration, product notification and reporting." crumb="e-Services" />
      <Section id="login" title="Log in">
        <Login
          user={user}
          onAuth={(u) => {
            setUser(u);
            if (u) loadHistory();
            else setHistory([]);
          }}
        />
      </Section>
      {receipt ? (
        <Section id="confirm" title="Request confirmation">
          <div className="notice ok" role="status">
            <strong>Your request was received and recorded by the server.</strong>
            <dl className="result" style={{ border: 0 }}>
              <dt>Service</dt><dd>{receipt.service}</dd>
              <dt>Subject</dt><dd>{receipt.subject}</dd>
              <dt>Reference number</dt><dd>{receipt.ref}</dd>
              <dt>Document Tracking Number</dt><dd>{receipt.dtn}</dd>
              <dt>Acknowledgment sent to</dt><dd>{receipt.email}</dd>
            </dl>
            <button className="btn secondary" onClick={() => setReceipt(null)}>Submit another request</button>
          </div>
        </Section>
      ) : (
        <>
          <Section id="apply" title="Online application form">
            <ApplicationForm
              user={user}
              onDone={(r) => {
                setReceipt(r);
                loadHistory();
              }}
              kind="app"
            />
          </Section>
          <Section id="esumbong" title="eSumbong – report an unsafe product">
            <ApplicationForm
              user={user}
              onDone={(r) => {
                setReceipt(r);
                loadHistory();
              }}
              kind="report"
            />
          </Section>
        </>
      )}
      {user && history.length > 0 && (
        <Section id="history" title="Your submitted requests">
          <ul className="list">
            {history.map((h) => (
              <li key={h.ref}>
                <strong>{h.service}: {h.subject}</strong>
                <span>Ref: {h.ref} · {h.dtn}</span>
              </li>
            ))}
          </ul>
        </Section>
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
