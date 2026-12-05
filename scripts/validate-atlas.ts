/**
 * Validates the atlas data.
 * Run: npx tsx scripts/validate-atlas.ts
 * Fails (exit 1) on structural problems so CI can gate on it.
 */
import { BRANCHES, ISLAM_ROOT, stats, countViews, pathTo, childrenOf } from "../src/data/atlas/islam";
import type { Branch } from "../src/data/atlas/types";

const errors: string[] = [];
const warnings: string[] = [];
const ids = new Set<string>();

const VALID_STATUS = new Set(["extant", "extinct", "contested", "separate"]);
const VALID_KIND = new Set(["tradition", "denomination", "school", "creed", "order", "movement", "current", "offshoot"]);

for (const b of BRANCHES) {
  if (ids.has(b.id)) errors.push(`duplicate id: ${b.id}`);
  ids.add(b.id);

  if (!b.name.en) errors.push(`${b.id}: missing English name`);
  if (!b.name.ru) warnings.push(`${b.id}: missing Russian name (falls back to EN)`);
  if (!b.glance.en) errors.push(`${b.id}: missing English glance`);
  if (!b.glance.ru) warnings.push(`${b.id}: missing Russian glance`);

  if (!VALID_STATUS.has(b.status)) errors.push(`${b.id}: invalid status ${b.status}`);
  if (!VALID_KIND.has(b.kind)) errors.push(`${b.id}: invalid kind ${b.kind}`);

  if (b.parentId && !ids.has(b.parentId) && !BRANCHES.some((x) => x.id === b.parentId)) {
    errors.push(`${b.id}: parent "${b.parentId}" does not exist`);
  }
  if (!b.parentId && b.id !== ISLAM_ROOT.id) errors.push(`${b.id}: only the root may have a null parent`);

  if (!b.sources?.length) errors.push(`${b.id}: no sources`);
  for (const s of b.sources ?? []) {
    if (!s.url.startsWith("https://")) errors.push(`${b.id}: non-https source ${s.url}`);
    if (!s.title) errors.push(`${b.id}: source without title`);
  }

  if (b.deep && !b.brief) warnings.push(`${b.id}: has deep text but no brief`);

  if (b.split && !b.parentId) warnings.push(`${b.id}: has split text but no parent`);
}

// cycles
for (const b of BRANCHES) {
  const seen = new Set<string>();
  let cur: Branch | undefined = b;
  while (cur?.parentId) {
    if (seen.has(cur.id)) {
      errors.push(`cycle involving ${b.id}`);
      break;
    }
    seen.add(cur.id);
    cur = BRANCHES.find((x) => x.id === cur!.parentId);
  }
}

// orphan reachability
const reachable = new Set<string>([ISLAM_ROOT.id]);
const queue = [ISLAM_ROOT.id];
while (queue.length) {
  const id = queue.pop()!;
  for (const k of childrenOf(id)) {
    if (!reachable.has(k.id)) {
      reachable.add(k.id);
      queue.push(k.id);
    }
  }
}
for (const b of BRANCHES) if (!reachable.has(b.id)) errors.push(`${b.id}: unreachable from root`);

const s = stats();
const depth = Math.max(...BRANCHES.map((b) => pathTo(b.id).length - 1));

console.log("atlas: islam");
console.log(`  nodes            ${s.total}`);
console.log(`  extant           ${s.extant}`);
console.log(`  contested        ${s.contested}`);
console.log(`  extinct          ${s.extinct}`);
console.log(`  separate         ${s.separate}`);
console.log(`  max depth        ${depth}`);
console.log(`  kinds            ${Object.entries(s.byKind).map(([k, v]) => `${k}=${v}`).join(" ")}`);
console.log(`  count views      ${countViews().map((v) => `${v.id}=${v.count}`).join(" ")}`);
console.log(`  source links     ${BRANCHES.reduce((n, b) => n + b.sources.length, 0)}`);
console.log(`  deep dives       ${BRANCHES.filter((b) => b.deep).length}`);

if (depth < 3) errors.push(`tree is too shallow (max depth ${depth}); the atlas needs at least 3 levels below the root`);
if (s.total < 50) errors.push(`only ${s.total} nodes — expected at least 50`);

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings) console.log("  ! " + w);
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error("  x " + e);
  process.exit(1);
}
console.log("\nOK");
