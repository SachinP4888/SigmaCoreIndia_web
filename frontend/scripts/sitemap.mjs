// Rebuilds public/sitemap.xml with product pages.
// Live data: API_URL=https://your-domain npm run sitemap  (without API_URL it uses the sample products)
import { readFile, writeFile } from 'node:fs/promises';

const SITE = process.env.SITE_URL || 'https://www.sigmacore.in';
const pages = ['/', '/about', '/products', '/technology', '/mobile-app', '/downloads', '/support', '/contact'];

let products;
if (process.env.API_URL) {
  const res = await fetch(process.env.API_URL + '/api/products');
  if (!res.ok) throw new Error('Could not load products: ' + res.status);
  products = await res.json();
} else {
  products = JSON.parse(await readFile(new URL('../../backend/scripts/seed/products.json', import.meta.url), 'utf8'));
}

for (const p of products) if (p.slug) pages.push('/products/' + encodeURIComponent(p.slug));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log('Sitemap: ' + pages.length + ' pages');
