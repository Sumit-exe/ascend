// Copies the built app (dist/) to the repo root, which GitHub Pages serves.
// Run with: npm run site
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const site = path.join(__dirname, '..', '..');
if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('No build found. Run npm run build:pwa first.');

// Remove the previous build's hashed files so old versions don't pile up.
for (const f of fs.readdirSync(site)) {
  if (/^index-[0-9a-f]+\.js$/.test(f) || /\.[0-9a-f]{32}\.ttf$/.test(f)) fs.rmSync(path.join(site, f));
}
for (const f of fs.readdirSync(dist)) fs.copyFileSync(path.join(dist, f), path.join(site, f));
console.log(`Copied ${fs.readdirSync(dist).length} files to the site root. Commit and push to update the live app.`);
