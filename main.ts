// Entry program for the make.fun video-on-X bounty
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// The entry is the X post itself: an AI agent built a tiny browser game
// (index.html in this repo) from one prompt, filmed the prompt, the coding
// and the finished game running, and the video was posted natively on X.
// This program only hands the post's address to the grader: it copies
// POST.json from the repository root to /output/POST.json, where the gate
// reads it. Nothing it writes about the post is scored — the house reads
// the post's views and interactions from X itself.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
