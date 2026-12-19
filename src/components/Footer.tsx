import { useState } from 'react';
import { X } from 'lucide-react';
import { CONTACT_INFO } from '../data/edunovaData';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

type InfoModalType = 'privacy' | 'terms' | 'refund' | 'careers' | null;

const MODAL_CONTENT: Record<
  Exclude<InfoModalType, null>,
  { title: string; body: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'EduNova respects your privacy and stores only the information required to manage your course enrollments, progress tracking, and mentor support requests.',
      'We never sell or rent learner profiles to third-party advertisers. Email communications are strictly limited to enrolled course updates, mentorship schedules, and support inquiries.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Enrollment grants a single-learner, non-transferable lifetime license to access course lessons, project starter repositories, and downloadable study materials on EduNova.',
      'Redistribution of recorded lessons or commercial resale of course templates is prohibited. Certificates are issued upon completion of coursework and capstone submissions.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    body: [
      'We offer a transparent 7-day refund policy from the date of enrollment if less than 20% of the course syllabus has been accessed.',
      'To request a refund, write to support@edunova.in with your registered email and enrollment details. Approved refunds are processed within 5–7 business days.',
    ],
  },
  careers: {
    title: 'Career Opportunities at EduNova',
    body: [
      'We collaborate with practicing software engineers, AI researchers, growth marketers, and product designers who care deeply about practical education.',
      'Open roles in Sector 62, Noida & Remote: Curriculum Engineer (Full Stack), Applied AI Teaching Fellow (AIClub India), and Student Success Advisor. Send your portfolio to support@edunova.in.',
    ],
  },
};

export function Footer({ onNavigate }: FooterProps) {
  const [modal, setModal] = useState<InfoModalType>(null);

  return (
    <>
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand column */}
            <div className="md:col-span-4 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'home' })}
                className="font-display text-xl font-bold text-white tracking-tight cursor-pointer"
              >
                EduNova
              </button>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Learn Skills. Build Your Future. Practical, mentor-guided courses
                in Web Development, Digital Marketing, AI, and Design.
              </p>
              <p className="text-xs text-slate-400 pt-1">
                AIClub India — From Curious Learner to AI Creator
              </p>
            </div>

            {/* Platform Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-semibold text-white">
                Platform
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'about' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About EduNova
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'courses', category: 'All' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    All Courses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'mentors' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Become a Mentor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('careers')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Career Opportunities
                  </button>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="font-display text-sm font-semibold text-white">
                Policies
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('terms')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal('refund')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Refund Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-semibold text-white">
                Connect
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="tabular-nums">{CONTACT_INFO.phone}</li>
                <li>{CONTACT_INFO.address}</li>
              </ul>
              <div className="flex items-center gap-3 pt-2 text-sm font-medium text-slate-300">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  |
                </span>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-slate-600">
                  |
                </span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} EduNova Learning Pvt. Ltd. All rights reserved.</p>
            <p>Sector 62, Noida, Uttar Pradesh</p>
          </div>
        </div>
      </footer>

      {/* Policy / Careers Info Dialog */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <h3
                id="footer-modal-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                {MODAL_CONTENT[modal].title}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setModal(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              {MODAL_CONTENT[modal].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
