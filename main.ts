// Boost entry runner for make.fun's boost-x-daily-20261129-2300 bounty.
// Node 22, standard library only, no network, no clock, no files outside the repo.
//
// The entry itself is the X posts: up to 4 quote or reply posts on X, each tied to a
// different @makefunai post from the pool, all from one public account. This program
// does the one mechanical job the grader needs: it reads POSTS.json from the
// repository root and writes a byte-identical copy to the output directory, then
// exits 0. Nothing it writes is scored — the house reads POSTS.json from the
// submitted repository and each post's reposts, quotes and likes from X. Two runs
// must write the same bytes, so there is no timestamp, no randomness and no
// environment-dependent output anywhere in here.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The list must be an object with a "posts" array of at most 4 addresses. A
// placeholder or a malformed list fails loudly here, before the grader ever sees
// it, so a bad POSTS.json can never slip through as a silent empty entry.
function loadPostList(): string {
  const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    throw new Error('POSTS.json must be an object with a "posts" array');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length > 4) {
    throw new Error('POSTS.json "posts" must be an array of at most 4 addresses');
  }
  for (const item of posts) {
    if (typeof item !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(item)) {
      throw new Error(`POSTS.json holds a bad post address: ${String(item)}`);
    }
  }
  return raw;
}

// Copy the list through unchanged: the house compares the copy against the
// repository's own POSTS.json, and any reformatting would only add a way to differ.
function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const raw = loadPostList();
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
}

try {
  main();
} catch (err) {
  console.error(`POSTS.json could not be handed over: ${(err as Error).message}`);
  process.exit(1);
}

