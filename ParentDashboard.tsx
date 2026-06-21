import { useState } from 'react';
import { Course } from '../types';
import { Package, CheckCircle } from 'lucide-react';
import CheckoutModal from './CheckoutModal';

interface ParentDashboardProps {
  courses: Course[];
  appLogo: string | null;
  lang: 'ar' | 'fr';
}

export default function ParentDashboard({ courses, appLogo, lang }: ParentDashboardProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const t = {
    ar: { title: 'لوحة تحكم ولي الأمر 🏠', sub: 'تابع تقدم أطفالك واشحن لهم حقائب الـ Kits التعليمية', card1: 'مُفعّل ونشط', card2: 'تم شحن حقيبة واحدة', sect: 'شراء وتطوير مهارات جديدة', buy: 'شراء الكورس والحقيبة 🛒' },
    fr: { title: 'Espace Parent 🏠', sub: 'Suivez les progrès et commandez les kits de robotique', card1: 'Compte Actif', card2: '1 Kit expédié', sect: 'Développer de nouvelles compétences', buy: 'Acheter le cours & Kit 🛒' }
  }[lang];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-black text-slate-900">{t.title}</h1>
        <p className="text-slate-400 text-sm font-bold">{t.sub}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
          <CheckCircle className="text-emerald-500" size={24} />
          <div><p className="text-lg font-black text-slate-900">{t.card1}</p></div>
        </div>
        <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
          <Package className="text-blue-500" size={24} />
          <div><p className="text-lg font-black text-slate-900">{t.card2}</p></div>
        </div>
      </div>

      <section className="space-y-4">
        <h3 className="text-xl font-black text-slate-800">{t.sect}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map(course => (
            <div key={course.id} className="bg-white rounded-3xl p-6 border shadow-sm flex justify-between items-center">
              <div>
                <h4 className="font-black text-slate-900">{course.name}</h4>
                <p className="text-purple-600 font-black text-sm">{course.price}</p>
              </div>
              <button onClick={() => { setSelectedCourse(course); setShowCheckout(true); }} className="px-4 py-2 bg-purple-600 text-white font-black text-xs rounded-xl shadow-md">
                {t.buy}
              </button>
            </div>
          ))}
        </div>
      </section>

      {showCheckout && selectedCourse && (
        <CheckoutModal course={selectedCourse} onClose={() => setShowCheckout(false)} lang={lang} />
      )}
    </div>
  );
}