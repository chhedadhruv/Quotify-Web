// Packs PNG files into a single .ico (each PNG is embedded as-is, which every current browser reads).
//
// Usage: node scripts/make-ico.mjs public/favicon.ico public/favicon-16x16.png public/favicon-32x32.png <48px.png>
import { readFileSync, writeFileSync } from 'node:fs';

const [output, ...inputs] = process.argv.slice(2);
if (!output || inputs.length === 0) {
  console.error('Usage: node scripts/make-ico.mjs <out.ico> <a.png> [b.png ...]');
  process.exit(1);
}

const images = inputs.map((file) => {
  const data = readFileSync(file);
  // A PNG starts with an 8-byte signature, then the IHDR chunk: width and height at bytes 16 and 20.
  if (data.readUInt32BE(0) !== 0x89504e47) throw new Error(`${file} is not a PNG`);
  return { data, width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
});

const HEADER = 6;
const ENTRY = 16;
const header = Buffer.alloc(HEADER);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(images.length, 4);

let offset = HEADER + ENTRY * images.length;
const entries = images.map(({ data, width, height }) => {
  const entry = Buffer.alloc(ENTRY);
  entry.writeUInt8(width >= 256 ? 0 : width, 0);
  entry.writeUInt8(height >= 256 ? 0 : height, 1);
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(data.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += data.length;
  return entry;
});

writeFileSync(output, Buffer.concat([header, ...entries, ...images.map((i) => i.data)]));
console.log(`wrote ${output}: ${images.map((i) => `${i.width}x${i.height}`).join(', ')}`);
