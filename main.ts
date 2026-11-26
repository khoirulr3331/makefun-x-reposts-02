// Entry makefun-x-reposts-02 (Node 22, standard library only).
//
// The entry itself is the X posts: posts of my own, all from one public
// account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, carrying make.fun (or the
// @makefunai tag) and my play code in each post's own words. POSTS.json
// names those posts, and the house reads their reposts, quotes and likes
// from X. Nothing this program writes about the posts is scored.
//
// All this program does is copy POSTS.json from the repository root to
// /output/POSTS.json, where the gate reads it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let posts: string;
try {
  posts = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`Could not read POSTS.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, posts);
} catch (err) {
  console.error(`Could not write POSTS.json to ${target}: ${(err as Error).message}`);
  process.exit(1);
}
