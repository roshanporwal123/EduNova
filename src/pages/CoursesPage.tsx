import { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { CATEGORIES, CategoryName, COURSES } from '../data/edunovaData';
import { CourseCard } from '../components/CourseCard';
import { PageRoute } from '../components/Navbar';

interface CoursesPageProps {
  initialCategory?: CategoryName | 'All';
  onNavigate: (route: PageRoute) => void;
  enrolledIds: string[];
}

type SortOption = 'featured' | 'rating' | 'popular' | 'price-asc';

export function CoursesPage({
  initialCategory = 'All',
  onNavigate,
  enrolledIds,
}: CoursesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'All'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return b.students - a.students;
      if (sortBy === 'price-asc') return a.price - b.price;
      return Number(b.featured) - Number(a.featured);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const handleReset = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="max-w-2xl mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3 text-balance">
            Explore Courses
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Master in-demand skills with industry experts and turn your knowledge
            into real-world opportunities. Filter by domain or search by topic.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, instructors, or skills..."
                aria-label="Search courses"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-3">
              <label
                htmlFor="course-sort"
                className="text-xs font-medium text-slate-500 whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="course-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </div>

          {/* Interactive Segmented Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Categories ({COURSES.length})
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => setSelectedCategory(category.name)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category.name
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-sm text-slate-600">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-slate-900">{filteredCourses.length}</span>{' '}
            {filteredCourses.length === 1 ? 'course' : 'courses'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
          </p>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Course Grid or Empty State */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isEnrolled={enrolledIds.includes(course.id)}
                onSelect={(slug) => onNavigate({ name: 'course-detail', slug })}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-2">
              No matching courses found
            </h2>
            <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
              Try clearing your search term or switching back to all categories to
              browse the full EduNova curriculum.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              Show All Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
