#!/usr/bin/env node
/**
 * convert-to-webp.mjs
 * Converts all JPG/PNG images in public/images/ to WebP format
 * using the Sharp library for maximum compression + quality.
 *
 * Usage:
 *   node convert-to-webp.mjs
 *
 * Requires: npm install -D sharp
 */

import { readdir, stat } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMAGES_DIR = join(__dirname, 'public', 'images');
const QUALITY = 82;

async function convertImages(dir) {
  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    console.error('❌  sharp is not installed. Run: npm install -D sharp');
    process.exit(1);
  }

  const files = await readdir(dir);
  let converted = 0;
  let skipped = 0;

  for (const file of files) {
    const fullPath = join(dir, file);
    const ext = extname(file).toLowerCase();
    const stats = await stat(fullPath);

    if (stats.isDirectory()) continue;
    if (!['.jpg', '.jpeg', '.png'].includes(ext)) { skipped++; continue; }

    const name = basename(file, ext);
    const outPath = join(dir, `${name}.webp`);

    try {
      await sharp(fullPath)
        .webp({ quality: QUALITY, effort: 6 })
        .toFile(outPath);

      const inSize = stats.size;
      const outStats = await stat(outPath);
      const saving = (((inSize - outStats.size) / inSize) * 100).toFixed(1);
      console.log(`✅  ${file} → ${name}.webp  (${saving}% smaller)`);
      converted++;
    } catch (err) {
      console.error(`❌  Failed ${file}:`, err.message);
    }
  }

  console.log(`\n🎉  Done — ${converted} converted, ${skipped} skipped`);
}

convertImages(IMAGES_DIR);
