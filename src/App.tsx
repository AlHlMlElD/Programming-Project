import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Student1Timeline } from './components/Student1Timeline';
import { Student2Physics } from './components/Student2Physics';
import { Student3DemandPoll } from './components/Student3DemandPoll';
import { Student4ServerComparison } from './components/Student4ServerComparison';
import { Student5Accelerators } from './components/Student5Accelerators';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07090E] text-[#F1F5F9] flex flex-col">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <Student1Timeline />
          <Student2Physics />
          <Student3DemandPoll />
          <Student4ServerComparison />
          <Student5Accelerators />
        </main>

        <footer className="bg-[#07090E] py-8 px-4 sm:px-6 border-t border-slate-800/80">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              المشروع الأول: قانون مور وطاقة الخوادم — بين كفاءة المعالجات والطلب المتزايد على الحوسبة
            </div>
            <div className="flex items-center gap-4">
              <a href="#top" className="hover:text-cyan-300 transition-colors">
                العودة للأعلى
              </a>
              <span aria-hidden="true">·</span>
              <a href="#poll-section" className="hover:text-cyan-300 transition-colors">
                الاستطلاع التفاعلي
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
