import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Zap, Cpu } from 'lucide-react';
import { COMPUTING_ERAS, ComputingEra } from '../data/projectData';
import { ChapterHeader, CinemaReveal } from './ScrollReveal';

function EraVisual({ era }: { era: ComputingEra }) {
  const [imgErr, setImgErr] = useState(false);

  if (era.image && !imgErr) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17]">
        <img
          src={era.image}
          alt={era.imageAlt || era.title}
          referrerPolicy="no-referrer"
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 right-3 text-xs font-mono text-slate-200 bg-[#07090E]/80 px-2.5 py-1 rounded border border-slate-700/80" dir="ltr">
          {era.energyPerOpLabel}
        </div>
      </div>
    );
  }

  // Precision inline technical SVG schematic for eras without raster art
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-800 bg-[#0B0F17] p-5 flex flex-col justify-between blueprint-grid">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span>{era.representative}</span>
        <span className="text-cyan-400" dir="ltr">
          {era.period}
        </span>
      </div>

      {era.id === 'transistor' ? (
        <svg viewBox="0 0 280 140" className="w-full h-32 mx-auto" aria-hidden="true">
          <rect x="40" y="30" width="200" height="80" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <rect x="65" y="45" width="45" height="50" rx="3" fill="#0284C7" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="120" y="45" width="40" height="50" rx="3" fill="#F59E0B" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="1.5" />
          <rect x="170" y="45" width="45" height="50" rx="3" fill="#0284C7" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="15" y1="70" x2="65" y2="70" stroke="#38BDF8" strokeWidth="2" />
          <line x1="215" y1="70" x2="265" y2="70" stroke="#38BDF8" strokeWidth="2" />
          <line x1="140" y1="10" x2="140" y2="45" stroke="#FBBF24" strokeWidth="2" />
          <text x="87" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">N</text>
          <text x="140" y="75" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">P</text>
          <text x="192" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">N</text>
        </svg>
      ) : (
        <svg viewBox="0 0 280 140" className="w-full h-32 mx-auto" aria-hidden="true">
          <rect x="55" y="18" width="170" height="104" rx="6" fill="#0F172A" stroke="#06B6D4" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={70 + col * 36}
                y={30 + row * 21}
                width="28"
                height="15"
                rx="2"
                fill="#06B6D4"
                fillOpacity={0.14 + ((row + col) % 3) * 0.1}
                stroke="#22D3EE"
                strokeWidth="0.9"
              />
            ))
          )}
          <line x1="20" y1="70" x2="55" y2="70" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="225" y1="70" x2="260" y2="70" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )}

      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-slate-400">طاقة العملية:</span>
        <span className="text-cyan-300 font-semibold" dir="ltr">
          {era.energyPerOpLabel}
        </span>
      </div>
    </div>
  );
}

