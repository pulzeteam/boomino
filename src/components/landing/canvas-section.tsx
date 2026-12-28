import { Check, PencilRuler, Share2, Smartphone, Upload } from 'lucide-react';
import Link from 'next/link';

import {
  EspressoArt,
  IcedLatteArt,
  LeafSprig,
} from '@/components/landing/editor-mockup';
import { LandingSection } from '@/components/landing/landing-section';

const STEPS = [
  {
    icon: Upload,
    title: 'منو را وارد کن',
    description: 'دسته‌ها و محصولات را دستی بنویس یا از عکس منوی کاغذی وارد کن.',
  },
  {
    icon: PencilRuler,
    title: 'روی بوم بچین',
    description: 'رنگ، فونت و چیدمان را عوض کن. عکس‌ها را جابه‌جا کن و انیمیشن بگذار.',
  },
  {
    icon: Share2,
    title: 'منتشر کن و QR بگیر',
    description: 'با یک کلیک منتشر کن. لینک و QR منو آماده استفاده روی میزهاست.',
  },
] as const;

export function CanvasSection() {
  return (
    <LandingSection id="canvas">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        {/* Steps */}
        <div className="flex flex-col items-start">
          <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-foreground/85">
            <span className="size-2 rounded-full bg-brand" />
            بوم طراحی
          </span>
          <h2 className="mt-4 max-w-[28rem] text-[1.7rem] leading-[1.5] font-black tracking-tight text-foreground sm:text-[2.3rem] sm:leading-[1.45]">
            از منوی کاغذی تا منوی زنده، در سه قدم
          </h2>
          <p className="mt-4 max-w-[34rem] text-[15px] leading-8 font-medium text-muted-foreground sm:text-base">
            لازم نیست طراح یا برنامه‌نویس باشی. هر کاری را که برای تغییر منو لازم داری،
            روی یک بوم ساده انجام می‌دهی.
          </p>

          <ol className="mt-8 flex w-full max-w-[34rem] flex-col gap-3">
            {STEPS.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="glass-card flex items-start gap-4 rounded-[1.4rem] p-4 sm:p-5"
              >
                <span className="brand-cta flex size-10 shrink-0 items-center justify-center rounded-2xl text-sm font-black">
                  {['۱', '۲', '۳'][index]}
                </span>
                <div className="min-w-0">
                  <h3 className="flex items-center gap-2 text-[15px] font-extrabold text-foreground">
                    <Icon className="size-4 text-brand" aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-7 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="#plans"
            className="brand-cta mt-8 inline-flex h-12 items-center justify-center rounded-xl px-7 text-[15px] font-extrabold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            ساختن منوی من
          </Link>
        </div>

        {/* Phone preview */}
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[70px] sm:size-[26rem]"
          />

          <div className="relative w-full max-w-[330px]">
            {/* Phone frame */}
            <div
              role="img"
              aria-label="پیش‌نمایش منوی دیجیتال بومینو روی گوشی مشتری"
              className="glass-card relative mx-auto w-[250px] rounded-[2.6rem] p-2.5 sm:w-[270px]"
            >
              <div className="overflow-hidden rounded-[2.1rem] bg-white text-slate-900 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.55)]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-bold text-slate-400">
                  <span>۹:۴۱</span>
                  <span className="h-4 w-16 rounded-full bg-slate-900/90" />
                  <span>۱۰۰٪</span>
                </div>

                {/* Menu header */}
                <div className="px-4 pt-4 pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[15px] font-black">کافه بومینو</div>
                      <div className="mt-0.5 text-[10px] font-medium text-slate-400">
                        منوی پاییز • به‌روز شده امروز
                      </div>
                    </div>
                    <span className="flex size-9 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                      <LeafSprig className="size-6" />
                    </span>
                  </div>
                  <div className="mt-3 flex gap-1.5 text-[10px] font-bold">
                    <span className="rounded-full bg-brand px-3 py-1.5 text-white">
                      همه
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-500">
                      قهوه گرم
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-500">
                      سرد
                    </span>
                  </div>
                </div>

                {/* Menu items */}
                <div className="flex flex-col gap-2.5 px-4 pb-5">
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                      <EspressoArt className="size-12" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-extrabold">اسپرسو</div>
                      <div className="mt-0.5 text-[10px] text-slate-400">
                        تک شات، دانه عربیکا
                      </div>
                    </div>
                    <span className="rounded-full bg-brand/12 px-2.5 py-1 text-[10px] font-extrabold text-brand">
                      ۹۵٬۰۰۰
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                      <IcedLatteArt className="size-12" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-extrabold">آیس لاته</div>
                      <div className="mt-0.5 text-[10px] text-slate-400">
                        شیر تازه، یخ
                      </div>
                    </div>
                    <span className="rounded-full bg-brand/12 px-2.5 py-1 text-[10px] font-extrabold text-brand">
                      ۱۱۵٬۰۰۰
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                      <LeafSprig className="size-10" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-extrabold">کیک هویج</div>
                      <div className="mt-0.5 text-[10px] text-slate-400">
                        خانگی، با گردو
                      </div>
                    </div>
                    <span className="rounded-full bg-brand/12 px-2.5 py-1 text-[10px] font-extrabold text-brand">
                      ۱۲۰٬۰۰۰
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <div className="glass-chip animate-float-slow absolute top-[16%] -right-1 flex items-center gap-2 rounded-2xl px-3 py-2 text-[11px] font-bold text-foreground sm:-right-4">
              <Smartphone className="size-3.5 text-brand" aria-hidden="true" />
              موبایل مشتری
            </div>
            <div className="glass-chip animate-float-slower absolute bottom-[18%] -left-1 flex items-center gap-2 rounded-2xl px-3 py-2 text-[11px] font-bold text-foreground sm:-left-4">
              <Check className="size-3.5 text-brand" aria-hidden="true" />
              بدون نصب اپلیکیشن
            </div>
          </div>
        </div>
      </div>
    </LandingSection>
  );
}
