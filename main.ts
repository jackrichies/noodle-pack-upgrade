import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty 'One Instant Noodle Pack, One Genius Upgrade'
// (u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993).
// The program writes exactly one sentence — a single genius upgrade that
// turns a cheap instant noodle packet into a restaurant-grade bowl —
// to /output/entry.txt, where the judge reads it.
const entry =
  "Stir one spoonful of peanut butter and chili crisp into your noodles tonight and the 30-cent packet turns into a dan dan bowl so rich you'll lick the spoon clean.";

// Gate guard: the scorer only accepts UTF-8 text of 1-180 characters,
// not only whitespace, as exactly one sentence. Refuse to write an
// entry that would fail the gate instead of silently producing it.
const trimmed = entry.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(`entry is ${trimmed.length} characters, must be 1-180`);
}
if ((trimmed.match(/\./g) ?? []).length !== 1 || !trimmed.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
