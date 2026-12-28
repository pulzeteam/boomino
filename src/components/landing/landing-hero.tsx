import { Code2, Layers, Rocket, Sparkles } from 'lucide-react';
import Link from 'next/link';

import { EditorMockup } from '@/components/landing/editor-mockup';

const HERO_FEATURES = [
  { label: 'بدون نیاز به کدنویسی', icon: Code2 },
  { label: 'پشتیبانی از انیمیشن و PNG', icon: Sparkles },
  { label: 'اتصال به Nano Banana 3', icon: Rocket },
  { label: 'کاملاً داینامیک', icon: Layers },
] as const;

export function LandingHero() {
  return (
    <section className="relative z-10 grid items-center gap-10 px-5 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-6 lg:px-12 lg:pt-7 lg:pb-14">
      {/* Copy */}
      <div className="order-1 flex flex-col items-start text-start lg:order-1">
        <span className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold text-foreground/85">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          مخصوص کافه‌های ایران
          <span className="text-muted-foreground">•</span>
          نسخه جدید
        </span>

        <h1 className="mt-5 text-[2.2rem] leading-[1.35] font-black tracking-tight text-foreground sm:text-[3.1rem] lg:text-[3.55rem] xl:text-[4rem] xl:leading-[1.3]">
          منوی کافه خود را روی
          <br />
          <span className="text-gradient-mint">بوم زنده طراحی کنید</span>
        </h1>

        <p className="mt-5 max-w-[36rem] text-[15px] leading-8 font-medium text-muted-foreground sm:text-[17px] sm:leading-9">
          بومینو (Boomino)؛ اولین پلتفرم SaaS مدیریت و طراحی منوی دیجیتال کافه با بوم
          داینامیک، انیمیشن‌های اختصاصی و پالت‌های رنگی دلخواه
        </p>

        <ul
          className="mt-6 flex max-w-[31rem] flex-wrap items-center gap-2.5"
          aria-label="ویژگی‌های کلیدی"
        >
          {HERO_FEATURES.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-foreground/90 sm:text-[13px]"
            >
              <Icon className="size-3.5 text-brand" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/register"
            className="brand-cta inline-flex h-12 items-center justify-center rounded-xl px-7 text-[15px] font-extrabold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            شروع رایگان بومینو
          </Link>
          <Link
            href="#samples"
            className="ghost-cta inline-flex h-12 items-center justify-center rounded-xl px-7 text-[15px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            مشاهده نمونه منوها
          </Link>
        </div>
      </div>

      {/* Visual */}
      <div className="order-2 flex items-center justify-center lg:order-2 lg:justify-start">
        <EditorMockup />
      </div>
    </section>
  );
}
