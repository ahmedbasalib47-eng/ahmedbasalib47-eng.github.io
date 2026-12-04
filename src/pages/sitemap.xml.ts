import type { APIRoute } from 'astro';
import { langs, path } from '../i18n/ui';
import { projectsIn, slugOf } from '../data/projects';

/** Sitemap of every page in every language, with links between language versions. */
export const GET: APIRoute = async ({ site }) => {
  const base = site!.origin;
  const pages = ['/', '/projects/', '/research/', '/experience/', '/credentials/', '/about/', '/cv/', '/contact/'];
  for (const p of await projectsIn('en')) pages.push(`/projects/${slugOf(p)}/`);
  const alt = (p: string) => langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${base}${path(l, p)}"/>`).join('');
  const urls = pages.flatMap((p) => langs.map((l) => `<url><loc>${base}${path(l, p)}</loc>${alt(p)}</url>`));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
