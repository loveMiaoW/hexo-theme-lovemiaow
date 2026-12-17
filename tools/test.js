'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const required = [
  '_config.yml', 'package.json', 'README.md', 'LICENSE',
  'layout/layout.ejs', 'layout/index.ejs', 'layout/post.ejs',
  'layout/archive.ejs', 'layout/category.ejs', 'layout/tag.ejs',
  'layout/_partial/sidebar.ejs', 'scripts/sidebar.js',
  'source/css/docute.css', 'source/css/layout.css',
  'source/css/noteserver-theme.css', 'source/js/main.js', 'source/js/line.js'
];
for (const file of required) {
  assert.ok(fs.existsSync(path.join(root, file)), `Missing ${file}`);
}
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
assert.equal(pkg.name, 'hexo-theme-lovemiaow');
assert.ok(pkg.engines.hexo);
const layout = fs.readFileSync(path.join(root, 'layout/layout.ejs'), 'utf8');
assert.ok(layout.includes('lovemiaowSidebar()'));
assert.ok(!layout.includes('docuteSidebar()'));
for (const file of ['scripts/sidebar.js', 'tools/test.js', 'source/js/main.js']) {
  execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'pipe' });
}
console.log('Theme structure and JavaScript syntax checks passed.');
