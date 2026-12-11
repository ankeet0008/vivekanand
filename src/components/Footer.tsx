import React from 'react';
import { Link } from 'react-router-dom';
import { SCHOOL_INFO } from '../data/schoolData';
import { useSmoothScroll } from './SmoothScroll';

const FOOTER_GROUPS = [
  {
    label: 'School',
    links: [
      ['Our story', '/about'],
      ['Learning', '/learning'],
      ['Hall of Fame', '/hall-of-fame'],
      ['Heritage', '/heritage'],
      ['Faculty & leadership', '/people'],
    ],
  },
  {
    label: 'Explore',
    links: [
      ['Activities', '/activities'],
      ['Insights', '/insights'],
      ['Resources', '/resources'],
      ['Impact', '/impact'],
    ],
  },
  {
    label: 'Visit',
    links: [
      ['Admissions', '/admissions'],
      ['Contact', '/contact'],
      ['Privacy', '/legal/privacy'],
      ['Terms', '/legal/terms'],
    ],
  },
];

export const Footer: React.FC = () => {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link to="/" className="site-brand site-brand--footer">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="2" fill="#FFFFFF" />
                <path d="M18 7L26 14.5L18 22L10 14.5L18 7Z" stroke="#0B1440" strokeWidth="2" />
                <circle cx="18" cy="25.5" r="2.5" fill="#0B1440" />
              </svg>
              <span className="site-brand__text">
                <span className="site-brand__name">Vivekananda</span>
                <span className="site-brand__sub">ShikyaKendra</span>
                <span className="site-brand__odia" lang="or">ବିବେକାନନ୍ଦ ଶିକ୍ଷା କେନ୍ଦ୍ର</span>
              </span>
            </Link>
            <p className="small">A school in Kuruda, Bahanaga, Balasore.</p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav className="site-footer__group" aria-label={group.label} key={group.label}>
              <span className="eyebrow">{group.label}</span>
              {group.links.map(([label, to]) => (
                <Link to={to} key={to}>{label}</Link>
              ))}
            </nav>
          ))}

          <div className="site-footer__contact">
            <span className="eyebrow">Find us</span>
            <address>
              {SCHOOL_INFO.addressLines.map((line) => <span key={line}>{line}</span>)}
            </address>
            <span className="small">Visit the office for current phone and email details.</span>
          </div>

          <div className="site-footer__newsletter">
            <span className="eyebrow">Questions</span>
            <p className="small">Ask about classes, a visit or the school day.</p>
            <Link to="/contact" className="button button--primary button-text">
              Contact the school <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span className="small">© {new Date().getFullYear()} Vivekananda ShikyaKendra</span>
          <Link className="small" to="/legal/cookies">Cookie policy</Link>
          <a className="small" href="#top" onClick={(event) => {
            event.preventDefault();
            scrollTo(0, { duration: 0.8 });
          }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
