'use client';

import Link from 'next/link';
import { siteConfig } from '@/content/config/site';
import { Locale } from '@/content/config/i18n';
import { GithubIcon } from '@/components/ui/GithubIcon';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80" role="contentinfo">
      <div className="mx-auto flex max-w-[70rem] flex-col gap-4 px-5 py-8 text-[0.8rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {currentYear} {locale === 'zh' ? siteConfig.name : 'Junsen Li'}
          <span className="mx-2 text-border">/</span>
          {locale === 'zh' ? '南京大学 · 计算机金融实验班' : 'Nanjing University · CS-Finance'}
        </p>

        <div className="flex items-center gap-5">
          <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-foreground">
            {locale === 'zh' ? '邮箱' : 'Email'}
          </a>
          {siteConfig.social.github && (
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
          <a
            href={siteConfig.cvPdf[locale]}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {locale === 'zh' ? '简历 PDF' : 'CV PDF'}
          </a>
          <Link href={`/${locale}/projects`} className="transition-colors hover:text-foreground">
            {locale === 'zh' ? '项目' : 'Projects'}
          </Link>
        </div>

        <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted-foreground/80">
          Last updated · 2026.12
        </p>
      </div>
    </footer>
  );
}
