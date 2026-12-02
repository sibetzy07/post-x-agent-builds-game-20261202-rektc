// Entry for post-x "The agent builds a game from one prompt" (Node 22, stdlib only).
//
// The entry is the X post itself, not this program. This program does one job:
// copy POST.json from the repository root to /output/POST.json, where the gate
// reads the post URL. The video (agent-built Snake game, one prompt) was posted
// natively on X from a public account; POST.json names that post, and the house
// reads its views and interactions from X to rank it. The game itself lives in
// snake.html in this repository (single file, canvas, arrow keys / WASD).
//
// Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dest = join(OUTPUT_DIR, 'POST.json');

// Refuse a placeholder address instead of copying it silently: the gate
// scores a placeholder as valid 0, so fail loudly here.
if (!existsSync(src)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}
const post = JSON.parse(readFileSync(src, 'utf-8')) as { url?: unknown };
if (typeof post.url !== 'string' || post.url.includes('PLACEHOLDER')) {
  console.error(`POST.json holds no real post URL: ${JSON.stringify(post)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, dest);
console.log(`POST.json copied to ${dest} (post: ${post.url})`);
