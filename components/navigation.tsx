import { cn } from '@/lib/utils';
import { Github, Linkedin, FileDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

const socialLinks = [
  { icon: Github, href: 'https://github.com/RogerKobs', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/roger-gabriel-schneider-kobs-24608218b/',
    label: 'LinkedIn',
  },
];

const resumeLink = '/curriculo.pdf';

export function Navigation() {
  const tNav = useTranslations('nav');
  const tHero = useTranslations('hero');

  const navItems = [
    { label: tNav('about'), href: '/#sobre' },
    { label: tNav('experience'), href: '/#experiencia' },
    { label: tNav('projects'), href: '/#projetos' },
  ];

  return (
    <nav className='fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-80 border-r border-border bg-card p-10 flex flex-col justify-between max-lg:hidden'>
      <div>
        <Link href='/' className='block mb-10'>
          <h1 className='text-3xl font-bold text-foreground tracking-tight'>
            Roger Kobs
          </h1>
          <p className='text-primary text-base font-medium mt-2'>
            {tHero('role')}
          </p>
        </Link>

        <p className='text-muted-foreground text-sm leading-relaxed mb-10'>
          {tHero('tagline') || ''}
        </p>

        <ul className='space-y-1'>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href as '/'}
                className={cn(
                  'flex items-center gap-3 py-2.5 text-sm transition-colors group',
                  'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className='w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all' />
                <span className='uppercase tracking-widest font-medium'>
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className='space-y-6'>
        <div className='flex items-center gap-4'>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href || '#'}
              target='_blank'
              rel='noopener noreferrer'
              className='text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-muted rounded-lg'
              aria-label={social.label}
            >
              <social.icon className='w-5 h-5' />
            </a>
          ))}
        </div>

        <a
          href={resumeLink}
          download
          className='flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group'
        >
          <FileDown className='w-4 h-4' />
          <span>{tNav('downloadResume')}</span>
        </a>
      </div>
    </nav>
  );
}
