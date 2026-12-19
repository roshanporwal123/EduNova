import { Code2, Megaphone, Cpu, PenTool, ArrowRight } from "lucide-react";
import type { ComponentType } from "react";
import { useInView } from "../hooks/useInView";

type Category = {
  title: string;
  courses: number;
  description: string;
  tags: string[];
  icon: ComponentType<{ size?: number }>;
};

type CategoriesSectionProps = {
  onNavigate: (page: string) => void;
};

const categories: Category[] = [
  {
    title: "Web Development",
    courses: 12,
    description:
      "Build responsive interfaces, REST APIs, and production web apps from scratch.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    icon: Code2,
  },
  {
    title: "Digital Marketing",
    courses: 8,
    description:
      "Plan organic growth, paid acquisition, and measurable campaign analytics.",
    tags: ["SEO", "Performance Ads", "Social Strategy", "Analytics"],
    icon: Megaphone,
  },
  {
    title: "Artificial Intelligence",
    courses: 10,
    description:
      "Move from curious learner to AI creator with practical models and workflows.",
    tags: ["Python", "Machine Learning", "LLM Apps", "Computer Vision"],
    icon: Cpu,
  },
  {
    title: "Graphic Design",
    courses: 6,
    description:
      "Master visual hierarchy, brand identity, and interactive product interfaces.",
    tags: ["Figma", "Design Systems", "Typography", "Brand Identity"],
    icon: PenTool,
  },
];

 export default function CategoriesSection({ onNavigate }: CategoriesSectionProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      className={`cat-section ${inView ? "is-visible" : ""}`}
    >
      <div className="cat-header">
        <div className="cat-header-text">
          <h2 className="cat-title">Popular Course Categories</h2>
          <p className="cat-subtitle">
            Choose a focused career track and build hands-on competence through
            guided modules.
          </p>
        </div>
        <a href="/courses" className="cat-link">
          Explore Courses <ArrowRight size={16} />
        </a>
      </div>

      <div className="cat-grid">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <article
             key={cat.title}
             className="cat-card"
             style={{ ["--delay" as string]: `${i * 120}ms` }}
             role="button"
             tabIndex={0}
             onClick={() => onNavigate("courses")}
             onKeyDown={(e) => {
             if (e.key === "Enter" || e.key === " ") {
             e.preventDefault();
             onNavigate("courses");
             }
            }}
            >
              <div className="cat-card-top">
                <span className="cat-icon">
                  <Icon size={22} />
                </span>
                <span className="cat-count">{cat.courses} Courses</span>
              </div>

              <h3 className="cat-card-title">{cat.title}</h3>
              <p className="cat-card-desc">{cat.description}</p>

              <p className="cat-tags">{cat.tags.join(" · ")}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}