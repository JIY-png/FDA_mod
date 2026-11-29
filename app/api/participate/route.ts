import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "../../../lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    forum: store.forum,
    poll: store.poll,
    surveyCount: store.surveyCount,
    consultations: store.consultations,
  });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const action = body.action;
  const store = await readStore();

  if (action === "forum") {
    const name = String(body.name ?? "").trim();
    const text = String(body.text ?? "").trim();
    if (!name || !text) {
      return NextResponse.json({ error: "Enter your name and a message." }, { status: 400 });
    }
    store.forum = [...store.forum, { id: Date.now(), name, text, date: new Date().toISOString().slice(0, 10) }].slice(-50);
    await writeStore(store);
    return NextResponse.json({ forum: store.forum }, { status: 201 });
  }

  if (action === "poll") {
    const idx = Number(body.index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= store.poll.length) {
      return NextResponse.json({ error: "Invalid poll option." }, { status: 400 });
    }
    store.poll[idx] += 1;
    await writeStore(store);
    return NextResponse.json({ poll: store.poll });
  }

  if (action === "survey") {
    store.surveyCount += 1;
    await writeStore(store);
    return NextResponse.json({ surveyCount: store.surveyCount });
  }

  if (action === "consult-vote") {
    const id = String(body.id ?? "");
    const choice = body.choice === "agree" ? "agree" : body.choice === "disagree" ? "disagree" : null;
    if (!id || !choice) {
      return NextResponse.json({ error: "Invalid vote." }, { status: 400 });
    }
    const entry = store.consultations[id] ?? { votes: { agree: 0, disagree: 0 }, comments: [] };
    entry.votes[choice] += 1;
    store.consultations[id] = entry;
    await writeStore(store);
    return NextResponse.json({ consultations: store.consultations });
  }

  if (action === "consult-comment") {
    const id = String(body.id ?? "");
    const comment = String(body.comment ?? "").trim();
    if (!id || !comment) {
      return NextResponse.json({ error: "Enter a comment." }, { status: 400 });
    }
    const entry = store.consultations[id] ?? { votes: { agree: 0, disagree: 0 }, comments: [] };
    entry.comments = [...entry.comments, comment].slice(-30);
    store.consultations[id] = entry;
    await writeStore(store);
    return NextResponse.json({ consultations: store.consultations }, { status: 201 });
  }

  if (action === "chat") {
    const text = String(body.text ?? "").trim();
    if (!text) return NextResponse.json({ error: "Empty message." }, { status: 400 });
    const lower = text.toLowerCase();
    let reply =
      "Thank you for your message. You can verify health products on the Home page, check requirements in the Citizen's Charter, or submit a formal inquiry via Contact Us.";
    if (lower.includes("verify") || lower.includes("register") || lower.includes("check") || lower.includes("drug") || lower.includes("food")) {
      reply = "To check if a product is FDA-registered, use the Verify a health product box on the Home page (press Alt+1) and enter the brand name or registration number.";
    } else if (lower.includes("report") || lower.includes("fake") || lower.includes("counterfeit") || lower.includes("sumbong")) {
      reply = "To report an unregistered or counterfeit product, go to e-Services -> eSumbong, log in, and submit the product name and where you bought it.";
    } else if (lower.includes("license") || lower.includes("lto") || lower.includes("cpr") || lower.includes("fee")) {
      reply = "Licensing requirements, fees, and processing times are listed per product category on the Citizen's Charter page.";
    }
    return NextResponse.json({ reply });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
