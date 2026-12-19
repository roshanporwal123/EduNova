import { FormEvent, useEffect, useRef, useState } from 'react';
import TechArc from '../components/TechArc';
import {
  ArrowRight,
  Code2,
  Megaphone,
  Cpu,
  PenTool,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Check,
  Calendar,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ABOUT_IMAGE,
  CATEGORIES,
  CategoryName,
  CONTACT_INFO,
  COURSES,
  FAQS,
  HERO_SLIDES,
  HIRING_PARTNERS,
  LEARNING_ROADMAP,
  MENTOR_HIGHLIGHTS,
  PLATFORM_STATS,
  PRICING_PLANS,
  TESTIMONIALS,
  UPCOMING_WEBINARS,
  WHY_CHOOSE_US,
} from '../data/edunovaData';
import { CourseCard } from '../components/CourseCard';
import { SafeImage } from '../components/SafeImage';
import { RevealSection } from '../components/RevealSection';
import { CountUpStat } from '../components/CountUpStat';
import { PartnerLogo } from '../components/PartnerLogo';
import { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  enrolledIds: string[];
}

const CATEGORY_ICONS: Record<CategoryName, typeof Code2> = {
  'Web Development': Code2,
  'Digital Marketing': Megaphone,
  'Artificial Intelligence': Cpu,
  'Graphic Design': PenTool,
};

