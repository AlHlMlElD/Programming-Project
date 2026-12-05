import { useState } from 'react';
import { ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { SERVER_COMPARISON_ROWS, SOURCE_CREDIBILITY } from '../data/projectData';
import { ChapterHeader, CinemaReveal } from './ScrollReveal';

function calculateLoadMetrics(loadPct: number) {
  // 2010 Xeon X5670 server had poor energy proportionality (~150W idle at 0-10% load, 285W at 100%)
  const ratio = loadPct / 100;
  const watts2010 = Math.round(145 + ratio * 140);
  const ops2010 = Math.round(765000 * ratio);
  const eff2010 = Math.round(ops2010 / watts2010);

  // Modern 2025 EPYC/Xeon server scales aggressively with C-states (~135W idle, 750W peak for 24x throughput)
  const watts2025 = Math.round(125 + Math.pow(ratio, 1.15) * 625);
  const ops2025 = Math.round(18600000 * ratio);
  const eff2025 = Math.round(ops2025 / watts2025);

  return { watts2010, ops2010, eff2010, watts2025, ops2025, eff2025 };
}

export function Student4ServerComparison() {
  const [loadPct, setLoadPct] = useState<number>(70);
  const [filterCat, setFilterCat] = useState<'الكل' | 'كمي' | 'نوعي'>('الكل');

  const metrics = calculateLoadMetrics(loadPct);
  const filteredRows =
    filterCat === 'الكل'
      ? SERVER_COMPARISON_ROWS
      : SERVER_COMPARISON_ROWS.filter((r) => r.category === filterCat);

  const efficiencyMultiplier = (metrics.eff2025 / Math.max(1, metrics.eff2010)).toFixed(1);

  return (
    <section
      id="servers"
      className="py-20 lg:py-28 bg-[#0B0F17] border-b border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ChapterHeader
          studentLabel="المحور 04 · الطالب 4"
          chapterTitle="مقارنة خادم عام 2010 بالخوادم الحديثة (معيار SPECpower)"
          question="كيف تغيرت معادلة الأداء وسعة الذاكرة واستهلاك الطاقة بين خوادم 2010 والخوادم الحديثة عند قياس الأداء لكل واط (SPECpower_ssj2008)؟"
        />

        {/* Interactive SPECpower_ssj2008 Load Simulator */}
        <CinemaReveal className="mb-12 bg-[#07090E] border border-slate-800 rounded-lg p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1.5">
                <SlidersHorizontal className="w-4 h-4" />
                <span>محاكي معيار SPECpower_ssj2008 حسب نسبة الحمل التشغيلي</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                تأثير نسبة الحمل ({loadPct}%) على الكفاءة لكل واط
              </h3>
            </div>

            <div className="w-full md:w-80">
              <div className="flex justify-between text-xs mb-2">
                <label htmlFor="load-slider" className="text-slate-300">
                  نسبة الحمل التشغيلي للخادم
                </label>
                <span className="font-mono font-bold text-cyan-300 tabular-nums" dir="ltr">
                  {loadPct}% Load
                </span>
              </div>
              <input
                id="load-slider"
                type="range"
                min={10}
                max={100}
                step={10}
                value={loadPct}
                onChange={(e) => setLoadPct(Number(e.target.value))}
                className="w-full scientific-slider"
              />
            </div>
          </div>

          {/* 2-Column Server Telemetry Readout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* 2010 Server Card */}
            <div className="bg-[#0B0F17] border border-slate-800 rounded-lg p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
                <div>
                  <div className="text-xs font-mono text-amber-400">طراز 2010 (32nm)</div>
                  <div className="font-display text-base sm:text-lg font-bold text-slate-100 mt-0.5">
                    Dual Xeon X5670 · 48 GB DDR3
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-400" dir="ltr">
                  {metrics.watts2010} W
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400">العمليات في الثانية</div>
                  <div className="mt-1 text-lg font-mono font-semibold text-slate-200 tabular-nums" dir="ltr">
                    {metrics.ops2010.toLocaleString('en-US')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">الأداء لكل واط</div>
                  <div className="mt-1 text-lg font-mono font-semibold text-amber-300 tabular-nums" dir="ltr">
                    {metrics.eff2010.toLocaleString('en-US')} ops/W
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                عند الأحمال المنخفضة (10–30%) يستهلك خادم 2010 أكثر من نصف طاقته القصوى دون إنجاز عمليات مقابلة بسبب ضعف تقنيات السكون.
              </p>
            </div>

            {/* 2025 Server Card */}
            <div className="bg-[#0B0F17] border border-cyan-500/40 rounded-lg p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
                <div>
                  <div className="text-xs font-mono text-cyan-400">طراز حديث (4–5nm)</div>
                  <div className="font-display text-base sm:text-lg font-bold text-slate-100 mt-0.5">
                    Dual EPYC / Xeon 6 · 768 GB DDR5
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-300" dir="ltr">
                  {metrics.watts2025} W
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400">العمليات في الثانية</div>
                  <div className="mt-1 text-lg font-mono font-semibold text-slate-100 tabular-nums" dir="ltr">
                    {metrics.ops2025.toLocaleString('en-US')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">الأداء لكل واط</div>
                  <div className="mt-1 text-lg font-mono font-semibold text-cyan-300 tabular-nums" dir="ltr">
                    {metrics.eff2025.toLocaleString('en-US')} ops/W
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-cyan-200/90 leading-relaxed">
                عند حمل {loadPct}% يحقق الخادم الحديث كفاءة طاقة أعلى بمقدار{' '}
                <span className="font-mono font-bold text-cyan-300" dir="ltr">
                  {efficiencyMultiplier}×
                </span>{' '}
                مقارنة بخادم 2010 رغم أن استطاعته القصوى أكبر.
              </p>
            </div>
          </div>
        </CinemaReveal>

        {/* Quantitative & Qualitative Comparison Table */}
        <CinemaReveal className="mb-12 bg-[#07090E] border border-slate-800 rounded-lg overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                جدول المقارنة الكمي والنوعي الشامل
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                يشمل الأداء، الذاكرة، الطاقة، التبريد، التصميم المعماري، والبرمجيات
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div className="flex items-center gap-1 p-1 bg-[#0B0F17] border border-slate-800 rounded-md self-start sm:self-auto">
              {(['الكل', 'كمي', 'نوعي'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`min-h-[36px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    filterCat === cat
                      ? 'bg-cyan-400 text-[#07090E] font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {cat === 'الكل' ? 'جميع المعايير' : `المعايير ال${cat}ة`}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs sm:text-sm min-w-[680px]">
              <thead>
                <tr className="bg-[#0B0F17] border-b border-slate-800 text-slate-400">
                  <th className="py-3.5 px-4 font-semibold">وجه المقارنة</th>
                  <th className="py-3.5 px-4 font-semibold">خادم 2010</th>
                  <th className="py-3.5 px-4 font-semibold text-cyan-300">الخادم الحديث</th>
                  <th className="py-3.5 px-4 font-semibold">الخلاصة / الفارق</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredRows.map((row) => (
                  <tr key={row.metric} className="hover:bg-[#0B0F17]/60 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-slate-100">
                      <div>{row.metric}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {row.category} · {row.unit}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 font-mono text-xs">{row.server2010}</td>
                    <td className="py-3.5 px-4 text-cyan-200 font-mono text-xs">{row.server2025}</td>
                    <td className="py-3.5 px-4 text-amber-300 font-medium text-xs">{row.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CinemaReveal>

        {/* Source Credibility Evaluation */}
        <CinemaReveal>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>تقييم موثوقية المصادر العلمية والصناعية المعتمدة</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SOURCE_CREDIBILITY.map((src) => (
              <div
                key={src.source}
                className="bg-[#07090E] border border-slate-800 rounded-lg p-5"
              >
                <div className="text-xs text-slate-400">{src.type}</div>
                <h4 className="mt-1 font-display text-base font-bold text-slate-100" dir="ltr">
                  {src.source}
                </h4>
                <div className="mt-2 text-xs font-medium text-emerald-300">{src.reliability}</div>
                <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">{src.notes}</p>
              </div>
            ))}
          </div>
        </CinemaReveal>
      </div>
    </section>
  );
}
