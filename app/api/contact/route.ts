import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "../../../lib/store";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as {
    kind?: "feedback" | "alert" | "unsubscribe";
    name?: string;
    email?: string;
    message?: string;
  };

  const email = (body.email ?? "").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const store = await readStore();

  if (body.kind === "alert") {
    if (!store.alerts.includes(email)) {
      store.alerts = [...store.alerts, email];
      await writeStore(store);
    }
    return NextResponse.json({ ok: true, email }, { status: 201 });
  }

  if (body.kind === "unsubscribe") {
    store.alerts = store.alerts.filter((a) => a !== email);
    await writeStore(store);
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const message = (body.message ?? "").trim();
  if (!name || !message) {
    return NextResponse.json({ error: "Please complete your name, email, and message." }, { status: 400 });
  }

  const ref = "FB-" + Date.now().toString().slice(-8);
  store.feedback = [{ ref, name, email, message, createdAt: new Date().toISOString() }, ...store.feedback].slice(0, 100);
  await writeStore(store);

  return NextResponse.json({ ref }, { status: 201 });
}
