import { ArrowRight } from 'lucide-react';
import {
  ABOUT_IMAGE,
  MENTOR_HIGHLIGHTS,
  PLATFORM_STATS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/edunovaData';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Hero Intro */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                About EduNova · AIClub India
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-5 text-balance">
                We Make Learning Practical, Simple & Accessible.
              </h1>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                EduNova is an online learning platform designed to help students
                and professionals develop industry-ready skills. Our mission is
                to make quality education accessible through practical courses,
                expert guidance, and hands-on experience.
              </p>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Alongside our core technology and design tracks, AIClub India
                guides learners from curious beginners into confident AI creators
                through applied projects and mentor reviews.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'mentors' })}
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Become a Mentor
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={ABOUT_IMAGE}
                  alt="EduNova interactive mentorship workshop"
                  fallbackTitle="EduNova Learning Community"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PLATFORM_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              How EduNova Supports Every Learner
            </h2>
            <p className="text-slate-600">
              Every cohort combines structured lessons, guided practice, and direct
              career readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6"
              >
                <p className="font-display text-base font-bold text-slate-900 mb-2">
                  <span className="text-blue-700 tabular-nums mr-2">
                    {item.number}.
                  </span>
                  {item.title}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors & Student Voice */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Meet Our Lead Mentors
            </h2>
            <p className="text-slate-600 mb-8 max-w-xl">
              Practicing engineers, researchers, marketers, and product designers
              committed to clear, hands-on instruction.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MENTOR_HIGHLIGHTS.map((mentor) => (
                <div
                  key={mentor.name}
                  className="bg-white border border-slate-200 rounded-xl p-5"
                >
                  <p className="font-display text-base font-bold text-slate-900">
                    {mentor.name}
                  </p>
                  <p className="text-xs font-medium text-blue-700 mt-0.5 mb-3">
                    {mentor.role}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mentor.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 mb-6">
              Learner Perspectives
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.slice(0, 2).map((item) => (
                <div key={item.name} className="space-y-3">
                  <p className="text-slate-800 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.name} ·{' '}
                    <span className="font-normal text-slate-500">{item.role}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
