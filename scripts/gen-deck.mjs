// Regenerates lib/deck.ts from the live Circles indexer.
//
//   pnpm gen:deck
//
// It searches the Circles profile index for a broad set of terms, fetches the
// authoritative trust stats for each unique avatar via getProfileView, then
// curates a deck with a wide spread of "trusted by" counts so the Higher/Lower
// game stays interesting. Trust counts are a point-in-time snapshot; the app can
// refresh them live at runtime.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Sdk } from "@aboutcircles/sdk";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "lib", "deck.ts");

const TERMS =
  "a e i o u circle dao group art crypto gnosis coop garden community money trust gno pay club fund eth web token green earth sun moon star ber lin ham new old big red blue cat dog fox max leo ana ben tom"
    .split(" ");

const TARGET = 64;

const sdk = new Sdk();

console.log(`Searching ${TERMS.length} terms…`);
const seen = new Map();
for (const t of TERMS) {
  try {
    const rows = await sdk.rpc.profile.searchProfiles(t, 50, 0);
    for (const r of rows) if (r.address && !seen.has(r.address)) seen.set(r.address, r.name);
  } catch (e) {
    console.warn(`  search "${t}" failed: ${e.message}`);
  }
}
console.log(`Found ${seen.size} unique avatars. Fetching trust stats…`);

const avatars = [];
for (const [address, fallbackName] of seen) {
  try {
    const view = await sdk.rpc.profile.getProfileView(address);
    if (!view.avatarInfo?.cidV0) continue;
    const name = (view.profile?.name || fallbackName || "").trim();
    const trustedBy = view.trustStats?.trustedByCount ?? 0;
    const type = view.avatarInfo.type ?? "";
    if (!name || name.length > 28 || !/[a-zA-Z]/.test(name) || trustedBy < 1) continue;
    if (!type.includes("Human") && !type.includes("Group")) continue;
    avatars.push({
      address: address.toLowerCase(),
      name,
      trustedBy,
      cid: view.avatarInfo.cidV0,
      kind: type.includes("Group") ? "group" : "human",
    });
  } catch {
    // skip avatars the indexer can't resolve
  }
}
console.log(`Resolved ${avatars.length} usable avatars.`);

// Curate a spread across trust-count buckets so guesses aren't trivial.
const BUCKETS = [
  [100, Infinity],
  [50, 100],
  [20, 50],
  [10, 20],
  [5, 10],
  [1, 5],
];
const byName = new Map();
for (const a of avatars) if (!byName.has(a.name.toLowerCase())) byName.set(a.name.toLowerCase(), a);
const unique = [...byName.values()];

const deck = [];
const perBucket = Math.ceil(TARGET / BUCKETS.length);
for (const [lo, hi] of BUCKETS) {
  const inBucket = unique
    .filter((a) => a.trustedBy >= lo && a.trustedBy < hi && !deck.includes(a))
    .sort((x, y) => y.trustedBy - x.trustedBy);
  deck.push(...inBucket.slice(0, perBucket));
}
// top up to TARGET with whatever's left, then sort by trust for a tidy file
for (const a of unique.sort((x, y) => y.trustedBy - x.trustedBy)) {
  if (deck.length >= TARGET) break;
  if (!deck.includes(a)) deck.push(a);
}
deck.sort((x, y) => y.trustedBy - x.trustedBy);

const header = `// The game deck: real Circles avatars on Gnosis Chain, each with the number of
// other avatars that trust them (\`trustedBy\`) — the core Circles "web of trust"
// primitive. Harvested from the Circles indexer (https://rpc.aboutcircles.com/)
// via \`sdk.rpc.profile.getProfileView\`. Trust counts are a snapshot; the game
// refreshes them live at runtime when the indexer is reachable.
//
// Regenerate with \`pnpm gen:deck\` (scripts/gen-deck.mjs). Do not hand-edit.

export type Avatar = {
  /** Gnosis Chain address of the Circles avatar. */
  address: string;
  /** Display name from the avatar's profile. */
  name: string;
  /** Number of avatars that trust this avatar (the value players guess on). */
  trustedBy: number;
  /** IPFS CID of the full profile — used to lazily resolve the avatar image. */
  cid: string;
  /** "human" or "group". */
  kind: "human" | "group";
};

`;

const body = `export const DECK: Avatar[] = ${JSON.stringify(deck, null, 2)};\n`;
writeFileSync(OUT, header + body);
console.log(`Wrote ${deck.length} avatars to ${OUT}`);
console.log(
  `Trust range: ${Math.min(...deck.map((d) => d.trustedBy))}–${Math.max(...deck.map((d) => d.trustedBy))}`,
);
