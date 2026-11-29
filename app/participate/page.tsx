"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHead, Section } from "../PageParts";
import { events, drafts, dispositions, qaArchive, archives } from "../content";

type Post = { id: number; name: string; text: string; date: string };
type Chat = { who: "you" | "staff"; text: string };
type ConsultEnt = { votes: { agree: number; disagree: number }; comments: string[] };

const toc = [
  { href: "#policy", label: "Policy" },
  { href: "#calendar", label: "Calendar" },
  { href: "#archive", label: "Archived activities" },
  { href: "#consultation", label: "Drafts & voting" },
  { href: "#results", label: "Feedback results" },
  { href: "#qa", label: "Q&A archive" },
  { href: "#forum", label: "Discussion forum" },
  { href: "#poll", label: "Opinion poll" },
  { href: "#survey", label: "Satisfaction survey" },
  { href: "#chat", label: "Chat room" },
  { href: "#webcast", label: "Webcast" },
  { href: "#more", label: "More ways" },
];

function Forum({ posts, setPosts }: { posts: Post[]; setPosts: (p: Post[]) => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <>
      <ul className="list">{posts.map((p) => <li key={p.id}><strong>{p.name}</strong><time dateTime={p.date}>{p.date}</time><span>{p.text}</span></li>)}</ul>
      <form
        className="form"
        noValidate
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const f = new FormData(form);
          const name = String(f.get("name") ?? "").trim();
          const text = String(f.get("text") ?? "").trim();
          if (!name || !text) return setErr("Enter your name and a message.");
          setErr("");
          setBusy(true);
          try {
            const res = await fetch("/api/participate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "forum", name, text }),
            });
            const data = (await res.json()) as { forum?: Post[]; error?: string };
            if (!res.ok || !data.forum) return setErr(data.error ?? "Could not post.");
            setPosts(data.forum);
            form.reset();
          } catch {
            setErr("Network error while posting.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="field"><label htmlFor="fn">Display name</label><input id="fn" name="name" type="text" /></div>
        <div className="field"><label htmlFor="ft">Post a message</label><textarea id="ft" name="text" rows={3} /></div>
        {err && <p role="alert" className="err">{err}</p>}
        <button className="btn" type="submit" disabled={busy}>{busy ? "Posting…" : "Post to forum"}</button>
      </form>
    </>
  );
}

function Poll({ votes, setVotes }: { votes: number[]; setVotes: (v: number[]) => void }) {
  const opts = ["Online verification", "Mobile app", "SMS verification", "Barcode scanning"];
  const [voted, setVoted] = useState(false);
  const [pick, setPick] = useState(-1);
  const total = votes.reduce((a, b) => a + b, 0) || 1;
  return (
    <form
      className="form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (pick < 0) return;
        const res = await fetch("/api/participate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "poll", index: pick }),
        });
        if (res.ok) {
          const data = (await res.json()) as { poll: number[] };
          setVotes(data.poll);
          setVoted(true);
        }
      }}
    >
      <fieldset>
        <legend>Which product verification method would you like most?</legend>
        {opts.map((o, i) => (
          <div key={o}>
            {voted ? (
              <p style={{ margin: ".25rem 0" }}>{o}: <strong>{Math.round((votes[i] / total) * 100)}%</strong> ({votes[i]} votes)
                <progress value={votes[i]} max={total} aria-label={`${o} share of votes`} style={{ display: "block", width: "100%" }} />
              </p>
            ) : (
              <label className="inline"><input type="radio" name="poll" onChange={() => setPick(i)} /> {o}</label>
            )}
          </div>
        ))}
      </fieldset>
      {!voted && <button className="btn" type="submit" disabled={pick < 0}>Vote</button>}
      {voted && <p role="status">Thank you for voting. {total} votes in total.</p>}
    </form>
  );
}

function Survey({ count, setCount }: { count: number; setCount: (n: number) => void }) {
  const qs = ["The website is easy to use.", "I can find information quickly.", "The text is easy to read."];
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  if (done) return <p className="notice ok" role="status">Thank you for completing the customer satisfaction survey ({count} total responses recorded).</p>;
  return (
    <form
      className="form"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (qs.some((_, i) => !f.get("q" + i))) return setErr("Please answer all questions (1 = strongly disagree, 5 = strongly agree).");
        const res = await fetch("/api/participate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "survey" }),
        });
        if (res.ok) {
          const data = (await res.json()) as { surveyCount: number };
          setCount(data.surveyCount);
          setDone(true);
        }
      }}
    >
      {qs.map((q, i) => (
        <fieldset key={q}>
          <legend>{q}</legend>
          {[1, 2, 3, 4, 5].map((n) => <label key={n} className="inline"><input type="radio" name={"q" + i} value={n} /> {n}</label>)}
        </fieldset>
      ))}
      {err && <p role="alert" className="err">{err}</p>}
      <button className="btn" type="submit">Submit survey</button>
    </form>
  );
}

