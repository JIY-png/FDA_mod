"use client";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  History,
  ImagePlus,
  Lock,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";

type User = { email: string } | null;
type Receipt = { ref: string; dtn: string; email: string; service: string; subject: string; photoName?: string; createdAt: string };
type Tab = "app" | "report" | "history";

function LoginCard({ user, onAuth }: { user: User; onAuth: (u: User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json()) as { user?: User; error?: string };
      if (!res.ok) return setErr(data.error ?? "Could not sign in.");
      onAuth(data.user ?? null);
    } catch {
      setErr("Network error while signing in.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    onAuth(null);
  }

  if (user) {
    return (
      <div className="eserv-account" role="status">
        <div className="eserv-account-info">
          <span className="icon" aria-hidden="true"><CheckCircle2 size={22} /></span>
          <div>
            <strong>Signed in as {user.email}</strong>
            <p className="muted" style={{ margin: 0, fontSize: ".9rem" }}>
              Your session is active. Select a service tab below to submit an application or report.
            </p>
          </div>
        </div>
        <button className="btn secondary theme-btn" type="button" onClick={logout}>
          <LogOut size={18} aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>
    );
  }

  return (
    <div className="eserv-auth-grid">
      <div className="card eserv-card">
        <div className="service-head" style={{ marginBottom: ".25rem" }}>
          <span className="icon" aria-hidden="true"><Lock size={20} /></span>
          <h2 style={{ margin: 0, fontSize: "1.3rem", color: "var(--heading)" }}>Sign in to e-Services</h2>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>
          Enter any valid email and an 8+ character password to start your session.
        </p>

        <form className="form" style={{ maxWidth: "none" }} noValidate onSubmit={submit}>
          <div className="field">
            <label htmlFor="le">Email address</label>
            <input
              id="le"
              name="email"
              type="text"
              inputMode="email"
              autoComplete="username"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="lp">Password (min. 8 characters)</label>
            <input
              id="lp"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {err && <p role="alert" className="err">{err}</p>}
          <div className="row" style={{ alignItems: "center" }}>
            <button className="btn" type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Log in"}
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                setEmail("demo.citizen@fda.gov.ph");
                setPassword("demo12345");
                setErr("");
              }}
            >
              Fill demo account
            </button>
          </div>
        </form>
      </div>

      <aside className="card eserv-card eserv-benefits" aria-label="Portal features">
        <div className="service-head" style={{ marginBottom: ".25rem" }}>
          <span className="icon" aria-hidden="true"><ShieldCheck size={20} /></span>
          <h2 style={{ margin: 0, fontSize: "1.25rem", color: "var(--heading)" }}>What you can do here</h2>
        </div>
        <ul className="eserv-checklist">
          <li>
            <FileCheck2 size={20} aria-hidden="true" />
            <div>
              <strong>Online Applications &amp; e-Signature</strong>
              <p className="muted">Apply for License to Operate (LTO), Product Registration (CPR), or Cosmetic Notification with RA 8792 electronic signature.</p>
            </div>
          </li>
          <li>
            <AlertTriangle size={20} aria-hidden="true" />
            <div>
              <strong>eSumbong Consumer Reporting</strong>
              <p className="muted">Report unregistered, expired, counterfeit, or unsafe health products directly to the FDA.</p>
            </div>
          </li>
          <li>
            <History size={20} aria-hidden="true" />
            <div>
              <strong>Instant Tracking Numbers</strong>
              <p className="muted">Receive a server-generated Reference Number and Document Tracking Number (DTN) immediately after submission.</p>
            </div>
          </li>
        </ul>
      </aside>
    </div>
  );
}

