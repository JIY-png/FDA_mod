import { NextRequest, NextResponse } from "next/server";

const COOKIE = "fda_session";

export async function GET(req: NextRequest) {
  const email = req.cookies.get(COOKIE)?.value;
  if (!email) return NextResponse.json({ user: null });
  return NextResponse.json({ user: { email } });
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const email = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must have at least 8 characters." }, { status: 400 });
  }
  const res = NextResponse.json({ user: { email } });
  res.cookies.set(COOKIE, email, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE);
  return res;
}
