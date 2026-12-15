import { renderToString } from 'react-dom/server';
import App from './App';
import { NOT_FOUND_META, ROUTE_MAP, ROUTES, normalizePathname } from './data/routes';
import { OG_IMAGE_PATH, SITE_NAME, SITE_ORIGIN } from './site';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderRoute(rawPath: string): { html: string; headTags: string } {
  const path = normalizePathname(rawPath);
  const route = ROUTE_MAP[path];
  const html = renderToString(<App initialPath={path} />);

  if (!route) {
    const title = escapeHtml(NOT_FOUND_META.title);
    const desc = escapeHtml(NOT_FOUND_META.metaDescription);
    const headTags = [
      `<title>${title}</title>`,
      `<meta name="description" content="${desc}" />`,
      `<meta name="robots" content="noindex, nofollow" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${desc}" />`,
    ].join('\n    ');
    return { html, headTags };
  }

  const canonicalUrl = `${SITE_ORIGIN}${route.path === '/' ? '/' : route.path}`;
  const ogImageUrl = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;
  const title = escapeHtml(route.title);
  const desc = escapeHtml(route.metaDescription);

  const jsonLdScripts: string[] = [];

  if (route.path === '/') {
    const webAppSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: SITE_ORIGIN,
      applicationCategory: 'GameApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      description: route.metaDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    };
    jsonLdScripts.push(
      `<script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>`
    );
  }

  if (route.faq.length > 0) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
    jsonLdScripts.push(
      `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`
    );
  }

  const headTags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    ...jsonLdScripts,
  ].join('\n    ');

  return { html, headTags };
}

export { ROUTES, SITE_ORIGIN };
