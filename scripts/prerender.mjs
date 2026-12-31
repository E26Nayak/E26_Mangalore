import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { PAGES, ORIGIN, schemaFor, render } from '../.seo-render/entry-server.js';
const template = await readFile('dist/index.html', 'utf8');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = v => JSON.stringify(v).replaceAll('<', '\\u003c');
for (const { path, title, description } of [...PAGES, {path: '/404', title: 'Page not found | E26 Media', description: 'This page could not be found.'}]) {
  const known = path !== '/404';
  const html = template.replace(/<title>[\s\S]*?<\/title>/, '<title>' + escape(title) + '</title>')
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/, '<meta name="description" content="' + escape(description) + '" />')
    .replace('</head>', '<meta name="robots" content="' + (known ? 'index, follow' : 'noindex, follow') + '" />\n' +
      (known ? '<link rel="canonical" href="' + ORIGIN + path + '" />\n<script type="application/ld+json" id="page-schema">' + json(schemaFor(path)) + '</script>\n' : '') + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>');
  const out = join('dist', path === '/' ? 'index.html' : path.slice(1) + '.html');
  await mkdir(dirname(out), {recursive: true});
  await writeFile(out, html);
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + PAGES.map(p => '  <url><loc>' + escape(ORIGIN + p.path) + '</loc></url>').join('\n') + '\n</urlset>\n');
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + ORIGIN + '/sitemap.xml\n');
await rm('.seo-render', {recursive: true, force: true});
console.log('Pre-rendered ' + PAGES.length + ' canonical pages and a 404 page.');
