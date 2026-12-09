import { deflateSync } from "node:zlib";

import type { GradientImageSpec } from "@/types/seed";

/*
 * A minimal PNG encoder (RGB, 8-bit, no dependencies), for test images.
 * A PNG is a signature, then chunks of [length][type][data][CRC-32]:
 * IHDR (size and format), IDAT (zlib-compressed rows, each prefixed with a
 * filter byte) and IEND.
 */
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = (CRC_TABLE[(crc ^ byte) & 0xff] ?? 0) ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

/**
 * A diagonal gradient between two colours with a soft lighter disc in the
 * middle, so crops and focal points are visible when checking layouts.
 */
export function gradientPng({ width, height, from, to }: GradientImageSpec): Buffer {
  const rows = Buffer.alloc((width * 3 + 1) * height);
  const radius = Math.min(width, height) * 0.28;
  let offset = 0;
  for (let y = 0; y < height; y++) {
    rows[offset++] = 0; // filter: none
    for (let x = 0; x < width; x++) {
      const t = (x / width + y / height) / 2;
      const distance = Math.hypot(x - width / 2, y - height / 2);
      const glow = Math.max(0, 1 - distance / radius) * 0.35;
      for (let c = 0; c < 3; c++) {
        const base = (from[c] ?? 0) + ((to[c] ?? 0) - (from[c] ?? 0)) * t;
        rows[offset++] = Math.round(base + (255 - base) * glow);
      }
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.writeUInt8(8, 8); // bit depth
  header.writeUInt8(2, 9); // colour type: RGB
  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
