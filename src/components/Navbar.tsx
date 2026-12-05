import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#evolution', label: 'تطور المعالجات' },
  { href: '#physics', label: 'التحديات الفيزيائية' },
  { href: '#demand', label: 'الطلب والاستطلاع' },
  { href: '#servers', label: 'مقارنة الخوادم' },
  { href: '#accelerators', label: 'المسرّعات والبدائل' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#07090E]/88 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
        >
          قانون مور وطاقة الخوادم
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-cyan-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#poll-section"
            className="px-4 py-2 text-xs font-semibold text-[#07090E] bg-cyan-400 hover:bg-cyan-300 transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            شارك بالاستطلاع
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-cyan-300 border border-slate-800 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-driven top progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: 'right center' }}
        className="h-[2px] w-full bg-gradient-to-l from-cyan-400 via-sky-400 to-amber-400"
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="lg:hidden bg-[#0B0F17] border-b border-slate-800 px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="min-h-[44px] flex items-center justify-between px-3 text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-slate-900/70 rounded-md transition-colors"
            >
              <span>{item.label}</span>
              <span className="text-xs font-mono text-slate-500">↙</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
