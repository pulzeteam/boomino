import {
  BarChart3,
  Image as ImageIcon,
  Layers,
  Palette,
  QrCode,
  Users,
  Wand2,
} from 'lucide-react';

import { LandingSection, SectionHeading } from '@/components/landing/landing-section';

const FEATURES = [
  {
    title: 'پالت رنگی اختصاصی کافه',
    description:
      'رنگ‌های برند خودت را انتخاب کن. بومینو همان لحظه رنگ متن، دکمه‌ها و پس‌زمینه منو را هماهنگ می‌کند.',
    icon: Palette,
  },
  {
    title: 'منوی دیجیتال با QR Code',
    description:
      'منو را منتشر کن و QR اختصاصی بگیر. مشتری بدون نصب اپلیکیشن منوی همیشه به‌روز را می‌بیند.',
    icon: QrCode,
  },
  {
    title: 'انیمیشن و خروجی PNG',
    description:
      'برای هر بخش منو انیمیشن بگذار یا خروجی PNG بگیر و در اینستاگرام و تلویزیون کافه استفاده کن.',
    icon: ImageIcon,
  },
  {
    title: 'اتصال به Nano Banana 3',
    description:
      'عکس محصول نداری؟ تصویر حرفه‌ای با هوش مصنوعی بساز و مستقیم روی بوم منو بگذار.',
    icon: Wand2,
  },
  {
    title: 'نقش‌ها و دسترسی تیم',
    description:
      'برای مدیر، باریستا و طراح نقش جدا تعریف کن. هر نفر فقط به بخش‌هایی که لازم دارد دسترسی دارد.',
    icon: Users,
  },
  {
    title: 'آمار بازدید منو',
    description:
      'ببین مشتری‌ها کدام محصول را بیشتر می‌بینند و کدام ساعت‌ها منو باز می‌شود.',
    icon: BarChart3,
  },
] as const;

export function FeaturesSection() {
  return (
    <LandingSection id="features">
      <SectionHeading
        label="ویژگی‌های بومینو"
        title="هر چیزی که برای یک منوی زنده لازم داری"
        description="بومینو فقط یک صفحه منو نیست. یک کارگاه کامل طراحی، انتشار و مدیریت منو برای کافه توست."
      />

      <div className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-3">
        {/* Highlighted feature */}
        <article className="glass-card relative flex flex-col justify-between gap-6 overflow-hidden rounded-[1.8rem] p-6 sm:p-7 lg:col-span-2 lg:row-span-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-brand/25 blur-3xl"
          />
          <div className="relative max-w-[34rem]">
            <span className="glass-chip inline-flex size-11 items-center justify-center rounded-2xl text-brand">
              <Layers className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-foreground sm:text-2xl">
              بوم زنده طراحی با کشیدن و رها کردن
            </h3>
            <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
              عکس، متن، قیمت و شکلک را روی بوم بکش و رها کن. گوشه هر عنصر را بگیر و
              اندازه‌اش را عوض کن. تغییرات همان لحظه در پیش‌نمایش مشتری دیده می‌شود.
            </p>
          </div>

          {/* Mini layer stack illustration */}
          <div className="relative flex flex-wrap items-center gap-2.5" aria-hidden="true">
            <span className="glass-chip flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-foreground/85">
              <span className="size-3 rounded-full bg-[#4a2c1d]" />
              کافه لاته
            </span>
            <span className="glass-chip flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-foreground/85">
              <span className="size-3 rounded-full bg-brand" />
              متن قیمت
            </span>
            <span className="glass-chip flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-foreground/85">
              <span className="size-3 rounded-full bg-[#27495c]" />
              عکس محصول
            </span>
            <span className="brand-cta flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-extrabold">
              ذخیره خودکار
            </span>
          </div>
        </article>

        {FEATURES.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="glass-card flex flex-col gap-3 rounded-[1.6rem] p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
          >
            <span className="glass-chip inline-flex size-10 items-center justify-center rounded-xl text-brand">
              <Icon className="size-[18px]" aria-hidden="true" />
            </span>
            <h3 className="text-[16px] font-extrabold text-foreground">{title}</h3>
            <p className="text-[13.5px] leading-7 text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
    </LandingSection>
  );
}
