import { Coffee } from 'lucide-react';
import Link from 'next/link';

import { ThemeToggle } from '@/components/theme-toggle';

const NAV_LINKS = [
  { label: 'ویژگی‌ها', href: '#features' },
  { label: 'بوم طراحی', href: '#canvas' },
  { label: 'پلن‌های اشتراک', href: '#plans' },
  { label: 'درباره ما', href: '#about' },
] as const;

export function LandingHeader() {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-4 py-4 sm:px-7 lg:px-9">
      {/* Brand */}
      <Link href="/" className="group flex items-center gap-3">
        <span className="glass-chip flex size-11 items-center justify-center rounded-2xl text-brand">
          <Coffee className="size-5" aria-hidden="true" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[15px] font-extrabold tracking-tight text-foreground">
            بومینو{' '}
            <span className="font-semibold text-muted-foreground">| Boomino</span>
          </span>
          <span className="hidden text-[11px] text-muted-foreground sm:block">
            پلتفرم بوم طراحی و مدیریت منوی کافه‌های ایران
          </span>
        </span>
      </Link>

      {/* Primary navigation */}
      <nav aria-label="ناوبری اصلی" className="hidden lg:block">
        <ul className="flex items-center gap-8 text-[14px] font-semibold text-foreground/80">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-md px-1 py-1 transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link
          href="/login"
          className="ghost-cta hidden h-10 items-center justify-center rounded-xl px-5 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
        >
          ورود
        </Link>
        <Link
          href="/register"
          className="brand-cta inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-extrabold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-5"
        >
          شروع رایگان
        </Link>
      </div>
    </header>
  );
}
