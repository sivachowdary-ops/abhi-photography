/**
 * optimize-images.mjs
 * 
 * Reads curated images from raw source folders, converts to WebP,
 * and outputs to public/images/{category}/ with clean filenames.
 * Also detects aspect ratios for gallery manifest generation.
 */

import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { existsSync } from 'node:fs';

// ─── Configuration ───────────────────────────────────────────────────────────

const PROJECT_ROOT = resolve(import.meta.dirname, '..', '..');
const WEBSITE_ROOT = resolve(import.meta.dirname, '..');
const PUBLIC_IMAGES = join(WEBSITE_ROOT, 'public', 'images');

const DEFAULT_QUALITY = 75;
const DEFAULT_MAX_WIDTH = 1400;
const HERO_QUALITY = 75;
const HERO_MAX_WIDTH = 1600;

// ─── Source Definitions ──────────────────────────────────────────────────────

const categories = [
  {
    name: 'engagement',
    sourceDir: join(PROJECT_ROOT, 'engagement-20260718T152516Z-1-001', 'engagement'),
    files: [
      '01 (16).jpg.jpeg',
      '01 (25).jpg.jpeg',
      '01 (46).jpg.jpeg',
      '01 (50).jpg.jpeg',
      '01 (60).jpg.jpeg',
      '1J6A4549.jpg.jpeg',
      '1J6A4570.jpg.jpeg',
      '1J6A4607.jpg.jpeg',
    ],
    outputPrefix: 'engagement',
  },
  {
    name: 'haldi',
    sourceDir: join(PROJECT_ROOT, 'haldis-20260718T152522Z-1-001', 'haldis'),
    files: [
      '1.jpg.jpeg',
      '3.jpg.jpeg',
      '6.jpg(1).jpeg',
      '14.jpg(1).jpeg',
    ],
    outputPrefix: 'haldi',
  },
  {
    name: 'kids',
    sourceDir: join(PROJECT_ROOT, 'kids-20260718T152525Z-1-001', 'kids'),
    files: [
      '5D4A0006.jpg',
      '5D4A0021.jpg',
      'ABI_0598.jpg',
      'ABI_0957.jpg',
      'ABI_2226.jpg',
      'ABI_6626.JPG',
    ],
    outputPrefix: 'kids',
  },
  {
    name: 'model-shoots',
    sourceDir: join(PROJECT_ROOT, 'model shoots-20260718T152529Z-1-001', 'model shoots'),
    files: [
      'Alekhya Harika In Indian Traditional Red Saree.jpg',
      'Bindu Madhavi Stills In Beautiful Green Saree Blue Blouse.jpg',
      'Kolkata TV Actress Ankita Mallick In Traditional Blue Saree.jpg',
      'vaishnavi chaitanya.jpg',
      '652388696055523908.jpg',
      '641551909464859881.jpg',
    ],
    outputPrefix: 'model',
  },
  {
    name: 'pre-wedding',
    sourceDir: join(PROJECT_ROOT, 'pew weddings-20260718T152930Z-1-001', 'pew weddings', 'photos'),
    files: [
      '1 (1).jpeg',
      '1 (3) (1).jpeg',
      '13.jpg.jpeg',
      '9.jpg.jpeg',
      'dfdsf(1).jpg',
    ],
    outputPrefix: 'pre-wedding',
  },
  {
    name: 'wedding',
    sourceDir: join(PROJECT_ROOT, 'wedding-20260718T152933Z-1-001', 'wedding'),
    files: [
      '1J6A4220.jpg',
      '1J6A44902.jpg',
      '1J6A5059.jpg',
      '1J6A5078.jpg',
      '1J6A5082.jpg',
    ],
    outputPrefix: 'wedding',
  },
];

// Hero image definition
const heroImage = {
  sourceDir: join(PROJECT_ROOT, 'wedding-20260718T152933Z-1-001', 'wedding'),
  file: '1J6A5082.jpg',
  outputDir: join(PUBLIC_IMAGES, 'hero'),
  outputName: 'hero-main.webp',
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function padIndex(i) {
  return String(i).padStart(2, '0');
}

function classifyAspect(width, height) {
  const ratio = width / height;
  if (ratio > 1.15) return 'landscape';
  if (ratio < 0.85) return 'portrait';
  return 'square';
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true });
}

