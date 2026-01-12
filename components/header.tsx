'use client';

import { Menu } from 'lucide-react';
import { useState } from 'react';
import { LanguageSwitcher } from './language-switcher';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export function Header() {
  const t = useTranslations('nav');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className='fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border'>
        <div className='max-w-7xl mx-auto px-6 h-14 flex items-center justify-between'>
          <Link
            href='/'
            className='text-lg font-bold text-foreground hover:text-primary transition-colors lg:hidden'
          >
            Roger Kobs
          </Link>

          <div className='hidden lg:block' />

          <div className='flex items-center gap-4'>
            <nav className='hidden md:flex lg:hidden items-center gap-6'>
              <Link
                href='/#sobre'
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
              >
                {t('about')}
              </Link>
              <Link
                href='/#experiencia'
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
              >
                {t('experience')}
              </Link>
              <Link
                href='/#projetos'
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
              >
                {t('projects')}
              </Link>
            </nav>

            <LanguageSwitcher />

            <button
              className='md:hidden p-2 text-muted-foreground hover:text-foreground'
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label='Menu'
            >
              <Menu className='w-5 h-5' />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className='md:hidden bg-background border-b border-border px-6 py-4 space-y-3'>
            <Link
              href='/#sobre'
              className='block text-sm text-muted-foreground hover:text-foreground transition-colors'
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('about')}
            </Link>
            <Link
              href='/#experiencia'
              className='block text-sm text-muted-foreground hover:text-foreground transition-colors'
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('experience')}
            </Link>
            <Link
              href='/#projetos'
              className='block text-sm text-muted-foreground hover:text-foreground transition-colors'
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('projects')}
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
