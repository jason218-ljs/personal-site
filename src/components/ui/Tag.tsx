'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'secondary' | 'accent';
  size?: 'sm' | 'md';
}

const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default: 'bg-secondary text-muted-foreground',
      outline: 'border border-border bg-transparent text-muted-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      accent: 'bg-academic-gold-light text-academic-gold',
    };

    const sizes = {
      sm: 'px-1.5 py-0.5 text-[0.68rem]',
      md: 'px-2.5 py-0.5 text-[0.75rem]',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-md font-sans leading-relaxed transition-colors',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Tag.displayName = 'Tag';

export { Tag };
