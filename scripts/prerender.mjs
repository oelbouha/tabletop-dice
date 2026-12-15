import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const distSsrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.resolve(distDir, 'index.html');

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntryPath = path.resolve(distSsrDir, 'entry-server.js');
  const { renderRoute, ROUTES, SITE_ORIGIN } = await import(pathToFileURL(serverEntryPath).href);

  const headPattern = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/;
  if (!headPattern.test(template)) {
    throw new Error('Missing <!--app-head-start--> ... <!--app-head-end--> markers in dist/index.html');
  }

  for (const route of ROUTES) {
    const { html, headTags } = renderRoute(route.path);
    const pageHtml = template
      .replace(headPattern, headTags)
      .replace('<!--app-html-->', html);

    if (route.path === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const slug = route.path.replace(/^\//, '');
      const targetDir = path.resolve(distDir, slug);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), pageHtml, 'utf-8');
    }
  }

  // Prerender custom 404 page
  const notFound = renderRoute('/404');
  const notFoundHtml = template
    .replace(headPattern, notFound.headTags)
    .replace('<!--app-html-->', notFound.html);
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate sitemap.xml
  const today = new Date().toISOString().split('T')[0];
  const urlEntries = ROUTES.map((route) => {
    const loc = `${SITE_ORIGIN}${route.path === '/' ? '/' : route.path}`;
    const priority = route.path === '/' ? '1.0' : '0.8';
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  // Generate robots.txt
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Clean temporary SSR build directory
  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log(`Prerendered ${ROUTES.length} routes + 404.html, sitemap.xml, and robots.txt.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
