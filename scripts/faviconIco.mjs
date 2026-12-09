/*
 * Rebuilds src/app/favicon.ico from the generated /icon (src/app/icon.tsx).
 *
 *   pnpm dev   # in another terminal
 *   node scripts/faviconIco.mjs [http://localhost:3000]
 *
 * Next can't generate favicon.ico itself, but browsers and crawlers still
 * request /favicon.ico directly, so it's kept as a file. An ICO may simply
 * wrap a PNG (supported by every current browser), so this writes the 6-byte
 * header, one 16-byte directory entry, then the PNG unchanged.
 */
import { writeFile } from "node:fs/promises";

const origin = process.argv[2] ?? "http://localhost:3000";
const response = await fetch(`${origin}/icon`);
if (!response.ok || response.headers.get("content-type") !== "image/png") {
  throw new Error(`Expected a PNG from ${origin}/icon, got ${response.status}.`);
}
const png = Buffer.from(await response.arrayBuffer());
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image

const entry = Buffer.alloc(16);
entry.writeUInt8(width >= 256 ? 0 : width, 0);
entry.writeUInt8(height >= 256 ? 0 : height, 1);
entry.writeUInt8(0, 2); // no palette
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // colour planes
entry.writeUInt16LE(32, 6); // bits per pixel
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(header.length + entry.length, 12); // offset of the PNG

await writeFile("src/app/favicon.ico", Buffer.concat([header, entry, png]));
console.log(`Wrote src/app/favicon.ico (${width}×${height}, ${png.length} bytes of PNG).`);
