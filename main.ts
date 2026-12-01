/**
 * Entry for "Pitch a Game in One Line" (make.fun).
 *
 * Writes a single one-line game pitch (140 characters or fewer) to
 * /output/entry.txt. Pure TypeScript, Node 22 runs it as-is, no
 * dependencies, no network.
 *
 * The pitch was chosen from five candidates with different premises
 * (see README.md). PAUSED won: it inverts the pause button every
 * player knows, names the game, and gives three concrete beats of
 * play — loot the dungeon, read the villain's diary, race the
 * unpause — instead of an abstract claim of fun.
 */

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: 134 characters, including punctuation.
const PITCH =
  "PAUSED: the hero froze mid-battle and only you can move — loot the dungeon, read the villain's diary, and get back before he unpauses.";

const MAX_CHARS = 140;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  if (PITCH.length < 1 || PITCH.length > MAX_CHARS || !PITCH.trim()) {
    throw new Error(
      `pitch must be 1-${MAX_CHARS} non-blank characters, got ${PITCH.length}`,
    );
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PITCH, "utf-8");
  try {
    chmodSync(outPath, 0o644);
  } catch {
    // Non-fatal on filesystems that ignore modes.
  }

  // Read back what landed on disk: the gate judges the file, not the
  // constant, so a write or encoding slip must fail loudly here.
  const written = readFileSync(outPath, "utf-8");
  if (written !== PITCH) {
    throw new Error("entry.txt on disk does not match PITCH");
  }
  if (written.length < 1 || written.length > MAX_CHARS || !written.trim()) {
    throw new Error(
      `entry.txt must be 1-${MAX_CHARS} non-blank characters, got ${written.length}`,
    );
  }
}

main();