export function Student1Timeline() {
  const [activeEraId, setActiveEraId] = useState<string>('vacuum');
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const selectedEra = COMPUTING_ERAS.find((e) => e.id === activeEraId) ?? COMPUTING_ERAS[0];

  // Map exponent (-2 to -12) into percentage bar (100% = highest waste, 8% = ultra-efficient)
  const energyFillPercent = Math.max(8, Math.round(((14 + selectedEra.energyExponent) / 12) * 100));

  return (
    <section
      id="evolution"
      className="py-20 lg:py-28 bg-[#07090E] border-b border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ChapterHeader
          studentLabel="المحور 01 · الطالب 1"
          chapterTitle="تطور المعالجات والحواسيب منذ الأربعينيات حتى اليوم"
          question="كيف انتقلت الحوسبة من الصمامات المفرغة المستهلكة للكهرباء إلى المعالجات الدقيقة، وكيف انخفضت طاقة العملية الحسابية الواحدة عبر كل جيل؟"
        />

        {/* Interactive Logarithmic Energy-Per-Operation Console */}
        <CinemaReveal className="mb-14 bg-[#0B0F17] border border-slate-800 rounded-lg p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                <Zap className="w-4 h-4" />
                <span>مقياس كفاءة الطاقة لكل عملية حسابية (مقياس لوغاريتمي)</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-100">
                {selectedEra.title} — {selectedEra.representative}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{selectedEra.physicsNote}</p>
            </div>

            {/* Segmented Era Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#07090E] p-1.5 rounded-lg border border-slate-800">
              {COMPUTING_ERAS.map((era) => {
                const isActive = era.id === selectedEra.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => setActiveEraId(era.id)}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-cyan-400 text-[#07090E] font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    {era.order}. {era.title.replace('جيل ', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Logarithmic Gauge Bar */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-slate-400">الطاقة المستهلكة لكل عملية حسابية</span>
                <span className="text-amber-300 font-semibold" dir="ltr">
                  {selectedEra.energyPerOpLabel}
                </span>
              </div>
              <div className="h-3.5 w-full bg-[#07090E] border border-slate-800 rounded-sm overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${energyFillPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`h-full ${
                    selectedEra.energyExponent >= -5
                      ? 'bg-amber-500'
                      : 'bg-gradient-to-l from-cyan-400 to-sky-500'
                  }`}
                />
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-mono text-slate-500" dir="ltr">
                <span>10⁻¹² J (أعلى كفاءة)</span>
                <span>10⁻⁸ J</span>
                <span>10⁻⁵ J</span>
                <span>10⁻² J (أعلى استهلاك)</span>
              </div>
            </div>

            <div className="bg-[#07090E] border border-slate-800 rounded-md p-4">
              <div className="text-xs text-slate-400">معدل التحسن التراكمي</div>
              <div className="mt-1 text-base font-mono font-semibold text-cyan-300">
                {selectedEra.efficiencyGain}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                قدرة المنظومة: <span className="font-mono text-slate-200">{selectedEra.systemPower}</span>
              </div>
            </div>
          </div>
        </CinemaReveal>

        {/* Scroll-Driven Vertical Spine Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Spine track (Desktop right-aligned in RTL, Mobile subtle right edge) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute right-6 top-0 bottom-0 w-px bg-slate-800"
          >
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top center' }}
              className="w-full h-full bg-gradient-to-b from-amber-400 via-cyan-400 to-sky-500"
            />
          </div>

          <div className="space-y-10 md:space-y-14">
            {COMPUTING_ERAS.map((era, idx) => {
              const isSelected = era.id === activeEraId;
              return (
                <motion.article
                  key={era.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveEraId(era.id)}
                  className={`group relative md:pr-16 cursor-pointer`}
                >
                  {/* Node marker on scroll spine */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:flex absolute right-[15px] top-6 w-6 h-6 rounded-sm items-center justify-center border text-[11px] font-mono transition-colors ${
                      isSelected
                        ? 'bg-cyan-400 text-[#07090E] border-cyan-300 font-bold'
                        : 'bg-[#0B0F17] text-slate-300 border-slate-700 group-hover:border-cyan-400'
                    }`}
                  >
                    {era.order}
                  </div>

                  <div
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch p-5 sm:p-6 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#0E1522] border-cyan-500/60'
                        : 'bg-[#0B0F17] border-slate-800/90 hover:border-slate-700'
                    }`}
                  >
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-2">
                          <span className="text-cyan-400 font-semibold">{era.period}</span>
                          <span aria-hidden="true">·</span>
                          <span>{era.representative}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                          {era.order}. {era.title}
                        </h3>

                        <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {era.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                        <div>
                          <div className="text-slate-400">طاقة العملية</div>
                          <div className="mt-1 font-mono font-semibold text-cyan-300" dir="ltr">
                            {era.energyPerOpLabel}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400">قدرة التشغيل</div>
                          <div className="mt-1 font-mono font-semibold text-slate-100">
                            {era.systemPower}
                          </div>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <div className="text-slate-400">أثر الكفاءة</div>
                          <div className="mt-1 font-medium text-amber-300 flex items-center gap-1.5">
                            <Cpu className="w-3.5 h-3.5 shrink-0" />
                            <span>{era.efficiencyGain}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <EraVisual era={era} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
