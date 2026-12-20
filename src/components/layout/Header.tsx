'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Sun, Moon, Monitor, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getNavItems } from '@/content/config/nav';
import { siteConfig } from '@/content/config/site';
import { Locale } from '@/content/config/i18n';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Icon } from '@/components/ui/Icon';
import { useTheme } from '@/components/ui/ThemeProvider';

interface HeaderProps {
  locale: Locale;
}

const themeOrder: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const themeLabels = {
  light: { zh: '浅色', en: 'Light' },
  dark: { zh: '深色', en: 'Dark' },
  system: { zh: '跟随系统', en: 'System' },
};

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const navItems = getNavItems(locale);

  const isActive = (href: string) => {
    const base = `/${locale}${href === '/' ? '' : href}`;
    return href === '/' ? pathname === base : pathname === base || pathname.startsWith(`${base}/`);
  };

  const cycleTheme = () => {
    const next = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
    setTheme(next);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-[70rem] items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link href={`/${locale}`} className="flex items-baseline gap-2.5" aria-label="Home">
          <span className="font-serif text-[1.12rem] font-semibold tracking-wide text-foreground">
            {locale === 'zh' ? siteConfig.name : 'Junsen Li'}
          </span>
          <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
            {locale === 'zh' ? 'Junsen Li' : '李俊森'}
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map(item => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={`/${locale}${item.href === '/' ? '' : item.href}`}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'border-b pb-0.5 text-[0.88rem] transition-colors',
                  active
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <LanguageSwitcher locale={locale} />

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={locale === 'zh' ? '切换主题' : 'Toggle theme'}
            title={themeLabels[theme][locale]}
            className="hidden h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:flex"
          >
            <Icon icon={themeIcons[theme]} className="h-[1.05rem] w-[1.05rem]" />
          </button>

          <a
            href={siteConfig.cvPdf[locale]}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1.5 hidden h-8 items-center gap-1.5 rounded-full border border-border px-3.5 text-[0.8rem] font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex"
          >
            <Icon icon={Download} className="h-3.5 w-3.5" />
            {locale === 'zh' ? '简历' : 'CV'}
          </a>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-border/80 bg-background px-5 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map(item => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={`/${locale}${item.href === '/' ? '' : item.href}`}
                  className={cn(
                    'flex items-center justify-between border-b border-border/60 py-3 text-[0.95rem]',
                    active ? 'text-foreground' : 'text-muted-foreground'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                  {active && <span className="h-1 w-1 rounded-full bg-academic-gold" />}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              onClick={cycleTheme}
              className="inline-flex h-8 items-center gap-2 rounded-full border border-border px-3 text-[0.8rem] text-muted-foreground"
            >
              <Icon icon={themeIcons[theme]} className="h-3.5 w-3.5" />
              {themeLabels[theme][locale]}
            </button>
            <a
              href={siteConfig.cvPdf[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3 text-[0.8rem] text-foreground"
            >
              <Icon icon={Download} className="h-3.5 w-3.5" />
              {locale === 'zh' ? '简历' : 'CV'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
