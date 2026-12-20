'use client';

import Link from 'next/link';
import { Locale } from '@/content/config/i18n';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ExternalLink, FileText, GitBranch } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';

interface ProjectCardProps {
  project: {
    slug: string;
    title: Record<Locale, string>;
    category: string;
    shortDescription: Record<Locale, string>;
    thumbnail?: string;
    techStack: string[];
    githubUrl?: string;
    demoUrl?: string;
    paperUrl?: string;
    date?: string;
  };
  locale: Locale;
  /** 次要经历的紧凑变体：缩小留白与字号，弱化视觉权重 */
  compact?: boolean;
}

const categoryLabels: Record<string, Record<'zh' | 'en', string>> = {
  research: { zh: '研究', en: 'Research' },
  teaching: { zh: '课程', en: 'Coursework' },
  'open-source': { zh: '开源', en: 'Open Source' },
  industry: { zh: '实习实践', en: 'Industry' },
  creative: { zh: '创作', en: 'Creative' },
};

export function ProjectCard({ project, locale, compact = false }: ProjectCardProps) {
  const categoryLabel = categoryLabels[project.category]?.[locale] || project.category;
  const dateLabel = project.date ? project.date.slice(0, 7).replace('-', '.') : '';
  const maxTech = compact ? 3 : 5;
  const href = `/${locale}/projects/${project.slug}`;

  return (
    <article className="h-full">
      <div
        className={cn(
          'group flex h-full flex-col rounded-xl border border-border bg-card transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40',
          compact ? 'p-5' : 'p-6 sm:p-7'
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-[0.62rem] text-academic-gold">{categoryLabel}</span>
          {dateLabel && (
            <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground/80">
              {dateLabel}
            </span>
          )}
        </div>

        <h3
          className={cn(
            'mt-3.5 font-serif font-semibold leading-snug text-foreground transition-colors group-hover:text-primary',
            compact ? 'text-[1.02rem]' : 'text-[1.22rem]'
          )}
        >
          <Link href={href} className="focus-visible:outline-none">
            {project.title[locale]}
          </Link>
        </h3>

        <p
          className={cn(
            'mt-3 flex-1 text-muted-foreground',
            compact
              ? 'text-[0.82rem] leading-[1.75] line-clamp-2'
              : 'text-[0.9rem] leading-[1.85] line-clamp-3'
          )}
        >
          {project.shortDescription[locale]}
        </p>

        {project.techStack.length > 0 && (
          <div className={cn('flex flex-wrap gap-1.5', compact ? 'mt-4' : 'mt-5')}>
            {project.techStack.slice(0, maxTech).map((tech, i) => (
              <span
                key={i}
                className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[0.68rem] leading-relaxed text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > maxTech && (
              <span className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[0.68rem] leading-relaxed text-muted-foreground/70">
                +{project.techStack.length - maxTech}
              </span>
            )}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <Link href={href} className="link-arrow">
            {locale === 'zh' ? '查看项目' : 'View project'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          {(project.githubUrl || project.demoUrl || project.paperUrl) && (
            <div className="flex items-center gap-0.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {project.githubUrl.includes('github.com') ? (
                    <GithubIcon className="h-3.5 w-3.5" />
                  ) : (
                    <GitBranch className="h-3.5 w-3.5" />
                  )}
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={locale === 'zh' ? '演示' : 'Demo'}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.paperUrl && (
                <a
                  href={project.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={locale === 'zh' ? '论文' : 'Paper'}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <FileText className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
