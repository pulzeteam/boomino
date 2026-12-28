import { Coffee } from 'lucide-react';
import Link from 'next/link';

const FOOTER_LINKS = [
  { label: 'ویژگی‌ها', href: '#features' },
  { label: 'بوم طراحی', href: '#canvas' },
  { label: 'نمونه منوها', href: '#samples' },
  { label: 'پلن‌های اشتراک', href: '#plans' },
  { label: 'درباره ما', href: '#about' },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mx-auto w-full max-w-[1280px] px-3 sm:px-6">
      <div className="glass-panel relative overflow-hidden rounded-[1.9rem] px-5 py-7 sm:rounded-[2.2rem] sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="glass-chip flex size-10 items-center justify-center rounded-2xl text-brand">
              <Coffee className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] font-extrabold text-foreground">
                بومینو <span className="font-semibold text-muted-foreground">| Boomino</span>
              </span>
              <span className="mt-0.5 text-[11px] text-muted-foreground">
                پلتفرم بوم طراحی و مدیریت منوی کافه‌های ایران
              </span>
            </span>
          </Link>

          <nav aria-label="ناوبری پانویس">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-semibold text-foreground/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          aria-hidden="true"
          className="my-6 h-px bg-gradient-to-l from-transparent via-foreground/15 to-transparent"
        />

        <div className="flex flex-col gap-2 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© ۱۴۰۵ بومینو — همه حقوق محفوظ است.</span>
          <span>ساخته شده با قهوه، برای کافه‌های ایران</span>
        </div>
      </div>
    </footer>
  );
}
