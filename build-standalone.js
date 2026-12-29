#!/usr/bin/env node
// Bundles LAMMA (لمة) into a single offline-ready standalone HTML file (with embedded fonts & 48 category photos)
const fs = require('fs');
const path = require('path');

const root = __dirname;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let css = fs.readFileSync(path.join(root, 'css/styles.css'), 'utf8');

// Inline local TTF game fonts as base64 @font-face data URIs so they render identically 100% offline
const fontsDir = path.join(root, 'assets/fonts');
let embeddedFontCount = 0;
if (fs.existsSync(fontsDir)) {
  for (const file of fs.readdirSync(fontsDir).sort()) {
    if (!file.endsWith('.ttf')) continue;
    const b64 = fs.readFileSync(path.join(fontsDir, file)).toString('base64');
    const relUrl = `../assets/fonts/${file}`;
    if (css.includes(relUrl)) {
      css = css.split(relUrl).join(`data:font/ttf;base64,${b64}`);
      embeddedFontCount++;
    }
  }
}

const scripts = [
  'js/data/categories_gaming.js',
  'js/data/categories_pop.js',
  'js/data/categories_knowledge.js',
  'js/data/core_blitz.js',
  'js/data/media_clues.js',
  'js/audio.js',
  'js/game.js'
].map((rel) => {
  const code = fs.readFileSync(path.join(root, rel), 'utf8');
  return `<!-- ${rel} -->\n<script>\n${code}\n</script>`;
}).join('\n');

// Embed all 48 category cover images as inline base64 data URIs
const catImgDir = path.join(root, 'assets/categories');
const catImgMap = {};
if (fs.existsSync(catImgDir)) {
  for (const file of fs.readdirSync(catImgDir).sort()) {
    if (!file.endsWith('.jpg')) continue;
    const id = file.replace(/\.jpg$/, '');
    const b64 = fs.readFileSync(path.join(catImgDir, file)).toString('base64');
    catImgMap[id] = `data:image/jpeg;base64,${b64}`;
  }
}
const imgScript = `<!-- embedded category cover art (${Object.keys(catImgMap).length} images) -->\n<script>\nwindow.VOLT_CATEGORY_IMAGES = ${JSON.stringify(catImgMap)};\n</script>\n`;

let out = html.replace(
  '<link rel="stylesheet" href="css/styles.css" />',
  () => `<style>\n${css}\n</style>`
);

out = out.replace(
  /<!-- Data & Engine Scripts -->[\s\S]*?<\/body>/,
  () => `${imgScript}${scripts}\n</body>`
);

const distDir = path.join(root, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outFile = path.join(distDir, 'lamma-standalone.html');
fs.writeFileSync(outFile, out, 'utf8');
console.log(`Built ${outFile} (${(out.length / 1024).toFixed(1)} KB, ${Object.keys(catImgMap).length} images, ${embeddedFontCount} embedded fonts)`);
