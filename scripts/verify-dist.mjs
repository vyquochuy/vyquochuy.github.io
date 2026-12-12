import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve('dist');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory does not exist. Run `npm run build` first.');
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const allFiles = walk(distDir);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));

const errors = [];

// 1. Check broken internal links, missing local assets, and trailing slashes
for (const htmlFile of htmlFiles) {
  const relFile = path.relative(distDir, htmlFile).replace(/\\/g, '/');
  const html = fs.readFileSync(htmlFile, 'utf8');

  // Verify href/src attributes pointing to root-relative paths
  const attrMatches = [...html.matchAll(/\b(?:href|src)=["'](\/[^"'#?]+)(?:[?#][^"']*)?["']/g)];
  for (const m of attrMatches) {
    const target = m[1];
    // Ignore Pagefind virtual runtime path if ever statically mentioned
    if (target.startsWith('/_astro/') || target.startsWith('/placeholders/') || target.startsWith('/pagefind/')) {
      const assetPath = path.join(distDir, target.slice(1));
      if (!fs.existsSync(assetPath)) {
        errors.push(`[${relFile}] Missing asset: ${target}`);
      }
      continue;
    }

    if (target === '/rss.xml' || target === '/favicon.svg' || target === '/og-image.png' || target === '/og-default.png' || target === '/robots.txt' || target === '/sitemap-index.xml') {
      const assetPath = path.join(distDir, target.slice(1));
      if (!fs.existsSync(assetPath)) {
        errors.push(`[${relFile}] Missing static file: ${target}`);
      }
      continue;
    }

    // Internal HTML route check
    if (!target.endsWith('/') && !path.extname(target)) {
      errors.push(`[${relFile}] Internal link missing trailing slash: ${target}`);
    }

    const clean = target.replace(/^\//, '');
    const candidateIndex = path.join(distDir, clean, 'index.html');
    const candidateExact = path.join(distDir, clean);
    if (!fs.existsSync(candidateIndex) && !fs.existsSync(candidateExact)) {
      errors.push(`[${relFile}] Broken internal link: ${target}`);
    }
  }

  // Verify JSON-LD syntax on any page that includes it
  const jsonLdBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/g)];
  for (const block of jsonLdBlocks) {
    try {
      JSON.parse(block[1]);
    } catch (e) {
      errors.push(`[${relFile}] Invalid JSON-LD: ${e.message}`);
    }
  }
}

// 2. Verify draft exclusion
const sentinels = ['DRAFT_SENTINEL_DO_NOT_PUBLISH', 'sample-draft-hidden-check', 'draft-only-tag'];
for (const file of allFiles) {
  if (/\.(html|xml|json|js|pf_meta)$/.test(file)) {
    const content = fs.readFileSync(file, 'utf8');
    for (const sentinel of sentinels) {
      if (content.includes(sentinel)) {
        errors.push(`[${path.relative(distDir, file)}] Draft sentinel leaked: ${sentinel}`);
      }
    }
  }
}

// 3. Verify RSS, sitemap, robots, and headers exist
for (const required of ['rss.xml', 'sitemap-index.xml', 'sitemap-0.xml', 'robots.txt', '_headers', 'og-image.png', 'pagefind/pagefind.js']) {
  if (!fs.existsSync(path.join(distDir, required))) {
    errors.push(`Missing required output artifact: dist/${required}`);
  }
}

// 4. Report JS sizes across key pages
const samplePages = [
  'index.html',
  'projects/index.html',
  'writing/index.html',
  'about/index.html',
  'writing/sample-idempotent-http-apis/index.html',
  'writing/sample-structured-tool-calling-flow/index.html',
];

console.log('=== Client JS Gzipped Sizes ===');
for (const rel of samplePages) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, 'utf8');
  const srcs = [...html.matchAll(/<script[^>]*\bsrc=["']([^"']+)["']/g)].map((m) => m[1]);
  const inlines = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);

  let extGz = 0;
  for (const s of srcs) {
    const p = path.join(distDir, s.replace(/^\//, ''));
    if (fs.existsSync(p)) {
      extGz += zlib.gzipSync(fs.readFileSync(p)).length;
    }
  }
  let inGz = 0;
  for (const code of inlines) {
    inGz += zlib.gzipSync(Buffer.from(code, 'utf8')).length;
  }
  console.log(`  ${rel}: external=${extGz}B, inline=${inGz}B, total=${extGz + inGz}B`);
}

if (errors.length > 0) {
  console.error('\nVerification FAILED:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log(`\nVerification PASSED across ${htmlFiles.length} HTML files.`);
