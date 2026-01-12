'use client';

import { useTranslations } from 'next-intl';

export function AboutSection() {
  const t = useTranslations('about');

  const paragraphs = t.raw('paragraphs') as string[];

  return (
    <section id='sobre' className='mb-24 scroll-mt-24'>
      <h2 className='text-sm uppercase tracking-widest text-primary mb-8'>
        {t('title')}
      </h2>

      <div className='space-y-4 text-muted-foreground leading-relaxed'>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph || ''}</p>
        ))}
      </div>
    </section>
  );
}
