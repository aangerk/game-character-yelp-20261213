// Your Game Character's One-Line Yelp Review of How You Play.
// Writes one Mario-voice Yelp review (under 199 characters) to
// /output/entry.txt: a one-star verdict on a player who keeps throwing
// him off the same cliff to test whether he can fly.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ Terrible service. It's-a me, Mario, and this player has thrown me off the same cliff 47 times to see if I can fly. I cannot — I am a plumber. Mamma mia. Would not respawn for him again.";

// Self-check: the gate accepts 1-199 characters, not only white space,
// on a single line; this entry also carries no link.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE)
) {
  throw new Error(`entry must be one link-free line of 1-199 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
