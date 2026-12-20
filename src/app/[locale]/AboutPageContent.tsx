'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { Locale } from '@/content/config/i18n';
import { siteConfig } from '@/content/config/site';
import { Tag } from '@/components/ui/Tag';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { ProjectCard } from '@/components/content/ProjectCard';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ArrowRight, Download, Mail } from 'lucide-react';

interface AboutPageContentProps {
  locale: Locale;
  about: {
    bio: Record<Locale, string>;
    education: Array<{
      degree: Record<Locale, string>;
      institution: Record<Locale, string>;
      year: string;
      description?: Record<Locale, string>;
    }>;
    experience: Array<{
      title: Record<Locale, string>;
      institution: Record<Locale, string>;
      period: string;
      description?: Record<Locale, string>;
    }>;
    learningPath?: Array<{
      stage: Record<Locale, string>;
      period?: string;
      summary: Record<Locale, string>;
      tags?: string[];
    }>;
    capabilities?: Array<{
      area: Record<Locale, string>;
      summary: Record<Locale, string>;
      tags?: string[];
      evidence?: Record<Locale, string>;
    }>;
    awards: Array<{
      title: Record<Locale, string>;
      year: number;
      description?: Record<Locale, string>;
    }>;
  } | null;
  projects: Array<{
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
  }>;
}

const texts = {
  zh: {
    cvDownload: '下载简历',
    emailMe: '发邮件',
    focus: '关注方向',
    about: '关于',
    capabilities: '核心能力',
    educationExperience: '教育与经历',
    education: '教育背景',
    experience: '实习与经历',
    awards: '荣誉与科研',
    selectedProjects: '代表性项目',
    viewAll: '查看全部',
    learningPath: '学习路径',
    evidence: '支撑',
  },
  en: {
    cvDownload: 'Download CV',
    emailMe: 'Email me',
    focus: 'Focus',
    about: 'About',
    capabilities: 'Core Capabilities',
    educationExperience: 'Education & Experience',
    education: 'Education',
    experience: 'Experience',
    awards: 'Honors & Research',
    selectedProjects: 'Selected Projects',
    viewAll: 'View all',
    learningPath: 'Learning Path',
    evidence: 'Evidence',
  },
};

