import fs from "node:fs/promises";
import path from "node:path";

export type ForumPost = { id: number; name: string; text: string; date: string };
export type ConsultationEntry = { votes: { agree: number; disagree: number }; comments: string[] };
export type Submission = { ref: string; dtn: string; email: string; service: string; subject: string; photoName?: string; createdAt: string };
export type FeedbackEntry = { ref: string; name: string; email: string; message: string; createdAt: string };

export type StoreData = {
  forum: ForumPost[];
  poll: number[];
  surveyCount: number;
  consultations: Record<string, ConsultationEntry>;
  submissions: Submission[];
  feedback: FeedbackEntry[];
  alerts: string[];
};

const defaultStore: StoreData = {
  forum: [
    { id: 1, name: "Maria", text: "How do I know if a supplement sold on social media is registered?", date: "2026-11-20" },
    { id: 2, name: "FDA Moderator", text: "Use the Verify tool on the Home page with the registration number on the label.", date: "2026-11-21" },
  ],
  poll: [12, 7, 5, 9],
  surveyCount: 14,
  consultations: {
    d1: { votes: { agree: 8, disagree: 2 }, comments: ["Please include clear Filipino labeling examples."] },
    d2: { votes: { agree: 11, disagree: 1 }, comments: ["Strongly support plain-language ingredient lists."] },
  },
  submissions: [],
  feedback: [],
  alerts: [],
};

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KV_KEY = "fda-mod:store:v1";

function getFilePath() {
  if (process.env.VERCEL) return "/tmp/fda-mod-store.json";
  return path.join(process.cwd(), "data", "store.json");
}

export async function readStore(): Promise<StoreData> {
  if (KV_URL && KV_TOKEN) {
    try {
      const res = await fetch(`${KV_URL}/get/${encodeURIComponent(KV_KEY)}`, {
        headers: { Authorization: `Bearer ${KV_TOKEN}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) return { ...defaultStore, ...JSON.parse(json.result) };
      }
    } catch {}
    return structuredClone(defaultStore);
  }

  try {
    const raw = await fs.readFile(getFilePath(), "utf8");
    return { ...defaultStore, ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultStore);
  }
}

export async function writeStore(data: StoreData): Promise<void> {
  if (KV_URL && KV_TOKEN) {
    await fetch(`${KV_URL}/set/${encodeURIComponent(KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(data)),
    });
    return;
  }

  const file = getFilePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
}
