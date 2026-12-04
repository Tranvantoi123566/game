// Copies the static site into dist/ for Cloudflare Pages.
// Only the files the game actually needs are included.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');

const entries = [
  'index.html',
  'favicon.ico',
  'ads.txt',
  'css',
  'js',
  'images',
  'node_modules/animate.css/animate.min.css',
  'node_modules/jquery/dist/jquery.min.js',
];

function copy(source, target) {
  if (!fs.existsSync(source)) {
    throw new Error(`Missing required path: ${path.relative(root, source)}`);
  }

  const stat = fs.statSync(source);

  if (stat.isDirectory()) {
    fs.mkdirSync(target, { recursive: true });
    for (const name of fs.readdirSync(source)) {
      copy(path.join(source, name), path.join(target, name));
    }
    return;
  }

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}

fs.rmSync(out, { recursive: true, force: true });

for (const entry of entries) {
  copy(path.join(root, entry), path.join(out, entry));
}

const files = fs.readdirSync(out, { recursive: true }).length;
console.log(`Built dist/ (${files} entries)`);
