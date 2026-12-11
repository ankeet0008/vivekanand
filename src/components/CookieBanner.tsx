import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const CookieBanner: React.FC = () => {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const scopeRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const settingsPanelRef = useRef<HTMLDivElement | null>(null);
  const closingRef = useRef(false);

  // Show after 1.2s if consent not yet saved
  useEffect(() => {
    try {
      if (localStorage.getItem('vsk_cookie_consent')) return;
    } catch {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  // Lock Lenis scroll while overlay is visible
  useEffect(() => {
    if (visible) {
      lockScroll('cookie-banner');
    } else {
      unlockScroll('cookie-banner');
    }
    return () => unlockScroll('cookie-banner');
  }, [visible, lockScroll, unlockScroll]);

  // Card slide up + 50% black overlay fade in
  useGSAP(
    () => {
      if (!visible || !cardRef.current || !overlayRef.current) return;

      if (prefersReducedMotion) {
        gsap.set(overlayRef.current, { opacity: 1 });
        gsap.set(cardRef.current, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
      gsap.fromTo(
        cardRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    },
    { scope: scopeRef, dependencies: [visible, prefersReducedMotion] }
  );

  // Height tween for the cookie details panel.
  useGSAP(
    () => {
      const panel = settingsPanelRef.current;
      if (!panel) return;

      if (prefersReducedMotion) {
        gsap.set(panel, {
          height: settingsOpen ? 'auto' : 0,
          opacity: settingsOpen ? 1 : 0,
        });
        return;
      }

      if (settingsOpen) {
        gsap.to(panel, {
          height: 'auto',
          opacity: 1,
          duration: 0.45,
          ease: 'power3.inOut',
        });
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: 'power3.inOut',
        });
      }
    },
    { scope: scopeRef, dependencies: [settingsOpen, prefersReducedMotion] }
  );

  const dismissWithChoice = (choice: string) => {
    if (closingRef.current) return;
    closingRef.current = true;

    try {
      localStorage.setItem('vsk_cookie_consent', choice);
    } catch {
      // ignore storage errors
    }

    if (prefersReducedMotion || !cardRef.current || !overlayRef.current) {
      setVisible(false);
      closingRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        closingRef.current = false;
      },
    });

    tl.to(cardRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.4,
      ease: 'power3.in',
    }).to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      },
      '-=0.2'
    );
  };

  if (!visible) return null;

  return (
    <div ref={scopeRef} className="fixed inset-0 z-50 pointer-events-auto">
      {/* 50% Black Overlay */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="fixed inset-0 bg-black/50"
      />

      {/* Bottom-Left White Card */}
      <div
        ref={cardRef}
        id="cookie-banner"
        role="dialog"
        aria-modal="true"
        aria-label="Cookie consent"
        className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-10 bg-light-surface border border-divider rounded-sm p-gutter-lg w-auto sm:w-[400px]"
      >
        <p className="font-body text-body-md text-body-grey mb-gutter-md">
          This site stores your cookie choice in this browser. No analytics or marketing tools are active.{' '}
          <Link to="/legal/cookies" className="underline text-navy font-medium">
            View Cookie Policy.
          </Link>
        </p>

        {/* Expandable cookie details panel */}
        <div
          ref={settingsPanelRef}
          style={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="border-t border-b border-divider py-gutter-md mb-gutter-md">
            <p className="font-body text-body-md text-body-grey">
              Only essential browser storage is used to remember this choice. The site does not load analytics or
              marketing services.
            </p>

            <button
              type="button"
              onClick={() => dismissWithChoice('essential-only')}
              className="self-end px-3 py-1.5 border border-navy text-navy hover:bg-navy hover:text-on-navy rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer"
            >
              Save choice
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            aria-expanded={settingsOpen}
            className="px-3 py-2 border border-divider rounded-sm font-label text-label-md text-light-on-surface hover:border-navy transition-colors cursor-pointer whitespace-nowrap"
          >
            {settingsOpen ? 'Hide Settings' : 'Settings'}
          </button>
          <button
            type="button"
            onClick={() => dismissWithChoice('essential-only')}
            className="inline-flex items-center gap-gutter-xs px-4 py-2 bg-lime text-on-lime hover:bg-sky-blue rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <span aria-hidden="true">→</span>
            <span>Continue</span>
          </button>
        </div>
      </div>
    </div>
  );
};
