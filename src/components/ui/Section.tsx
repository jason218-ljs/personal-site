'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'muted' | 'bordered';
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'py-12 sm:py-16',
      muted: 'py-12 sm:py-16',
      bordered: 'border-t border-border/70 py-12 sm:py-16',
    };

    return (
      <section
        ref={ref}
        className={cn(variants[variant], className)}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';

interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  action?: React.ReactNode;
  index?: string;
}

const SectionHeader = forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, title, description, action, index, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4', className)}
      {...props}
    >
      <div className="max-w-[640px]">
        {index && <span className="eyebrow block">{index}</span>}
        <h2 className="mt-2 font-serif text-[1.55rem] font-semibold tracking-wide sm:text-[1.75rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0 pb-1">{action}</div>}
    </div>
  )
);

SectionHeader.displayName = 'SectionHeader';

export { Section, SectionHeader };
