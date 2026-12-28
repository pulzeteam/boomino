import { Check } from 'lucide-react';
import Link from 'next/link';

import { LandingSection, SectionHeading } from '@/components/landing/landing-section';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    name: 'یک‌ماهه',
    code: 'monthly-1',
    price: '۳۹۰٬۰۰۰',
    monthly: '۳۹۰٬۰۰۰ تومان در ماه',
    discount: null,
    tagline: 'برای شروع و آشنایی با بوم',
    features: [
      'یک بوم منوی کامل',
      'منوی دیجیتال و QR Code',
      'پالت رنگی پایه',
      'پشتیبانی ایمیلی',
    ],
    highlighted: false,
  },
  {
    name: 'سه‌ماهه',
    code: 'quarterly-3',
    price: '۱٬۰۵۰٬۰۰۰',
    monthly: 'معادل ۳۵۰٬۰۰۰ تومان در ماه',
    discount: '۱۰٪ تخفیف',
    tagline: 'برای کافه‌هایی با منوی فصلی',
    features: [
      'همه امکانات پلن یک‌ماهه',
      'انیمیشن و خروجی PNG',
      'قالب‌های آماده منو',
      'آمار بازدید منو',
    ],
    highlighted: false,
  },
  {
    name: 'شش‌ماهه',
    code: 'semiannual-6',
    price: '۱٬۹۵۰٬۰۰۰',
    monthly: 'معادل ۳۲۵٬۰۰۰ تومان در ماه',
    discount: '۱۷٪ تخفیف',
    tagline: 'محبوب‌ترین انتخاب کافه‌ها',
    features: [
      'همه امکانات پلن سه‌ماهه',
      'اتصال به Nano Banana 3',
      'نقش‌ها و دسترسی تیم',
      'تاریخچه کامل تغییرات',
      'پشتیبانی اولویت‌دار',
    ],
    highlighted: true,
  },
  {
    name: 'یک‌ساله',
    code: 'annual-12',
    price: '۳٬۴۹۰٬۰۰۰',
    monthly: 'معادل ۲۹۱٬۰۰۰ تومان در ماه',
    discount: '۲۵٪ تخفیف',
    tagline: 'برای کافه‌هایی که جدی جلو می‌روند',
    features: [
      'همه امکانات پلن شش‌ماهه',
      'دستیار راه‌اندازی منو',
      'اولویت در بازارگاه دانه قهوه',
      'گزارش ماهانه فروش منو',
    ],
    highlighted: false,
  },
] as const;

export function PricingSection() {
  return (
    <LandingSection id="plans">
      <SectionHeading
        label="پلن‌های اشتراک"
        title="یک پلن برای هر اندازه از کافه"
        description="همه پلن‌ها با یک بار پرداخت شروع می‌شوند و امکانات پایه را دارند. هر چه مدت بیشتر باشد، هزینه ماهانه کمتر می‌شود."
      />

      <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <article
            key={plan.code}
            className={cn(
              'relative flex flex-col rounded-[1.8rem] p-5 sm:p-6',
              plan.highlighted
                ? 'brand-cta text-primary-foreground shadow-[0_26px_60px_-24px_rgba(31,159,136,0.75)]'
                : 'glass-card text-foreground',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold">{plan.name}</h3>
                <p
                  className={cn(
                    'mt-1 text-[12.5px] font-medium',
                    plan.highlighted ? 'text-primary-foreground/85' : 'text-muted-foreground',
                  )}
                >
                  {plan.tagline}
                </p>
              </div>
              {plan.discount ? (
                <Badge
                  className={cn(
                    'rounded-full border-none px-2.5 py-1 text-[11px] font-bold',
                    plan.highlighted
                      ? 'bg-white/20 text-primary-foreground'
                      : 'bg-brand/15 text-brand-deep dark:text-accent-foreground',
                  )}
                >
                  {plan.discount}
                </Badge>
              ) : null}
            </div>

            <div className="mt-6">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[1.9rem] leading-none font-black tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={cn(
                    'text-[12.5px] font-bold',
                    plan.highlighted ? 'text-primary-foreground/85' : 'text-muted-foreground',
                  )}
                >
                  تومان
                </span>
              </div>
              <div
                className={cn(
                  'mt-2 text-[12px] font-medium',
                  plan.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground',
                )}
              >
                {plan.monthly}
              </div>
            </div>

            <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-[13px] leading-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span
                    className={cn(
                      'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                      plan.highlighted ? 'bg-white/20' : 'bg-brand/15 text-brand',
                    )}
                  >
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span className={plan.highlighted ? 'font-semibold' : 'text-foreground/85'}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={`/register?plan=${plan.code}`}
              className={cn(
                'mt-7 inline-flex h-11 items-center justify-center rounded-xl text-sm font-extrabold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                plan.highlighted
                  ? 'bg-white text-[#0e6a5b] hover:bg-white/90'
                  : 'ghost-cta hover:bg-brand-soft',
              )}
            >
              انتخاب {plan.name}
            </Link>
          </article>
        ))}
      </div>

      <p className="mt-6 text-center text-[12.5px] text-muted-foreground">
        قیمت‌ها به تومان است. مالیات و هزینه درگاه پرداخت هنگام پرداخت اضافه می‌شود.
      </p>
    </LandingSection>
  );
}
