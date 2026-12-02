// Entry program for the make.fun "The agent builds a game from..." bounty
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, standard
// library only).
//
// The entry itself is one X post carrying a 10-second video: a prompt is
// typed ("Build me a game — a tiny platformer"), the agent builds the game
// on screen — sprites, physics, levels, playtesting, score climbing —
// ending on make.fun's referral end card. This program only hands the
// post's address in: it reads POST.json from the repository root, checks it
// names one X post URL, and copies it to the output directory. It writes
// the same bytes on every run and never touches the network.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const X_POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const postPath = join(BOT_DIR, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };

if (typeof post.url !== "string") {
  throw new Error("POST.json must name one X post URL");
}

if (!X_POST_URL.test(post.url)) {
  throw new Error(
    "POST.json URL must be an X post URL of the form https://x.com/<handle>/status/<numeric id>"
  );
}

const statusId = post.url.split("/status/")[1];
if (!/^[0-9]+$/.test(statusId)) {
  throw new Error(`X post status id must be numeric, got: ${statusId}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, "POST.json"));
