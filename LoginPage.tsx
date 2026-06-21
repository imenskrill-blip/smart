import { useState } from 'react';
import { UserRole } from '../types';
import { Shield, GraduationCap, Users, UserCheck } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
  appLogo: string | null;
  lang: 'ar' | 'fr';
}

export default function LoginPage({ onLogin, appLogo, lang }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');

  const t = {
    ar: { title: 'SMART KIDS HUB', subtitle: 'مرحباً بك في مدرسة مهندسي المستقبل', btn: 'الدخول إلى لوحة التحكم 🚀', student: 'طالب', parent: 'ولي أمر', teacher: 'معلم', admin: 'إدارة' },
    fr: { title: 'SMART KIDS HUB', subtitle: 'Bienvenue à l\'école des futurs ingénieurs', btn: 'Accéder au Tableau de Bord 🚀', student: 'Élève', parent: 'Parent', teacher: 'Enseignant', admin: 'Admin' }
  }[lang];

  const roles = [
    { id: 'student', name: t.student, icon: GraduationCap },
    { id: 'parent', name: t.parent, icon: Users },
    { id: 'teacher', name: t.teacher, icon: UserCheck },
    { id: 'admin', name: t.admin, icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl text-center">
        {appLogo ? (
          <img src={appLogo} alt="Logo" className="h-16 mx-auto mb-4 object-contain" />
        ) : (
          <div className="w-16 h-16 bg-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl">🤖</div>
        )}
        <h1 className="text-2xl font-black tracking-tight mb-2 text-slate-100">{t.title}</h1>
        <p className="text-xs text-slate-400 font-medium mb-8">{t.subtitle}</p>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = selectedRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedRole(r.id as UserRole)}
                className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center gap-2 ${
                  isSelected 
                    ? 'border-purple-500 bg-purple-500/10 text-purple-400 shadow-lg' 
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                <Icon size={24} />
                <span className="text-xs font-black">{r.name}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onLogin(selectedRole)}
          className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-xl transition-all tracking-wider text-sm"
        >
          {t.btn}
        </button>
      </div>
    </div>
  );
}