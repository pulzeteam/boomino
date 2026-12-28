import { Check } from 'lucide-react';
import Link from 'next/link';

import { LandingSection } from '@/components/landing/landing-section';

const ABOUT_POINTS = [
  'طراحی راست‌به‌چپ و فونت‌های فارسی',
  'پرداخت ریالی و درگاه‌های ایرانی',
  'زیرساخت آماده برای بازارگاه دانه قهوه',
] as const;

export function AboutCtaSection() {
  return (
    <LandingSection id="about">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
        {/* About copy */}
        <div className="flex flex-col items-start">
          <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-foreground/85">
            <span className="size-2 rounded-full bg-brand" />
            درباره بومینو
          </span>
          <h2 className="mt-4 max-w-[28rem] text-[1.7rem] leading-[1.5] font-black tracking-tight text-foreground sm:text-[2.3rem] sm:leading-[1.45]">
            ساخته شده برای کافه‌های ایران
          </h2>
          <p className="mt-4 max-w-[34rem] text-[15px] leading-8 font-medium text-muted-foreground sm:text-base">
            بومینو با این هدف شروع شد که منوی کاغذی کافه‌ها را به یک منوی زنده و
            قابل‌تغییر تبدیل کند. کافه‌دار بدون دانش فنی طرح خودش را می‌سازد و مشتری
            همیشه آخرین نسخه منو را می‌بیند.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {ABOUT_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-[14px] font-semibold text-foreground/85"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Closing call to action */}
        <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 size-64 rounded-full bg-brand/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-20 size-48 rounded-full bg-[#3f8fb8]/25 blur-3xl"
          />
          <div className="relative">
            <h3 className="text-[1.5rem] leading-[1.6] font-black text-foreground sm:text-[1.8rem]">
              امروز منوی کافه‌ات را زنده کن
            </h3>
            <p className="mt-3 text-[14.5px] leading-8 text-muted-foreground">
              برای شروع نیازی به کارت بانکی نیست. حساب بساز، قالب دلخواهت را انتخاب کن و
              منو را روی بوم بگذار.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="brand-cta inline-flex h-12 items-center justify-center rounded-xl px-7 text-[15px] font-extrabold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                شروع رایگان بومینو
              </Link>
              <Link
                href="#plans"
                className="ghost-cta inline-flex h-12 items-center justify-center rounded-xl px-7 text-[15px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                مقایسه پلن‌ها
              </Link>
            </div>
          </div>
        </div>
      </div>
    </LandingSection>
  );
}
