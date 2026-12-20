'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { locales, localeNames, Locale, addLocaleToPath, removeLocaleFromPath } from '@/content/config/i18n';
import { Button } from '@/components/ui/Button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { Icon } from '@/components/ui/Icon';

interface LanguageSwitcherProps {
  locale: Locale;
  className?: string;
}

export function LanguageSwitcher({ locale, className }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLocaleChange = (newLocale: Locale) => {
    const newPath = addLocaleToPath(removeLocaleFromPath(pathname), newLocale);
    router.push(newPath);
  };

  return (
    <Select
      value={locale}
      onValueChange={handleLocaleChange as (value: Locale) => void}
    >
      <SelectTrigger
        aria-label="Select language"
        className={cn(
          'h-8 w-auto gap-1 rounded-full border-transparent bg-transparent px-2 text-[0.8rem] text-muted-foreground shadow-none hover:bg-secondary hover:text-foreground focus:ring-0 focus:ring-offset-0 [&>span]:text-[0.8rem]',
          className
        )}
      >
        <Icon icon={Globe} className="h-3.5 w-3.5 opacity-70" />
        <SelectValue placeholder={localeNames[locale]} />
      </SelectTrigger>
      <SelectContent position="popper" className="rounded-lg border-border shadow-lg">
        {locales.map(loc => (
          <SelectItem key={loc} value={loc} className="rounded-md text-[0.85rem]">
            {localeNames[loc]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}