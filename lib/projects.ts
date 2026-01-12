import type { Locale } from '@/i18n/config';

export interface Project {
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  tags: string[];
  date: string;
  images: string[];
  content: string;
}

export interface ProjectMeta {
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  tags: string[];
  date: string;
}

export const projectsMeta: ProjectMeta[] = [
  {
    slug: 'agro-guia',
    title: 'Agro Guia',
    description: 'Projeto Agro Guia',
    coverImage: '/projects/agro-guia/cover.png',
    tags: [
      'ViteJS',
      'TypeScript',
      'React Native',
      'NestJS',
      'Prisma',
      'Docker',
    ],
    date: '2026',
  },
];

export function getAllProjectsMeta(): ProjectMeta[] {
  return projectsMeta;
}

export function getProjectMetaBySlug(slug: string): ProjectMeta | undefined {
  return projectsMeta.find((project) => project.slug === slug);
}

export async function getProjectContent(
  slug: string,
  locale: Locale = 'pt',
): Promise<string> {
  try {
    const response = await fetch(`/api/projects/${slug}?locale=${locale}`);

    if (!response.ok) {
      return '';
    }

    const data = await response.json();
    return data.content || '';
  } catch {
    return '';
  }
}

export async function getProjectImages(slug: string): Promise<string[]> {
  try {
    const response = await fetch(`/api/projects/${slug}/images`);
    if (!response.ok) {
      return [];
    }
    const data = await response.json();
    return data.images || [];
  } catch {
    return [];
  }
}

export async function getProjectBySlug(
  slug: string,
  locale: Locale = 'pt',
): Promise<Project | undefined> {
  const meta = getProjectMetaBySlug(slug);
  if (!meta) return undefined;

  const [content, images] = await Promise.all([
    getProjectContent(slug, locale),
    getProjectImages(slug),
  ]);

  return {
    ...meta,
    images,
    content,
  };
}

export async function getAllProjectSlugs(): Promise<string[]> {
  try {
    const response = await fetch('/api/projects');
    if (!response.ok) {
      return projectsMeta.map((p) => p.slug);
    }
    const data = await response.json();
    return data.slugs || projectsMeta.map((p) => p.slug);
  } catch {
    return projectsMeta.map((p) => p.slug);
  }
}