function ChatRoom() {
  const [msgs, setMsgs] = useState<Chat[]>([{ who: "staff", text: "Hello! This is the FDA help chat. Ask about verifying a product, licensing, or reporting an unsafe item." }]);
  const [text, setText] = useState("");
  async function send(e: React.FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { who: "you", text: t }]);
    setText("");
    try {
      const res = await fetch("/api/participate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chat", text: t }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reply: string };
        setMsgs((m) => [...m, { who: "staff", text: data.reply }]);
      }
    } catch {}
  }
  return (
    <div className="chat">
      <div className="chatlog" role="log" aria-live="polite" aria-label="Chat messages" tabIndex={0}>
        {msgs.map((m, i) => <p key={i} className={m.who}><strong>{m.who === "you" ? "You" : "FDA"}:</strong> {m.text}</p>)}
      </div>
      <form onSubmit={send} className="row">
        <div className="field"><label htmlFor="cm">Your message</label><input id="cm" type="text" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" /></div>
        <button className="btn" type="submit">Send</button>
      </form>
    </div>
  );
}

function Consultation({
  state,
  setState,
}: {
  state: Record<string, ConsultEnt>;
  setState: (s: Record<string, ConsultEnt>) => void;
}) {
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});
  const get = (id: string): ConsultEnt => state[id] ?? { votes: { agree: 3, disagree: 1 }, comments: [] };

  async function vote(id: string, choice: "agree" | "disagree") {
    const res = await fetch("/api/participate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "consult-vote", id, choice }),
    });
    if (res.ok) {
      const data = (await res.json()) as { consultations: Record<string, ConsultEnt> };
      setState(data.consultations);
      setVotedIds((v) => ({ ...v, [id]: true }));
    }
  }

  return (
    <div className="grid">
      {drafts.map((d) => {
        const e = get(d.id);
        const total = e.votes.agree + e.votes.disagree || 1;
        const voted = Boolean(votedIds[d.id]);
        return (
          <article className="card" key={d.id}>
            <h3>{d.title}</h3>
            <p>Comments close: <time dateTime={d.closes}>{d.closes}</time></p>
            <p><strong>E-decision-making:</strong> do you support this draft?</p>
            <div className="row">
              <button type="button" className="chip" disabled={voted} onClick={() => vote(d.id, "agree")}>Agree</button>
              <button type="button" className="chip" disabled={voted} onClick={() => vote(d.id, "disagree")}>Disagree</button>
            </div>
            <p role="status">Result so far: {Math.round((e.votes.agree / total) * 100)}% agree, {Math.round((e.votes.disagree / total) * 100)}% disagree ({total} votes){voted && " · your vote is recorded"}</p>
            <form
              onSubmit={async (ev) => {
                ev.preventDefault();
                const form = ev.currentTarget;
                const f = new FormData(form);
                const c = String(f.get("c") ?? "").trim();
                if (!c) return;
                const res = await fetch("/api/participate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "consult-comment", id: d.id, comment: c }),
                });
                if (res.ok) {
                  const data = (await res.json()) as { consultations: Record<string, ConsultEnt> };
                  setState(data.consultations);
                  form.reset();
                }
              }}
            >
              <label htmlFor={`c-${d.id}`}>Your comment</label>
              <textarea id={`c-${d.id}`} name="c" rows={3} />
              <button className="btn" type="submit" style={{ marginTop: ".5rem" }}>Submit comment</button>
            </form>
            {e.comments.length > 0 && <ul aria-label="Comments posted">{e.comments.map((c, i) => <li key={i}>{c}</li>)}</ul>}
          </article>
        );
      })}
    </div>
  );
}

