import yaml from 'js-yaml';
import { marked } from 'marked';

const files = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true });

function parse(path, raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const data = m ? yaml.load(m[1]) || {} : {};
  const body = m ? m[2] : raw;
  const slug = path.split('/').pop().replace(/\.md$/, '');
  const date = data.date ? new Date(data.date) : null;
  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    author: data.author || 'TalentGen',
    image: data.image || '',
    imageAlt: data.imageAlt || '',
    date: date && !isNaN(date) ? date.toISOString() : '',
    html: marked.parse(body),
  };
}

const POSTS = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

export function getPosts() {
  return POSTS;
}

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  });
}
