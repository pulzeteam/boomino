import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** Glass panel wrapper used for every landing section. */
export function LandingSection({
  id,
  children,
  className,
  innerClassName,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        'relative mx-auto w-full max-w-[1280px] scroll-mt-4 px-3 sm:px-6',
        className,
      )}
    >
      <div
        className={cn(
          'glass-panel relative overflow-hidden rounded-[1.9rem] px-5 py-12 sm:rounded-[2.5rem] sm:px-8 sm:py-16 lg:px-12',
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Shared heading block: short label pill, title and optional description. */
export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
}: {
  label: string;
  title: ReactNode;
  description?: string;
  align?: 'center' | 'start';
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-start',
      )}
    >
      <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-foreground/85">
        <span className="size-2 rounded-full bg-brand" />
        {label}
      </span>
      <h2 className="max-w-[46rem] text-[1.7rem] leading-[1.5] font-black tracking-tight text-foreground sm:text-[2.3rem] sm:leading-[1.45]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-[42rem] text-[15px] leading-8 font-medium text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
