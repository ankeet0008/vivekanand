import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from './SmoothScroll';
import { useIsTouchDevice, usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ValueEntry {
  title: string;
  description: string;
  sanskrit?: string;
}

export const SCHOOL_VALUES: ValueEntry[] = [
  {
    title: 'Fearlessness (Abhaya)',
    sanskrit: 'अभय',
    description: 'Ask the question aloud. Try the unfamiliar task. Begin again.',
  },
  {
    title: 'Curiosity & Enquiry',
    sanskrit: 'जिज्ञासा',
    description: 'Look closely. Ask why. Test an idea with what is at hand.',
  },
  {
    title: 'Integrity & Truth',
    sanskrit: 'सत्य',
    description: 'Speak plainly. Keep a promise. Care for the things everyone uses.',
  },
  {
    title: 'Service (Seva)',
    sanskrit: 'सेवा',
    description: 'Notice what needs doing. Offer a hand.',
  },
  {
    title: 'Self-Reliance',
    sanskrit: 'आत्मनिर्भरता',
    description: 'Do what you can on your own. Ask for help when you need it.',
  },
  {
    title: 'Cultural Roots',
    sanskrit: 'संस्कृति',
    description: 'Odia words, songs and local stories can give a lesson a familiar place to begin.',
  },
  {
    title: 'Joyful Discipline',
    sanskrit: 'अनुशासन',
    description: 'Listen. Take turns. Leave the desk ready for the next lesson.',
  },
  {
    title: 'Community Kinship',
    sanskrit: 'एकता',
    description: 'Open conversations between families and teachers help children find support.',
  },
];

interface ValuesSectionProps {
  values?: ValueEntry[];
}

export const ValuesSection: React.FC<ValuesSectionProps> = ({ values = SCHOOL_VALUES }) => {
  const scopeRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      if (prefersReducedMotion || isTouch || window.innerWidth < 1024) {
        triggerRef.current = null;
        return;
      }

      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: `+=${values.length * 220}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            values.length - 1,
            Math.max(0, Math.floor(self.progress * values.length))
          );
          setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
        },
      });

      triggerRef.current = st;

      return () => {
        st.kill();
        triggerRef.current = null;
      };
    },
    { scope: scopeRef, dependencies: [prefersReducedMotion, isTouch, values.length] }
  );

  const jumpToValue = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (!st) return;
    const targetProgress = (idx + 0.15) / values.length;
    const scrollTarget = st.start + targetProgress * (st.end - st.start);
    scrollTo(scrollTarget, { duration: 0.7 });
  };

  return (
    <section
      ref={scopeRef}
      data-scroll-reveal-exclude
      className="bg-navy text-on-navy min-h-screen flex items-center py-section-lg"
    >
      <div className="max-w-[1440px] w-full mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left "Guided by" */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-gutter-md">
              <span className="w-2 h-2 bg-lime inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-lime">Core Values</span>
            </div>
            <h2 className="font-display text-display-md text-on-navy">Guided by</h2>
            <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-md max-w-xs">
              Principles for the classroom: be curious, speak truthfully, help where you can and try again.
            </p>
            <div className="mt-gutter-lg font-mono text-mono-sm text-lime tabular-nums">
              0{activeIndex + 1} / 0{values.length}
            </div>
          </div>

          {/* Right List of 8 Values */}
          <div className="lg:col-span-8 flex flex-col border-t border-dark-outline-variant">
            {values.map((val, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={val.title}
                  type="button"
                  onClick={() => jumpToValue(idx)}
                  aria-expanded={isActive}
                  className="text-left border-b border-dark-outline-variant py-4 lg:py-5 transition-all duration-300 cursor-pointer group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                    <div className="md:col-span-6 flex items-baseline gap-4">
                      <span
                        className={`font-mono text-mono-sm transition-colors ${
                          isActive ? 'text-lime' : 'text-dark-on-surface-variant/50'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`transition-all duration-300 ${
                          isActive
                            ? 'h2 text-on-navy'
                            : 'h3 text-dark-on-surface-variant/75 group-hover:text-on-navy'
                        }`}
                      >
                        {val.title}
                      </h3>
                    </div>

                    <div className="md:col-span-6">
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isActive ? 'max-h-40 opacity-100 mt-1 md:mt-0' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="font-body text-body-md text-dark-on-surface-variant">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
