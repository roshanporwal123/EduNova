import { Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Course, formatINR } from '../data/edunovaData';
import { SafeImage } from './SafeImage';

interface CourseCardProps {
  course: Course;
  isEnrolled: boolean;
  onSelect: (slug: string) => void;
}

export function CourseCard({ course, isEnrolled, onSelect }: CourseCardProps) {
  const discountPercent = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:border-slate-300 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(course.slug)}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
          <SafeImage
            src={course.image}
            alt={course.title}
            fallbackTitle={course.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col">
        {/* Zero-pill metadata line */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
          <span className="text-blue-700">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{course.durationHours} Hours</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mb-1.5">
          <button
            type="button"
            onClick={() => onSelect(course.slug)}
            className="text-left hover:text-blue-700 transition-colors cursor-pointer"
          >
            {course.title}
          </button>
        </h3>

        <p className="text-sm text-slate-600 mb-4 line-clamp-2 leading-relaxed">
          {course.shortDescription}
        </p>

        <div className="mt-auto space-y-3 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-medium text-slate-800 truncate">
              By {course.instructor}
            </span>
            <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
              <span className="font-semibold text-slate-900">{course.rating.toFixed(1)}/5</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="text-slate-500">
                {course.students.toLocaleString('en-IN')} Students
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="font-display text-lg font-bold text-slate-900">
                {formatINR(course.price)}
              </span>
              <span className="text-sm text-slate-400 line-through">
                {formatINR(course.originalPrice)}
              </span>
              <span className="text-xs font-medium text-emerald-700">
                {discountPercent}% off
              </span>
            </div>

            <button
             type="button"
             onClick={() => onSelect(course.slug)}
             className="shrink-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
             >
            {isEnrolled ? (
            <>
            <CheckCircle2 className="w-4 h-4" />
            <span>Enrolled</span>
            </>
            ) : (
            <>
            <span>View Course</span>
            <ArrowRight className="w-4 h-4" />
            </>
            )}
           </button>
          </div>
        </div>
      </div>
    </article>
  );
}