function ServiceForm({ onDone, kind }: { onDone: (r: Receipt) => void; kind: "app" | "report" }) {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [sig, setSig] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [photo, setPhoto] = useState<{ name: string; size: string; url: string } | null>(null);
  const isApp = kind === "app";

  useEffect(() => {
    return () => {
      if (photo?.url) URL.revokeObjectURL(photo.url);
    };
  }, [photo]);

  function onPhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErr("Please choose an image file (JPG, PNG, or WebP).");
      e.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErr("Image must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    setErr("");
    if (photo?.url) URL.revokeObjectURL(photo.url);
    const kb = Math.max(1, Math.round(file.size / 1024));
    const size = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    setPhoto({ name: file.name, size, url: URL.createObjectURL(file) });
  }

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
            body: JSON.stringify({ kind, service, subject, photoName: photo?.name }),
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
        <div className="field">
          <label htmlFor="sv">Application type</label>
          <select id="sv" name="service">
            <option>License to Operate (LTO)</option>
            <option>Certificate of Product Registration (CPR)</option>
            <option>Cosmetic Product Notification (CPN)</option>
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor={`s-${kind}`}>{isApp ? "Product or establishment name" : "Product being reported"}</label>
        <input
          id={`s-${kind}`}
          name="subject"
          type="text"
          placeholder={isApp ? "e.g. HealthyLife Food Supplement" : "e.g. Unregistered Whitening Cream"}
        />
      </div>
      <div className="field">
        <label htmlFor={`d-${kind}`}>{isApp ? "Additional notes (optional)" : "Details (where bought, batch number, adverse effect)"}</label>
        <textarea id={`d-${kind}`} name="details" rows={4} />
      </div>
      <div className="field">
        <label htmlFor={`photo-${kind}`}>
          {isApp
            ? "Photo of product label, packaging, or facility (optional)"
            : "Photo of product, label, or receipt (optional)"}
        </label>
        <div className="upload-box">
          <input
            id={`photo-${kind}`}
            type="file"
            accept="image/*"
            aria-describedby={`photo-hint-${kind}`}
            onChange={onPhotoChange}
          />
          <small id={`photo-hint-${kind}`} className="muted" style={{ display: "flex", alignItems: "center", gap: ".35rem" }}>
            <ImagePlus size={16} aria-hidden="true" />
            {isApp
              ? "JPG, PNG, or WebP up to 5 MB. Attach a clear photo of your product label or establishment."
              : "JPG, PNG, or WebP up to 5 MB. Helps FDA inspectors verify the label."}
          </small>
          {photo && (
            <div className="upload-preview">
              <img src={photo.url} alt={`Preview of attached photo: ${photo.name}`} />
              <div className="upload-meta">
                <strong>{photo.name}</strong>
                <span className="muted">{photo.size}</span>
              </div>
              <button
                type="button"
                className="chip tool-chip theme-btn"
                onClick={() => {
                  URL.revokeObjectURL(photo.url);
                  setPhoto(null);
                  const input = document.getElementById(`photo-${kind}`) as HTMLInputElement | null;
                  if (input) input.value = "";
                }}
              >
                <X size={16} aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          )}
        </div>
      </div>
      {isApp && (
        <fieldset>
          <legend>Electronic Signature (RA 8792)</legend>
          <div className="field">
            <label htmlFor="sig">Type your full name to sign</label>
            <input id="sig" type="text" value={sig} onChange={(e) => setSig(e.target.value)} autoComplete="name" placeholder="e.g. Juan Dela Cruz" />
          </div>
          {sig && <p className="sig" aria-label={`Signature preview: ${sig}`}>{sig}</p>}
          <label className="inline">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            I confirm that this typed name serves as my legally binding electronic signature.
          </label>
        </fieldset>
      )}
      <Captcha onChange={setOk} />
      {err && <p role="alert" className="err">{err}</p>}
      <div>
        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Submitting…" : isApp ? "Submit application" : "Submit eSumbong report"}
        </button>
      </div>
    </form>
  );
}

