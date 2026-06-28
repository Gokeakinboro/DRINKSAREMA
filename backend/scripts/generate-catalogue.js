/*
 * generate-catalogue.js
 * One-off local generator. Reads the DrinksArena product CSV, normalises it,
 * maps each row to a category slug, fetches a best-effort product image from
 * Openverse (with a per-category cached fallback), and writes catalogue-data.json
 * which the server-side seed (seed-catalogue.js) consumes.
 *
 * Run locally (where there is internet):  node scripts/generate-catalogue.js
 */
const fs = require('fs');
const path = require('path');

const CSV_PATH = process.env.CSV_PATH ||
  'C:/Users/Goke/Desktop/downloads/website products drinks arena.csv';
const OUT_PATH = path.join(__dirname, 'catalogue-data.json');

// ---------- CSV parsing (handles quoted fields) ----------
function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; }
        else inQ = false;
      } else cur += c;
    } else {
      if (c === '"') inQ = true;
      else if (c === ',') { out.push(cur); cur = ''; }
      else cur += c;
    }
  }
  out.push(cur);
  return out;
}

// ---------- helpers ----------
function slugify(s) {
  return s.toString().toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function deriveBrand(name) {
  const words = name.trim().split(/\s+/);
  const stop = /^(\d|x\d|pack|\d+ml|\d+cl|\d+ltr|\d+l|\d+cl)/i;
  const brand = [];
  for (const w of words) {
    if (brand.length >= 2) break;
    if (/^\d+(ml|cl|ltr|l)?$/i.test(w) || /^x\d+$/i.test(w) || /^pack$/i.test(w)) break;
    brand.push(w);
  }
  return (brand.join(' ') || words[0] || 'DrinksArena').trim();
}

function deriveVolumeMl(name) {
  const ml = name.match(/(\d+(?:\.\d+)?)\s*ml/i);
  if (ml) return Math.round(parseFloat(ml[1]));
  const cl = name.match(/(\d+(?:\.\d+)?)\s*cl/i);
  if (cl) return Math.round(parseFloat(cl[1]) * 10);
  const ltr = name.match(/(\d+(?:\.\d+)?)\s*(?:ltr|l)\b/i);
  if (ltr) return Math.round(parseFloat(ltr[1]) * 1000);
  return null;
}

// CSV category -> DB category slug (leaf subcategory)
function mapCategory(rawCat, name) {
  const c = (rawCat || '').trim().toUpperCase().replace(/\s+/g, ' ');
  const n = (name || '').toUpperCase();
  const has = (s) => c.includes(s);
  if (has('ACCESSOR')) return 'accessories';
  if (has('NON ALCOHOLIC') || has('NON-ALCOHOLIC')) return 'alcohol-free-wine';
  if (has('SPARKLING')) return 'sparkling';
  if (has('CHAMPAGNE')) return 'champagne';
  if (has('RED WINE')) return 'red-wine';
  if (has('WHITE WINE')) return 'white-wine';
  if (has('ROSE WINE') || has('ROSÉ')) return 'rose';
  if (has('WHISK')) return 'whiskey';
  if (has('VODKA')) return 'vodka';
  if (has('TEQUILA')) return 'tequila';
  if (has('COGNAC')) return 'cognac';
  if (has('BRANDY')) return 'brandy';
  if (has('LIQUEUR') || has('LIQUOR')) return 'liqueurs';
  if (has('BITTERS')) return 'bitters';
  if (has('RUM')) return 'rum';
  if (has('GIN')) return 'gin';
  if (has('ENERGY')) return 'energy-drinks';
  if (has('MALT')) return 'malt';
  if (has('YOGHURT') || has('YOGURT')) return 'yoghurt-dairy';
  if (has('JUICE')) return 'juices';
  if (has('WATER')) return 'water';
  if (has('SOFT DRINK')) return 'sodas';
  if (has('BEER')) return 'lager';
  if (has('WINE')) return 'red-wine';
  // empty / unknown -> infer from name
  if (n.includes('WHITE')) return 'white-wine';
  if (n.includes('ROSE') || n.includes('ROSÉ')) return 'rose';
  if (n.includes('RED')) return 'red-wine';
  return 'sodas';
}

// Openverse query terms used for the per-category fallback image
const CATEGORY_QUERY = {
  bitters: 'herbal bitters bottle', 'red-wine': 'red wine bottle',
  'white-wine': 'white wine bottle', rose: 'rose wine bottle',
  sparkling: 'sparkling wine bottle', champagne: 'champagne bottle',
  'alcohol-free-wine': 'grape juice bottle', juices: 'fruit juice bottle',
  sodas: 'soft drink bottle', water: 'bottled water', 'energy-drinks': 'energy drink can',
  malt: 'malt drink bottle', 'yoghurt-dairy': 'yoghurt drink bottle',
  whiskey: 'whisky bottle', vodka: 'vodka bottle', rum: 'rum bottle',
  gin: 'gin bottle', tequila: 'tequila bottle', cognac: 'cognac bottle',
  brandy: 'brandy bottle', liqueurs: 'cream liqueur bottle', lager: 'beer bottle',
  accessories: 'wine gift accessory',
};

// ---------- Openverse image search ----------
const UA = 'drinks-arena-catalogue-seed/1.0 (contact: admin@drinksarena.ng)';
function cleanQuery(name) {
  return name
    .replace(/pack\s*x?\s*\d+/ig, ' ')
    .replace(/\bx\s*\d+\b/ig, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*(ml|cl|ltr|l)\b/ig, ' ')
    .replace(/\b\d{2,}\b/g, ' ')
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function tokens(name) {
  return cleanQuery(name).toLowerCase().split(' ')
    .filter(w => w.length >= 4 &&
      !['wine','bottle','pack','classic','premium','original','sweet','blanc','swt'].includes(w));
}
async function openverseSearch(q) {
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}` +
    `&page_size=8&mature=false&aspect_ratio=tall,square&license_type=all`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (res.status === 429) { await sleep(3000 * (attempt + 1)); continue; }
      if (!res.ok) return [];
      const j = await res.json();
      return j.results || [];
    } catch (e) {
      await sleep(1500 * (attempt + 1));
    }
  }
  return [];
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const catFallbackCache = {};
async function categoryFallback(slug) {
  if (catFallbackCache[slug] !== undefined) return catFallbackCache[slug];
  const results = await openverseSearch(CATEGORY_QUERY[slug] || 'drink bottle');
  const img = results.length ? results[0].thumbnail : null;
  catFallbackCache[slug] = img;
  return img;
}

async function productImage(name, slug) {
  const q = cleanQuery(name);
  const toks = tokens(name);
  const results = await openverseSearch(q + ' bottle');
  for (const r of results) {
    const hay = ((r.title || '') + ' ' + (r.tags || []).map(t => t.name).join(' ')).toLowerCase();
    if (toks.some(t => hay.includes(t))) return { url: r.thumbnail, matched: true };
  }
  const fb = await categoryFallback(slug);
  return { url: fb, matched: false };
}

// ---------- main ----------
async function main() {
  const raw = fs.readFileSync(CSV_PATH, 'utf8');
  const lines = raw.split(/\r?\n/).filter(l => l.trim().length);
  const rows = lines.slice(1); // drop header

  const seenSlug = new Set();
  const products = [];
  let idx = 0;
  for (const line of rows) {
    const cols = parseCsvLine(line);
    const name = (cols[0] || '').trim();
    if (!name) continue;
    const rawCat = (cols[1] || '').trim();
    const priceStr = (cols[2] || '').trim();
    const price = parseInt(priceStr.replace(/[^\d]/g, ''), 10) || 0;
    const categorySlug = mapCategory(rawCat, name);

    let slug = slugify(name);
    if (!slug) slug = 'product';
    let unique = slug, n = 2;
    while (seenSlug.has(unique)) unique = `${slug}-${n++}`;
    seenSlug.add(unique);
    idx++;

    products.push({
      name,
      slug: unique,
      sku: 'DA' + String(idx).padStart(4, '0'),
      brand: deriveBrand(name),
      categorySlug,
      rawCategory: rawCat,
      unitPrice: price,
      volumeMl: deriveVolumeMl(name),
      stockQuantity: price > 0 ? 50 : 0,
      inStock: price > 0,
    });
  }

  console.log(`Parsed ${products.length} products. Fetching images from Openverse...`);

  // fetch images with limited concurrency
  const CONC = 4;
  let done = 0, matched = 0;
  let cursor = 0;
  async function worker() {
    while (cursor < products.length) {
      const p = products[cursor++];
      const img = await productImage(p.name, p.categorySlug);
      p.images = img.url ? [img.url] : [];
      p.imageMatched = img.matched;
      if (img.matched) matched++;
      done++;
      if (done % 20 === 0) console.log(`  ${done}/${products.length} (exact matches: ${matched})`);
      await sleep(150);
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));

  fs.writeFileSync(OUT_PATH, JSON.stringify(products, null, 2));
  const oos = products.filter(p => !p.inStock).length;
  const noImg = products.filter(p => !p.images.length).length;
  console.log(`\nDone. ${products.length} products written to ${OUT_PATH}`);
  console.log(`  exact image matches: ${matched}, category-fallback: ${products.length - matched - noImg}, no image: ${noImg}`);
  console.log(`  out of stock (no price): ${oos}`);
}

main().catch(e => { console.error(e); process.exit(1); });
