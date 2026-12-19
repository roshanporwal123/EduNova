import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MENTOR_HIGHLIGHTS } from '../data/edunovaData';

export function MentorPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [expertise, setExpertise] = useState('Web Development');
  const [experience, setExperience] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !experience.trim()) {
      setError('Please complete your name, email address, and teaching/industry summary.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">
                25+ Industry Mentors Across India
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4 text-balance">
                Teach Practical Skills. Shape Real Careers.
              </h1>
              <p className="text-slate-600 leading-relaxed">
                Join EduNova and AIClub India as a mentor. Help thousands of
                learners bridge the gap between classroom fundamentals and
                industry-ready execution through live workshops and project
                reviews.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-5">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 mb-1">
                  01. Curriculum Production Support
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our instructional design team helps structure modules, slide
                  decks, and project rubrics so you can focus on teaching craft.
                </p>
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 mb-1">
                  02. Flexible Cohort & Recorded Formats
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Lead weekend project clinics or build self-paced practical
                  courses around your engineering or creative schedule.
                </p>
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 mb-1">
                  03. Reach 50K+ Active Learners
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Grow your mentorship presence alongside practitioners from top
                  Indian product and growth teams.
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="font-display text-sm font-bold text-slate-900 mb-4">
                Current Lead Mentors
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MENTOR_HIGHLIGHTS.map((m) => (
                  <div key={m.name}>
                    <p className="text-sm font-semibold text-slate-900">{m.name}</p>
                    <p className="text-xs text-slate-500">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Mentor Application Form */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                Mentor Application
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Share your domain background and a brief idea for the skills or
                projects you would like to teach.
              </p>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Application Received</span>
                  </div>
                  <p className="text-sm text-emerald-900 leading-relaxed">
                    Thank you, {name}. Our curriculum team in Noida will review your{' '}
                    {expertise} profile and reach out to {email} within 3 business
                    days.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setExperience('');
                      setPortfolio('');
                    }}
                    className="text-sm font-semibold text-emerald-800 underline cursor-pointer"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="mentor-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="mentor-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Siddharth Nair"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="mentor-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-domain"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Primary Teaching Domain
                    </label>
                    <select
                      id="mentor-domain"
                      value={expertise}
                      onChange={(e) => setExpertise(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Artificial Intelligence">Artificial Intelligence</option>
                      <option value="Graphic Design">Graphic Design / UI-UX</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-portfolio"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      LinkedIn or GitHub URL (Optional)
                    </label>
                    <input
                      id="mentor-portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-experience"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Industry Experience & Proposed Course Topic
                    </label>
                    <textarea
                      id="mentor-experience"
                      rows={4}
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="Tell us about your work experience and the practical skills you want learners to build..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Submit Mentor Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
