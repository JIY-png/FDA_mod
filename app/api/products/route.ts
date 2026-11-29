import { NextRequest, NextResponse } from "next/server";
import { productDatabase } from "../../../lib/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const type = (searchParams.get("type") ?? "").trim();
  const mode = searchParams.get("mode") ?? "search";

  if (q.length < 2) {
    return NextResponse.json({ items: [], total: productDatabase.length });
  }

  const matched = productDatabase.filter((p) => {
    const typeOk = !type || p.type === type;
    const textOk =
      p.name.toLowerCase().includes(q) ||
      p.regNo.toLowerCase().includes(q) ||
      p.company.toLowerCase().includes(q);
    return typeOk && textOk;
  });

  const items = mode === "suggest" ? matched.slice(0, 6) : matched;
  return NextResponse.json({ items, total: productDatabase.length });
}
