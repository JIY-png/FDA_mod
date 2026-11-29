"use client";
import { useState } from "react";
import { PageHead, Section } from "../PageParts";
import Captcha from "../Captcha";
import { useStored } from "../useStored";

export default function Alerts() {
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const [subs, setSubs] = useStored<string[]>("alerts", []);
  const [done, setDone] = useState("");
  return (
    <>
      <PageHead title="Email alerts and RSS" sub="Get notified about public consultations and new advisories." crumb="Alerts & RSS" />
      <Section id="rss" title="RSS feed">
        <p>Subscribe in your feed reader: <a href="/rss.xml">/rss.xml</a> (Advisories, announcements and consultations).</p>
      </Section>
      <Section id="email" title="Email alerts for participation">
        <form className="form" noValidate onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const email = String(f.get("email")).trim();
          if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address, for example name@example.com.");
          if (!ok) return setErr("Please answer the human check correctly.");
          setErr(""); setSubs([...subs.filter((s) => s !== email), email]); setDone(email);
        }}>
          <div className="field"><label htmlFor="ae">Email address</label><input id="ae" name="email" type="text" inputMode="email" autoComplete="email" /></div>
          <fieldset><legend>Send me alerts about</legend>
            <label className="inline"><input type="checkbox" defaultChecked /> Public consultations</label>
            <label className="inline"><input type="checkbox" defaultChecked /> Health advisories</label>
            <label className="inline"><input type="checkbox" /> Job vacancies</label>
          </fieldset>
          <Captcha onChange={setOk} />
          {err && <p role="alert" className="err">{err}</p>}
          <button className="btn" type="submit">Subscribe</button>
        </form>
        {done && <div className="notice ok" role="status"><strong>Subscribed:</strong> {done}. A confirmation email would be sent. <a href="#" onClick={(e) => { e.preventDefault(); setSubs(subs.filter((s) => s !== done)); setDone(""); }}>Unsubscribe</a></div>}
      </Section>
    </>
  );
}
