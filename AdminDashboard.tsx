import { useState } from 'react';
import { Course } from '../types';
import { Settings, CreditCard } from 'lucide-react';

interface AdminDashboardProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  appLogo: string | null;
  setAppLogo: (logo: string | null) => void;
  lang: 'ar' | 'fr';
}

export default function AdminDashboard({ courses, setCourses, appLogo, setAppLogo, lang }: AdminDashboardProps) {
  const [logoInput, setLogoInput] = useState('');

  const t = {
    ar: { title: 'لوحة الإدارة الشاملة 👑', sub: 'تحكّم في إعدادات المنصة والهوية البصرية', cardTitle: 'تغيير شعار المنصة (Whitelabeling)', btn: 'تحديث', label: 'إجمالي الأرباح' },
    fr: { title: 'Administration 👑', sub: 'Configurez la plateforme et le Whitelabeling', cardTitle: 'Changer le Logo de l\'école (Whitelabeling)', btn: 'Mettre à jour', label: 'Revenus Totaux' }
  }[lang];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-black text-slate-900">{t.title}</h1>
        <p className="text-slate-400 text-sm font-bold">{t.sub}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border shadow-sm space-y-4">
          <h3 className="text-lg font-black text-slate-800 flex items-center gap-2"><Settings size={20} /> {t.cardTitle}</h3>
          <div className="flex gap-2">
            <input type="text" value={logoInput} onChange={e => setLogoInput(e.target.value)} placeholder="https://..." className="flex-1 p-3 border rounded-xl text-sm" />
            <button onClick={() => { setAppLogo(logoInput); setLogoInput(''); }} className="px-4 bg-slate-900 text-white font-black text-xs rounded-xl">{t.btn}</button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">{t.label}</p>
            <p className="text-2xl font-black text-slate-900">$1,450</p>
          </div>
          <CreditCard size={32} className="text-purple-600" />
        </div>
      </div>
    </div>
  );
}