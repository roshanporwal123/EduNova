import { FormEvent, useState } from 'react';
import { ArrowRight, BookOpen, LogOut } from 'lucide-react';
import { COURSES } from '../data/edunovaData';
import { PageRoute } from '../components/Navbar';

interface AuthPageProps {
  initialMode?: 'login' | 'signup';
  currentUser: { name: string; email: string } | null;
  enrolledIds: string[];
  onAuthSuccess: (user: { name: string; email: string }) => void;
  onLogout: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function AuthPage({
  initialMode = 'login',
  currentUser,
  enrolledIds,
  onAuthSuccess,
  onLogout,
  onNavigate,
}: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const enrolledCourses = COURSES.filter((course) =>
    enrolledIds.includes(course.id)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    const displayName =
      mode === 'signup'
        ? name.trim()
        : email.trim().split('@')[0].replace(/[._]/g, ' ');
    onAuthSuccess({
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
    });
  };

  if (currentUser) {
    return (
      <div className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-1">
                Student Workspace
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Welcome back, {currentUser.name}
              </h1>
              <p className="text-sm text-slate-600 mt-1">{currentUser.email}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
              My Enrolled Courses ({enrolledCourses.length})
            </h2>

            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {enrolledCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-medium text-blue-700 mb-1">
                        {course.category} · {course.durationHours} Hours
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Mentor: {course.instructor}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-xs font-medium text-emerald-700">
                        Lifetime Access Active
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ name: 'course-detail', slug: course.slug })
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                      >
                        <span>Open Curriculum</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
                <BookOpen className="w-8 h-8 text-blue-700 mx-auto mb-3" />
                <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                  You have not enrolled in any courses yet
                </h3>
                <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
                  Browse our practical courses in Web Development, Digital
                  Marketing, AI, and Design to begin learning.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
                >
                  Browse All Courses
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-slate-900 mb-1.5">
              {mode === 'login' ? 'Sign in to EduNova' : 'Join EduNova for Free'}
            </h1>
            <p className="text-sm text-slate-600">
              {mode === 'login'
                ? 'Access your enrolled courses, projects, and certificates.'
                : 'Create your learner account to enroll in practical courses.'}
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="learner@edunova.in"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'Sign In' : 'Create Free Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