async function optimizeImage(inputPath, outputPath, { quality, maxWidth }) {
  const image = sharp(inputPath);
  const metadata = await image.metadata();

  const resizeWidth = metadata.width > maxWidth ? maxWidth : undefined;

  const result = await image
    .rotate() // auto-rotate based on EXIF
    .resize(resizeWidth, undefined, {
      withoutEnlargement: true,
      fit: 'inside',
    })
    .webp({ quality })
    .toFile(outputPath);

  return {
    width: result.width,
    height: result.height,
    size: result.size,
    aspect: classifyAspect(result.width, result.height),
  };
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log('╔══════════════════════════════════════════════════════════╗');
  console.log('║          Abhi Photography — Image Optimizer             ║');
  console.log('╚══════════════════════════════════════════════════════════╝');
  console.log();

  const aspectResults = {}; // category -> [{outputName, aspect}]
  let totalOriginalSize = 0;
  let totalOptimizedSize = 0;
  let totalFiles = 0;

  // ── Process Hero Image ───────────────────────────────────────────────────
  console.log('🖼  Processing hero image...');
  await ensureDir(heroImage.outputDir);

  const heroInput = join(heroImage.sourceDir, heroImage.file);
  const heroOutput = join(heroImage.outputDir, heroImage.outputName);

  if (!existsSync(heroInput)) {
    console.error(`❌ Hero source not found: ${heroInput}`);
    process.exit(1);
  }

  const heroResult = await optimizeImage(heroInput, heroOutput, {
    quality: HERO_QUALITY,
    maxWidth: HERO_MAX_WIDTH,
  });

  console.log(`   ✅ hero-main.webp — ${heroResult.width}×${heroResult.height} — ${formatBytes(heroResult.size)}`);
  console.log();

  // ── Process Categories ───────────────────────────────────────────────────
  for (const cat of categories) {
    console.log(`📁 Processing "${cat.name}" (${cat.files.length} images)...`);

    const outputDir = join(PUBLIC_IMAGES, cat.name);
    await ensureDir(outputDir);

    aspectResults[cat.name] = [];

    for (let i = 0; i < cat.files.length; i++) {
      const srcFile = cat.files[i];
      const inputPath = join(cat.sourceDir, srcFile);
      const outputName = `${cat.outputPrefix}-${padIndex(i + 1)}.webp`;
      const outputPath = join(outputDir, outputName);

      if (!existsSync(inputPath)) {
        console.error(`   ❌ Source not found: ${srcFile}`);
        continue;
      }

      // Get original file size for comparison
      const { size: originalSize } = await sharp(inputPath).metadata();

      const result = await optimizeImage(inputPath, outputPath, {
        quality: DEFAULT_QUALITY,
        maxWidth: DEFAULT_MAX_WIDTH,
      });

      aspectResults[cat.name].push({
        outputName,
        aspect: result.aspect,
        width: result.width,
        height: result.height,
      });

      totalOptimizedSize += result.size;
      totalFiles++;

      console.log(
        `   ✅ ${outputName} — ${result.width}×${result.height} (${result.aspect}) — ${formatBytes(result.size)}`
      );
    }

    console.log();
  }

  // ── Summary ──────────────────────────────────────────────────────────────
  console.log('═══════════════════════════════════════════════════════════');
  console.log(`✨ Optimized ${totalFiles} images + 1 hero`);
  console.log(`📦 Total optimized size: ${formatBytes(totalOptimizedSize)}`);
  console.log('═══════════════════════════════════════════════════════════');
  console.log();

  // ── Output aspect data for manifest reference ────────────────────────────
  console.log('📋 Aspect ratio data (for gallery-manifest.ts):');
  console.log(JSON.stringify(aspectResults, null, 2));
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