function TimelineRow({
  period,
  title,
  subtitle,
  description,
}: {
  period: string;
  title: string;
  subtitle: string;
  description?: string;
}) {
  return (
    <div className="group grid gap-1.5 sm:grid-cols-[11.5rem_1fr] sm:gap-8">
      <div className="pt-0.5 font-mono text-[0.72rem] tracking-wide text-muted-foreground sm:whitespace-nowrap">{period}</div>
      <div className="relative border-l border-border pb-8 pl-6 last:pb-0 sm:pb-9">
        <span className="absolute -left-[3.5px] top-[0.5rem] h-[7px] w-[7px] rounded-full border border-background bg-academic-gold/60 transition-colors group-hover:bg-academic-gold" />
        <h4 className="font-sans text-[1rem] font-semibold leading-snug tracking-normal text-foreground">
          {title}
        </h4>
        <p className="mt-1 text-[0.88rem] leading-relaxed text-muted-foreground">{subtitle}</p>
        {description && (
          <p className="mt-2 max-w-[660px] text-[0.88rem] leading-[1.85] text-foreground/80">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export function AboutPageContent({ locale, about, projects }: AboutPageContentProps) {
  const t = texts[locale];
  const config = siteConfig;
  const paragraphs = about?.bio?.[locale]?.split('\n\n').filter(Boolean) ?? [];

  return (
    <div className="flex-1">
      {/* Hero */}
      <section>
        <Container size="xl">
          <div className="py-14 sm:py-20 lg:py-24">
            <p className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed tracking-wide text-muted-foreground">
              <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-academic-gold" />
              {locale === 'zh'
                ? '南京大学 · 计算机科学与技术（计算机金融实验班）· 2025 级'
                : 'Nanjing University · CS & Technology (CS-Finance Experimental Class) · Class of 2025'}
            </p>

            <h1 className="mt-5 font-serif text-[2.5rem] font-semibold leading-[1.15] tracking-[0.02em] sm:text-[3.2rem]">
              {locale === 'zh' ? config.name : 'Junsen Li'}
              <span className="ml-3 align-baseline font-mono text-[0.72rem] font-normal uppercase tracking-[0.22em] text-muted-foreground sm:ml-4">
                {locale === 'zh' ? 'Junsen Li' : '李俊森'}
              </span>
            </h1>

            <p className="mt-5 text-[1.08rem] font-medium text-primary sm:text-[1.18rem]">
              {config.position[locale]}
            </p>
            <p className="mt-1.5 text-[0.92rem] text-muted-foreground">{config.affiliation[locale]}</p>

            <p className="mt-7 max-w-[640px] text-[1.0625rem] leading-[1.9] text-foreground/85">
              {config.intro[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={config.cvPdf[locale]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[0.86rem] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Download className="h-3.5 w-3.5" />
                {t.cvDownload}
              </a>
              <a
                href={`mailto:${config.email}`}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-[0.86rem] font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5" />
                {t.emailMe}
              </a>
              {config.social.github && (
                <a
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[0.86rem] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              )}
              <a
                href={`mailto:${config.email}`}
                className="hidden font-mono text-[0.76rem] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:inline"
              >
                {config.email}
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-7 sm:grid-cols-4">
              {config.highlights[locale].map(item => (
                <div key={item.label}>
                  <dt className="eyebrow text-[0.6rem]">{item.label}</dt>
                  <dd className="mt-1.5 text-[0.88rem] font-medium leading-snug text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.82rem] text-muted-foreground">
              <span className="eyebrow mr-1 text-[0.6rem]">{t.focus}</span>
              {config.researchInterests[locale].map((interest, i) => (
                <Fragment key={i}>
                  {i > 0 && <span className="text-border">/</span>}
                  <span>{interest}</span>
                </Fragment>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* About / Bio */}
      {paragraphs.length > 0 && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader index="01 / About" title={t.about} />
            <div className="max-w-[760px] space-y-6">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'text-[1.1rem] leading-[1.95] text-foreground'
                      : 'text-[1.03rem] leading-[1.95] text-foreground/85'
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Core Capabilities */}
      {about?.capabilities && about.capabilities.length > 0 && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader index="02 / Capabilities" title={t.capabilities} />
            <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
              {about.capabilities.map((cap, i) => (
                <div key={i} className="border-t border-border pt-5">
                  <span className="font-mono text-[0.7rem] tracking-wider text-academic-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-sans text-[1.05rem] font-semibold tracking-normal text-foreground">
                    {cap.area[locale]}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-[1.85] text-muted-foreground">
                    {cap.summary[locale]}
                  </p>
                  {cap.tags && cap.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cap.tags.map((tag, j) => (
                        <Tag key={j} variant="default" size="sm">
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  )}
                  {cap.evidence && (
                    <p className="mt-4 border-l-2 border-academic-gold/50 pl-3 text-[0.78rem] leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground/80">{t.evidence} · </span>
                      {cap.evidence[locale]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Education & Experience */}
      {((about?.education?.length ?? 0) > 0 || (about?.experience?.length ?? 0) > 0) && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader index="03 / Education & Experience" title={t.educationExperience} />

            {about?.education && about.education.length > 0 && (
              <div className={about?.experience?.length ? 'mb-11' : ''}>
                <h3 className="eyebrow mb-5 text-[0.64rem]">{t.education}</h3>
                <div>
                  {about.education.map((edu, i) => (
                    <TimelineRow
                      key={i}
                      period={edu.year}
                      title={edu.degree[locale]}
                      subtitle={edu.institution[locale]}
                      description={edu.description?.[locale]}
                    />
                  ))}
                </div>
              </div>
            )}

            {about?.experience && about.experience.length > 0 && (
              <div>
                <h3 className="eyebrow mb-5 text-[0.64rem]">{t.experience}</h3>
                <div>
                  {about.experience.map((exp, i) => (
                    <TimelineRow
                      key={i}
                      period={exp.period}
                      title={exp.title[locale]}
                      subtitle={exp.institution[locale]}
                      description={exp.description?.[locale]}
                    />
                  ))}
                </div>
              </div>
            )}
          </Container>
        </Section>
      )}

      {/* Honors */}
      {about?.awards && about.awards.length > 0 && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader index="04 / Honors & Research" title={t.awards} />
            <div>
              {about.awards.map((award, i) => (
                <TimelineRow
                  key={i}
                  period={String(award.year)}
                  title={award.title[locale]}
                  subtitle=""
                  description={award.description?.[locale]}
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Selected Projects */}
      {projects.length > 0 && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader
              index="05 / Selected Projects"
              title={t.selectedProjects}
              action={
                <Link href={`/${locale}/projects`} className="link-arrow">
                  {t.viewAll}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map(project => (
                <ProjectCard key={project.slug} project={project} locale={locale} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Learning Path */}
      {about?.learningPath && about.learningPath.length > 0 && (
        <Section variant="bordered">
          <Container size="xl">
            <SectionHeader index="06 / Learning Path" title={t.learningPath} />
            <div className="border-t border-border/70">
              {about.learningPath.map((stage, i) => (
                <div
                  key={i}
                  className="grid gap-2 border-b border-border/70 py-6 last:border-b-0 sm:grid-cols-[3rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-[0.7rem] tracking-wider text-academic-gold sm:pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-sans text-[1rem] font-semibold tracking-normal text-foreground">
                        {stage.stage[locale]}
                      </h3>
                      {stage.period && (
                        <span className="font-mono text-[0.7rem] tracking-wide text-muted-foreground">
                          {stage.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-[760px] text-[0.88rem] leading-[1.85] text-muted-foreground">
                      {stage.summary[locale]}
                    </p>
                    {stage.tags && stage.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {stage.tags.map((tag, j) => (
                          <Tag key={j} variant="default" size="sm">
                            {tag}
                          </Tag>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </div>
  );
}
