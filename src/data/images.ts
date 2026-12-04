import type { ImageMetadata } from 'astro';
const all = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.jpg', { eager: true });
export function img(name: string): ImageMetadata { const f = all[`../assets/${name}.jpg`]; if (!f) throw new Error('Missing image: ' + name); return f.default; }