export default function Participate() {
  const [forum, setForum] = useState<Post[]>([]);
  const [poll, setPoll] = useState<number[]>([12, 7, 5, 9]);
  const [surveyCount, setSurveyCount] = useState(14);
  const [consultations, setConsultations] = useState<Record<string, ConsultEnt>>({});

  useEffect(() => {
    fetch("/api/participate")
      .then((r) => r.json())
      .then((d: { forum: Post[]; poll: number[]; surveyCount: number; consultations: Record<string, ConsultEnt> }) => {
        setForum(d.forum);
        setPoll(d.poll);
        setSurveyCount(d.surveyCount);
        setConsultations(d.consultations);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHead title="e-Participation" sub="Have your say: consultations, forum, polls, survey, chat and webcasts." />
      <section className="block alt" style={{ paddingBlock: "1.25rem" }} aria-label="Jump to section">
        <div className="container">
          <nav aria-label="On this page" className="toc">
            <strong className="toc-title">On this page:</strong>
            <ul>
              {toc.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <Section id="policy" title="e-Participation policy">
        <p>The FDA commits to transparent, inclusive and timely engagement with citizens. We publish drafts for comment, consider every comment, and publish our response. Participation tools on this page are open to everyone; moderated according to the <Link href="/privacy">Privacy Policy</Link>.</p>
      </Section>
      <Section id="calendar" title="Calendar of upcoming activities">
        <ul className="list">{events.map((n) => <li key={n.title}><time dateTime={n.date}>{n.date} · {n.kind}</time><strong>{n.title}</strong></li>)}</ul>
      </Section>
      <Section id="archive" title="Archived e-participation activities">
        <ul className="list">{archives.slice(0, 3).map((a) => <li key={a.title}><time dateTime={a.date}>{a.date}</time><strong>{a.title}</strong></li>)}
          {dispositions.map((d) => <li key={d.title}><strong>{d.title}</strong></li>)}</ul>
      </Section>
      <Section id="consultation" title="Drafts for comment: consultation and voting"><Consultation state={consultations} setState={setConsultations} /></Section>
      <Section id="results" title="Results of citizen feedback">
        <ul className="list">{dispositions.map((d) => <li key={d.title}><strong>{d.title}</strong><span>Disposition: {d.result}</span></li>)}</ul>
      </Section>
      <Section id="qa" title="Archive of government responses to citizens">
        {qaArchive.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
      </Section>
      <Section id="forum" title="Discussion forum"><Forum posts={forum} setPosts={setForum} /></Section>
      <Section id="poll" title="Opinion poll"><Poll votes={poll} setVotes={setPoll} /></Section>
      <Section id="survey" title="Customer satisfaction survey"><Survey count={surveyCount} setCount={setSurveyCount} /></Section>
      <Section id="chat" title="Chat room"><ChatRoom /></Section>
      <Section id="webcast" title="Webcast">
        <p>Next live webcast: <strong>2026-12-16, 10:00 AM PST</strong> – Medical device registration updates.</p>
        <div className="notice ok" style={{ marginBottom: "1rem" }}>
          <strong>Captions &amp; accessibility notice:</strong> Live closed captions (English) and a full text transcript are provided for every FDA webcast so deaf and hard-of-hearing participants can follow along.
        </div>
        <video className="video" controls preload="none" aria-label="FDA webcast player (sample captions included; no live stream in this prototype)">
          <track
            kind="captions"
            srcLang="en"
            label="English captions"
            default
            src={"data:text/vtt;charset=utf-8," + encodeURIComponent("WEBVTT\n\n00:00:00.000 --> 00:00:06.000\nWelcome to the FDA Philippines stakeholder webcast on medical device registration updates.\n\n00:00:06.500 --> 00:00:13.000\nToday we will cover document requirements, processing times, and how to verify registered devices online.\n")}
          />
        </video>
        <details style={{ marginTop: "1rem", maxWidth: 720 }}>
          <summary>Read webcast transcript (sample)</summary>
          <div style={{ paddingBottom: ".75rem" }}>
            <p><strong>[00:00] FDA Moderator:</strong> Good morning and welcome to the Food and Drug Administration Philippines stakeholder webcast on medical device registration updates.</p>
            <p><strong>[00:15] CDRRHR Representative:</strong> Thank you for joining us. In this session, we will walk through the updated checklist for Class A and Class B medical devices, expected processing times under the Citizen&apos;s Charter, and how consumers can check device registration status using the Verification Portal.</p>
            <p><strong>[00:45] FDA Moderator:</strong> If you have questions during the session, you may submit them through the consultation comment box or the help chat room on this page. A complete written summary will also be published under Results of citizen feedback.</p>
          </div>
        </details>
      </Section>
      <Section id="more" title="More ways to take part">
        <ul className="list">
          <li><Link href="/blog">Blog</Link><span>Read stories and tips.</span></li>
          <li><a href="https://www.facebook.com/FDAPhilippines" rel="noopener">Facebook</a><span>Follow our official social networking page, monitored daily.</span></li>
          <li><Link href="/alerts">Email alerts &amp; RSS</Link><span>Be notified when a consultation opens.</span></li>
        </ul>
      </Section>
    </>
  );
}
