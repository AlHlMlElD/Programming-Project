import vacuumTubesImg from '../assets/images/era_vacuum_tubes_1796479227766.jpg';
import transistorIcImg from '../assets/images/era_transistor_ic_1796479227940.jpg';

export interface ComputingEra {
  id: string;
  order: string;
  period: string;
  title: string;
  representative: string;
  energyPerOpLabel: string;
  energyExponent: number; // e.g. -2 for 10^-2 J
  systemPower: string;
  efficiencyGain: string;
  summary: string;
  physicsNote: string;
  image?: string;
  imageAlt?: string;
}

export const COMPUTING_ERAS: ComputingEra[] = [
  {
    id: 'vacuum',
    order: '01',
    period: '1940 – 1955',
    title: 'جيل الصمامات المفرغة',
    representative: 'حاسوب ENIAC (1945)',
    energyPerOpLabel: '10⁻² جول / عملية',
    energyExponent: -2,
    systemPower: '150,000 واط',
    efficiencyGain: 'خط الأساس التاريخي (1×)',
    summary:
      'اعتمدت الحواسيب الأولى على أكثر من 17,468 صماماً زجاجياً مفرغاً تعمل بالفتائل الحرارية، مما حوّل معظم الكهرباء إلى حرارة مهدرة وتطلّب غرف تبريد ضخمة.',
    physicsNote: 'فقد حراري هائل بسبب تسخين الكاثود الزجاجي المستمر، مع عمر تشغيلي قصير للصمام.',
    image: vacuumTubesImg,
    imageAlt: 'رسم فني لصمامات مفرغة مضيئة في حواسيب الأربعينيات',
  },
  {
    id: 'transistor',
    order: '02',
    period: '1956 – 1963',
    title: 'جيل الترانزستور الصلب',
    representative: 'IBM 7090 / TRADIC',
    energyPerOpLabel: '10⁻⁵ جول / عملية',
    energyExponent: -5,
    systemPower: '2,000 – 10,000 واط',
    efficiencyGain: 'تحسّن كفاءة ~1,000×',
    summary:
      'استبدال الصمامات المفرغة بأشباه الموصلات (الجرمانيوم والسيليكون) ألغى الحاجة لتسخين الفتائل، فقلّ الحجم والحرارة وارتفعت سرعة التبديل المنطقي.',
    physicsNote: 'انتقال الإلكترونات داخل البنية البلورية الصلبة بجهد منخفض دون تسخين مسبق.',
  },
  {
    id: 'ic',
    order: '03',
    period: '1964 – 1970',
    title: 'جيل الدوائر المتكاملة (IC)',
    representative: 'IBM System/360 و Apollo AGC',
    energyPerOpLabel: '10⁻⁸ جول / عملية',
    energyExponent: -8,
    systemPower: '150 – 800 واط',
    efficiencyGain: 'تحسّن كفاءة ~1,000,000×',
    summary:
      'دمج مئات إلى آلاف الترانزستورات والمقاومات على رقاقة سيليكون واحدة، مما قلّص المسافة الكهربائية بين البوابات وخفّض السعة الطفيلية.',
    physicsNote: 'انطلاق قانون مور (1965) وتقليص المسارات النحاسية أدى لخفض الطاقة المفقودة في النقل.',
    image: transistorIcImg,
    imageAlt: 'بنية الدوائر المتكاملة المجهرية ومسارات السيليكون المضيئة',
  },
  {
    id: 'microprocessor',
    order: '04',
    period: '1971 – اليوم',
    title: 'المعالجات الدقيقة ومتعددة النوى',
    representative: 'من Intel 4004 حتى معالجات 3nm الحديثة',
    energyPerOpLabel: '10⁻¹² جول / عملية',
    energyExponent: -12,
    systemPower: '65 – 400 واط للمعالج',
    efficiencyGain: 'تحسّن يتجاوز 10 مليار× مقارنة بـ ENIAC',
    summary:
      'وصولاً إلى دقة تصنيع دون 5 نانومتر وأكثر من 100 مليار ترانزستور على شريحة واحدة، أصبحت العملية الحسابية الواحدة تستهلك بيكو-جولات، لكن زيادة عدد النوى رفعت الطاقة الإجمالية للخادم.',
    physicsNote: 'تباطؤ قانون دينارد بعد 2006 دفع الصناعة للتحول من رفع التردد إلى تعدد النوى.',
  },
];

export interface MoorePoint {
  year: number;
  chip: string;
  transistors: number; // raw count
  nodeNm: number;
  clockMhz: number;
}

