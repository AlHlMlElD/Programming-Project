import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { AlertTriangle, CheckCircle2, Flame } from 'lucide-react';
import { MOORES_LAW_POINTS } from '../data/projectData';
import { ChapterHeader, CinemaReveal } from './ScrollReveal';

const NODE_STEPS = [180, 90, 45, 32, 22, 14, 7, 5, 3, 2];

function computePhysicsFromNode(nodeNm: number) {
  // Empirical physical trend model: leakage rises sharply below 22nm, thermal density spikes below 14nm
  const leakagePct = Math.min(48, Math.round((1.8 + Math.pow(36 / nodeNm, 1.08) * 1.9) * 10) / 10);
  const thermalWcm2 = Math.round(35 + Math.pow(45 / nodeNm, 0.72) * 18);
  const darkSiliconPct = nodeNm >= 45 ? 5 : Math.min(62, Math.round((45 - nodeNm) * 1.35));

  let status: 'nominal' | 'elevated' | 'critical' = 'nominal';
  let statusText = '● وضع مستقر حرارياً (توسع دينارد فعّال)';
  if (nodeNm <= 5) {
    status = 'critical';
    statusText = '✖ تجاوز الجدار الحراري وتصاعد تيار التسرب الكمومي';
  } else if (nodeNm <= 22) {
    status = 'elevated';
    statusText = '▲ ارتفاع تيار التسرب وبروز ظاهرة السيليكون المظلم';
  }

  return { leakagePct, thermalWcm2, darkSiliconPct, status, statusText };
}

