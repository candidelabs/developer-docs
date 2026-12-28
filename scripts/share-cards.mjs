#!/usr/bin/env node

/**
 * Draw a share card (the image a link unfurls into) for every docs page.
 *
 * Pages name a generic product image in their front matter, or inherit the
 * site default. After the build, this script replaces that generic image with
 * a card carrying the page's own heading, plus the flower and logo of the
 * product the image stands for. A page that names any other image keeps it.
 *
 * The home page, search, tags and blog listings have no heading worth showing,
 * so they keep the default card, static/img/posters/candide-meta.jpg. Redraw
 * that one with `node scripts/share-cards.mjs --default`.
 *
 * The layout matches the share cards on candide.dev (landing page repo,
 * src/lib/og).
 */

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import sharp from 'sharp';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(ROOT, 'build');
const ASSETS = path.join(ROOT, 'scripts/share-cards');
const DEFAULT_CARD = path.join(ROOT, 'static/img/posters/candide-meta.jpg');
const DEFAULT_TITLE = 'Docs for wallets, payments and deposits.';
const SITE = 'https://docs.candide.dev';
const OUT = 'img/share';

const WIDTH = 1200;
const HEIGHT = 630;
const BAND = 252;
const LOGO = 64;

// Generic images that get replaced, and the brand each one stands for.
const BRANDS = {
  '/img/posters/candide-meta.jpg': 'candide',
  '/img/posters/abstractionkit-meta.png': 'abstractionkit',
  '/img/posters/paymaster-meta.png': 'instagas',
  '/img/posters/voltaire-meta.png': 'voltaire',
};
// Listings and utility pages: nothing specific to say in a title.
const SKIP = /^(index|404|search|blog|(blog\/)?(page|tags|authors|archive)(\/.*)?)$/;

const el = (type, style, children) => ({ type, props: { style, children } });
const img = (src, width, height) => ({ type: 'img', props: { src, width, height } });

const font = await readFile(path.join(ROOT, 'node_modules/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff'));

const brandCache = {};
function brandAssets(brand) {
  brandCache[brand] ??= (async () => {
    const photo = await readFile(path.join(ASSETS, `${brand}.jpg`));
    // The logo files carry different amounts of empty canvas; trim it so every
    // logo sits on the same edge.
    const { data, info } = await sharp(path.join(ASSETS, `${brand}.svg`), { density: 300 })
      .trim().resize({ height: LOGO * 2 }).png().toBuffer({ resolveWithObject: true });
    return {
      photo: `data:image/jpeg;base64,${photo.toString('base64')}`,
      logo: `data:image/png;base64,${data.toString('base64')}`,
      logoWidth: Math.round(info.width / 2),
    };
  })();
  return brandCache[brand];
}

async function drawCard(title, brand) {
  const { photo, logo, logoWidth } = await brandAssets(brand);
  const size = title.length <= 44 ? 80 : title.length <= 72 ? 66 : 54;
  const svg = await satori(
    el('div', { width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', backgroundColor: '#0A0A0A', color: '#F2F0EA', fontFamily: 'DM Sans' }, [
      img(photo, WIDTH, BAND),
      el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1, padding: '44px 64px' }, [
        el('div', { fontSize: size, fontWeight: 500, lineHeight: 1.04, letterSpacing: -0.04 * size, maxWidth: 1040, textWrap: 'balance' }, title),
        el('div', { display: 'flex', justifyContent: 'flex-end' }, [img(logo, logoWidth, LOGO)]),
      ]),
    ]),
    { width: WIDTH, height: HEIGHT, fonts: [{ name: 'DM Sans', weight: 500, style: 'normal', data: font }] },
  );
  return sharp(Buffer.from(svg)).jpeg({ quality: 86, chromaSubsampling: '4:4:4' }).toBuffer();
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", '#39': "'", nbsp: ' ' };

function pageTitle(html) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  if (!h1) return null;
  return h1
    .replace(/<[^>]+>/g, '')
    .replace(/&([#\w]+);/g, (m, name) => ENTITIES[name] ?? m)
    .replace(/[\u200b\ufe0f]|\p{Extended_Pictographic}/gu, '')
    .replace(/Candide's /g, '') // the logo already says it
    .replace(/: .*$/, '') // the part after a colon is there for search engines
    .replace(/ \| (.+)$/, ' ($1)')
    .replace(/\s+/g, ' ')
    .trim();
}

async function main() {
  const files = (await readdir(BUILD, { recursive: true })).filter((f) => f.endsWith('.html'));
  await mkdir(path.join(BUILD, OUT), { recursive: true });
  let drawn = 0;

  async function processPage(file) {
    const slug = file.split(path.sep).join('/').replace(/(\/index)?\.html$/, '');
    if (SKIP.test(slug)) return;
    const full = path.join(BUILD, file);
    const html = await readFile(full, 'utf8');
    const current = html.match(/property="?og:image"? content="?([^" >]+)/)?.[1];
    let brand = current && BRANDS[current.replace(SITE, '')];
    // Some SDK pages inherit the site default instead of naming the SDK image.
    if (brand === 'candide' && slug.startsWith('wallet/abstractionkit/')) brand = 'abstractionkit';
    const title = brand && pageTitle(html);
    if (!title) return;

    const card = `${OUT}/${slug.replaceAll('/', '--')}.jpg`;
    await writeFile(path.join(BUILD, card), await drawCard(title, brand));
    // Absolute URLs only appear in og:image, twitter:image and structured data.
    await writeFile(full, html.replaceAll(current, `${SITE}/${card}`));
    drawn += 1;
  }

  const queue = [...files];
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (queue.length) await processPage(queue.pop());
  }));

  // Zero means the markup changed and every link would unfurl generically.
  if (!drawn) throw new Error('share-cards: no page matched, check the og:image markup');
  console.log(`share-cards: drew ${drawn} cards`);
}

if (process.argv.includes('--default')) {
  await writeFile(DEFAULT_CARD, await drawCard(DEFAULT_TITLE, 'candide'));
} else {
  await main();
}