export const MOORES_LAW_POINTS: MoorePoint[] = [
  { year: 1971, chip: 'Intel 4004', transistors: 2300, nodeNm: 10000, clockMhz: 0.74 },
  { year: 1978, chip: 'Intel 8086', transistors: 29000, nodeNm: 3000, clockMhz: 5 },
  { year: 1989, chip: 'Intel 80486', transistors: 1180000, nodeNm: 1000, clockMhz: 25 },
  { year: 1999, chip: 'Pentium III', transistors: 9500000, nodeNm: 250, clockMhz: 500 },
  { year: 2006, chip: 'Core 2 Duo', transistors: 291000000, nodeNm: 65, clockMhz: 2660 },
  { year: 2012, chip: 'Xeon E5 (Ivy Bridge)', transistors: 1400000000, nodeNm: 22, clockMhz: 3100 },
  { year: 2018, chip: 'EPYC Rome (7nm)', transistors: 32000000000, nodeNm: 7, clockMhz: 3350 },
  { year: 2024, chip: 'Modern Server / B200', transistors: 104000000000, nodeNm: 4, clockMhz: 3800 },
];

export interface DataCenterDemandPoint {
  year: number;
  totalTwh: number;
  traditionalTwh: number;
  cloudMobileTwh: number;
  aiWorkloadTwh: number;
  note: string;
}

export const DATA_CENTER_DEMAND: DataCenterDemandPoint[] = [
  {
    year: 2010,
    totalTwh: 194,
    traditionalTwh: 162,
    cloudMobileTwh: 32,
    aiWorkloadTwh: 0,
    note: 'اعتماد على الخوادم المؤسسية التقليدية وتبريد الهواء',
  },
  {
    year: 2014,
    totalTwh: 198,
    traditionalTwh: 128,
    cloudMobileTwh: 68,
    aiWorkloadTwh: 2,
    note: 'تحوّل نحو الحوسبة السحابية والمحاكاة الافتراضية حافظ على ثبات نسبي',
  },
  {
    year: 2018,
    totalTwh: 205,
    traditionalTwh: 88,
    cloudMobileTwh: 108,
    aiWorkloadTwh: 9,
    note: 'كفاءة المعالجات عوّضت تضاعف حركة البيانات الهاتفية والفيديو',
  },
  {
    year: 2021,
    totalTwh: 270,
    traditionalTwh: 78,
    cloudMobileTwh: 158,
    aiWorkloadTwh: 34,
    note: 'تسارع العمل عن بُعد وتوسع مراكز البيانات فائقة النطاق',
  },
  {
    year: 2023,
    totalTwh: 345,
    traditionalTwh: 70,
    cloudMobileTwh: 195,
    aiWorkloadTwh: 80,
    note: 'صعود نماذج الذكاء الاصطناعي التوليدي وتدريب المجموعات الكبرى',
  },
  {
    year: 2025,
    totalTwh: 430,
    traditionalTwh: 65,
    cloudMobileTwh: 225,
    aiWorkloadTwh: 140,
    note: 'تضاعف الطلب الكلي مقارنة بعام 2010 مع هيمنة أحمال الذكاء الاصطناعي',
  },
];

export interface ServerSpecComparison {
  metric: string;
  unit: string;
  server2010: string;
  server2025: string;
  ratio: string;
  category: 'كمي' | 'نوعي';
}

export const SERVER_COMPARISON_ROWS: ServerSpecComparison[] = [
  {
    metric: 'الطراز المرجعي للمقارنة',
    unit: 'طراز',
    server2010: 'Dual Xeon X5670 (32nm, 2010)',
    server2025: 'Dual EPYC 9654 / Xeon 6 (4–5nm)',
    ratio: 'تطور 15 عاماً',
    category: 'كمي',
  },
  {
    metric: 'عدد الأنوية الكلي للخادم',
    unit: 'نواة',
    server2010: '12 نواة (6 × 2)',
    server2025: '192 نواة (96 × 2)',
    ratio: '16× زيادة',
    category: 'كمي',
  },
  {
    metric: 'الأداء القياسي (SPECpower)',
    unit: 'ssj_ops',
    server2010: '765,000 عملية/ث',
    server2025: '18,600,000 عملية/ث',
    ratio: '24.3× أداء أعلى',
    category: 'كمي',
  },
  {
    metric: 'سعة الذاكرة وسرعتها',
    unit: 'GB',
    server2010: '48 GB DDR3 (1333 MHz)',
    server2025: '768 GB DDR5 (4800 MT/s)',
    ratio: '16× سعة و4× عرض نطاق',
    category: 'كمي',
  },
  {
    metric: 'استهلاك الطاقة عند الحمل الأقصى',
    unit: 'واط',
    server2010: '260 – 310 واط',
    server2025: '750 – 820 واط',
    ratio: '2.7× طاقة أكبر',
    category: 'كمي',
  },
  {
    metric: 'مقياس الكفاءة (الأداء لكل واط)',
    unit: 'ssj_ops/W',
    server2010: '2,940 عملية / واط',
    server2025: '24,800 عملية / واط',
    ratio: '8.4× كفاءة طاقة أفضل',
    category: 'كمي',
  },
  {
    metric: 'منظومة التبريد وإزالة الحرارة',
    unit: 'تقنية',
    server2010: 'تبريد هوائي قسري بمراوح عالية الضجيج',
    server2025: 'حجرات بخار وتبريد سائل مباشر للرقائق (DLC)',
    ratio: 'تحكم حراري أدق',
    category: 'نوعي',
  },
  {
    metric: 'التصميم المعماري للشريحة',
    unit: 'بنية',
    server2010: 'رقاقة أحادية متجانسة (Monolithic Die)',
    server2025: 'معالجات مقسمة لشرائح (Chiplets) بربط 3D',
    ratio: 'تقليل الهدر التصنيعي',
    category: 'نوعي',
  },
  {
    metric: 'البرمجيات وإدارة الطاقة',
    unit: 'نظام',
    server2010: 'استهلاك مرتفع في الخمول (>50% من الذروة)',
    server2025: 'حالات سكون دقيقة C-States وحاويات سحابية مرنة',
    ratio: 'تناسب طاقي مرتفع',
    category: 'نوعي',
  },
];