export function HomePage({ onNavigate, enrolledIds }: HomePageProps) {
  // 1. Hero auto-playing 4-slide slider state
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  // 2. Featured courses horizontal slider ref & scroll buttons
  const coursesTrackRef = useRef<HTMLDivElement | null>(null);
  const [courseSlideIndex, setCourseSlideIndex] = useState(0);
  const sliderCourses = COURSES.slice(0, 6);

  // 3. Testimonials carousel state (responsive 1 card mobile / 2 cards md+)
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isDesktopTestimonials, setIsDesktopTestimonials] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  // 4. FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // 5. Upcoming live webinars reservation state
  const [reservedWebinars, setReservedWebinars] = useState<string[]>([]);

  // 6. Newsletter subscription state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Auto-play hero slider
  useEffect(() => {
    if (heroPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [heroPaused]);

  // Track breakpoint for testimonials carousel dot count
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setIsDesktopTestimonials(mq.matches);
      setTestimonialIndex(0);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const visibleTestimonialsCount = isDesktopTestimonials ? 2 : 1;
  const maxTestimonialIndex = Math.max(
    0,
    TESTIMONIALS.length - visibleTestimonialsCount
  );

  const handleScrollCourses = (direction: 'prev' | 'next') => {
    const track = coursesTrackRef.current;
    if (!track) return;
    const step = Math.max(300, Math.round(track.clientWidth * 0.68));
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
    setCourseSlideIndex((prev) =>
      direction === 'next'
        ? Math.min(sliderCourses.length - 1, prev + 1)
        : Math.max(0, prev - 1)
    );
  };

  const handleCoursesScrollSync = () => {
    const track = coursesTrackRef.current;
    if (!track) return;
    const ratio =
      track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth);
    setCourseSlideIndex(Math.round(ratio * (sliderCourses.length - 1)));
  };

  const toggleWebinarReservation = (webinarId: string) => {
    setReservedWebinars((prev) =>
      prev.includes(webinarId)
        ? prev.filter((id) => id !== webinarId)
        : [...prev, webinarId]
    );
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Hero Section with Auto-Playing 4-Slide Image Slider */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-blue-700 mb-3">
                AIClub India · From Curious Learner to AI Creator
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] text-balance mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Your Skills Are Your Biggest Investment.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[56ch] mb-8">
                Learn practical skills, work on real-world projects, and prepare
                yourself for the future of work. Master in-demand disciplines with
                industry experts at EduNova.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span>Browse All Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'auth', mode: 'signup' })}
                  className="inline-flex items-center px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Join for Free
                </button>
              </div>
            </div>

            {/* Right Column: 4-Slide Fade + Slide Auto-Playing Slider */}
            <div
              className="lg:col-span-6"
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
            >
              <div className="relative h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[410px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroIndex;
                  const isPrev =
                    idx === (heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 translate-x-0 z-10'
                          : isPrev
                          ? 'opacity-0 -translate-x-6 z-0 pointer-events-none'
                          : 'opacity-0 translate-x-6 z-0 pointer-events-none'
                      }`}
                    >
                      <SafeImage
                        src={slide.image}
                        alt={slide.alt}
                        fallbackTitle={slide.captionTitle}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                      <div className="absolute bottom-14 left-5 right-5 text-white">
                        <p className="font-display text-lg font-bold leading-snug">
                          {slide.captionTitle}
                        </p>
                        <p className="text-sm text-slate-200 mt-0.5">
                          {slide.captionSub}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Slider Controls (Arrows + Dots) */}
                <div className="absolute bottom-4 left-5 right-5 z-20 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === heroIndex}
                        aria-label={`Show slide ${idx + 1}: ${slide.captionTitle}`}
                        onClick={() => setHeroIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                          idx === heroIndex
                            ? 'w-7 bg-white'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous hero slide"
                      onClick={() =>
                        setHeroIndex(
                          (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                        )
                      }
                      className="w-9 h-9 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next hero slide"
                      onClick={() =>
                        setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                      }
                      className="w-9 h-9 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Platform Metrics Strip with Count-Up Animation */}
        <div className="border-t border-slate-200 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {PLATFORM_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                >
                  <CountUpStat
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    fallbackValue={stat.value}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{stat.label}</p>
                    <p className="text-xs text-slate-500">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TechArc />
      
      {/* 2. Hiring Partners Infinite Logo Marquee */}
      <section className="bg-white border-b border-slate-200 py-8 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-5">
          <p className="text-xs font-medium text-slate-500 text-center">
            Trusted by learners building careers across leading technology &amp; product teams
          </p>
        </div>
        <div className="marquee-wrapper overflow-hidden">
          <div className="animate-marquee items-center">
            {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.slug}-${idx}`}
                className="flex items-center justify-center px-7 sm:px-8 shrink-0"
              >
                <PartnerLogo partner={partner} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Course Categories */}
      <section className="py-16 lg:py-20">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Popular Course Categories
              </h2>
              <p className="text-slate-600 mt-2 max-w-xl">
                Choose a focused career track and build hands-on competence through
                guided modules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'courses', category: 'All' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.name];
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'courses', category: category.name })
                  }
                  className="group text-left bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-600 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {category.courseCount} Courses
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {category.summary}
                  </p>
                  <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                    {category.skills}
                  </p>
                </button>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* 4. Featured Courses Horizontal Slider */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Featured Courses
              </h2>
              <p className="text-slate-600 mt-2 max-w-xl">
                Our highest-rated cohort programs taught by practicing mentors with
                real-world capstone projects.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Scroll featured courses left"
                  onClick={() => handleScrollCourses('prev')}
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll featured courses right"
                  onClick={() => handleScrollCourses('next')}
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer ml-2"
              >
                <span>View all</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={coursesTrackRef}
            onScroll={handleCoursesScrollSync}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sliderCourses.map((course) => (
              <div
                key={course.id}
                className="w-[86%] sm:w-[48%] lg:w-[31.8%] shrink-0 snap-start flex flex-col"
              >
                <CourseCard
                  course={course}
                  isEnrolled={enrolledIds.includes(course.id)}
                  onSelect={(slug) => onNavigate({ name: 'course-detail', slug })}
                />
              </div>
            ))}
          </div>

          {/* Subtle Slider Position Indicator */}
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {sliderCourses.map((course, idx) => (
              <span
                key={course.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === courseSlideIndex
                    ? 'w-6 bg-blue-700'
                    : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 5. New Section: Learning Roadmap */}
      <section className="py-16 lg:py-20">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Your Learning Roadmap
            </h2>
            <p className="text-slate-600 mt-2">
              A clear, step-by-step progression taking you from fundamentals to
              verified career readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_ROADMAP.map((stage) => (
              <div
                key={stage.step}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
                    <span className="font-display text-xl font-bold text-blue-700 tabular-nums">
                      {stage.step}
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {stage.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 6. About EduNova & Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-4">
                  We Make Learning Practical, Simple &amp; Accessible.
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  EduNova is an online learning platform designed to help students
                  and professionals develop industry-ready skills. Our mission is
                  to make quality education accessible through practical courses,
                  expert guidance, and hands-on experience.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Through our AIClub India learning tracks, curious learners move
                  step-by-step into confident builders and AI creators.
                </p>
              </div>

              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={ABOUT_IMAGE}
                  alt="Mentor guiding learners through software architecture at EduNova"
                  fallbackTitle="EduNova Mentorship Workshop"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>About EduNova</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'mentors' })}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 bg-white rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Become a Mentor
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Why Choose EduNova
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Six core commitments built into every course and mentorship track.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-6">
                {WHY_CHOOSE_US.map((item) => (
                  <div
                    key={item.number}
                    className="pb-6 border-b border-slate-200"
                  >
                    <p className="font-display text-base font-semibold text-slate-900 mb-1.5">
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
          </div>
        </RevealSection>
      </section>

      {/* 7. New Section: Meet Our Mentors */}
      <section className="py-16 lg:py-20">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Meet Our Mentors
              </h2>
              <p className="text-slate-600 mt-2 max-w-xl">
                Learn directly from practitioners leading engineering, AI,
                marketing, and product design teams.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'mentors' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Become a Mentor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENTOR_HIGHLIGHTS.map((mentor) => {
              const initials = mentor.name
                .split(' ')
                .map((part) => part[0])
                .join('');
              return (
                <div
                  key={mentor.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-slate-900 text-white font-display text-sm font-bold flex items-center justify-center mb-4">
                      {initials}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {mentor.name}
                    </h3>
                    <p className="text-xs font-medium text-blue-700 mt-0.5 mb-3">
                      {mentor.role}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {mentor.bio}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* 8. Student Testimonials Carousel with Arrows and Dots */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Student Outcomes &amp; Reviews
              </h2>
              <p className="text-slate-600 mt-2">
                Hear from learners who applied EduNova projects directly to
                internships and full-time careers.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) =>
                    prev <= 0 ? maxTestimonialIndex : prev - 1
                  )
                }
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) =>
                    prev >= maxTestimonialIndex ? 0 : prev + 1
                  )
                }
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${
                  testimonialIndex * (100 / visibleTestimonialsCount)
                }%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="w-full md:w-1/2 shrink-0 md:px-3 first:md:pl-0"
                >
                  <article className="h-full bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div
                        className="flex items-center gap-1 mb-4"
                        aria-label={`${testimonial.rating} out of 5 stars`}
                      >
                        {Array.from({ length: testimonial.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 text-amber-500 fill-amber-500"
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-2 text-xs font-medium text-slate-500 tabular-nums">
                          5.0/5
                        </span>
                      </div>
                      <blockquote className="text-slate-800 text-base leading-relaxed mb-4">
                        “{testimonial.quote}”
                      </blockquote>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">
                        {testimonial.outcome}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200">
                      <p className="font-display text-sm font-semibold text-slate-900">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-7">
            {Array.from({ length: maxTestimonialIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View testimonial slide ${idx + 1}`}
                onClick={() => setTestimonialIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === testimonialIndex
                    ? 'w-7 bg-blue-700'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 9. New Section: Pricing Plans */}
      <section className="py-16 lg:py-20">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Simple, Transparent Pricing Plans
            </h2>
            <p className="text-slate-600 mt-2">
              Start with a single skill track or unlock every course, mentor clinic,
              and placement workshop with one pass.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-white ${
                  plan.recommended
                    ? 'border-2 border-blue-700'
                    : 'border border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    {plan.recommended && (
                      <span className="text-xs font-semibold text-blue-700">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {plan.subtitle}
                  </p>

                  <div className="pb-6 mb-6 border-b border-slate-100">
                    <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                      {plan.price}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{plan.period}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (plan.id === 'single-course') {
                      onNavigate({ name: 'courses', category: 'All' });
                    } else if (plan.id === 'pro-bundle') {
                      onNavigate({ name: 'auth', mode: 'signup' });
                    } else {
                      onNavigate({ name: 'contact' });
                    }
                  }}
                  className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    plan.recommended
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </RevealSection>
      </section>

      {/* 10. New Section: Upcoming Live Webinars */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Upcoming Live Webinars
            </h2>
            <p className="text-slate-600 mt-2">
              Join free interactive masterclasses with EduNova and AIClub India
              mentors before enrolling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UPCOMING_WEBINARS.map((webinar) => {
              const isReserved = reservedWebinars.includes(webinar.id);
              const seatsRemaining = isReserved
                ? webinar.seatsLeft - 1
                : webinar.seatsLeft;

              return (
                <article
                  key={webinar.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-3">
                      <span className="text-blue-700">{webinar.track}</span>
                      <span className="tabular-nums">{seatsRemaining} seats left</span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mb-3">
                      {webinar.title}
                    </h3>

                    <p className="text-sm text-slate-600 mb-5">
                      Hosted by <strong className="text-slate-900">{webinar.host}</strong>
                    </p>

                    <div className="space-y-2 text-xs text-slate-600 pb-5 mb-5 border-b border-slate-200 tabular-nums">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{webinar.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{webinar.time}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWebinarReservation(webinar.id)}
                    className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
                      isReserved
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-white text-slate-900 border border-slate-300 hover:border-blue-700 hover:text-blue-700'
                    }`}
                  >
                    {isReserved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Seat Reserved</span>
                      </>
                    ) : (
                      <span>Reserve Free Seat</span>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </RevealSection>
      </section>

      {/* 11. FAQ + Contact Strip */}
      <section className="py-16 lg:py-20">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 mb-8">
                Clear answers on curriculum access, certificates, and career support.
              </p>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <span className="font-display text-base font-semibold text-slate-900">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm text-slate-600 leading-relaxed pr-8">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Contact Panel */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-2 text-balance">
                  Let&apos;s Start Your Learning Journey!
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Have questions about selecting the right track or group
                  enrollments? Reach our student advisory team directly.
                </p>

                <div className="space-y-4 mb-7">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-sm font-semibold text-slate-900 hover:text-blue-700"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Phone</p>
                      <p className="text-sm font-semibold text-slate-900 tabular-nums">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Campus &amp; Office</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'contact' })}
                    className="flex-1 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer text-center"
                  >
                    Send a Message
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                    className="flex-1 px-5 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer text-center"
                  >
                    Start Learning
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* 12. New Section: Newsletter Subscribe */}
      <section className="py-14 bg-white border-t border-slate-200">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-900 text-white rounded-xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 text-balance">
                Get Weekly Learning Guides &amp; Webinar Invites
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Receive curated project ideas, AIClub India AI tutorials, and
                early-bird cohort updates—no spam, unsubscribe anytime.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              {newsletterSuccess ? (
                <div className="p-4 rounded-lg bg-emerald-950/60 border border-emerald-700 text-emerald-200 text-sm flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    Subscribed! Check your inbox for our upcoming learning
                    schedule.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Email address for newsletter"
                      className="flex-1 px-4 py-3 text-sm bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="text-xs text-red-400 mt-2">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
