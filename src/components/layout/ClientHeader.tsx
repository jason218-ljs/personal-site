'use client';

import { Locale } from '@/content/config/i18n';
import { Header } from '@/components/layout/Header';

interface ClientHeaderProps {
  locale: Locale;
}

export function ClientHeader({ locale }: ClientHeaderProps) {
  return <Header locale={locale} />;
}
