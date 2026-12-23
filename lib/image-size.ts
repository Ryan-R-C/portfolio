import { closeSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/**
 * Width and height of a PNG in public/, read from its IHDR header at build time.
 * Gallery images keep their own aspect ratio (not every screenshot is 16:10),
 * so next/image can reserve the right space before the image loads.
 */
export function imageSize(src: string): { width: number; height: number } {
  const header = Buffer.alloc(24);
  const fd = openSync(join(process.cwd(), 'public', src), 'r');
  try {
    readSync(fd, header, 0, 24, 0);
  } finally {
    closeSync(fd);
  }
  if (!PNG_SIGNATURE.every((byte, i) => header[i] === byte) || header.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error(`${src} is not a PNG`);
  }
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}
