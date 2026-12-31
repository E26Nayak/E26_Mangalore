import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, urls.length);
assert.ok(urls.length >= 32);
assert.match(robots, /Sitemap: https:\/\/www\.e26media\.com\/sitemap\.xml/);
const titles = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  const html = await readFile('dist/' + (path === '/' ? 'index' : path.slice(1)) + '.html', 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), 'Unique title: ' + path);
  titles.add(title);
  assert.ok(html.includes('<link rel="canonical" href="' + url + '"'), 'Canonical: ' + path);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(html, /<h1(?:\s|>)/);
  assert.ok(!html.includes('<div id="root"></div>'), 'Nonempty rendered content: ' + path);
  const schema = html.match(/<script type="application\/ld\+json" id="page-schema">([^<]+)<\/script>/)?.[1];
  assert.ok(schema && JSON.parse(schema)['@graph'].length >= 3);
  assert.ok(!path.includes('#'));
}
const missing = await readFile('dist/404.html', 'utf8');
assert.match(missing, /noindex, follow/);
assert.match(missing, /Page not found/);
assert.ok(!missing.includes('rel="canonical"'));
console.log('Validated sitemap, robots, initial HTML, metadata, structured data and 404 for ' + urls.length + ' canonical pages.');
