'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, type Project } from '@/lib/projects';
import { MarkdownRenderer } from '@/components/markdown-renderer';
import { ProjectGallery } from '@/components/project-gallery';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function ProjectPage() {
  const params = useParams();
  const slug = params.slug as string;
  const t = useTranslations('projects');
  const locale = useLocale();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProject() {
      setLoading(true);
      const projectData = await getProjectBySlug(slug, locale as 'pt' | 'en');
      setProject(projectData || null);
      setLoading(false);
    }
    loadProject();
  }, [slug, locale]);

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">
          {t('loading')}
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t('notFound')}</h1>
          <Link href="/#projetos" className="text-primary hover:underline">
            {t('backToProjects')}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/#projetos"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{t('backToProjects')}</span>
        </Link>

        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.date && (
            <p className="text-sm text-muted-foreground">{project.date}</p>
          )}
        </header>

        <ProjectGallery images={project.images} title={project.title} />

        <article className="mt-8">
          <MarkdownRenderer content={project.content} />
        </article>

        <nav className="mt-16 pt-8 border-t border-border">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('viewAllProjects')}
          </Link>
        </nav>
      </div>
    </main>
  );
}
