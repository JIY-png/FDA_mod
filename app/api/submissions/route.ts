import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "../../../lib/store";

const COOKIE = "fda_session";

export async function GET(req: NextRequest) {
  const email = req.cookies.get(COOKIE)?.value;
  if (!email) return NextResponse.json({ items: [] });
  const store = await readStore();
  return NextResponse.json({ items: store.submissions.filter((s) => s.email === email).slice(0, 10) });
}

export async function POST(req: NextRequest) {
  const email = req.cookies.get(COOKIE)?.value;
  if (!email) {
    return NextResponse.json({ error: "Please log in first." }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as {
    kind?: "app" | "report";
    service?: string;
    subject?: string;
    photoName?: string;
  };
  const subject = (body.subject ?? "").trim();
  if (!subject) {
    return NextResponse.json({ error: "Please enter the product or establishment name." }, { status: 400 });
  }
  const isApp = body.kind === "app";
  const photoName = (body.photoName ?? "").trim().slice(0, 120) || undefined;
  const submission = {
    ref: (isApp ? "APP-" : "ESB-") + Date.now().toString().slice(-8),
    dtn: "DTN-" + Math.floor(1e9 + Math.random() * 9e9),
    email,
    service: isApp ? (body.service || "License to Operate") : "eSumbong report",
    subject,
    photoName,
    createdAt: new Date().toISOString(),
  };

  const store = await readStore();
  store.submissions = [submission, ...store.submissions].slice(0, 100);
  await writeStore(store);

  return NextResponse.json({ submission }, { status: 201 });
}
