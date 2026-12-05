import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Cpu } from 'lucide-react';
import heroImg from '../assets/images/hero_silicon_citadel_1796479227865.jpg';

const HERO_METRICS = [
  {
    label: 'تضاعف الترانزستورات (1971–2024)',
    value: '45,000,000×',
    sub: 'من 2,300 إلى +100 مليار ترانزستور',
  },
  {
    label: 'طاقة العملية الحسابية اليوم',
    value: '10⁻¹² J',
    sub: 'انخفاض بعشرة مليارات ضعف عن الأربعينيات',
  },
  {
    label: 'استهلاك مراكز البيانات (2025)',
    value: '430 TWh',
    sub: 'مدفوع بالسحابة والذكاء الاصطناعي',
  },
  {
    label: 'قفزة الكفاءة بالمسرّعات',
    value: '30×',
    sub: 'تحسّن الأداء لكل واط في GPU / TPU',
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Cinematic anime scroll parallax transforms (compositor-only)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const reticleRotate = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-14 overflow-hidden bg-[#07090E] border-b border-slate-800/80"
    >
      {/* Parallax Cinematic Anime Backdrop */}
      <div className="relative min-h-[640px] lg:min-h-[720px] flex items-center">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 pointer-events-none"
        >
          {!imgError ? (
            <img
              src={heroImg}
              alt="مشهد معماري أنمي لرقاقة سيليكون ضخمة تتحول إلى برج خوادم مضيء"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center opacity-75"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#0B1220] via-[#07090E] to-[#0F172A] flex items-center justify-center">
              <Cpu className="w-24 h-24 text-cyan-500/20" />
            </div>
          )}
        </motion.div>

        {/* Measured Contrast Scrim + Blueprint Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/75 to-[#07090E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#07090E]/90 via-[#07090E]/55 to-transparent"
        />
        <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-55" />

        {/* Kinetic Anime Precision Reticle (Scroll-Driven Rotation) */}
        <motion.svg
          aria-hidden="true"
          style={{ rotate: reticleRotate }}
          viewBox="0 0 400 400"
          className="hidden md:block absolute left-8 lg:left-16 top-16 w-[320px] h-[320px] lg:w-[400px] lg:h-[400px] opacity-25 pointer-events-none"
        >
          <circle
            cx="200"
            cy="200"
            r="170"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="1"
            strokeDasharray="8 10"
          />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#38BDF8" strokeWidth="0.75" />
          <line x1="200" y1="15" x2="200" y2="55" stroke="#06B6D4" strokeWidth="1.5" />
          <line x1="200" y1="345" x2="200" y2="385" stroke="#06B6D4" strokeWidth="1.5" />
          <line x1="15" y1="200" x2="55" y2="200" stroke="#06B6D4" strokeWidth="1.5" />
          <line x1="345" y1="200" x2="385" y2="200" stroke="#06B6D4" strokeWidth="1.5" />
        </motion.svg>

        {/* Hero Foreground Editorial Content */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-24"
        >
          {/* Clean unboxed curriculum metadata (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-cyan-300/90 font-medium mb-5">
            <span>المشروع الأول</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>الدرس 1-1: تطور تكنولوجيا المعلومات والتحول الاجتماعي</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span>5 محاور بحثية متكاملة</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-50 leading-[1.18] max-w-3xl text-balance">
            قانون مور وطاقة الخوادم: بين كفاءة المعالجات والطلب المتزايد على الحوسبة
          </h1>

          {/* Main Research Question Panel */}
          <div className="mt-8 max-w-2xl bg-[#0B0F17]/90 border border-slate-700/70 rounded-lg p-5 sm:p-6">
            <div className="text-xs font-mono text-amber-400 tracking-wide mb-2">
              سؤال البحث الرئيس
            </div>
            <p className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed">
              ما أثر استمرار تصغير حجم معالجات الحواسيب (تطبيقاً لقانون مور) على خفض استهلاك الطاقة الكهربائية في أجهزة الخوادم؟
            </p>
          </div>

          {/* Primary Action */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#evolution"
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-bold text-[#07090E] bg-cyan-400 hover:bg-cyan-300 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <span>ابدأ الرحلة البحثية</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#servers"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-200 border border-slate-700 hover:border-cyan-400/70 hover:text-cyan-200 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>مقارنة خوادم 2010 والحديثة</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column Quantitative KPI Strip (Below the Hero Split) */}
      <div className="relative z-10 bg-[#0B0F17] border-t border-slate-800/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-800/80">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="py-5 sm:px-5 first:sm:pr-0 last:sm:pl-0">
              <div className="text-xs text-slate-400 font-medium">{metric.label}</div>
              <div className="mt-1.5 text-2xl sm:text-3xl font-mono font-semibold text-cyan-300 tabular-nums" dir="ltr">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-slate-400 leading-relaxed">{metric.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
