import { useState } from 'react';
import { Course } from '../types';
import { Plus, Video, Trash2, X } from 'lucide-react';

interface TeacherDashboardProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
  appLogo: string | null;
  lang: 'ar' | 'fr';
}

export default function TeacherDashboard({ courses, onAddCourse, onDeleteCourse, appLogo, lang }: TeacherDashboardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const t = {
    ar: { title: 'لوحة تحكم المعلم 🎓', sub: 'أهلاً بك! أدر مناهجك وفصولك الدراسية', btnNew: 'كورس جديد', formTitle: 'إضافة كورس جديد', lblName: 'اسم الكورس', lblDesc: 'الوصف', publish: 'نشر الكورس 🚀', tableTitle: 'الكورسات النشطة', colCourse: 'الكورس', colAge: 'العمر', colPrice: 'السعر', live: 'ابدأ حصة مباشرة' },
    fr: { title: 'Tableau de l\'Enseignant 🎓', sub: 'Gérez vos cours et vos classes de robotique', btnNew: 'Nouveau cours', formTitle: 'Ajouter un nouveau cours', lblName: 'Nom du cours', lblDesc: 'Description', publish: 'Publier le cours 🚀', tableTitle: 'Cours Actifs', colCourse: 'Cours', colAge: 'Âge', colPrice: 'Prix', live: 'Lancer une Session Live' }
  }[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description) return;
    onAddCourse({ id: Date.now().toString(), name, description, ageRange: '8-12', price: '$59', icon: '🤖', enrolledCount: 0 });
    setName(''); setDescription(''); setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 max-w-5xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900">{t.title}</h1>
          <p className="text-slate-400 text-sm font-bold">{t.sub}</p>
        </div>
        <button onClick={() => setShowAddForm(!showAddForm)} className="px-5 py-3 bg-purple-600 text-white font-black text-sm rounded-2xl shadow-lg flex items-center gap-2 hover:bg-purple-700 transition-all">
          {showAddForm ? <X size={18} /> : <Plus size={18} />} {t.btnNew}
        </button>
      </header>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md space-y-4 max-w-lg">
          <h3 className="font-black text-slate-800">{t.formTitle}</h3>
          <input value={name} onChange={e => setName(e.target.value)} type="text" className="w-full p-3 border border-slate-200 rounded-xl text-sm" placeholder={t.lblName} />
          <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl text-sm" placeholder={t.lblDesc} />
          <button type="submit" className="w-full py-3 bg-purple-600 text-white font-black text-sm rounded-xl">{t.publish}</button>
        </form>
      )}

      <section className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100"><h2 className="text-xl font-black text-slate-800">{t.tableTitle}</h2></div>
        <table className="w-full text-right md:text-center">
          <thead className="bg-slate-50 text-xs font-black text-slate-400 uppercase">
            <tr>
              <th className="px-6 py-4">{t.colCourse}</th>
              <th className="px-6 py-4">{t.colAge}</th>
              <th className="px-6 py-4">{t.colPrice}</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map(course => (
              <tr key={course.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold">{course.name}</td>
                <td className="px-6 py-4 text-xs font-bold text-slate-500">{course.ageRange}</td>
                <td className="px-6 py-4 font-black">{course.price}</td>
                <td className="px-6 py-4">
                  <button onClick={() => onDeleteCourse(course.id)} className="text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="p-6 bg-slate-900 rounded-3xl text-white flex items-center justify-between">
        <div>
          <h4 className="text-lg font-black">{t.live}</h4>
          <button type="button" className="mt-4 px-6 py-2 bg-white text-slate-900 font-black text-xs rounded-xl">Zoom Live</button>
        </div>
        <Video size={48} className="text-purple-500/30" />
      </div>
    </div>
  );
}