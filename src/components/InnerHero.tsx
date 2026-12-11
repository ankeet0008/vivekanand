import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { IMAGE_SRCSETS } from '../data/schoolData';

interface InnerHeroProps {
  sectionLabel: string;
  headlineLines: string[];
  imageSrc: string;
  imageAlt: string;
  subtitle?: string;
}

export const InnerHero: React.FC<InnerHeroProps> = ({
  sectionLabel,
  headlineLines,
  imageSrc,
  imageAlt,
  subtitle,
}) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { refreshScrollTrigger } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const root = scopeRef.current;
      const img = imgRef.current;
      const bar = progressRef.current;
      if (!root) return;

      const lines = root.querySelectorAll('.hero-line-inner');

      if (prefersReducedMotion) {
        gsap.set(lines, { yPercent: 0, opacity: 1 });
        if (img) gsap.set(img, { scale: 1, opacity: 1, yPercent: 0 });
        if (bar) gsap.set(bar, { scaleX: 1 });
        return;
      }

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.15, opacity: 0 },
          { scale: 1.08, opacity: 1, duration: 1.6, ease: 'expo.out' }
        );

        if (!isTouch) {
          gsap.fromTo(
            img,
            { yPercent: 0 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      gsap.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'expo.out',
          delay: 0.12,
        }
      );

      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 6,
            ease: 'none',
            repeat: -1,
          }
        );
      }
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch, imageSrc] }
  );

  return (
    <section
      ref={scopeRef}
      data-scroll-reveal-exclude
      className="inner-hero"
    >
      {!imgFailed ? (
        <img
          ref={imgRef}
          src={imageSrc}
          srcSet={IMAGE_SRCSETS[imageSrc]}
          sizes="100vw"
          alt={imageAlt}
          referrerPolicy="no-referrer"
          fetchPriority="high"
          onLoad={() => refreshScrollTrigger()}
          onError={() => setImgFailed(true)}
          className="inner-hero__image"
        />
      ) : (
        <div className="inner-hero__image inner-hero__image--fallback" />
      )}

      <div className="inner-hero__shade" aria-hidden="true" />

      <div className="inner-hero__content">
        <div className="inner-hero__label">
          <span className="w-2 h-2 bg-lime inline-block" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-white">{sectionLabel}</span>
        </div>

        <div className="inner-hero__bottom">
          <h1 className="inner-hero__title font-display text-display-lg text-white">
            {headlineLines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span className="hero-line-inner block will-change-transform">{line}</span>
              </span>
            ))}
          </h1>
          {subtitle && <p className="inner-hero__subtitle font-body text-body-lg text-white">{subtitle}</p>}
          <div className="inner-hero__progress" aria-hidden="true">
            <div ref={progressRef} />
          </div>
        </div>
      </div>
    </section>
  );
};
