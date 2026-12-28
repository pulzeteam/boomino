import {
  Coffee,
  Copy,
  Eye,
  Image as ImageIcon,
  Layers,
  Move,
  MousePointer2,
  Palette,
  PencilLine,
  Plus,
  Redo2,
  Smile,
  Square,
  Trash2,
  Type,
  Undo2,
} from 'lucide-react';

/**
 * Decorative "live canvas editor" mockup used in the hero.
 * Drawn with CSS + inline SVG so it stays sharp in both themes and scales
 * with its container (all inner sizes use container query units, cqw).
 */
export function EditorMockup() {
  return (
    <div
      dir="ltr"
      role="img"
      aria-label="پیش‌نمایش ویرایشگر زنده منوی کافه بومینو: بوم طراحی منو با کارت‌های اسپرسو و آیس لاته، پنل لایه‌ها و پالت رنگی اختصاصی"
      className="relative mx-auto aspect-[560/500] w-full max-w-[560px] [container-type:inline-size] select-none"
    >
      {/* Blueprint grid + glow */}
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 rounded-[4cqw]" />
      <div
        aria-hidden="true"
        className="absolute top-[10%] -left-[8%] size-[46cqw] rounded-full bg-brand/30 blur-[60px]"
      />

      {/* Stacked sheets behind the editor */}
      <div
        aria-hidden="true"
        className="glass-card absolute top-[17%] left-[11%] h-[68%] w-[74%] -rotate-[6deg] rounded-[3cqw] opacity-50"
      />
      <div
        aria-hidden="true"
        className="glass-card absolute top-[14%] left-[9%] h-[72%] w-[78%] rotate-[4deg] rounded-[3cqw] opacity-40"
      />

      {/* Editor window */}
      <div className="glass-card absolute top-[13%] left-[5%] flex h-[73%] w-[84%] flex-col overflow-hidden rounded-[2.6cqw] text-foreground">
        {/* Top bar */}
        <div className="flex h-[8.4cqw] shrink-0 items-center justify-between border-b border-foreground/10 px-[2.4cqw]">
          <div className="flex items-center gap-[1.4cqw]">
            <Coffee className="size-[2.9cqw] text-brand" aria-hidden="true" />
            <span className="text-[2.1cqw] font-extrabold">بوم طراحی منو</span>
          </div>
          <div className="flex items-center gap-[1.8cqw] text-foreground/65">
            <Undo2 className="size-[2.5cqw]" aria-hidden="true" />
            <Redo2 className="size-[2.5cqw]" aria-hidden="true" />
            <span className="text-[1.7cqw] font-semibold">Save</span>
            <span className="brand-cta rounded-[1.1cqw] px-[1.9cqw] py-[0.7cqw] text-[1.7cqw] font-bold">
              Share
            </span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[7%_1fr_24%]">
          {/* Tool rail */}
          <div className="flex flex-col items-center gap-[2.3cqw] border-r border-foreground/10 py-[2.2cqw] text-foreground/55">
            <span className="rounded-[1.1cqw] bg-brand/15 p-[0.9cqw] text-brand">
              <MousePointer2 className="size-[2.5cqw]" aria-hidden="true" />
            </span>
            <Square className="size-[2.4cqw]" aria-hidden="true" />
            <Type className="size-[2.4cqw]" aria-hidden="true" />
            <ImageIcon className="size-[2.4cqw]" aria-hidden="true" />
            <Smile className="size-[2.4cqw]" aria-hidden="true" />
          </div>

          {/* Canvas (white menu artboard) */}
          <div className="relative min-w-0 p-[2cqw]">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.8cqw] bg-white p-[2.4cqw] text-slate-900 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.35)]">
              <div className="flex items-start justify-between gap-[1cqw]">
                <LeafSprig className="h-[7cqw] w-[7cqw] shrink-0 opacity-80" />
                <div className="text-center">
                  <div className="text-[2.7cqw] leading-tight font-black">بوم طراحی منو</div>
                  <div className="mt-[0.4cqw] text-[1.5cqw] font-medium text-slate-400">
                    کافه بومینو • منوی پاییز
                  </div>
                </div>
                <LeafSprig className="h-[6cqw] w-[6cqw] shrink-0 -scale-x-100 opacity-60" />
              </div>

              <div className="mt-[1.8cqw] grid grid-cols-2 gap-[2.2cqw]">
                {/* Selected product */}
                <div className="relative rounded-[1.5cqw] border border-slate-200 bg-slate-50/80 p-[1.5cqw]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[0.8cqw] rounded-[1.9cqw] border border-brand"
                  >
                    <span className="absolute -top-[0.7cqw] -left-[0.7cqw] size-[1.5cqw] rounded-[0.3cqw] border border-brand bg-white" />
                    <span className="absolute -top-[0.7cqw] -right-[0.7cqw] size-[1.5cqw] rounded-[0.3cqw] border border-brand bg-white" />
                    <span className="absolute -bottom-[0.7cqw] -left-[0.7cqw] size-[1.5cqw] rounded-[0.3cqw] border border-brand bg-white" />
                    <span className="absolute -right-[0.7cqw] -bottom-[0.7cqw] size-[1.5cqw] rounded-[0.3cqw] border border-brand bg-white" />
                  </div>
                  <EspressoArt className="h-[10.5cqw] w-full" />
                  <div className="mt-[1cqw] flex items-center justify-between gap-[1cqw]">
                    <span className="text-[1.7cqw] font-extrabold">اسپرسو</span>
                    <span className="rounded-full bg-brand px-[1.3cqw] py-[0.35cqw] text-[1.35cqw] font-bold text-white">
                      ۹۵٬۰۰۰
                    </span>
                  </div>
                </div>

                {/* Second product */}
                <div className="relative rounded-[1.5cqw] border border-slate-200 bg-slate-50/80 p-[1.5cqw]">
                  <IcedLatteArt className="h-[10.5cqw] w-full" />
                  <div className="mt-[1cqw] flex items-center justify-between gap-[1cqw]">
                    <span className="text-[1.7cqw] font-extrabold">آیس لاته</span>
                    <span className="rounded-full bg-brand px-[1.3cqw] py-[0.35cqw] text-[1.35cqw] font-bold text-white">
                      ۱۱۵٬۰۰۰
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom row */}
              <div className="mt-[1.8cqw] flex items-center gap-[1.6cqw] rounded-[1.4cqw] border border-slate-100 bg-slate-50/60 p-[1.4cqw]">
                <LeafSprig className="h-[7.5cqw] w-[7.5cqw] shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[1.8cqw] font-extrabold">کیک هویج</div>
                  <div className="mt-[0.8cqw] h-[0.9cqw] w-[70%] rounded-full bg-slate-200" />
                  <div className="mt-[0.6cqw] h-[0.9cqw] w-[46%] rounded-full bg-slate-200/80" />
                </div>
                <span className="rounded-full bg-brand px-[1.3cqw] py-[0.35cqw] text-[1.35cqw] font-bold text-white">
                  ۱۲۰٬۰۰۰
                </span>
              </div>

              {/* Cursor */}
              <MousePointer2
                aria-hidden="true"
                className="absolute top-[47%] right-[3%] size-[3.2cqw] fill-slate-900 text-white drop-shadow"
              />
            </div>
          </div>

          {/* Properties panel */}
          <div className="flex flex-col gap-[2cqw] border-l border-foreground/10 p-[1.8cqw] text-[1.65cqw]">
            <div className="flex items-center gap-[1cqw]">
              <span className="glass-chip flex flex-1 items-center justify-center gap-[0.7cqw] rounded-[1cqw] py-[0.9cqw] font-semibold text-foreground/80">
                <Copy className="size-[2cqw]" aria-hidden="true" /> تکثیر
              </span>
              <span className="glass-chip flex items-center justify-center rounded-[1cqw] p-[0.9cqw] text-foreground/70">
                <Trash2 className="size-[2cqw]" aria-hidden="true" />
              </span>
            </div>

            <div>
              <div className="mb-[1cqw] font-bold text-foreground/80">رنگ عنصر</div>
              <div className="flex items-center gap-[1cqw]">
                <span className="size-[3.2cqw] rounded-[0.8cqw] bg-[#4a2c1d]" />
                <span className="size-[3.2cqw] rounded-[0.8cqw] bg-brand" />
                <span className="size-[3.2cqw] rounded-[0.8cqw] border border-foreground/15 bg-white/70" />
              </div>
            </div>

            <div>
              <div className="mb-[1cqw] font-bold text-foreground/80">فونت</div>
              <div className="glass-chip rounded-[1cqw] px-[1.3cqw] py-[0.9cqw] text-foreground/75">
                وزیرمتن
              </div>
            </div>

            <div>
              <div className="mb-[1cqw] flex items-center justify-between font-bold text-foreground/80">
                <span>شفافیت</span>
                <span className="text-foreground/55">۸۵٪</span>
              </div>
              <div className="relative h-[0.9cqw] rounded-full bg-foreground/15">
                <div className="absolute inset-y-0 left-0 w-[72%] rounded-full bg-brand" />
                <span className="absolute top-1/2 left-[72%] size-[2.2cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white" />
              </div>
            </div>

            <div className="min-h-0">
              <div className="mb-[1.2cqw] flex items-center justify-between font-bold text-foreground/80">
                <span>لایه‌ها</span>
                <Plus className="size-[2cqw]" aria-hidden="true" />
              </div>
              <ul className="flex flex-col gap-[1cqw] text-foreground/70">
                {['کارت اسپرسو', 'کارت آیس لاته', 'پس‌زمینه'].map((layer, index) => (
                  <li
                    key={layer}
                    className={`flex items-center justify-between rounded-[1cqw] px-[1.2cqw] py-[0.8cqw] ${
                      index === 0 ? 'bg-brand/15 text-brand' : 'bg-foreground/5'
                    }`}
                  >
                    <span className="flex items-center gap-[0.8cqw]">
                      <Layers className="size-[1.9cqw]" aria-hidden="true" />
                      {layer}
                    </span>
                    <Eye className="size-[1.9cqw]" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Floating tag: Canvas Live Editor */}
      <div className="glass-chip animate-float-slow absolute top-[3%] left-[2%] flex items-center gap-[1.2cqw] rounded-[1.6cqw] px-[2cqw] py-[1.3cqw] text-[2.1cqw] font-bold text-foreground">
        <PencilLine className="size-[2.5cqw] text-brand" aria-hidden="true" />
        Canvas Live Editor
      </div>

      {/* Floating tag: Drag & Drop */}
      <div className="brand-cta absolute top-[39%] right-[6%] flex -rotate-[2deg] items-center gap-[1cqw] rounded-[1.3cqw] px-[2.1cqw] py-[1.2cqw] text-[2cqw] font-extrabold">
        <Move className="size-[2.3cqw]" aria-hidden="true" />
        Drag &amp; Drop
      </div>

      {/* Floating palette swatches */}
      <div className="glass-chip animate-float-slower absolute top-[61%] left-[0%] flex gap-[1.1cqw] rounded-[1.7cqw] p-[1.4cqw]">
        <span className="size-[4.6cqw] rounded-[1.1cqw] border border-foreground/15 bg-white" />
        <span className="size-[4.6cqw] rounded-[1.1cqw] bg-[#dbe7ec]" />
        <span className="size-[4.6cqw] rounded-[1.1cqw] bg-[#27495c]" />
        <span className="size-[4.6cqw] rounded-[1.1cqw] bg-[#12222e]" />
      </div>

      {/* Floating tag: brand palette */}
      <div className="glass-chip absolute bottom-[1%] left-1/2 flex -translate-x-1/2 items-center gap-[1.2cqw] rounded-[1.5cqw] px-[2.4cqw] py-[1.3cqw] text-[2.1cqw] font-bold whitespace-nowrap text-foreground">
        <Palette className="size-[2.5cqw] text-brand" aria-hidden="true" />
        پالت رنگی اختصاصی
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Decorative drink / leaf artwork (inline SVG, no external assets)           */
/* -------------------------------------------------------------------------- */

export function EspressoArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boomino-espresso-crema" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c98a55" />
          <stop offset="100%" stopColor="#8a532c" />
        </linearGradient>
        <linearGradient id="boomino-espresso-cup" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e5edf1" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="88" rx="48" ry="9" fill="#0f172a" opacity="0.08" />
      <ellipse cx="70" cy="82" rx="46" ry="11" fill="#f8fafc" stroke="#d7e0e6" strokeWidth="2" />
      <ellipse cx="70" cy="81" rx="27" ry="5.5" fill="#e6edf1" />
      <path
        d="M98 56c12 0 17 5 17 11s-7 11-19 10"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M44 50h52l-5 20c-1.6 8-9 13-21 13s-19.4-5-21-13z"
        fill="url(#boomino-espresso-cup)"
        stroke="#cbd5e1"
        strokeWidth="2"
      />
      <ellipse cx="70" cy="50" rx="26" ry="7.5" fill="#f1f5f8" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx="70" cy="50.5" rx="21" ry="5.6" fill="url(#boomino-espresso-crema)" />
      <ellipse cx="63" cy="48.8" rx="7" ry="1.8" fill="#f0c99b" opacity="0.7" />
      <path
        d="M62 34c-3-4 3-6 0-11M74 33c-3-4 3-6 0-11"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

export function IcedLatteArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      <defs>
        <clipPath id="boomino-glass-clip">
          <path d="M36 20h50l-5 68c-.5 7-5 11-11 11H52c-6 0-10.5-4-11-11z" />
        </clipPath>
        <linearGradient id="boomino-latte-coffee" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a6a42" />
          <stop offset="100%" stopColor="#6f4426" />
        </linearGradient>
        <linearGradient id="boomino-latte-milk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6ecdc" />
          <stop offset="100%" stopColor="#e7d2b4" />
        </linearGradient>
      </defs>
      <ellipse cx="62" cy="100" rx="30" ry="6" fill="#0f172a" opacity="0.08" />
      <rect
        x="76"
        y="2"
        width="8"
        height="72"
        rx="4"
        fill="#3ec6a8"
        transform="rotate(9 80 38)"
      />
      <path
        d="M36 20h50l-5 68c-.5 7-5 11-11 11H52c-6 0-10.5-4-11-11z"
        fill="#ffffff"
      />
      <g clipPath="url(#boomino-glass-clip)">
        <rect x="30" y="38" width="64" height="70" fill="url(#boomino-latte-milk)" />
        <rect x="30" y="38" width="64" height="30" fill="url(#boomino-latte-coffee)" />
        <rect x="30" y="64" width="64" height="10" fill="#b98a5c" opacity="0.7" />
        <rect x="44" y="44" width="15" height="15" rx="3" fill="#ffffff" opacity="0.35" transform="rotate(-12 51 51)" />
        <rect x="62" y="48" width="14" height="14" rx="3" fill="#ffffff" opacity="0.28" transform="rotate(14 69 55)" />
        <rect x="52" y="58" width="13" height="13" rx="3" fill="#ffffff" opacity="0.22" transform="rotate(-6 58 64)" />
        <rect x="39" y="40" width="5" height="62" rx="2.5" fill="#ffffff" opacity="0.4" />
      </g>
      <path
        d="M36 20h50l-5 68c-.5 7-5 11-11 11H52c-6 0-10.5-4-11-11z"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2.4"
      />
      <ellipse cx="61" cy="20" rx="25" ry="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />
    </svg>
  );
}

export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boomino-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7ed08b" />
          <stop offset="100%" stopColor="#2f8f52" />
        </linearGradient>
      </defs>
      <path
        d="M22 64C34 52 46 38 58 18"
        fill="none"
        stroke="#3b9a5b"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M34 50c-10-2-16-9-15-20 11 0 19 6 21 17-2 1-4 2-6 3z" fill="url(#boomino-leaf)" />
      <path d="M44 37c-2-10 2-19 12-24 3 10 0 20-9 26-1-1-2-1-3-2z" fill="url(#boomino-leaf)" />
      <path d="M44 38c5-4 12-2 17 4-4 6-11 8-18 5 0-3 0-6 1-9z" fill="url(#boomino-leaf)" />
      <path d="M22 64c12-11 24-25 35-42" fill="none" stroke="#d9f2de" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}
