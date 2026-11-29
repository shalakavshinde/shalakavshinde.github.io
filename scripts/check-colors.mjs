#!/usr/bin/env node
// Guard: fail if any color outside the 11-token palette appears in the site source.
// Run with `npm run check:colors`. The token definitions file is the only exception.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SCAN = ['src', 'public', 'assets', 'index.html'];
const EXEMPT = new Set(['src/styles/tokens.css']);
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.scss', '.svg', '.html', '.json', '.md']);

const PALETTE_HEX = new Set(
  ['#0F172A', '#475569', '#64748B', '#E2E8F0', '#F8FAFC', '#FFFFFF', '#1E3A8A', '#E8EBF3', '#C9A227', '#8A6D12', '#CBD5E1'],
);
// Narrow, documented exceptions (nothing else may use these values):
// - The blueprint background drawings (public/bg/*.svg, used only as CSS background
//   images) bake in a gold-tint stroke that is intentionally kept as supplied.
// - The Awards-tab drawing (AwardsStackIllustration) keeps its supplied gold-tint and
//   cream fills, and the Service-tab drawing its gold-tint star glow; allowed in those files only.
const EXTRA_HEX_BY_PATH = [
  { prefix: 'public/bg/', hex: new Set(['#E4D193']) },
  { prefix: 'src/components/AwardsStackIllustration.tsx', hex: new Set(['#E4D193', '#F6EFD6']) },
  { prefix: 'src/components/ServiceIllustration.tsx', hex: new Set(['#E4D193']) },
];
// - CSS masks use black only for its alpha channel (nothing is painted), so black is
//   allowed inside mask-image declarations.
const MASK_LINE = /mask-image\s*:/;
const MASK_ALPHA = /#000\b|#000000\b|rgba?\(\s*0\s*,\s*0\s*,\s*0\s*(?:,\s*[\d.]+\s*)?\)/g;

const TOKENS = new Set([
  'ink', 'body', 'muted', 'border', 'background', 'surface', 'navy', 'navy-tint', 'gold', 'gold-text', 'on-dark',
  'transparent', 'current', 'inherit',
]);
// Tailwind's default palette families (any of these as a color class is a violation)
const TW_FAMILIES =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black|primary';
const TW_PREFIX =
  '(?:text|bg|border(?:-[trblxyse])?|divide|ring-offset|ring|fill|stroke|from|via|to|outline|decoration|placeholder|accent|caret|shadow)';

const RULES = [
  {
    name: 'hex color not in palette',
    re: /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/g,
    bad: (m) => !PALETTE_HEX.has(m.toUpperCase()),
  },
  { name: 'rgb()/hsl() color', re: /\b(?:rgba?|hsla?)\(/g, bad: () => true },
  {
    name: 'Tailwind default-palette color class',
    re: new RegExp(`(?<![\\w-])${TW_PREFIX}-(?:${TW_FAMILIES})(?:-\\d{2,3})?(?:/\\d+)?(?![\\w-])`, 'g'),
    bad: () => true,
  },
  {
    name: 'Tailwind arbitrary color value',
    re: new RegExp(`(?<![\\w-])${TW_PREFIX}-\\[(?:#|rgb|hsl|color:)[^\\]]*\\]`, 'g'),
    bad: () => true,
  },
  {
    name: 'palette token with opacity modifier (colors must be solid)',
    re: new RegExp(`(?<![\\w-])${TW_PREFIX}-([a-z-]+)/(?:\\d+|\\[[^\\]]+\\])(?![\\w-])`, 'g'),
    bad: (m, g1) => TOKENS.has(g1),
  },
  {
    name: 'named CSS color',
    re: /\b(?:color|background(?:-color)?|fill|stroke|stop-color|stopColor|border(?:-color)?|outline-color)\s*[:=]\s*["'{]?\s*["']?(white|black|red|blue|green|yellow|orange|purple|gray|grey|navy|gold|silver)\b/g,
    bad: () => true,
  },
];

function walk(p, out) {
  if (!existsSync(p)) return out;
  if (statSync(p).isDirectory()) {
    for (const e of readdirSync(p)) if (e !== 'node_modules' && !e.startsWith('.')) walk(join(p, e), out);
  } else if (TEXT_EXT.has(extname(p))) out.push(p);
  return out;
}

const files = SCAN.flatMap((s) => walk(join(ROOT, s), []));
const problems = [];
for (const file of files) {
  const rel = relative(ROOT, file);
  if (EXEMPT.has(rel)) continue;
  let text = readFileSync(file, 'utf8');
  // Comments in CSS are documentation, not colors in use (keep newlines so line numbers stay right)
  if (/\.s?css$/.test(file)) text = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const extraHex = new Set(EXTRA_HEX_BY_PATH.filter((e) => rel.startsWith(e.prefix)).flatMap((e) => [...e.hex]));
  text.split('\n').forEach((raw, i) => {
    const line = MASK_LINE.test(raw) ? raw.replace(MASK_ALPHA, '') : raw;
    for (const rule of RULES) {
      for (const m of line.matchAll(rule.re)) {
        if (rule.name.startsWith('hex') && extraHex.has(m[0].toUpperCase())) continue;
        if (rule.bad(m[0], m[1])) problems.push(`${rel}:${i + 1}  ${m[0]}  (${rule.name})`);
      }
    }
  });
}

if (problems.length) {
  console.error(`check:colors FAILED — ${problems.length} color(s) outside the palette:\n`);
  console.error(problems.map((p) => '  ' + p).join('\n'));
  console.error('\nUse a palette token (see src/styles/tokens.css / tailwind.config.js) instead.');
  process.exit(1);
}
if (files.length === 0) {
  console.error('check:colors FAILED — no files found to scan (check the SCAN paths).');
  process.exit(1);
}
console.log(`check:colors passed — ${files.length} files scanned, only palette colors found.`);
