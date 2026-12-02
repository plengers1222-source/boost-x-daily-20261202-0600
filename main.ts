/**
 * This program checks the entry's X post addresses in POSTS.json,
 * passes the file to the make.fun grader by copying it to the output
 * directory, verifies the copy byte for byte, and ensures the posts
 * themselves are the entry.
 */

import * as fs from 'node:fs';
import * as path from 'node:path';

function loadPostList(botDir: string): string[] {
  const filePath = path.join(botDir, 'POSTS.json');
  let raw: string;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch {
    throw new Error(`Failed to read POSTS.json from ${filePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('POSTS.json contains invalid JSON');
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('POSTS.json root must be a plain object');
  }

  const record = parsed as Record<string, unknown>;
  if (!('posts' in record)) {
    throw new Error('POSTS.json missing "posts" property');
  }

  const postsVal = record.posts;
  if (!Array.isArray(postsVal)) {
    throw new Error('"posts" property must be an array');
  }

  if (postsVal.length < 1 || postsVal.length > 4) {
    throw new Error('"posts" array must contain between 1 and 4 items');
  }

  const urlRegex = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
  const seen = new Set<string>();

  for (const item of postsVal) {
    if (typeof item !== 'string') {
      throw new Error('Every post item must be a string');
    }
    if (!urlRegex.test(item)) {
      throw new Error(`Invalid post URL: ${item}`);
    }
    if (seen.has(item)) {
      throw new Error(`Duplicate post URL: ${item}`);
    }
    seen.add(item);
  }

  return postsVal as string[];
}

function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  try {
    loadPostList(botDir);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(msg);
    process.exit(1);
  }

  try {
    fs.mkdirSync(outputDir, { recursive: true });
    const srcPath = path.join(botDir, 'POSTS.json');
    const destPath = path.join(outputDir, 'POSTS.json');
    fs.copyFileSync(srcPath, destPath);

    const srcBuf = fs.readFileSync(srcPath);
    const destBuf = fs.readFileSync(destPath);
    if (!srcBuf.equals(destBuf)) {
      console.error('POSTS.json copy verification failed: files differ byte for byte');
      process.exit(1);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(msg);
    process.exit(1);
  }

  process.exit(0);
}

main();
