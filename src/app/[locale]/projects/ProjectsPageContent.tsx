'use client';

import { useState, useMemo } from 'react';
import { Locale } from '@/content/config/i18n';
import { cn } from '@/lib/utils';
import { ProjectCard } from '@/components/content/ProjectCard';
import { Container } from '@/components/ui/Container';
import { Search, X } from 'lucide-react';

interface ProjectsPageContentProps {
  locale: Locale;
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
    featured: boolean;
    date?: string;
  }>;
}

const texts = {
  zh: {
    eyebrow: 'Projects / 项目',
    title: '项目经历',
    subtitle: '实习实践、研究与课程项目。按类别或关键词筛选。',
    clearFilters: '清除筛选',
    allCategories: '全部',
    featuredOnly: '仅精选',
    searchPlaceholder: '搜索项目、技术栈…',
    noResults: '未找到匹配的项目',
    noResultsHint: '尝试调整筛选条件或搜索关键词。',
    projectsCount: '个项目',
    coreProjects: '核心项目',
    coreDesc: 'AI 应用与智能体工程 · 算法建模与工程实现主线',
    otherExperience: '其他经历',
    otherDesc: '课程项目、早期科研与课外创作',
  },
  en: {
    eyebrow: 'Projects',
    title: 'Projects',
    subtitle: 'Industry practice, research and coursework — filter by category or keyword.',
    clearFilters: 'Clear filters',
    allCategories: 'All',
    featuredOnly: 'Featured only',
    searchPlaceholder: 'Search projects, tech stack…',
    noResults: 'No matching projects',
    noResultsHint: 'Try adjusting the filters or search keyword.',
    projectsCount: 'projects',
    coreProjects: 'Core Projects',
    coreDesc: 'AI applications and agent engineering · algorithm modeling and engineering',
    otherExperience: 'Other Experience',
    otherDesc: 'Coursework, early research, and creative work',
  },
};

const categoryLabels: Record<string, Record<'zh' | 'en', string>> = {
  research: { zh: '研究', en: 'Research' },
  teaching: { zh: '课程', en: 'Coursework' },
  'open-source': { zh: '开源', en: 'Open Source' },
  industry: { zh: '实习实践', en: 'Industry' },
  creative: { zh: '创作', en: 'Creative' },
};

const categoryOrder = ['industry', 'research', 'teaching', 'creative', 'open-source'];

export function ProjectsPageContent({ locale, projects }: ProjectsPageContentProps) {
  const t = texts[locale];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const categories = useMemo(() => {
    const present = new Set(projects.map(p => p.category));
    return categoryOrder.filter(cat => present.has(cat));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(proj => {
      const matchesSearch =
        !searchQuery ||
        proj.title[locale].toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.shortDescription[locale].toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.techStack.some(item => item.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'all' || proj.category === selectedCategory;
      const matchesFeatured = !featuredOnly || proj.featured;

      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [projects, searchQuery, selectedCategory, featuredOnly, locale]);

  const hasActiveFilters = Boolean(searchQuery) || selectedCategory !== 'all' || featuredOnly;

  const coreProjects = useMemo(() => filteredProjects.filter(p => p.featured), [filteredProjects]);
  const otherProjects = useMemo(() => filteredProjects.filter(p => !p.featured), [filteredProjects]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setFeaturedOnly(false);
  };

  const chipClass = (active: boolean) =>
    cn(
      'rounded-full border px-3 py-1 text-[0.8rem] transition-colors',
      active
        ? 'border-foreground bg-foreground text-background'
        : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
    );

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <section className="border-b border-border/70">
        <Container size="xl">
          <div className="py-14 sm:py-16">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-3 font-serif text-[2rem] font-semibold tracking-wide sm:text-[2.4rem]">
              {t.title}
            </h1>
            <p className="mt-3 max-w-[560px] text-[0.95rem] leading-relaxed text-muted-foreground">
              {t.subtitle}
            </p>
          </div>
        </Container>
      </section>

      {/* Filter bar */}
      <div className="sticky top-16 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <Container size="xl">
          <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={chipClass(selectedCategory === 'all')}
              >
                {t.allCategories}
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={chipClass(selectedCategory === cat)}
                >
                  {categoryLabels[cat]?.[locale] || cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 lg:w-64 lg:flex-none">
                <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="search"
                  type="search"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label={t.searchPlaceholder}
                  className="w-full border-b border-border bg-transparent py-1.5 pl-6 pr-2 text-[0.84rem] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground"
                />
              </div>
              <button
                type="button"
                onClick={() => setFeaturedOnly(!featuredOnly)}
                className={chipClass(featuredOnly)}
              >
                {t.featuredOnly}
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Projects */}
      <section className="py-10 sm:py-12">
        <Container size="xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <p className="text-[0.8rem] text-muted-foreground">
              {filteredProjects.length} {t.projectsCount}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-[0.8rem] text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                {t.clearFilters}
              </button>
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="border-t border-border/70 py-20 text-center">
              <Search className="mx-auto mb-4 h-6 w-6 text-muted-foreground/60" />
              <h3 className="font-serif text-[1.2rem] font-semibold">{t.noResults}</h3>
              <p className="mt-2 text-[0.88rem] text-muted-foreground">{t.noResultsHint}</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full border border-border px-4 py-1.5 text-[0.82rem] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {t.clearFilters}
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {coreProjects.length > 0 && (
                <div>
                  <div className="mb-6">
                    <h2 className="font-serif text-[1.4rem] font-semibold tracking-wide">{t.coreProjects}</h2>
                    <p className="mt-1.5 text-[0.85rem] text-muted-foreground">{t.coreDesc}</p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {coreProjects.map(project => (
                      <ProjectCard key={project.slug} project={project} locale={locale} />
                    ))}
                  </div>
                </div>
              )}

              {otherProjects.length > 0 && (
                <div>
                  <div className="mb-6">
                    <h2 className="font-serif text-[1.4rem] font-semibold tracking-wide">{t.otherExperience}</h2>
                    <p className="mt-1.5 text-[0.85rem] text-muted-foreground">{t.otherDesc}</p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {otherProjects.map(project => (
                      <ProjectCard key={project.slug} project={project} locale={locale} compact />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
