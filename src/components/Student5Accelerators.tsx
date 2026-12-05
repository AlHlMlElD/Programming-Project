import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Cpu, Layers } from 'lucide-react';
import tpuImg from '../assets/images/tpu_accelerator_core_1796479228438.jpg';
import { SPECIALIZED_ALTERNATIVES } from '../data/projectData';
import { ChapterHeader, CinemaReveal } from './ScrollReveal';

type ArchType = 'cpu' | 'gpu' | 'tpu';

const ARCH_DETAILS: Record<
  ArchType,
  {
    name: string;
    subtitle: string;
    efficiency: string;
    bestFor: string;
    limit: string;
  }
> = {
  cpu: {
    name: 'المعالج المركزي (CPU)',
    subtitle: 'منطق تحكم معقّد وذاكرة مخبئية كبيرة لخدمة المهام المتسلسلة',
    efficiency: '1× خط أساس (ممتاز للمهام العامة، ضعيف في المصفوفات الضخمة)',
    bestFor: 'أنظمة التشغيل، قواعد البيانات، والقرارات المنطقية المتفرعة',
    limit: 'يستهلك جزءاً كبيراً من مساحة الشريحة والطاقة في وحدات التحكم والتنبؤ بالتفرع.',
  },
  gpu: {
    name: 'معالج الرسوميات (GPU)',
    subtitle: 'آلاف النوى المتوازية وأنوية Tensor لمعالجة البيانات دفعة واحدة',
    efficiency: '10× – 18× كفاءة أعلى في التدريب المتوازي لكل واط',
    bestFor: 'الرسوميات، المحاكاة العلمية، وتدريب الشبكات العصبية',
    limit: 'تكلفة نقل البيانات بين الذاكرة (HBM) والأنوية تستهلك طاقة كبيرة عند تراجع التوازي.',
  },
  tpu: {
    name: 'وحدة معالجة الموترات (TPU)',
    subtitle: 'مصفوفة انقباضية (Systolic Array) مخصصة لحسابات المصفوفات دون وسطاء',
    efficiency: '15× – 30× كفاءة أعلى في أحمال الذكاء الاصطناعي لكل واط',
    bestFor: 'تدريب واستدلال النماذج اللغوية العملاقة وحسابات الضرب المصفوفي',
    limit: 'غير مرن للمهام العامة، مقيد ببيئات برمجية متخصصة (XLA)، ويسرّع ظاهرة Jevons في بناء نماذج أضخم.',
  },
};

