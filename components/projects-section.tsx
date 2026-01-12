import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getAllProjectsMeta } from '@/lib/projects';
import { Link } from '@/i18n/routing';

export function ProjectsSection() {
  const t = useTranslations('projects');
  const projects = getAllProjectsMeta();

  return (
    <section id='projetos' className='scroll-mt-24'>
      <h2 className='text-sm uppercase tracking-widest text-primary mb-8'>
        {t('title')}
      </h2>

      <div className='grid gap-8'>
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projetos/${project.slug}`}
            className='group block'
          >
            <article className='grid grid-cols-1 gap-4 md:grid-cols-[200px_1fr] p-4 -mx-4 rounded-lg transition-colors hover:bg-card'>
              <div className='relative aspect-video md:aspect-4/3 overflow-hidden rounded-lg bg-secondary'>
                <Image
                  src={project.coverImage || '/placeholder.svg'}
                  alt={project.title || 'Imagem do projeto'}
                  fill
                  className='object-cover transition-transform duration-300 group-hover:scale-105'
                />
              </div>

              <div className='flex flex-col justify-center'>
                <h3 className='text-foreground font-medium mb-2 flex items-center gap-2 group-hover:text-primary transition-colors'>
                  {project.title || 'Nome do Projeto'}
                  <ArrowUpRight className='w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all' />
                </h3>

                <p className='text-muted-foreground text-sm mb-3 leading-relaxed'>
                  {project.description || ''}
                </p>

                <div className='flex flex-wrap gap-2'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='px-3 py-1 text-xs rounded-full bg-primary/10 text-primary'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
