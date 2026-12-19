/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { AboutPage } from './pages/AboutPage';
import { MentorPage } from './pages/MentorPage';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';

interface LearnerUser {
  name: string;
  email: string;
}

const USER_STORAGE_KEY = 'edunova_learner_user';
const ENROLLED_STORAGE_KEY = 'edunova_enrolled_courses';

export default function App() {
  const [route, setRoute] = useState<PageRoute>({ name: 'home' });

  const [currentUser, setCurrentUser] = useState<LearnerUser | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as LearnerUser) : null;
    } catch {
      return null;
    }
  });

  const [enrolledIds, setEnrolledIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(ENROLLED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(enrolledIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [enrolledIds]);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnroll = (courseId: string) => {
    setEnrolledIds((prev) =>
      prev.includes(courseId) ? prev : [...prev, courseId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        route={route}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        enrolledCount={enrolledIds.length}
      />

      <main className="flex-1">
        {route.name === 'home' && (
          <HomePage onNavigate={handleNavigate} enrolledIds={enrolledIds} />
        )}
        {route.name === 'courses' && (
          <CoursesPage
            key={route.category || 'All'}
            initialCategory={route.category}
            onNavigate={handleNavigate}
            enrolledIds={enrolledIds}
          />
        )}
        {route.name === 'course-detail' && (
          <CourseDetailPage
            slug={route.slug}
            onNavigate={handleNavigate}
            enrolledIds={enrolledIds}
            onEnroll={handleEnroll}
          />
        )}
        {route.name === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route.name === 'mentors' && <MentorPage />}
        {route.name === 'contact' && <ContactPage />}
        {route.name === 'auth' && (
          <AuthPage
            key={route.mode || 'login'}
            initialMode={route.mode}
            currentUser={currentUser}
            enrolledIds={enrolledIds}
            onAuthSuccess={(user) => setCurrentUser(user)}
            onLogout={() => setCurrentUser(null)}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