export default function EServices() {
  const [user, setUser] = useState<User>(null);
  const [tab, setTab] = useState<Tab>("app");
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
    if (typeof window !== "undefined" && window.location.hash === "#esumbong") {
      setTab("report");
    }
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
      <PageHead
        title="e-Services"
        sub="One-stop portal for licensing, product registration, notifications, and eSumbong consumer reporting."
        crumb="e-Services"
      />

      <Section id="login" title={user ? "Account session" : "Sign in"}>
        <LoginCard
          user={user}
          onAuth={(u) => {
            setUser(u);
            if (u) loadHistory();
            else {
              setHistory([]);
              setReceipt(null);
            }
          }}
        />
      </Section>

      <Section id="apply" title="Online services workspace">
        <span id="esumbong" />
        {receipt ? (
          <div className="card eserv-card" role="status">
            <div className="notice ok" style={{ marginBottom: "1rem" }}>
              <strong>Request received and recorded.</strong> Save your tracking numbers below.
            </div>
            <dl className="result" style={{ marginTop: 0 }}>
              <dt>Service</dt><dd>{receipt.service}</dd>
              <dt>Subject</dt><dd>{receipt.subject}</dd>
              <dt>Reference number</dt><dd><strong>{receipt.ref}</strong></dd>
              <dt>Document Tracking Number</dt><dd><strong>{receipt.dtn}</strong></dd>
              {receipt.photoName && (<><dt>Attached photo</dt><dd>{receipt.photoName}</dd></>)}
              <dt>Acknowledgment email</dt><dd>{receipt.email}</dd>
            </dl>
            <div className="row" style={{ marginTop: "1rem" }}>
              <button className="btn" type="button" onClick={() => setReceipt(null)}>
                Submit another request
              </button>
              <button
                className="btn secondary"
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setTab("history");
                }}
              >
                View my submissions ({history.length})
              </button>
            </div>
          </div>
        ) : !user ? (
          <div className="card eserv-locked">
            <div className="service-head">
              <span className="icon" aria-hidden="true"><Lock size={20} /></span>
              <div>
                <h3 style={{ margin: 0 }}>Sign in required to file online</h3>
                <p className="muted" style={{ margin: ".2rem 0 0" }}>
                  Log in above (or click <strong>Fill demo account</strong>) to access the Online Application form, eSumbong reporting, and your submission history.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="card eserv-card">
            <div className="eserv-tabs" role="tablist" aria-label="e-Services forms">
              <button
                type="button"
                role="tab"
                id="tab-app"
                aria-selected={tab === "app"}
                aria-controls="panel-app"
                className="chip"
                onClick={() => setTab("app")}
              >
                Online Application
              </button>
              <button
                type="button"
                role="tab"
                id="tab-report"
                aria-selected={tab === "report"}
                aria-controls="panel-report"
                className="chip"
                onClick={() => setTab("report")}
              >
                eSumbong Report
              </button>
              <button
                type="button"
                role="tab"
                id="tab-history"
                aria-selected={tab === "history"}
                aria-controls="panel-history"
                className="chip"
                onClick={() => setTab("history")}
              >
                My Submissions ({history.length})
              </button>
            </div>

            {tab === "app" && (
              <div id="panel-app" role="tabpanel" aria-labelledby="tab-app">
                <h3 style={{ marginTop: 0 }}>File an LTO, CPR, or Product Notification</h3>
                <ServiceForm
                  kind="app"
                  onDone={(r) => {
                    setReceipt(r);
                    loadHistory();
                  }}
                />
              </div>
            )}

            {tab === "report" && (
              <div id="panel-report" role="tabpanel" aria-labelledby="tab-report">
                <h3 style={{ marginTop: 0 }}>eSumbong — Report an unsafe or unregistered product</h3>
                <ServiceForm
                  kind="report"
                  onDone={(r) => {
                    setReceipt(r);
                    loadHistory();
                  }}
                />
              </div>
            )}

            {tab === "history" && (
              <div id="panel-history" role="tabpanel" aria-labelledby="tab-history">
                <h3 style={{ marginTop: 0 }}>Your submitted requests</h3>
                {history.length === 0 ? (
                  <p className="muted">You haven&apos;t submitted any applications or eSumbong reports yet.</p>
                ) : (
                  <ul className="list">
                    {history.map((h) => (
                      <li key={h.ref}>
                        <strong>{h.service}: {h.subject}</strong>
                        <span>Ref: {h.ref} · {h.dtn}{h.photoName ? ` · Photo: ${h.photoName}` : ""}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </Section>

      <Section id="links" title="Related official portals">
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          <article className="card">
            <div className="service-head">
              <span className="icon" aria-hidden="true"><ExternalLink size={20} /></span>
              <h3>FDA Verification Portal</h3>
            </div>
            <p>Searchable database of registered health products and licensed establishments (also available on the Home page).</p>
            <a className="more" href="https://verification.fda.gov.ph" rel="noopener">
              Open verification.fda.gov.ph →
            </a>
          </article>
          <article className="card">
            <div className="service-head">
              <span className="icon" aria-hidden="true"><ExternalLink size={20} /></span>
              <h3>FDA eServices (Official)</h3>
            </div>
            <p>Live government transactional portal for corporate licensing and product registration applications.</p>
            <a className="more" href="https://eservices.fda.gov.ph" rel="noopener">
              Open eservices.fda.gov.ph →
            </a>
          </article>
        </div>
      </Section>
    </>
  );
}
