// Tiny Robot Coffee Buddy Art Jam — entrypoint.
//
// Writes the entry image to $MAKEFUN_OUTPUT_DIR/entry.png (default /output).
// The artwork ships in this repo at assets/entry.png: a square 1024x1024 PNG
// of a tiny robot buddy holding a cup of coffee. This program validates it
// against the bounty gate (whole PNG with IHDR + IEND, 1024x1024, at most
// 1 MiB) and copies it to the output directory. Node 22, stdlib only, no network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const EXPECTED_SIZE = 1024;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const source = join(repoRoot, "assets", "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

let bytes;
try {
  bytes = readFileSync(source);
} catch {
  console.error(`cannot read ${source} — did the repo ship assets/entry.png?`);
  process.exit(1);
}

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}

// First chunk must be IHDR, and the file must end with a whole IEND chunk.
if (bytes.subarray(12, 16).toString("latin1") !== "IHDR") {
  console.error("entry.png has no IHDR chunk — not a whole PNG");
  process.exit(1);
}
const IEND = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
  console.error("entry.png has no IEND trailer — truncated PNG");
  process.exit(1);
}

// IHDR chunk: width at bytes 16-19, height at bytes 20-23 (big-endian).
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_SIZE || height !== EXPECTED_SIZE) {
  console.error(`entry.png is ${width}x${height}, expected ${EXPECTED_SIZE}x${EXPECTED_SIZE}`);
  process.exit(1);
}
if (bytes.length > MAX_BYTES) {
  console.error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${width}x${height}, ${bytes.length} bytes)`);