export function Student5Accelerators() {
  const [arch, setArch] = useState<ArchType>('tpu');
  const [imgErr, setImgErr] = useState(false);

  const activeArch = ARCH_DETAILS[arch];

  return (
    <section
      id="accelerators"
      className="py-20 lg:py-28 bg-[#07090E] border-b border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ChapterHeader
          studentLabel="المحور 05 · الطالب 5"
          chapterTitle="المعالجات المتخصصة (GPU / TPU) والبدائل المستقبلية"
          question="إلى أي مدى ساعدت المعالجات المتخصصة في تحسين كفاءة الطاقة بعد تباطؤ قانون مور، وما أبرز حدودها الفيزيائية والبرمجية؟"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left: TPU Hardware Artwork + Core Explanation */}
          <CinemaReveal className="lg:col-span-5 bg-[#0B0F17] border border-slate-800 rounded-lg overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-[4/3] w-full bg-[#07090E]">
              {!imgErr ? (
                <img
                  src={tpuImg}
                  alt="رسم هندسي لوحدة معالجة مسرّعة مع مبرد نحاسي وروابط ضوئية"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Cpu className="w-16 h-16 text-cyan-400/30" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent"
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="text-xs font-mono text-cyan-400 mb-1.5">التخصص المعماري مقابل التعميم</div>
              <h3 className="font-display text-xl font-bold text-slate-100">
                لماذا تتفوق المسرّعات بعد تباطؤ قانون مور؟
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                بدلاً من تصغير الترانزستور وحده، تزيل وحدات TPU وGPU دوائر التحكم العامة وتخصص 80%+ من السيليكون لوحدات الحساب المتوازي، ما يضاعف العمليات الحسابية لكل واط دون انتظار جيل تصنيع أصغر.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-start gap-2.5 text-xs text-amber-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  حد مهم: ارتفاع كفاءة المسرّعات لم يقلل كهرباء مراكز البيانات، بل شجّع على تدريب نماذج أضخم بمئات المرات (مفارقة الكفاءة).
                </span>
              </div>
            </div>
          </CinemaReveal>

          {/* Right: Interactive CPU vs GPU vs TPU Dataflow Visualizer */}
          <CinemaReveal
            delay={0.1}
            className="lg:col-span-7 bg-[#0B0F17] border border-slate-800 rounded-lg p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
                    مقارنة تدفق البيانات المعماري
                  </h3>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#07090E] border border-slate-800 rounded-md self-start">
                  {(
                    [
                      { id: 'cpu', label: 'CPU عام' },
                      { id: 'gpu', label: 'GPU متوازي' },
                      { id: 'tpu', label: 'TPU مصفوفات' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setArch(tab.id)}
                      className={`min-h-[38px] px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        arch === tab.id
                          ? 'bg-cyan-400 text-[#07090E] font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Animated Architecture Diagram */}
              <div className="bg-[#07090E] border border-slate-800 rounded-md p-4 mb-5 blueprint-grid">
                {arch === 'cpu' && (
                  <svg viewBox="0 0 420 150" className="w-full h-40" aria-label="بنية المعالج المركزي CPU">
                    <rect x="20" y="20" width="110" height="110" rx="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
                    <text x="75" y="78" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">Control + Cache</text>
                    <rect x="150" y="20" width="110" height="50" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                    <text x="205" y="50" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontFamily="monospace">ALU Core 1</text>
                    <rect x="150" y="80" width="110" height="50" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                    <text x="205" y="110" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontFamily="monospace">ALU Core 2</text>
                    <rect x="285" y="20" width="115" height="110" rx="4" fill="#0F172A" stroke="#475569" strokeWidth="1.2" />
                    <text x="342" y="78" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">L3 Shared Cache</text>
                  </svg>
                )}

                {arch === 'gpu' && (
                  <svg viewBox="0 0 420 150" className="w-full h-40" aria-label="بنية معالج الرسوميات GPU">
                    <rect x="18" y="18" width="60" height="114" rx="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
                    <text x="48" y="79" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="monospace">Ctrl</text>
                    {[0, 1, 2, 3].map((row) =>
                      [0, 1, 2, 3, 4, 5].map((col) => (
                        <motion.rect
                          key={`${row}-${col}`}
                          initial={{ opacity: 0.4 }}
                          animate={{ opacity: [0.45, 0.95, 0.45] }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            delay: (row + col) * 0.08,
                          }}
                          x={94 + col * 52}
                          y={18 + row * 29}
                          width="44"
                          height="23"
                          rx="2"
                          fill="#06B6D4"
                          fillOpacity="0.24"
                          stroke="#22D3EE"
                          strokeWidth="1"
                        />
                      ))
                    )}
                  </svg>
                )}

                {arch === 'tpu' && (
                  <svg viewBox="0 0 420 150" className="w-full h-40" aria-label="بنية المصفوفة الانقباضية TPU">
                    <rect x="20" y="30" width="76" height="90" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                    <text x="58" y="79" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="monospace">HBM Matrix</text>

                    <g>
                      {[0, 1, 2, 3].map((r) =>
                        [0, 1, 2, 3, 4].map((c) => (
                          <motion.rect
                            key={`${r}-${c}`}
                            initial={{ scale: 0.92, opacity: 0.5 }}
                            animate={{ scale: [0.95, 1, 0.95], opacity: [0.55, 1, 0.55] }}
                            transition={{
                              duration: 1.4,
                              repeat: Infinity,
                              delay: (r + c) * 0.12,
                            }}
                            x={124 + c * 42}
                            y={22 + r * 28}
                            width="34"
                            height="22"
                            rx="2"
                            fill="#0EA5E9"
                            fillOpacity="0.28"
                            stroke="#38BDF8"
                            strokeWidth="1"
                          />
                        ))
                      )}
                    </g>

                    <rect x="342" y="30" width="60" height="90" rx="4" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
                    <text x="372" y="79" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="monospace">Accum</text>
                  </svg>
                )}
              </div>

              <h4 className="font-display text-lg font-bold text-slate-100">{activeArch.name}</h4>
              <p className="text-sm text-slate-300 mt-1">{activeArch.subtitle}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#07090E] border border-slate-800 rounded p-3.5">
                <div className="text-slate-400">كفاءة الطاقة</div>
                <div className="mt-1 font-medium text-cyan-300 leading-relaxed">{activeArch.efficiency}</div>
              </div>
              <div className="bg-[#07090E] border border-slate-800 rounded p-3.5">
                <div className="text-slate-400">مجال التفوق</div>
                <div className="mt-1 font-medium text-slate-200 leading-relaxed">{activeArch.bestFor}</div>
              </div>
              <div className="bg-[#07090E] border border-slate-800 rounded p-3.5">
                <div className="text-slate-400">أبرز القيود</div>
                <div className="mt-1 font-medium text-amber-300 leading-relaxed">{activeArch.limit}</div>
              </div>
            </div>
          </CinemaReveal>
        </div>

        {/* Alternatives Comparison Table (Impact vs Barriers) */}
        <CinemaReveal className="mb-14 bg-[#0B0F17] border border-slate-800 rounded-lg overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-800">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">
              مقارنة البدائل التقنية من حيث الأثر على الطاقة والعوائق
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              ملخص تقييمي للحلول الهندسية التي تعوض تباطؤ قانون مور في مراكز البيانات
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs sm:text-sm min-w-[700px]">
              <thead>
                <tr className="bg-[#07090E] border-b border-slate-800 text-slate-400">
                  <th className="py-3.5 px-4 font-semibold">البديل / التقنية</th>
                  <th className="py-3.5 px-4 font-semibold text-cyan-300">الأثر على كفاءة الطاقة</th>
                  <th className="py-3.5 px-4 font-semibold">أبرز العوائق والحدود</th>
                  <th className="py-3.5 px-4 font-semibold">الجاهزية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {SPECIALIZED_ALTERNATIVES.map((alt) => (
                  <tr key={alt.name} className="hover:bg-[#07090E]/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-slate-100">{alt.name}</td>
                    <td className="py-4 px-4 text-cyan-200">
                      <div>{alt.energyImpact}</div>
                      <div className="mt-2 h-1.5 w-36 bg-[#07090E] rounded-sm overflow-hidden border border-slate-800">
                        <div
                          style={{ width: `${alt.impactScore}%` }}
                          className="h-full bg-cyan-400"
                        />
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-300 leading-relaxed max-w-md">
                      {alt.limitations}
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-amber-300 whitespace-nowrap">
                      {alt.readiness}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CinemaReveal>

        {/* Final Research Synthesis & Curriculum Outcomes */}
        <CinemaReveal className="bg-[#0B0F17] border border-cyan-500/35 rounded-lg p-6 sm:p-8">
          <div className="text-xs font-mono text-cyan-400 mb-2">
            الخلاصة البحثية واتخاذ القرار المستند للبيانات
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50 max-w-3xl text-balance">
            إجابة سؤال البحث الرئيس: هل خفّض تصغير المعالجات طاقة الخوادم فعلاً؟
          </h3>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
            تشير الأدلة الكمية من تاريخ الحوسبة ومعايير SPECpower إلى إجابة مزدوجة: على مستوى{' '}
            <strong className="text-slate-100">العملية الحسابية الواحدة</strong>، نجح قانون مور في خفض الطاقة بمليارات الأضعاف حتى منتصف العقد الأول من الألفية، قبل أن تفرض تيارات التسرب الكمومي والحرارة قيوداً فيزيائية حادة. أما على مستوى{' '}
            <strong className="text-slate-100">مراكز البيانات ككل</strong>، فإن النمو المتسارع في السحابة والذكاء الاصطناعي والهواتف الذكية تفوّق على مكاسب الكفاءة، مما جعل الاعتماد على المسرّعات المتخصصة (GPU/TPU)، والتبريد السائل، وتحسين البرمجيات ضرورة لا غنى عنها لتحقيق استدامة الطاقة المستقبلية.
          </p>

          <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
            <div>
              <span className="text-slate-400 block">موضوع المنهج</span>
              <span className="font-medium text-slate-100 mt-1 block">
                الدرس 1-1: تطور تكنولوجيا المعلومات والتحول الاجتماعي
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">نواتج التعلم المحققة</span>
              <span className="font-medium text-slate-100 mt-1 block">
                فهم التطور التاريخي، التحديات الفيزيائية، والتحول الرقمي
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">تعاون فريق البحث</span>
              <span className="font-medium text-cyan-300 mt-1 block">
                تكامل صفحات الطلاب الخمس في موقع بحثي موحّد
              </span>
            </div>
          </div>
        </CinemaReveal>
      </div>
    </section>
  );
}
