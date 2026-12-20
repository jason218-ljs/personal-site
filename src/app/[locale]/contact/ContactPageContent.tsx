'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Locale } from '@/content/config/i18n';
import { siteConfig } from '@/content/config/site';
import { Container } from '@/components/ui/Container';
import { GithubIcon } from '@/components/ui/GithubIcon';
import {
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';

interface ContactPageContentProps {
  locale: Locale;
  contact: {
    email: string;
    office: Record<Locale, string>;
    address: Record<Locale, string>;
    mapUrl?: string;
    availability: Record<Locale, string>;
    social: Array<{
      label: Record<Locale, string>;
      url: string;
      icon: string;
    }>;
  } | null;
}

const texts = {
  zh: {
    eyebrow: 'Contact / 联系',
    title: '联系方式',
    subtitle: '欢迎通过邮件联系我，通常在 48 小时内回复。',
    email: '电子邮箱',
    office: '办公室',
    address: '地址',
    availability: '联系时间',
    socialLinks: '社交链接',
    sendEmail: '发送邮件',
    copyEmail: '复制邮箱',
    copied: '已复制',
    viewMap: '查看地图',
    noteTitle: '更多',
    noteBody: '也可以直接下载简历 PDF，或浏览项目经历。',
    cv: '下载简历',
    projects: '查看项目',
  },
  en: {
    eyebrow: 'Contact',
    title: 'Contact',
    subtitle: 'Feel free to reach out by email — I usually reply within 48 hours.',
    email: 'Email',
    office: 'Office',
    address: 'Address',
    availability: 'Availability',
    socialLinks: 'Social Links',
    sendEmail: 'Send email',
    copyEmail: 'Copy email',
    copied: 'Copied',
    viewMap: 'View map',
    noteTitle: 'More',
    noteBody: 'You can also download the CV PDF or browse the project archive.',
    cv: 'Download CV',
    projects: 'View projects',
  },
};

export function ContactPageContent({ locale, contact }: ContactPageContentProps) {
  const t = texts[locale];
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — ignore
    }
  };

  if (!contact) {
    return (
      <div className="min-h-screen">
        <section className="border-b border-border/70">
          <Container size="xl">
            <div className="py-14 sm:py-16">
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 className="mt-3 font-serif text-[2rem] font-semibold tracking-wide sm:text-[2.4rem]">
                {t.title}
              </h1>
              <p className="mt-3 text-[0.95rem] text-muted-foreground">
                {locale === 'zh' ? '联系信息暂未配置。' : 'Contact information not configured.'}
              </p>
            </div>
          </Container>
        </section>
      </div>
    );
  }

  const infoRows = [
    { label: t.office, icon: Building2, value: contact.office[locale] },
    { label: t.address, icon: MapPin, value: contact.address[locale] },
    { label: t.availability, icon: Clock, value: contact.availability[locale] },
  ];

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

      <section className="py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
            {/* Left: email + info */}
            <div>
              <p className="eyebrow text-[0.62rem]">{t.email}</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-4 inline-block break-all font-serif text-[1.45rem] font-semibold leading-snug text-primary underline decoration-primary/25 underline-offset-[6px] transition-colors hover:decoration-primary sm:text-[1.9rem]"
              >
                {contact.email}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => copyToClipboard(contact.email)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-[0.82rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t.copied : t.copyEmail}
                </button>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(
                    locale === 'zh' ? '来自个人主页的消息' : 'Message from personal website'
                  )}`}
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-[0.82rem] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Send className="h-3.5 w-3.5" />
                  {t.sendEmail}
                </a>
              </div>

              <dl className="mt-12 border-t border-border">
                {infoRows.map(row => (
                  <div
                    key={row.label}
                    className="grid gap-1.5 border-b border-border/70 py-5 sm:grid-cols-[8rem_1fr] sm:gap-8"
                  >
                    <dt className="eyebrow flex items-center gap-2 pt-0.5 text-[0.62rem]">
                      <row.icon className="h-3.5 w-3.5" />
                      {row.label}
                    </dt>
                    <dd className="whitespace-pre-line text-[0.92rem] leading-[1.85] text-foreground/85">
                      {row.value}
                      {row.label === t.address && contact.mapUrl && (
                        <a
                          href={contact.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-3 inline-flex items-center gap-1 text-[0.8rem] text-primary hover:underline"
                        >
                          <Globe className="h-3 w-3" />
                          {t.viewMap}
                        </a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right: social + note */}
            <aside>
              <p className="eyebrow text-[0.62rem]">{t.socialLinks}</p>
              <div className="mt-4 border-t border-border">
                {contact.social.map((social, index) => {
                  const isMail = social.url.startsWith('mailto:');
                  const isGithub = social.url.includes('github.com');
                  return (
                    <a
                      key={index}
                      href={social.url}
                      {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      className="group flex items-center justify-between border-b border-border/70 py-4 text-[0.92rem] text-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex items-center gap-3">
                        {isGithub ? (
                          <GithubIcon className="h-4 w-4 text-muted-foreground" />
                        ) : isMail ? (
                          <Mail className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Globe className="h-4 w-4 text-muted-foreground" />
                        )}
                        {social.label[locale]}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-10 rounded-xl border border-border bg-card p-5">
                <p className="eyebrow text-[0.6rem]">{t.noteTitle}</p>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-muted-foreground">{t.noteBody}</p>
                <div className="mt-4 flex flex-col items-start gap-2">
                  <a href={siteConfig.cvPdf[locale]} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {t.cv}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <Link href={`/${locale}/projects`} className="link-arrow">
                    {t.projects}
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
