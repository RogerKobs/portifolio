'use client';

import { useTranslations } from 'next-intl';

interface Experience {
  period: string;
  title: string;
  company: string;
  companyUrl?: string;
  description: string;
  technologies: string[];
}

export function ExperienceSection() {
  const t = useTranslations('experience');

  const items = t.raw('items') as Experience[];

  return (
    <section id='experiencia' className='mb-24 scroll-mt-24'>
      <h2 className='text-sm uppercase tracking-widest text-primary mb-8'>
        {t('title')}
      </h2>

      <div className='space-y-12'>
        {items.map((exp, index) => (
          <div
            key={index}
            className='group relative grid grid-cols-1 gap-4 md:grid-cols-[140px_1fr]'
          >
            <div className='text-sm text-muted-foreground'>
              {exp.period || `ANO — ${t('present')}`}
            </div>

            <div>
              <h3 className='text-foreground font-medium mb-1'>
                {exp.title || 'Cargo'} ·{' '}
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-primary hover:underline inline-flex items-center gap-1'
                  >
                    {exp.company || 'Empresa'}
                    <svg
                      className='w-3 h-3'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                      />
                    </svg>
                  </a>
                ) : (
                  <span>{exp.company || 'Empresa'}</span>
                )}
              </h3>

              <p className='text-muted-foreground text-sm mb-4 leading-relaxed'>
                {exp.description || ''}
              </p>

              <div className='flex flex-wrap gap-2'>
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className='px-3 py-1 text-xs rounded-full bg-primary/10 text-primary'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