export interface SourceEvaluation {
  source: string;
  type: string;
  reliability: string;
  notes: string;
}

export const SOURCE_CREDIBILITY: SourceEvaluation[] = [
  {
    source: 'SPECpower_ssj2008 (SPEC.org)',
    type: 'معيار قياس صناعي محايد',
    reliability: 'موثوقية عالية جداً (مُدقّق معملياً)',
    notes: 'يلزم الشركات بنشر التكوين الكامل واستهلاك الطاقة عند 11 مستوى حمل مختلف من 0% إلى 100%.',
  },
  {
    source: 'الوكالة الدولية للطاقة (IEA Electricity Reports)',
    type: 'تقارير طاقة دولية',
    reliability: 'موثوقية عالية (بيانات قطاعية مجمّعة)',
    notes: 'تعتمد على تقارير المشغلين الكبار ومزودي الشبكات، مع هامش تقدير لأحمال الذكاء الاصطناعي المستقبلية.',
  },
  {
    source: 'أوراق IEEE و ACM المعمارية',
    type: 'أبحاث علمية محكّمة',
    reliability: 'موثوقية عالية (تحكيم أقران)',
    notes: 'توثّق الحدود الفيزيائية لتسرب البوابات (Leakage) وتباطؤ قانون دينارد بأدلة تجريبية.',
  },
];

export interface AlternativeSolution {
  name: string;
  energyImpact: string;
  impactScore: number; // 1 to 100 bar
  limitations: string;
  readiness: string;
}

export const SPECIALIZED_ALTERNATIVES: AlternativeSolution[] = [
  {
    name: 'المسرّعات المتخصصة (GPU / TPU)',
    energyImpact: 'تحسّن يصل إلى 15× – 30× في عمليات المصفوفات لكل واط',
    impactScore: 90,
    limitations: 'محدودة بالمهام المتوازية فقط، تعاني من عنق زجاجة ذاكرة HBM، وتحتاج بيئات برمجية مغلقة نسبياً (CUDA/XLA).',
    readiness: 'مطبّقة حالياً على نطاق واسع',
  },
  {
    name: 'تكميم النماذج والضغط البرمجي (FP8 / INT4)',
    energyImpact: 'خفض الطاقة بنسبة 45% – 70% في الاستدلال دون تغيير العتاد',
    impactScore: 82,
    limitations: 'قد يسبّب فقداناً طفيفاً في الدقة الرياضية للنماذج الحساسة إذا تم ضغطها بشكل مفرط.',
    readiness: 'مطبّقة حالياً',
  },
  {
    name: 'التبريد السائل والغمر الكامل (Immersion)',
    energyImpact: 'خفض استهلاك طاقة التبريد بنسبة 30% – 50% (تحسين PUE إلى ~1.05)',
    impactScore: 76,
    limitations: 'تكلفة تأسيسية مرتفعة لتعديل البنية التحتية لمراكز البيانات وصعوبة صيانة الخوادم المغمورة.',
    readiness: 'توسع متسارع (2024–2026)',
  },
  {
    name: 'التغليف ثلاثي الأبعاد والرقاقات (3D Chiplets)',
    energyImpact: 'تقليل طاقة نقل البيانات بين الذاكرة والمعالج بنسبة 40%',
    impactScore: 72,
    limitations: 'تركيز الحرارة في طبقات السيليكون المكدسة يجعل التبريد أصعب وأكثر تعقيداً.',
    readiness: 'تطوير متقدم وإنتاج انتقائي',
  },
  {
    name: 'الحوسبة الضوئية والعصبية (Photonic / Neuromorphic)',
    energyImpact: 'واعدة بخفض الطاقة بأكثر من 100× في ربط البيانات وتطبيقات الاستشعار',
    impactScore: 55,
    limitations: 'لا تزال في المراحل البحثية ولا تدعم البرمجيات العامة أو التوافق التجاري الكامل حتى الآن.',
    readiness: 'مختبرات بحثية (2028+)',
  },
];

export const BASELINE_SURVEY = {
  totalResponses: 120,
  dailyCloudHeavyPct: 68, // >3h daily cloud/streaming
  dailyAiUsersPct: 54, // daily AI tool usage
  alwaysConnectedMobilePct: 86, // continuous mobile apps
};
