'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Locale } from '@/content/config/i18n';
import { Container } from '@/components/ui/Container';
import { Tag } from '@/components/ui/Tag';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ArrowLeft, Check, ExternalLink, FileText, GitBranch, Share2 } from 'lucide-react';

interface ProjectDetailPageProps {
  locale: Locale;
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
    content: string;
    contentHtml: string;
    images: string[];
  };
}

const texts = {
  zh: {
    back: '返回项目列表',
    category: '分类',
    date: '日期',
    techStack: '技术栈',
    links: '相关链接',
    github: 'GitHub',
    demo: '在线演示',
    paper: '相关论文',
    images: '项目截图',
    description: '项目描述',
    share: '分享',
    copied: '链接已复制',
  },
  en: {
    back: 'Back to Projects',
    category: 'Category',
    date: 'Date',
    techStack: 'Tech Stack',
    links: 'Links',
    github: 'GitHub',
    demo: 'Live Demo',
    paper: 'Paper',
    images: 'Screenshots',
    description: 'Description',
    share: 'Share',
    copied: 'Link copied',
  },
};

const categoryLabels: Record<string, Record<'zh' | 'en', string>> = {
  research: { zh: '研究', en: 'Research' },
  teaching: { zh: '课程', en: 'Coursework' },
  'open-source': { zh: '开源', en: 'Open Source' },
  industry: { zh: '实习实践', en: 'Industry' },
  creative: { zh: '创作', en: 'Creative' },
};

export function ProjectDetailPage({ locale, project }: ProjectDetailPageProps) {
  const t = texts[locale];
  const [copied, setCopied] = useState(false);
  const categoryLabel = categoryLabels[project.category]?.[locale] || project.category;
  const dateLabel = project.date ? project.date.slice(0, 7).replace('-', '.') : '';

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: project.title[locale], url });
        return;
      } catch {
        // user cancelled — fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — ignore
    }
  };

  return (
    <article className="min-h-screen">
      <header className="border-b border-border/70">
        <Container size="xl">
          <div className="py-10 sm:py-14">
            <Link
              href={`/${locale}/projects`}
              className="inline-flex items-center gap-1.5 text-[0.82rem] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.back}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="eyebrow text-[0.64rem] text-academic-gold">{categoryLabel}</span>
              {dateLabel && (
                <>
                  <span className="text-border">/</span>
                  <span className="font-mono text-[0.68rem] tracking-wider text-muted-foreground">
                    {dateLabel}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-4 max-w-[860px] font-serif text-[1.9rem] font-semibold leading-[1.32] tracking-wide sm:text-[2.4rem]">
              {project.title[locale]}
            </h1>

            <p className="mt-5 max-w-[720px] text-[1rem] leading-[1.9] text-muted-foreground">
              {project.shortDescription[locale]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3.5 text-[0.8rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {project.githubUrl.includes('github.com') ? (
                    <GithubIcon className="h-3.5 w-3.5" />
                  ) : (
                    <GitBranch className="h-3.5 w-3.5" />
                  )}
                  {t.github}
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3.5 text-[0.8rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t.demo}
                </a>
              )}
              {project.paperUrl && (
                <a
                  href={project.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3.5 text-[0.8rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t.paper}
                </a>
              )}
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[0.8rem] text-muted-foreground transition-colors hover:text-foreground"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                {copied ? t.copied : t.share}
              </button>
            </div>
          </div>
        </Container>
      </header>

      <div className="py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
            {/* Main content */}
            <div className="min-w-0 space-y-14">
              <section>
                <h2 className="eyebrow mb-6 text-[0.64rem]">{t.description}</h2>
                <MarkdownRenderer content={project.contentHtml} className="prose" />
              </section>

              {project.images.length > 0 && (
                <section>
                  <h2 className="eyebrow mb-6 text-[0.64rem]">{t.images}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.images.map((image, i) => (
                      <figure
                        key={i}
                        className="overflow-hidden rounded-lg border border-border bg-card"
                      >
                        <div className="relative aspect-video">
                          <Image
                            src={image}
                            alt={`${project.title[locale]} - ${i + 1}`}
                            fill
                            className="object-contain p-1.5"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              {project.techStack.length > 0 && (
                <div>
                  <h3 className="eyebrow text-[0.62rem]">{t.techStack}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, i) => (
                      <Tag key={i} variant="default" size="sm">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-border/70 pt-5">
                <h3 className="eyebrow text-[0.62rem]">{t.category}</h3>
                <p className="mt-2 text-[0.86rem] text-foreground">{categoryLabel}</p>
              </div>

              {dateLabel && (
                <div className="border-t border-border/70 pt-5">
                  <h3 className="eyebrow text-[0.62rem]">{t.date}</h3>
                  <p className="mt-2 font-mono text-[0.8rem] text-foreground">{dateLabel}</p>
                </div>
              )}

              {(project.githubUrl || project.demoUrl || project.paperUrl) && (
                <div className="border-t border-border/70 pt-5">
                  <h3 className="eyebrow text-[0.62rem]">{t.links}</h3>
                  <div className="mt-3 flex flex-col items-start gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow"
                      >
                        {t.github}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow"
                      >
                        {t.demo}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.paperUrl && (
                      <a
                        href={project.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow"
                      >
                        {t.paper}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </div>
    </article>
  );
}
