import {
  EspressoArt,
  IcedLatteArt,
  LeafSprig,
} from '@/components/landing/editor-mockup';
import { LandingSection, SectionHeading } from '@/components/landing/landing-section';

const SAMPLES = [
  {
    name: 'کافه سبز',
    style: 'مدرن و روشن',
    screen: 'bg-[#f4faf7] text-[#12332c]',
    surface: 'bg-white',
    accent: 'bg-[#1f9f88] text-white',
    pill: 'bg-[#1f9f88]/12 text-[#127a69]',
  },
  {
    name: 'رُست تیره',
    style: 'کلاسیک و پررنگ',
    screen: 'bg-[#1b1512] text-[#f5e9dc]',
    surface: 'bg-white/6',
    accent: 'bg-[#c98a55] text-[#1b1512]',
    pill: 'bg-[#c98a55]/20 text-[#f0c99b]',
  },
  {
    name: 'صبح بخیر',
    style: 'مینیمال و گرم',
    screen: 'bg-[#fbf6ee] text-[#3a2a1e]',
    surface: 'bg-white',
    accent: 'bg-[#d98c4a] text-white',
    pill: 'bg-[#d98c4a]/15 text-[#a45f26]',
  },
] as const;

export function SamplesSection() {
  return (
    <LandingSection id="samples">
      <SectionHeading
        label="نمونه منوها"
        title="قالب‌های آماده برای شروع سریع"
        description="از یک قالب آماده شروع کن و بعد همه‌چیز را با سلیقه کافه خودت تغییر بده."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLES.map((sample) => (
          <article
            key={sample.name}
            className="glass-card group flex flex-col gap-4 rounded-[1.8rem] p-4 transition-transform duration-200 hover:-translate-y-1 sm:p-5"
          >
            {/* Mini menu screen */}
            <div
              aria-hidden="true"
              className={`relative overflow-hidden rounded-[1.3rem] p-4 ${sample.screen}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[13px] font-black">{sample.name}</div>
                  <div className="mt-0.5 text-[9px] font-medium opacity-55">
                    {sample.style}
                  </div>
                </div>
                <LeafSprig className="size-7" />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className={`rounded-xl p-2 ${sample.surface}`}>
                  <EspressoArt className="h-12 w-full" />
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-extrabold">اسپرسو</span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${sample.pill}`}>
                      ۹۵٬۰۰۰
                    </span>
                  </div>
                </div>
                <div className={`rounded-xl p-2 ${sample.surface}`}>
                  <IcedLatteArt className="h-12 w-full" />
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-extrabold">آیس لاته</span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${sample.pill}`}>
                      ۱۱۵٬۰۰۰
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`mt-3 inline-flex rounded-full px-3 py-1 text-[9px] font-bold ${sample.accent}`}
              >
                مشاهده منو
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 px-1 pb-1">
              <div>
                <h3 className="text-[16px] font-extrabold text-foreground">
                  قالب {sample.name}
                </h3>
                <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                  {sample.style}
                </p>
              </div>
              <span className="glass-chip rounded-full px-3 py-1.5 text-[11px] font-bold text-foreground/80">
                آماده استفاده
              </span>
            </div>
          </article>
        ))}
      </div>
    </LandingSection>
  );
}
