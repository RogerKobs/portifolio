import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['pt', 'en'],
  defaultLocale: 'pt',
  localePrefix: 'as-needed', // 'pt' não terá prefixo, 'en' terá /en
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
