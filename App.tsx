import { useState } from 'react';
import LoginPage from './components/LoginPage';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import ParentDashboard from './components/ParentDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Course, UserRole } from './types';

const INITIAL_COURSES: Course[] = [
  { id: '1', name: 'Introduction to Circuits', description: 'Learn the basics of electricity and building your first circuits.', ageRange: '6-9', price: '$49', icon: '⚡', enrolledCount: 12 },
  { id: '2', name: 'Advanced Robotics Hub', description: 'Master complex movements and sensor integration.', ageRange: '10-13', price: '$89', icon: '🤖', enrolledCount: 8 },
  { id: '3', name: 'Coding with Smart Kids', description: 'Beginner friendly block coding and Python intro.', ageRange: '14+', price: '$75', icon: '💻', enrolledCount: 5 },
];

function App() {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [appLogo, setAppLogo] = useState<string | null>(null);
  const [lang, setLang] = useState<'ar' | 'fr'>('ar'); // اللغة الافتراضية

  const handleLogin = (role: UserRole) => setUserRole(role);
  const handleLogout = () => setUserRole(null);
  const addCourse = (newCourse: Course) => setCourses([...courses, newCourse]);
  const deleteCourse = (id: string) => setCourses(courses.filter(c => c.id !== id));
  const toggleLang = () => setLang(prev => prev === 'ar' ? 'fr' : 'ar');

  // تحديد اتجاه الصفحة حسب اللغة المستعملة
  const isRtl = lang === 'ar';

  return (
    <div className="relative min-h-screen bg-slate-50" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* شريط أدوات العرض (Demo Controls) */}
      <div className={`fixed top-4 z-[9999] flex gap-2 ${isRtl ? 'left-4' : 'right-4'}`}>
        <button 
          onClick={toggleLang}
          className="px-4 py-2 bg-purple-600 text-white text-xs font-black rounded-xl shadow-md hover:bg-purple-700 transition-all uppercase"
        >
          🌐 {lang === 'ar' ? 'Français' : 'العربية'}
        </button>
        {userRole && (
          <button 
            onClick={handleLogout}
            className="px-4 py-2 bg-white border border-slate-200 text-red-600 text-xs font-black rounded-xl shadow-md hover:bg-slate-50 transition-all"
          >
            {lang === 'ar' ? '🚪 خروج' : '🚪 Déconnexion'}
          </button>
        )}
      </div>

      {!userRole ? (
        <LoginPage onLogin={handleLogin} appLogo={appLogo} lang={lang} />
      ) : (
        <>
          {userRole === 'student' && <StudentDashboard courses={courses} appLogo={appLogo} lang={lang} />}
          {userRole === 'teacher' && (
            <TeacherDashboard 
              courses={courses} 
              onAddCourse={addCourse} 
              onDeleteCourse={deleteCourse} 
              appLogo={appLogo} 
              lang={lang}
            />
          )}
          {userRole === 'parent' && <ParentDashboard courses={courses} appLogo={appLogo} lang={lang} />}
          {userRole === 'admin' && (
            <AdminDashboard 
              courses={courses} 
              setCourses={setCourses} 
              appLogo={appLogo} 
              setAppLogo={setAppLogo} 
              lang={lang}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;