export function Student2Physics() {
  const [hoveredIdx, setHoveredIdx] = useState<number>(MOORES_LAW_POINTS.length - 1);
  const [nodeNm, setNodeNm] = useState<number>(7);

  const chartRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: chartRef,
    offset: ['start 85%', 'center 55%'],
  });
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  const physics = computePhysicsFromNode(nodeNm);
  const activePoint = MOORES_LAW_POINTS[hoveredIdx] ?? MOORES_LAW_POINTS[MOORES_LAW_POINTS.length - 1];

  // SVG Log Chart coordinates (width 640, height 280)
  const chartW = 640;
  const chartH = 260;
  const padL = 54;
  const padR = 24;
  const padT = 24;
  const padB = 38;

  const minYear = 1971;
  const maxYear = 2024;
  const minLog = 3; // 10^3
  const maxLog = 11.3; // ~2*10^11

  const coords = MOORES_LAW_POINTS.map((p) => {
    const x = padL + ((p.year - minYear) / (maxYear - minYear)) * (chartW - padL - padR);
    const logVal = Math.log10(p.transistors);
    const y = chartH - padB - ((logVal - minLog) / (maxLog - minLog)) * (chartH - padT - padB);
    return { ...p, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints = `${coords[0].x.toFixed(1)},${chartH - padB} ${polylinePoints} ${coords[coords.length - 1].x.toFixed(1)},${chartH - padB}`;

  // Oxide thickness visual gap for transistor gate cross-section (14px down to 3px)
  const gateGapPx = Math.max(3, Math.round((nodeNm / 180) * 18 + 3));

  return (
    <section
      id="physics"
      className="py-20 lg:py-28 bg-[#0B0F17] border-b border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ChapterHeader
          studentLabel="المحور 02 · الطالب 2"
          chapterTitle="التحديات الفيزيائية لقانون مور: تيارات التسرب والحرارة"
          question="كيف ضاعف قانون مور عدد الترانزستورات عبر العقود، ولماذا تهدد تيارات التسرب الكمومي والكثافة الحرارية استمرار هذا التصغير؟"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left/Primary Column: Moore's Law Exponential Chart */}
          <CinemaReveal className="lg:col-span-7 bg-[#07090E] border border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                    منحنى تضاعف الترانزستورات (1971–2024)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    مقياس لوغاريتمي — مرر أو اضغط على أي نقطة لمعاينة المواصفات
                  </p>
                </div>
                <span className="text-xs font-mono text-cyan-400" dir="ltr">
                  Log₁₀ Scale
                </span>
              </div>

              <div ref={chartRef} className="w-full overflow-x-auto" dir="ltr">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full min-w-[460px] h-auto select-none"
                  role="img"
                  aria-label="رسم بياني لوغاريتمي لتضاعف عدد الترانزستورات وفق قانون مور من 1971 إلى 2024"
                >
                  {/* Horizontal Log Grid Lines */}
                  {[4, 6, 8, 10].map((exp) => {
                    const y =
                      chartH - padB - ((exp - minLog) / (maxLog - minLog)) * (chartH - padT - padB);
                    return (
                      <g key={exp}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={chartW - padR}
                          y2={y}
                          stroke="#1E293B"
                          strokeWidth="1"
                          strokeDasharray="3 4"
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          fill="#94A3B8"
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          10^{exp}
                        </text>
                      </g>
                    );
                  })}

                  {/* Vertical Year Ticks */}
                  {coords.map((c) => (
                    <text
                      key={c.year}
                      x={c.x}
                      y={chartH - 12}
                      textAnchor="middle"
                      fill={activePoint.year === c.year ? '#22D3EE' : '#64748B'}
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {c.year}
                    </text>
                  ))}

                  {/* Subtle Gradient Area */}
                  <defs>
                    <linearGradient id="mooreArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <polygon points={areaPoints} fill="url(#mooreArea)" />

                  {/* Scroll-drawn Polyline Curve */}
                  <motion.polyline
                    points={polylinePoints}
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ pathLength: pathProgress }}
                  />

                  {/* Interactive Data Nodes */}
                  {coords.map((c, index) => {
                    const isActive = index === hoveredIdx;
                    return (
                      <g
                        key={c.year}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(index)}
                        onClick={() => setHoveredIdx(index)}
                      >
                        {isActive && (
                          <line
                            x1={c.x}
                            y1={padT}
                            x2={c.x}
                            y2={chartH - padB}
                            stroke="#38BDF8"
                            strokeWidth="1"
                            strokeDasharray="2 3"
                          />
                        )}
                        <circle
                          cx={c.x}
                          cy={c.y}
                          r={isActive ? 7 : 4.5}
                          fill={isActive ? '#22D3EE' : '#07090E'}
                          stroke="#22D3EE"
                          strokeWidth="2"
                        />
                        {/* Larger invisible touch target */}
                        <circle cx={c.x} cy={c.y} r="18" fill="transparent" />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Active Point Inspection Readout */}
            <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <div className="text-slate-400">المعالج</div>
                <div className="mt-1 font-mono font-semibold text-slate-100" dir="ltr">
                  {activePoint.chip}
                </div>
              </div>
              <div>
                <div className="text-slate-400">عدد الترانزستورات</div>
                <div className="mt-1 font-mono font-semibold text-cyan-300 tabular-nums" dir="ltr">
                  {activePoint.transistors.toLocaleString('en-US')}
                </div>
              </div>
              <div>
                <div className="text-slate-400">دقة التصنيع</div>
                <div className="mt-1 font-mono font-semibold text-slate-100 tabular-nums" dir="ltr">
                  {activePoint.nodeNm >= 1000
                    ? `${activePoint.nodeNm / 1000} µm`
                    : `${activePoint.nodeNm} nm`}
                </div>
              </div>
              <div>
                <div className="text-slate-400">التردد التشغيلي</div>
                <div className="mt-1 font-mono font-semibold text-amber-300 tabular-nums" dir="ltr">
                  {activePoint.clockMhz >= 1000
                    ? `${(activePoint.clockMhz / 1000).toFixed(2)} GHz`
                    : `${activePoint.clockMhz} MHz`}
                </div>
              </div>
            </div>
          </CinemaReveal>

          {/* Right/Secondary Column: Interactive Transistor Leakage & Thermal Simulator */}
          <CinemaReveal
            delay={0.1}
            className="lg:col-span-5 bg-[#07090E] border border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                  مختبر التحديات الفيزيائية
                </h3>
                <span className="font-mono text-sm font-semibold text-cyan-300" dir="ltr">
                  {nodeNm} nm
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                حرّك المنزلق لتصغير دقة تصنيع الترانزستور وملاحظة أثر النفق الكمومي وتراكم الحرارة.
              </p>

              {/* Slider Control with explicit numeric unit */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <label htmlFor="node-slider" className="text-slate-300 font-medium">
                    دقة البوابة التصنيعية (Process Node)
                  </label>
                  <span className="font-mono text-cyan-300 font-semibold" dir="ltr">
                    {nodeNm} nm
                  </span>
                </div>
                <input
                  id="node-slider"
                  type="range"
                  min={0}
                  max={NODE_STEPS.length - 1}
                  step={1}
                  value={NODE_STEPS.indexOf(nodeNm)}
                  onChange={(e) => setNodeNm(NODE_STEPS[Number(e.target.value)])}
                  className="w-full scientific-slider"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-mono text-slate-500" dir="ltr">
                  <span>180 nm (2000)</span>
                  <span>22 nm</span>
                  <span>2 nm (2025)</span>
                </div>
              </div>

              {/* Dynamic SVG Gate Cross-Section showing Quantum Tunneling Leakage */}
              <div className="bg-[#0B0F17] border border-slate-800 rounded-md p-4 mb-5">
                <div className="text-[11px] font-mono text-slate-400 mb-2 flex justify-between">
                  <span>مقطع بوابة الترانزستور</span>
                  <span dir="ltr">Oxide Gap: ~{(nodeNm * 0.14).toFixed(1)} nm</span>
                </div>
                <svg viewBox="0 0 260 110" className="w-full h-28" aria-hidden="true">
                  {/* Silicon substrate */}
                  <rect x="10" y="62" width="240" height="40" rx="3" fill="#0F172A" stroke="#334155" />
                  {/* Source & Drain */}
                  <rect x="20" y="54" width="60" height="26" rx="2" fill="#0284C7" fillOpacity="0.35" stroke="#38BDF8" />
                  <rect x="180" y="54" width="60" height="26" rx="2" fill="#0284C7" fillOpacity="0.35" stroke="#38BDF8" />
                  {/* Gate Oxide Insulator */}
                  <rect
                    x="85"
                    y={54 - gateGapPx}
                    width="90"
                    height={gateGapPx}
                    fill="#94A3B8"
                    fillOpacity="0.45"
                  />
                  {/* Gate Electrode */}
                  <rect
                    x="85"
                    y={22}
                    width="90"
                    height={Math.max(12, 32 - gateGapPx)}
                    rx="2"
                    fill="#F59E0B"
                    fillOpacity="0.3"
                    stroke="#FBBF24"
                  />
                  {/* Quantum Tunneling Leakage Arrows when node <= 22nm */}
                  {nodeNm <= 22 && (
                    <g stroke={nodeNm <= 5 ? '#F43F5E' : '#F59E0B'} strokeWidth="1.8" strokeDasharray="3 3">
                      <line x1="105" y1="54" x2="105" y2="30" />
                      <line x1="130" y1="54" x2="130" y2="28" />
                      <line x1="155" y1="54" x2="155" y2="30" />
                    </g>
                  )}
                  <text x="50" y="71" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="monospace">Source</text>
                  <text x="210" y="71" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="monospace">Drain</text>
                  <text x="130" y="92" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
                    {nodeNm <= 22 ? 'Quantum Leakage Path' : 'Insulated Channel'}
                  </text>
                </svg>
              </div>
            </div>

            {/* Dual-Coded Semantic Status & Quantitative Metrics */}
            <div className="space-y-3">
              <div
                className={`flex items-center gap-2 text-xs font-medium px-3 py-2.5 rounded-md border ${
                  physics.status === 'critical'
                    ? 'text-rose-300 bg-rose-950/35 border-rose-800/70'
                    : physics.status === 'elevated'
                    ? 'text-amber-300 bg-amber-950/35 border-amber-800/70'
                    : 'text-emerald-300 bg-emerald-950/35 border-emerald-800/70'
                }`}
              >
                {physics.status === 'critical' ? (
                  <Flame className="w-4 h-4 shrink-0" />
                ) : physics.status === 'elevated' ? (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                )}
                <span>{physics.statusText}</span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="bg-[#0B0F17] border border-slate-800 rounded p-3">
                  <div className="text-slate-400">تيار التسرب</div>
                  <div className="mt-1 font-mono text-base font-semibold text-amber-300 tabular-nums" dir="ltr">
                    {physics.leakagePct}%
                  </div>
                </div>
                <div className="bg-[#0B0F17] border border-slate-800 rounded p-3">
                  <div className="text-slate-400">الكثافة الحرارية</div>
                  <div className="mt-1 font-mono text-base font-semibold text-rose-300 tabular-nums" dir="ltr">
                    {physics.thermalWcm2} W/cm²
                  </div>
                </div>
                <div className="bg-[#0B0F17] border border-slate-800 rounded p-3">
                  <div className="text-slate-400">السيليكون المظلم</div>
                  <div className="mt-1 font-mono text-base font-semibold text-slate-200 tabular-nums" dir="ltr">
                    {physics.darkSiliconPct}%
                  </div>
                </div>
              </div>
            </div>
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
