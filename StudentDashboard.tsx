import { useState } from 'react';
import { Course } from '../types';
import { Trophy, Flame, Play } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';

interface StudentDashboardProps {
  courses: Course[];
  appLogo: string | null;
  lang: 'ar' | 'fr';
}

export default function StudentDashboard({ courses, appLogo, lang }: StudentDashboardProps) {
  const [xp, setXp] = useState(350);

  const t = {
    ar: { welcome: 'مرحباً يا بطل! 👋', sub: 'مستعد لتبني روبوتك القادم اليوم؟', level: 'المستوى 4', missionTag: 'مهمة الأسبوع', missionTitle: 'تحدي إنقاذ الروبوت ذكي', missionDesc: 'برمج حساسات الروبوت لتفادي العوائق واكسب 150 نقطة XP!', missionBtn: 'ابدأ التحدي الآن', sectTitle: 'كورساتي التعليمية', enter: 'دخول الدرس' },
    fr: { welcome: 'Salut Champion ! 👋', sub: 'Prêt à construire ton prochain robot ?', level: 'Niveau 4', missionTag: 'Mission de la semaine', missionTitle: 'Défi Robot de Sauvetage', missionDesc: 'Programme les capteurs pour éviter les obstacles et gagne 150 XP !', missionBtn: 'Commencer le défi', sectTitle: 'Mes Cours Éducatifs', enter: 'Rejoindre le cours' }
  }[lang];

  const triggerXpGain = () => {
    setXp(prev => prev + 50);
    canvasConfetti({ particleCount: 80, spread: 60 });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900">{t.welcome}</h1>
          <p className="text-slate-400 text-sm font-bold">{t.sub}</p>
        </div>
        <div className="flex items-center gap-4">
          <div onClick={triggerXpGain} className="bg-amber-500 text-white px-4 py-2 rounded-2xl font-black text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20">
            <Flame size={18} /> {xp} XP
          </div>
          <div className="bg-purple-600 text-white px-4 py-2 rounded-2xl font-black text-sm flex items-center gap-2 shadow-lg shadow-purple-500/20">
            <Trophy size={18} /> {t.level}
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-md">
          <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-black rounded-full uppercase">{t.missionTag}</span>
          <h2 className="text-2xl font-black mt-2 mb-1">{t.missionTitle}</h2>
          <p className="text-purple-100 text-xs font-medium mb-4">{t.missionDesc}</p>
          <button onClick={triggerXpGain} className="px-6 py-3 bg-yellow-400 text-slate-900 font-black text-xs rounded-xl shadow-md hover:bg-yellow-300 transition-colors">{t.missionBtn}</button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-black text-slate-800">{t.sectTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-md transition-all">
              <div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-2xl mb-4">{course.icon}</div>
                <h4 className="font-black text-slate-900 text-lg mb-1">{course.name}</h4>
                <p className="text-slate-400 text-xs font-medium line-clamp-2">{course.description}</p>
              </div>
              <button className="mt-6 w-full py-3 bg-slate-900 text-white group-hover:bg-purple-600 font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-all">
                <Play size={14} fill="white" /> {t.enter}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}