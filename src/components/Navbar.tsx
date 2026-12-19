import { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { CategoryName } from '../data/edunovaData';

export type PageRoute =
  | { name: 'home' }
  | { name: 'courses'; category?: CategoryName | 'All' }
  | { name: 'course-detail'; slug: string }
  | { name: 'about' }
  | { name: 'mentors' }
  | { name: 'contact' }
  | { name: 'auth'; mode?: 'login' | 'signup' };

interface NavbarProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  currentUser: { name: string; email: string } | null;
  enrolledCount: number;
}

export function Navbar({ route, onNavigate, currentUser, enrolledCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateAndClose = (nextRoute: PageRoute) => {
    setMobileOpen(false);
    onNavigate(nextRoute);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
      active
        ? 'text-blue-700 border-blue-700'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateAndClose({ name: 'home' })}
          className="font-display text-xl font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          EduNova
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'home' })}
            className={`${navLinkClass(route.name === 'home')} cursor-pointer`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'courses', category: 'All' })}
            className={`${navLinkClass(
              route.name === 'courses' || route.name === 'course-detail'
            )} cursor-pointer`}
          >
            Explore Courses
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'about' })}
            className={`${navLinkClass(route.name === 'about')} cursor-pointer`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'mentors' })}
            className={`${navLinkClass(route.name === 'mentors')} cursor-pointer`}
          >
            Become a Mentor
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'contact' })}
            className={`${navLinkClass(route.name === 'contact')} cursor-pointer`}
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={() => navigateAndClose({ name: 'auth', mode: 'login' })}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <User className="w-4 h-4" />
              <span>
                {currentUser.name.split(' ')[0]}
                {enrolledCount > 0 ? ` (${enrolledCount})` : ''}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateAndClose({ name: 'auth', mode: 'login' })}
              className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Login / Sign Up
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'home' })}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'courses', category: 'All' })}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Explore Courses
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'about' })}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'mentors' })}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Become a Mentor
          </button>
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'contact' })}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Contact Us
          </button>
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigateAndClose({ name: 'auth', mode: 'login' })}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              {currentUser ? `${currentUser.name} (${enrolledCount} Enrolled)` : 'Login / Sign Up'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
