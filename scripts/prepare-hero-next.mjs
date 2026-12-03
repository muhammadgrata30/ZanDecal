import fs from 'node:fs/promises';
import sharp from 'sharp';

await fs.mkdir('public/design-preview/hero-next', { recursive: true });
await sharp('public/brand/zan-wordmark-v3.png').resize({ width: 900, withoutEnlargement: true }).webp({ quality: 88, effort: 6 }).toFile('public/design-preview/hero-next/wordmark.webp');
const source = await fs.stat('public/brand/zan-wordmark-v3.png');
const output = await fs.stat('public/design-preview/hero-next/wordmark.webp');
console.log(JSON.stringify({ sourceBytes: source.size, outputBytes: output.size, savedPercent: Math.round((1 - output.size / source.size) * 100) }));
