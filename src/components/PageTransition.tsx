import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { INSIGHT_ARTICLES } from '../data/schoolData';

interface PageTransitionProps {
  children: (displayLocation: ReturnType<typeof useLocation>) => React.ReactNode;
}

type Location = ReturnType<typeof useLocation>;

const PAGE_TITLES: Record<string, string> = {
  '/': 'Home',
  '/learning': 'Learning',
  '/health': 'Health',
  '/activities': 'Activities',
  '/safety': 'Safety',
  '/heritage': 'Heritage',
  '/about': 'Our story',
  '/leadership': 'Faculty & leadership',
  '/people': 'Faculty & leadership',
  '/partners': 'Partners',
  '/resources': 'Resources',
  '/insights': 'Insights',
  '/impact': 'Impact',
  '/admissions': 'Admissions',
  '/contact': 'Contact',
  '/hall-of-fame': 'Hall of Fame',
  '/students': 'Hall of Fame',
  '/top-students': 'Hall of Fame',
};

const getPageTitle = (location: Location) => {
  const exactTitle = PAGE_TITLES[location.pathname];
  if (exactTitle) return exactTitle;

  if (location.pathname.startsWith('/insights/')) {
    const slug = location.pathname.split('/').pop();
    return INSIGHT_ARTICLES.find((article) => article.slug === slug)?.title ?? 'Insights';
  }

  if (location.pathname.startsWith('/legal/')) {
    const section = location.pathname.split('/').pop();
    if (section === 'terms') return 'Terms';
    if (section === 'cookies') return 'Cookies';
    return 'Privacy';
  }

  return 'Home';
};

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transition, setTransition] = useState<{ location: Location; title: string } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const transitionLayerRef = useRef<HTMLDivElement | null>(null);
  const transitionTitleRef = useRef<HTMLHeadingElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isFirstRender = useRef(true);
  const transitionCharacters = useMemo(
    () => Array.from(transition?.title ?? ''),
    [transition?.title]
  );

  useGSAP(
    () => {
      const main = containerRef.current?.querySelector('main');
      if (!main || prefersReducedMotion) return;

      const sections = main.querySelectorAll<HTMLElement>(
        ':scope > section:not(.full-bleed-image)'
      );

      sections.forEach((section) => {
        if (
          section.hasAttribute('data-scroll-reveal-exclude') ||
          section.querySelector('[data-scroll-reveal-exclude], .h-screen')
        ) {
          return;
        }

        gsap.fromTo(
          section,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef, dependencies: [displayLocation.pathname, prefersReducedMotion] }
  );

  useGSAP(
    () => {
      if (!transition) return;

      const layer = transitionLayerRef.current;
      const characters = transitionTitleRef.current?.querySelectorAll<HTMLElement>(
        '.route-transition__slot > span'
      );
      if (!layer) return;

      if (prefersReducedMotion) {
        setDisplayLocation(transition.location);
        window.scrollTo(0, 0);
        ScrollTrigger.getAll().forEach((trigger) => {
          if (!trigger.vars.id?.toString().startsWith('persistent-')) trigger.kill();
        });
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
        setTransition(null);
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(layer, { autoAlpha: 0, yPercent: 100 });
          setTransition(null);
        },
      });

      timeline
        .set(layer, { autoAlpha: 1, yPercent: 100 })
        .to(layer, { yPercent: 0, duration: 0.62, ease: 'power4.inOut' })
        .fromTo(
          characters ?? [],
          { yPercent: 125, rotateX: -85, autoAlpha: 0, filter: 'blur(8px)' },
          {
            yPercent: 0,
            rotateX: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            duration: 0.55,
            stagger: 0.035,
            ease: 'back.out(1.35)',
          },
          '-=0.16'
        )
        .to({}, { duration: 0.18 })
        .call(() => {
          ScrollTrigger.getAll().forEach((trigger) => {
            if (!trigger.vars.id?.toString().startsWith('persistent-')) trigger.kill();
          });
          scrollTo(0, { immediate: true });
          window.scrollTo(0, 0);
          setDisplayLocation(transition.location);
          window.requestAnimationFrame(() => ScrollTrigger.refresh());
        })
        .to(
          characters ?? [],
          {
            yPercent: -125,
            rotateX: 85,
            autoAlpha: 0,
            duration: 0.32,
            stagger: 0.015,
            ease: 'power2.in',
          },
          '+=0.12'
        )
        .to(layer, { yPercent: -100, duration: 0.62, ease: 'power4.inOut' }, '-=0.16');

      return () => timeline.kill();
    },
    { scope: containerRef, dependencies: [transition, prefersReducedMotion, scrollTo] }
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (location.pathname === displayLocation.pathname) {
      setDisplayLocation(location);
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) scrollTo(target, { duration: 0.9, offset: -96 });
      }
      return;
    }

    if (prefersReducedMotion) {
      setDisplayLocation(location);
      window.scrollTo(0, 0);
      ScrollTrigger.getAll().forEach((t) => {
        if (!t.vars.id?.toString().startsWith('persistent-')) t.kill();
      });
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    setTransition({ location, title: getPageTitle(location) });
  }, [location, displayLocation.pathname, prefersReducedMotion, scrollTo]);

  return (
    <div ref={containerRef} className="w-full">
      {children(displayLocation)}
      <div
        ref={transitionLayerRef}
        className="route-transition"
        aria-hidden={!transition}
        aria-live="polite"
      >
        <h2
          ref={transitionTitleRef}
          className="route-transition__title"
          aria-label={transition?.title ?? ''}
        >
          {transitionCharacters.map((character, index) => (
            <span className="route-transition__slot" aria-hidden="true" key={`${character}-${index}`}>
              <span>{character === ' ' ? '\u00a0' : character}</span>
            </span>
          ))}
        </h2>
      </div>
    </div>
  );
};
