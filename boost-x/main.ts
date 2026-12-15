// Boost make.fun's newest posts on X — offline entry checker
// Standard library only, no network. Reads POSTS.json + drafts.json,
// validates the bounty rules that can be checked locally, and estimates
// the score: 2*(reposts+quotes) + likes, summed over up to 4 posts.
import { readFileSync, existsSync } from "node:fs";

type Draft = { id: string; angle: string; text: string };
type PostRef = string | { url: string; reposts?: number; quotes?: number; likes?: number; views?: number };

const X_URL = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

export function normalizeWords(text: string): string {
  return text.toLowerCase()
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/@makefunai/g, " ")
    .replace(/make\.fun/g, " ")
    .replace(/\{play_code\}/g, " ")
    .replace(/[^a-z0-9\u4e00-\u9fff ]+/g, " ")
    .replace(/\s+/g, " ").trim();
}

export function validateDrafts(drafts: Draft[]): string[] {
  const errors: string[] = [];
  if (drafts.length < 1 || drafts.length > 4) errors.push(`draft count ${drafts.length} outside 1..4`);
  const seen = new Set<string>();
  for (const d of drafts) {
    if (d.text.length > 280) errors.push(`${d.id}: ${d.text.length} chars > 280`);
    if (!/make\.fun/i.test(d.text) && !/@makefunai/i.test(d.text)) errors.push(`${d.id}: missing make.fun / @makefunai`);
    if (!d.text.includes("{PLAY_CODE}")) errors.push(`${d.id}: missing {PLAY_CODE} placeholder`);
    const words = normalizeWords(d.text);
    if (words.split(" ").filter(Boolean).length < 8) errors.push(`${d.id}: too few own words besides tag/code`);
    if (seen.has(words)) errors.push(`${d.id}: duplicate wording`);
    seen.add(words);
  }
  return errors;
}

export function validatePosts(posts: PostRef[]): string[] {
  const errors: string[] = [];
  if (posts.length > 4) errors.push(`POSTS.json has ${posts.length} posts > 4`);
  const urls = posts.map((p) => (typeof p === "string" ? p : p.url));
  const seen = new Set<string>();
  for (const u of urls) {
    if (!X_URL.test(u)) errors.push(`not an X status URL: ${u}`);
    if (/makefunai\/status/i.test(u)) errors.push(`must be your own post, not @makefunai's: ${u}`);
    if (seen.has(u)) errors.push(`duplicate post URL: ${u}`);
    seen.add(u);
  }
  return errors;
}

export function estimateScore(posts: PostRef[]): { score: number; views: number } {
  let score = 0, views = 0;
  for (const p of posts) {
    if (typeof p === "string") continue;
    score += 2 * ((p.reposts ?? 0) + (p.quotes ?? 0)) + (p.likes ?? 0);
    views += p.views ?? 0;
  }
  return { score, views };
}

function loadJson(path: string): unknown {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, "utf8"));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const drafts = (loadJson("drafts.json") as Draft[] | null) ?? [];
  const postsRaw = loadJson("POSTS.json");
  const posts: PostRef[] = Array.isArray(postsRaw) ? postsRaw : ((postsRaw as { posts?: PostRef[] })?.posts ?? []);
  const errors = [...validateDrafts(drafts), ...validatePosts(posts)];
  const { score, views } = estimateScore(posts);
  console.log(JSON.stringify({
    ok: errors.length === 0, errors,
    drafts: drafts.map((d) => ({ id: d.id, angle: d.angle, chars: d.text.length })),
    posts: posts.length, estimatedScore: score, viewsTiebreak: views,
    reminder: "Replace {PLAY_CODE}, post as quote/reply to 4 different @makefunai pool posts, like each answered post, keep public until results. Never buy/bot/coordinate engagement.",
  }, null, 2));
  if (errors.length) process.exit(1);
}
