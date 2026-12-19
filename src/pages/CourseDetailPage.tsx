import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Award,
  Users,
  Star,
  Smartphone,
} from 'lucide-react';
import { COURSES, formatINR } from '../data/edunovaData';
import { SafeImage } from '../components/SafeImage';
import { PageRoute } from '../components/Navbar';

interface CourseDetailPageProps {
  slug: string;
  onNavigate: (route: PageRoute) => void;
  enrolledIds: string[];
  onEnroll: (courseId: string) => void;
}

export function CourseDetailPage({
  slug,
  onNavigate,
  enrolledIds,
  onEnroll,
}: CourseDetailPageProps) {
  const course = COURSES.find((c) => c.slug === slug) || COURSES[0];
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [justEnrolled, setJustEnrolled] = useState(false);

  const isEnrolled = enrolledIds.includes(course.id);
  const discountPercent = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  const handleEnrollClick = () => {
    onEnroll(course.id);
    setJustEnrolled(true);
  };

  return (
    <div className="pb-16">
      {/* Dark Header Band */}
      <section className="bg-slate-900 text-white border-b border-slate-800 py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'courses', category: 'All' })}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Courses</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              {/* Unboxed breadcrumb metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-300 mb-3">
                <span>{course.category}</span>
                <span aria-hidden="true">·</span>
                <span>{course.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.durationHours} Hours</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 text-balance">
                {course.title}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
                {course.overview}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
                <span>
                  Created by <strong className="text-white">{course.instructor}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <strong className="text-white">{course.rating.toFixed(1)}/5</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>{course.students.toLocaleString('en-IN')} Students enrolled</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Enrollment Card */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Outcomes, Syllabus, Projects, Instructor */}
          <div className="lg:col-span-8 space-y-10">
            {/* Learning Outcomes */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-5">
                What You Will Learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-slate-700 leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Real-World Projects */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                Real-World Projects Included
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Build portfolio-grade deliverables reviewed for practical industry quality.
              </p>
              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {course.projects.map((project, index) => (
                  <div key={project} className="py-3.5 flex items-center gap-3">
                    <span className="text-xs font-semibold text-blue-700 tabular-nums">
                      0{index + 1}.
                    </span>
                    <span className="text-sm font-medium text-slate-900">
                      {project}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Course Syllabus Accordion */}
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                Course Curriculum
              </h2>
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                {course.syllabus.map((module, idx) => {
                  const isOpen = openModuleIdx === idx;
                  return (
                    <div key={module.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="font-display text-sm sm:text-base font-semibold text-slate-900">
                            {module.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {module.lessons.length} lessons · {module.duration}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <ul className="px-6 pb-4 pt-1 space-y-2 bg-slate-50/60 border-t border-slate-100">
                          {module.lessons.map((lesson) => (
                            <li
                              key={lesson}
                              className="text-sm text-slate-700 flex items-center gap-2.5 py-1"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Instructor Bio */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-3">
                Your Mentor
              </h2>
              <p className="font-display text-base font-semibold text-slate-900">
                {course.instructor}
              </p>
              <p className="text-sm text-blue-700 font-medium mb-3">
                {course.instructorRole}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated to practical mentorship and hands-on code/campaign
                reviews, helping learners transition from foundational concepts to
                real-world career readiness.
              </p>
            </section>
          </div>

          {/* Right Column: Sticky Purchase / Enrollment Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200">
                <SafeImage
                  src={course.image}
                  alt={course.title}
                  fallbackTitle={course.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="font-display text-3xl font-bold text-slate-900">
                    {formatINR(course.price)}
                  </span>
                  <span className="text-base text-slate-400 line-through">
                    {formatINR(course.originalPrice)}
                  </span>
                  <span className="text-sm font-semibold text-emerald-700">
                    {discountPercent}% off
                  </span>
                </div>

                {isEnrolled ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span>
                        {justEnrolled
                          ? 'Enrollment confirmed! Added to your learning dashboard.'
                          : 'You are enrolled in this course.'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'auth', mode: 'login' })}
                      className="w-full py-3 px-4 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Open My Learning Dashboard
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleEnrollClick}
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    Enroll Now
                  </button>
                )}

                <div className="pt-4 border-t border-slate-100 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="tabular-nums">
                      {course.durationHours} hours of guided lessons
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Lifetime access on desktop and mobile</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Certificate of Completion included</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
