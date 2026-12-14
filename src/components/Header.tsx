import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGE_SRCSETS, IMAGES } from '../data/schoolData';
import { Button } from './Button';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type MenuKey = 'learning' | 'about';

const MENUS: Record<MenuKey, { title: string; image: string; alt: string; links: Array<{ label: string; to: string }> }> = {
  learning: {
    title: 'What we do',
    image: IMAGES.heroSchoolChildren,
    alt: 'Students gathered for a school assembly.',
    links: [
      { label: 'Learning', to: '/learning' },
      { label: 'Hall of Fame', to: '/hall-of-fame' },
      { label: 'Health', to: '/health' },
      { label: 'Activities', to: '/activities' },
      { label: 'Safety', to: '/safety' },
      { label: 'Heritage', to: '/heritage' },
    ],
  },
  about: {
    title: 'About the school',
    image: IMAGES.impactBannerLearning,
    alt: 'Students gathered for a school assembly.',
    links: [
      { label: 'Our story', to: '/about' },
      { label: 'Faculty & leadership', to: '/people' },
      { label: 'Partners', to: '/partners' },
      { label: 'Resources', to: '/resources' },
    ],
  },
};

const NAV_ITEMS = [
  { label: 'Insights', to: '/insights' },
  { label: 'Impact', to: '/impact' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLElement | null>(null);
  const megaTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const mobileTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const items = headerRef.current?.querySelectorAll(
        '.site-brand, .site-nav__trigger, .site-nav__link, .site-header__actions > *'
      );
      if (!items?.length) return;
      gsap.fromTo(
        items,
        { y: -10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.045, ease: 'power3.out' }
      );
    },
    { scope: headerRef, dependencies: [prefersReducedMotion] }
  );

  useGSAP(
    () => {
      const panel = megaMenuRef.current;
      if (!panel) return;
      if (prefersReducedMotion) {
        gsap.set(panel, { height: 'auto', autoAlpha: 1, y: 0 });
        return;
      }

      const image = panel.querySelector('img');
      const links = panel.querySelectorAll('.mega-menu__links > a');
      const timeline = gsap.timeline();
      megaTimelineRef.current = timeline;
      timeline.fromTo(
        panel,
        { height: 0, autoAlpha: 0, y: -12 },
        { height: 'auto', autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }
      );
      if (image) {
        timeline.fromTo(
          image,
          { clipPath: 'inset(0 100% 0 0)', scale: 1.06 },
          { clipPath: 'inset(0 0% 0 0)', scale: 1, duration: 0.75, ease: 'expo.out' },
          0.05
        );
      }
      if (links.length) {
        timeline.fromTo(
          links,
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' },
          0.14
        );
      }
      return () => {
        timeline.kill();
        if (megaTimelineRef.current === timeline) megaTimelineRef.current = null;
      };
    },
    { scope: headerRef, dependencies: [activeMenu, prefersReducedMotion] }
  );

  useGSAP(
    () => {
      const panel = mobileMenuRef.current;
      if (!panel || prefersReducedMotion) return;
      const links = panel.querySelectorAll('a');
      const timeline = gsap.timeline();
      mobileTimelineRef.current = timeline;
      timeline.fromTo(
        panel,
        { height: 0, autoAlpha: 0 },
        { height: 'auto', autoAlpha: 1, duration: 0.35, ease: 'power3.out' }
      );
      timeline.fromTo(
        links,
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.045, ease: 'power3.out' },
        0.08
      );
      return () => {
        timeline.kill();
        if (mobileTimelineRef.current === timeline) mobileTimelineRef.current = null;
      };
    },
    { scope: headerRef, dependencies: [mobileOpen, prefersReducedMotion] }
  );

  const closeMegaMenu = useCallback(() => {
    const panel = megaMenuRef.current;
    if (!panel || prefersReducedMotion) {
      setActiveMenu(null);
      return;
    }
    megaTimelineRef.current?.kill();
    megaTimelineRef.current = null;
    gsap.killTweensOf(panel);
    gsap.killTweensOf(panel.querySelectorAll('*'));
    gsap.to(panel, {
      height: 0,
      autoAlpha: 0,
      y: -8,
      duration: 0.28,
      ease: 'power2.in',
      onComplete: () => setActiveMenu(null),
    });
  }, [prefersReducedMotion]);

  const closeMobileMenu = useCallback(() => {
    const panel = mobileMenuRef.current;
    if (!panel || prefersReducedMotion) {
      setMobileOpen(false);
      return;
    }
    mobileTimelineRef.current?.kill();
    mobileTimelineRef.current = null;
    gsap.to(panel, {
      height: 0,
      autoAlpha: 0,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: () => setMobileOpen(false),
    });
  }, [prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMegaMenu();
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeMegaMenu, closeMobileMenu]);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-brand" aria-label="Vivekananda ShikyaKendra home" onClick={closeMenus}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="2" fill="#0B1440" />
            <path d="M18 7L26 14.5L18 22L10 14.5L18 7Z" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="18" cy="25.5" r="2.5" fill="#FFFFFF" />
          </svg>
          <span className="site-brand__text">
            <span className="site-brand__name">Vivekananda</span>
            <span className="site-brand__sub">ShikyaKendra</span>
            <span className="site-brand__odia" lang="or">ବିବେକାନନ୍ଦ ଶିକ୍ଷା କେନ୍ଦ୍ର</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {(Object.keys(MENUS) as MenuKey[]).map((key) => (
            <button
              type="button"
              className={`site-nav__trigger ${activeMenu === key ? 'is-active' : ''}`}
              key={key}
              onClick={() => {
                if (activeMenu === key) closeMegaMenu();
                else {
                  setMobileOpen(false);
                  setActiveMenu(key);
                }
              }}
              aria-expanded={activeMenu === key}
              aria-haspopup="true"
            >
              {MENUS[key].title} <span aria-hidden="true">⌄</span>
            </button>
          ))}
          {NAV_ITEMS.map((item) => (
            <Link
              className={`site-nav__link ${location.pathname.startsWith(item.to) ? 'is-active' : ''}`}
              to={item.to}
              key={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Button to="/admissions" showArrow>
            Ask about admission
          </Button>
          <button
            type="button"
            className="site-menu-toggle"
            onClick={() => {
              if (mobileOpen) closeMobileMenu();
              else {
                setActiveMenu(null);
                setMobileOpen(true);
              }
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            )}
          </button>
        </div>
      </div>

      {activeMenu && (
        <div ref={megaMenuRef} className="mega-menu" role="region" aria-label={MENUS[activeMenu].title}>
          <div className="container mega-menu__inner">
            <img
              className="mega-menu__image"
              src={MENUS[activeMenu].image}
              srcSet={IMAGE_SRCSETS[MENUS[activeMenu].image]}
              sizes="(max-width: 1024px) 100vw, 33vw"
              alt={MENUS[activeMenu].alt}
              loading="lazy"
              decoding="async"
            />
            <div className="mega-menu__links">
              <span className="eyebrow">{MENUS[activeMenu].title}</span>
              {MENUS[activeMenu].links.map((item) => (
                <Link to={item.to} onClick={closeMenus} key={item.to}>
                  {item.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
            <button type="button" className="mega-menu__close" onClick={closeMegaMenu} aria-label="Close menu">
              ×
            </button>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav ref={mobileMenuRef} className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav__inner">
            {[
              ...MENUS.learning.links.slice(0, 1),
              { label: 'Hall of Fame', to: '/hall-of-fame' },
              ...MENUS.about.links.slice(0, 1),
              { label: 'Faculty & leadership', to: '/people' },
              ...NAV_ITEMS,
            ].map((item) => (
              <Link to={item.to} onClick={closeMenus} key={item.to}>
                {item.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
            <Button to="/admissions" onClick={closeMenus}>Ask about admission</Button>
          </div>
        </nav>
      )}
    </header>
  );
};
