'use client';

import { Navigation } from '@/components/navigation';
import { AboutSection } from '@/components/about-section';
import { ExperienceSection } from '@/components/experience-section';
import { ProjectsSection } from '@/components/projects-section';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('footer');

  return (
    <>
      <Navigation />

      <main className="lg:ml-80 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />

          <footer className="mt-24 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Roger Kobs. {t('rights')}
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
