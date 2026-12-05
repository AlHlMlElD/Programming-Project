import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BarChart3, CheckCircle2, RotateCcw, Server } from 'lucide-react';
import datacenterImg from '../assets/images/datacenter_cooling_hall_1796479228464.jpg';
import { BASELINE_SURVEY, DATA_CENTER_DEMAND } from '../data/projectData';
import { ChapterHeader, CinemaReveal } from './ScrollReveal';

interface UserSurveyVote {
  cloudLevel: 'low' | 'mid' | 'high';
  aiLevel: 'rare' | 'daily' | 'heavy';
  mobileLevel: 'light' | 'moderate' | 'always';
  estimatedKwhYear: number;
}

const STORAGE_KEY = 'moore_server_energy_poll_v1';

export function Student3DemandPoll() {
  const [selectedYearIdx, setSelectedYearIdx] = useState<number>(DATA_CENTER_DEMAND.length - 1);
  const [imgErr, setImgErr] = useState(false);

  // Interactive Electronic Poll State
  const [cloudLevel, setCloudLevel] = useState<'low' | 'mid' | 'high'>('high');
  const [aiLevel, setAiLevel] = useState<'rare' | 'daily' | 'heavy'>('daily');
  const [mobileLevel, setMobileLevel] = useState<'light' | 'moderate' | 'always'>('always');
  const [submittedVote, setSubmittedVote] = useState<UserSurveyVote | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserSurveyVote;
        if (parsed && typeof parsed.estimatedKwhYear === 'number') {
          setSubmittedVote(parsed);
          setCloudLevel(parsed.cloudLevel);
          setAiLevel(parsed.aiLevel);
          setMobileLevel(parsed.mobileLevel);
        }
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const activeDemand = DATA_CENTER_DEMAND[selectedYearIdx];

  const handleSubmitPoll = (e: FormEvent) => {
    e.preventDefault();
    const cloudKwh = cloudLevel === 'high' ? 42 : cloudLevel === 'mid' ? 21 : 7;
    const aiKwh = aiLevel === 'heavy' ? 38 : aiLevel === 'daily' ? 14 : 2;
    const mobileKwh = mobileLevel === 'always' ? 19 : mobileLevel === 'moderate' ? 10 : 4;
    const estimatedKwhYear = cloudKwh + aiKwh + mobileKwh;

    const payload: UserSurveyVote = {
      cloudLevel,
      aiLevel,
      mobileLevel,
      estimatedKwhYear,
    };
    setSubmittedVote(payload);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetPoll = () => {
    setSubmittedVote(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  // Blend baseline N=120 survey with live participant vote if submitted
  const totalCount = BASELINE_SURVEY.totalResponses + (submittedVote ? 1 : 0);
  const cloudHeavyPct = Math.round(
    ((BASELINE_SURVEY.dailyCloudHeavyPct / 100) * BASELINE_SURVEY.totalResponses +
      (submittedVote?.cloudLevel === 'high' ? 1 : 0)) /
      totalCount *
      100
  );
  const aiDailyPct = Math.round(
    ((BASELINE_SURVEY.dailyAiUsersPct / 100) * BASELINE_SURVEY.totalResponses +
      (submittedVote && submittedVote.aiLevel !== 'rare' ? 1 : 0)) /
      totalCount *
      100
  );
  const mobileAlwaysPct = Math.round(
    ((BASELINE_SURVEY.alwaysConnectedMobilePct / 100) * BASELINE_SURVEY.totalResponses +
      (submittedVote?.mobileLevel === 'always' ? 1 : 0)) /
      totalCount *
      100
  );

  return (
    <section
      id="demand"
      className="py-20 lg:py-28 bg-[#07090E] border-b border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ChapterHeader
          studentLabel="المحور 03 · الطالب 3"
          chapterTitle="نمو الطلب الرقمي واستهلاك مراكز البيانات (2010–2025)"
          question="إلى أي مدى أدى التوسع في الحوسبة السحابية، الهواتف الذكية، والذكاء الاصطناعي إلى رفع الاستهلاك الكلي للطاقة في مراكز البيانات رغم كفاءة المعالجات؟"
        />

        {/* Scroll-Parallax Cinematic Data Center Banner */}
        <div
          ref={stageRef}
          className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden border border-slate-800 mb-12"
        >
          <motion.div style={{ y: stageY }} className="absolute inset-0 scale-110">
            {!imgErr ? (
              <img
                src={datacenterImg}
                alt="ممر مركز بيانات حديث مبرد بالسوائل لخوادم السحابة والذكاء الاصطناعي"
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-[#0B1220] to-[#0E1726] flex items-center justify-center">
                <Server className="w-16 h-16 text-cyan-500/25" />
              </div>
            )}
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/55 to-transparent"
          />
          <div className="absolute bottom-5 inset-x-5 sm:inset-x-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-cyan-300">ظاهرة مفارقة جيفونز الرقمية (2010–2025)</div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50 mt-1">
                كفاءة الرقاقة وحدها لا تخفض الفاتورة إذا تضاعف الطلب العالمي
              </h3>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <div className="text-xs text-slate-400">نمو الطلب الكلي حتى 2025</div>
              <div className="text-2xl font-mono font-bold text-amber-300 tabular-nums" dir="ltr">
                +121% TWh
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Chart: 2010-2025 Data Center Power Trajectory */}
          <CinemaReveal className="lg:col-span-7 bg-[#0B0F17] border border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                    تطور استهلاك الطاقة العالمي لمراكز البيانات (تيراواط/ساعة)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    اضغط على أي عام لاستعراض توزيع الأحمال بين التقليدي والسحابي والذكاء الاصطناعي
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400" dir="ltr">
                  TWh / Year
                </span>
              </div>

              {/* Stacked Interactive Bars */}
              <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-56 pt-4 pb-2 border-b border-slate-800">
                {DATA_CENTER_DEMAND.map((point, idx) => {
                  const isActive = idx === selectedYearIdx;
                  const maxTwh = 460;
                  const totalHeightPct = Math.round((point.totalTwh / maxTwh) * 100);
                  const aiPct = (point.aiWorkloadTwh / point.totalTwh) * 100;
                  const cloudPct = (point.cloudMobileTwh / point.totalTwh) * 100;
                  const tradPct = (point.traditionalTwh / point.totalTwh) * 100;

                  return (
                    <button
                      key={point.year}
                      type="button"
                      onClick={() => setSelectedYearIdx(idx)}
                      className="group flex flex-col items-center h-full justify-end cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                    >
                      <span
                        className={`text-[11px] font-mono mb-1.5 tabular-nums transition-colors ${
                          isActive ? 'text-cyan-300 font-bold' : 'text-slate-400'
                        }`}
                        dir="ltr"
                      >
                        {point.totalTwh}
                      </span>
                      <div
                        style={{ height: `${totalHeightPct}%` }}
                        className={`w-full max-w-[44px] rounded-t-sm overflow-hidden flex flex-col justify-end border transition-all ${
                          isActive
                            ? 'border-cyan-300 ring-1 ring-cyan-400/50'
                            : 'border-slate-700/80 opacity-85 group-hover:opacity-100'
                        }`}
                      >
                        <div style={{ height: `${aiPct}%` }} className="w-full bg-amber-400" title="الذكاء الاصطناعي" />
                        <div style={{ height: `${cloudPct}%` }} className="w-full bg-cyan-400" title="السحابة والهواتف" />
                        <div style={{ height: `${tradPct}%` }} className="w-full bg-slate-600" title="الخوادم التقليدية" />
                      </div>
                      <span
                        className={`mt-2 text-xs font-mono ${
                          isActive ? 'text-slate-50 font-semibold' : 'text-slate-400'
                        }`}
                      >
                        {point.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-amber-400 inline-block" />
                  <span>الذكاء الاصطناعي (AI)</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-cyan-400 inline-block" />
                  <span>السحابة والهواتف الذكية</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-slate-600 inline-block" />
                  <span>الحوسبة التقليدية</span>
                </span>
              </div>
            </div>

            {/* Selected Year Breakdown */}
            <div className="mt-6 pt-4 border-t border-slate-800/80">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-100 mb-2">
                <span>تفصيل عام {activeDemand.year}</span>
                <span className="font-mono text-cyan-300 tabular-nums" dir="ltr">
                  {activeDemand.totalTwh} TWh
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mb-3">{activeDemand.note}</p>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="bg-[#07090E] border border-slate-800 rounded p-2.5">
                  <div className="text-slate-400">التقليدي</div>
                  <div className="font-mono font-semibold text-slate-200 mt-0.5 tabular-nums" dir="ltr">
                    {activeDemand.traditionalTwh} TWh
                  </div>
                </div>
                <div className="bg-[#07090E] border border-slate-800 rounded p-2.5">
                  <div className="text-slate-400">السحابة والهواتف</div>
                  <div className="font-mono font-semibold text-cyan-300 mt-0.5 tabular-nums" dir="ltr">
                    {activeDemand.cloudMobileTwh} TWh
                  </div>
                </div>
                <div className="bg-[#07090E] border border-slate-800 rounded p-2.5">
                  <div className="text-slate-400">الذكاء الاصطناعي</div>
                  <div className="font-mono font-semibold text-amber-300 mt-0.5 tabular-nums" dir="ltr">
                    {activeDemand.aiWorkloadTwh} TWh
                  </div>
                </div>
              </div>
            </div>
          </CinemaReveal>

          {/* Interactive Electronic Poll (Student 3 Field Survey) */}
          <CinemaReveal
            id="poll-section"
            delay={0.1}
            className="lg:col-span-5 bg-[#0B0F17] border border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                  استطلاع الرأي الإلكتروني التفاعلي
                </h3>
                <BarChart3 className="w-5 h-5 text-cyan-400 shrink-0" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-5">
                قيّم اعتمادك اليومي على الخدمات الرقمية لمعرفة بصمتك السنوية التقديرية على مراكز البيانات وضمّ صوتك لنتائج العينة.
              </p>

              <form onSubmit={handleSubmitPoll} className="space-y-4">
                <div>
                  <div className="text-xs font-medium text-slate-200 mb-2">
                    1. استخدام السحابة وبث الفيديو والتخزين السحابي يومياً
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 bg-[#07090E] p-1 rounded-md border border-slate-800">
                    {(
                      [
                        { val: 'low', label: 'أقل من ساعة' },
                        { val: 'mid', label: '1–3 ساعات' },
                        { val: 'high', label: '+3 ساعات' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setCloudLevel(opt.val)}
                        className={`min-h-[38px] px-2 text-xs rounded transition-colors cursor-pointer whitespace-nowrap ${
                          cloudLevel === opt.val
                            ? 'bg-cyan-400 text-[#07090E] font-bold'
                            : 'text-slate-300 hover:bg-slate-800/70'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-200 mb-2">
                    2. الاعتماد على أدوات الذكاء الاصطناعي (محادثة، توليد، بحث)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 bg-[#07090E] p-1 rounded-md border border-slate-800">
                    {(
                      [
                        { val: 'rare', label: 'نادراً' },
                        { val: 'daily', label: 'يومياً' },
                        { val: 'heavy', label: 'مكثّف يومياً' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setAiLevel(opt.val)}
                        className={`min-h-[38px] px-2 text-xs rounded transition-colors cursor-pointer whitespace-nowrap ${
                          aiLevel === opt.val
                            ? 'bg-cyan-400 text-[#07090E] font-bold'
                            : 'text-slate-300 hover:bg-slate-800/70'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-200 mb-2">
                    3. اتصال الهاتف الذكي والتطبيقات المتزامنة بالإنترنت
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 bg-[#07090E] p-1 rounded-md border border-slate-800">
                    {(
                      [
                        { val: 'light', label: 'محدود' },
                        { val: 'moderate', label: 'متوسط' },
                        { val: 'always', label: 'متصل دائماً' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setMobileLevel(opt.val)}
                        className={`min-h-[38px] px-2 text-xs rounded transition-colors cursor-pointer whitespace-nowrap ${
                          mobileLevel === opt.val
                            ? 'bg-cyan-400 text-[#07090E] font-bold'
                            : 'text-slate-300 hover:bg-slate-800/70'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[#07090E] bg-cyan-400 hover:bg-cyan-300 rounded-md transition-colors cursor-pointer"
                  >
                    {submittedVote ? 'تحديث التصويت وحساب الأثر' : 'إرسال المشاركة وحساب الأثر'}
                  </button>
                  {submittedVote && (
                    <button
                      type="button"
                      onClick={handleResetPoll}
                      aria-label="إعادة ضبط الاستطلاع"
                      className="min-h-[44px] px-3 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </form>

              {submittedVote && (
                <div className="mt-4 p-3.5 rounded-md bg-cyan-950/35 border border-cyan-500/40 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-cyan-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>استهلاك الخوادم السنوي التقديري لاستخدامك:</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-cyan-300 tabular-nums whitespace-nowrap" dir="ltr">
                    {submittedVote.estimatedKwhYear} kWh/yr
                  </span>
                </div>
              )}
            </div>

            {/* Live Aggregated Survey Results */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>ملخص نتائج الاستطلاع (عينة البحث + مشاركتك)</span>
                <span className="font-mono text-slate-300 tabular-nums">N = {totalCount}</span>
              </div>

              {[
                { label: 'اعتماد يومي كثيف على السحابة (+3 ساعات)', pct: cloudHeavyPct, color: 'bg-cyan-400' },
                { label: 'استخدام يومي لأدوات الذكاء الاصطناعي', pct: aiDailyPct, color: 'bg-amber-400' },
                { label: 'هواتف ذكية متصلة بالسحابة طوال اليوم', pct: mobileAlwaysPct, color: 'bg-sky-400' },
              ].map((row) => (
                <div key={row.label} className="text-xs">
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">{row.label}</span>
                    <span className="font-mono text-slate-100 tabular-nums">{row.pct}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#07090E] rounded-sm overflow-hidden border border-slate-800">
                    <div
                      style={{ width: `${row.pct}%` }}
                      className={`h-full ${row.color} transition-all duration-500`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CinemaReveal>
        </div>
      </div>
    </section>
  );
}
