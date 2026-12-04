import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';
/** Projects in one language, sorted by code. */
export async function projectsIn(lang: Lang) {
  return (await getCollection('projects', (e) => e.id.startsWith(lang + '/'))).sort((a, b) => a.data.code.localeCompare(b.data.code));
}
export const slugOf = (e: { id: string }) => e.id.split('/').pop()!;
