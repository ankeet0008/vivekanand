import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LEADERSHIP_MEMBERS, LeadershipMember } from '../data/leadership';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface LeadershipStoryProps {
  members?: LeadershipMember[];
  group?: 'management' | 'teachers';
  onUnpinAction?: () => void;
}

const PORTRAIT_PLACEHOLDER_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" fill="none">
      <rect width="400" height="500" fill="#F3F1EC"/>
      <circle cx="200" cy="175" r="56" stroke="#B5BAC2" stroke-width="2" stroke-dasharray="6 6"/>
      <path d="M105 390c0-52 42-92 95-92s95 40 95 92" stroke="#B5BAC2" stroke-width="2" stroke-dasharray="6 6" stroke-linecap="round"/>
      <text x="200" y="445" text-anchor="middle" fill="#7B818A" font-family="sans-serif" font-size="14" letter-spacing="2">PORTRAIT PLACEHOLDER</text>
    </svg>`
  );

function splitName(fullName: string): [string, string] {
  const trimmed = fullName.trim();
  const spaceIdx = trimmed.indexOf(' ');
  if (spaceIdx === -1) return [trimmed, ''];
  return [trimmed.slice(0, spaceIdx), trimmed.slice(spaceIdx + 1)];
}

function getPhotoSrc(photo: string): string {
  if (!photo || photo === '[Add photo]') return PORTRAIT_PLACEHOLDER_SVG;
  return photo;
}

export const LeadershipStory: React.FC<LeadershipStoryProps> = ({
  members = LEADERSHIP_MEMBERS,
  group,
  onUnpinAction,
}) => {
  const items = useMemo(
    () => (group ? members.filter((m) => m.group === group) : members),
    [members, group]
  );

  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(motionMq.matches);
    };
    update();
    mobileMq.addEventListener('change', update);
    motionMq.addEventListener('change', update);
    return () => {
      mobileMq.removeEventListener('change', update);
      motionMq.removeEventListener('change', update);
    };
  }, []);

  // Preload and decode all photos before initializing ScrollTrigger
  useEffect(() => {
    let cancelled = false;
    const preload = async () => {
      await Promise.all(
        items.map(async (item) => {
          const src = getPhotoSrc(item.photo);
          const img = new Image();
          img.src = src;
          try {
            if (typeof img.decode === 'function') {
              await img.decode();
            }
          } catch {
            // Ignore decode errors for placeholders
          }
        })
      );
      if (!cancelled) {
        setImagesReady(true);
        ScrollTrigger.refresh();
      }
    };
    preload();
    return () => {
      cancelled = true;
    };
  }, [items]);

  const scrollToMember = (index: number) => {
    const st = triggerRef.current;
    if (!st || items.length <= 1) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const progress = clamped / (items.length - 1);
    const targetY = st.start + progress * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  useGSAP(
    () => {
      if (!imagesReady || isMobile || reducedMotion || items.length === 0) return;
      const section = sectionRef.current;
      if (!section) return;

      const photoLayers = gsap.utils.toArray<HTMLElement>('.lead-photo-layer', section);
      const photoImgs = gsap.utils.toArray<HTMLElement>('.lead-photo-img', section);
      const textBlocks = gsap.utils.toArray<HTMLElement>('.lead-text-block', section);
      const railFill = section.querySelector<HTMLElement>('.lead-rail-fill');
      const scrollHint = section.querySelector<HTMLElement>('.lead-scroll-hint');

      // Initial state
      photoLayers.forEach((layer, idx) => {
        gsap.set(layer, {
          clipPath: idx === 0 ? 'inset(100% 0 0 0)' : 'inset(100% 0 0 0)',
          zIndex: idx + 1,
          willChange: 'clip-path, transform',
        });
      });
      photoImgs.forEach((img) => {
        gsap.set(img, { scale: 1.2, yPercent: 6, filter: 'brightness(1)', willChange: 'transform' });
      });
      textBlocks.forEach((block, idx) => {
        const lines = block.querySelectorAll('.lead-line');
        gsap.set(lines, { yPercent: idx === 0 ? 110 : 110, opacity: idx === 0 ? 0 : 0 });
      });

      const n = items.length;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: true,
          start: 'top top',
          end: () => `+=${n * window.innerHeight}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap:
            n > 1
              ? {
                  snapTo: 1 / (n - 1),
                  duration: { min: 0.3, max: 0.7 },
                  ease: 'power2.inOut',
                }
              : undefined,
          onUpdate: (self) => {
            const idx = Math.min(n - 1, Math.max(0, Math.round(self.progress * (n - 1))));
            setActiveIndex(idx);
            if (railFill) {
              gsap.set(railFill, { scaleY: self.progress, transformOrigin: 'top center' });
            }
            if (scrollHint) {
              gsap.to(scrollHint, {
                opacity: self.progress > 0.05 ? 0 : 1,
                duration: 0.25,
                overwrite: true,
              });
            }
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      // First entrance (0.2s delay after pin starts)
      if (photoLayers[0] && photoImgs[0]) {
        tl.to(
          photoLayers[0],
          { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: 'power3.inOut' },
          0.2
        );
        tl.to(
          photoImgs[0],
          { scale: 1, yPercent: 0, duration: 0.6, ease: 'power3.inOut' },
          0.2
        );
      }
      if (textBlocks[0]) {
        const firstLines = textBlocks[0].querySelectorAll('.lead-line');
        tl.to(
          firstLines,
          { yPercent: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: 'power3.out' },
          0.25
        );
      }

      // Transitions from i to i+1
      for (let i = 0; i < n - 1; i++) {
        const stepStart = i + 1;
        const currBlock = textBlocks[i];
        const nextBlock = textBlocks[i + 1];
        const currImg = photoImgs[i];
        const nextLayer = photoLayers[i + 1];
        const nextImg = photoImgs[i + 1];

        // Photo wipe & scale
        if (nextLayer && nextImg) {
          tl.to(
            nextLayer,
            { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power3.inOut' },
            stepStart
          );
          tl.to(
            nextImg,
            { scale: 1, yPercent: 0, duration: 1, ease: 'power3.inOut' },
            stepStart
          );
        }
        if (currImg) {
          tl.to(
            currImg,
            { scale: 0.94, filter: 'brightness(0.7)', duration: 1, ease: 'power3.inOut' },
            stepStart
          );
        }

        // Text out (first 40% of step)
        if (currBlock) {
          const outLines = currBlock.querySelectorAll('.lead-line');
          tl.to(
            outLines,
            { yPercent: -110, opacity: 0, stagger: 0.05, duration: 0.4, ease: 'power2.in' },
            stepStart
          );
        }

        // Text in (last 60% of step)
        if (nextBlock) {
          const inLines = nextBlock.querySelectorAll('.lead-line');
          tl.fromTo(
            inLines,
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: 'power3.out' },
            stepStart + 0.35
          );
        }
      }

      // Hold 0.5 viewport after last member before unpinning
      tl.to({}, { duration: 0.5 });

      return () => {
        triggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [imagesReady, isMobile, reducedMotion, items] }
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      scrollToMember(activeIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      scrollToMember(activeIndex - 1);
    }
  };

  // Reduced motion: simple vertical list
  if (reducedMotion) {
    return (
      <section
        aria-label="Leadership"
        className="bg-white py-section-md px-page-margin-mobile lg:px-page-margin-desktop"
      >
        <div className="max-w-[1440px] mx-auto space-y-16">
          {items.map((member, idx) => {
            const [first, last] = splitName(member.name);
            return (
              <article
                key={member.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-divider pb-12"
              >
                <div className="md:col-span-5">
                  <p className="lead-meta mb-4">
                    {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} ·{' '}
                    {member.role}, since {member.since}
                  </p>
                  <h2 className="lead-name">
                    <span className="block">{first}</span>
                    {last && <span className="block lead-name-second">{last}</span>}
                  </h2>
                  <h3 className="lead-role mt-6">{member.role}</h3>
                  <p className="lead-copy mt-6">{member.quote}</p>
                </div>
                <div className="md:col-span-7">
                  <div className="aspect-[4/5] max-h-[70vh] w-full overflow-hidden rounded-[12px] bg-[#F3F1EC]">
                    <img
                      src={getPhotoSrc(member.photo)}
                      alt={`${member.name} — ${member.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  // Mobile (<= 768px): stacked sticky cards
  if (isMobile) {
    return (
      <section aria-label="Leadership" className="bg-white">
        {items.map((member, idx) => {
          const [first, last] = splitName(member.name);
          const isExpanded = expandedId === member.id;
          return (
            <article key={member.id} className="relative bg-white border-b border-divider">
              <div className="sticky top-0 z-0 aspect-[4/5] w-full bg-[#F3F1EC] overflow-hidden">
                <img
                  src={getPhotoSrc(member.photo)}
                  alt={`${member.name} — ${member.role}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 bg-white px-page-margin-mobile py-10 rounded-t-[12px] -mt-4 shadow-sm">
                <p className="lead-meta mb-4">
                  {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} ·{' '}
                  {member.role}, since {member.since}
                </p>
                <h2 className="lead-name">
                  <span className="block">{first}</span>
                  {last && <span className="block lead-name-second">{last}</span>}
                </h2>
                <h3 className="lead-role mt-6">{member.role}</h3>
                <p className="lead-copy mt-6">{isExpanded ? member.bio : member.quote}</p>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : member.id)}
                  className="lead-meta mt-10 inline-block underline underline-offset-4 cursor-pointer"
                >
                  {isExpanded ? 'Show quote' : 'Read full message'}
                </button>
              </div>
            </article>
          );
        })}
      </section>
    );
  }

  // Desktop (1440px): pinned 100vh section
  return (
    <>
      <section
        ref={sectionRef}
        role="region"
        aria-label="Leadership"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative h-screen w-full bg-white overflow-hidden focus:outline-none"
      >
        {/* Far-left vertical progress rail + counter + dots */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4">
          <div className="lead-meta tabular-nums" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </div>
          <div className="relative w-[2px] h-32 bg-[#E5E7EB] rounded-full overflow-hidden">
            <div className="lead-rail-fill absolute inset-0 bg-[#0E1116] scale-y-0" />
          </div>
          <div className="flex flex-col gap-2">
            {items.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => scrollToMember(idx)}
                aria-label={`Jump to ${m.role}`}
                className={`rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-2.5 h-2.5 bg-[#0E1116]'
                    : 'w-1.5 h-1.5 bg-[#B5BAC2] hover:bg-[#7B818A]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 12-column grid */}
        <div className="max-w-[1440px] h-full mx-auto px-page-margin-desktop grid grid-cols-12 gap-gutter-lg items-center">
          {/* LEFT (columns 1-5): vertically centred text stack */}
          <div className="col-span-5 relative h-full flex items-center pl-8">
            {items.map((member, idx) => {
              const [first, last] = splitName(member.name);
              const isActive = idx === activeIndex;
              const isExpanded = expandedId === member.id;
              return (
                <article
                  key={member.id}
                  aria-hidden={!isActive}
                  className={`lead-text-block absolute inset-x-0 pl-8 ${
                    isActive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  {/* Level 3: Eyebrow */}
                  <div className="overflow-hidden">
                    <p className="lead-line lead-meta">
                      {member.role}, since {member.since}
                    </p>
                  </div>

                  {/* Level 1: Name */}
                  <h2
                    className="lead-name mt-4"
                    aria-live={isActive ? 'polite' : 'off'}
                  >
                    <span className="block overflow-hidden">
                      <span className="lead-line block">{first}</span>
                    </span>
                    {last && (
                      <span className="block overflow-hidden">
                        <span className="lead-line block lead-name-second">{last}</span>
                      </span>
                    )}
                  </h2>

                  {/* Level 2: Role + Quote/Bio */}
                  <div className="overflow-hidden mt-6">
                    <h3 className="lead-line lead-role">{member.role}</h3>
                  </div>
                  <div className="overflow-hidden mt-6">
                    <p className="lead-line lead-copy">
                      {isExpanded ? member.bio : member.quote}
                    </p>
                  </div>

                  {/* Level 3: Bottom link */}
                  <div className="overflow-hidden mt-10">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : member.id)}
                      className="lead-line lead-meta underline underline-offset-4 hover:text-[#0E1116] transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Show quote' : 'Read full message'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT (columns 6-12): large 4:5 portrait photo */}
          <div className="col-span-7 flex justify-end items-center h-full py-12">
            <div className="relative w-full max-w-[680px] h-[calc(100vh-96px)] aspect-[4/5] rounded-[12px] overflow-hidden bg-[#F3F1EC]">
              {items.map((member) => (
                <div
                  key={member.id}
                  className="lead-photo-layer absolute inset-0 w-full h-full overflow-hidden bg-[#F3F1EC]"
                >
                  <img
                    src={getPhotoSrc(member.photo)}
                    alt={`${member.name} — ${member.role}`}
                    className="lead-photo-img w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle bottom-left scroll hint */}
        <div className="lead-scroll-hint absolute bottom-6 left-14 z-30 flex items-center gap-2 lead-meta pointer-events-none">
          <span>Scroll</span>
          <span aria-hidden="true">↓</span>
        </div>
      </section>

      {/* Gentle "Meet the team" button below after unpin */}
      <div className="bg-white py-10 text-center border-b border-divider">
        <a
          href="#teaching-staff"
          onClick={(e) => {
            if (onUnpinAction) {
              e.preventDefault();
              onUnpinAction();
            }
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-divider font-label text-label-md text-[#0E1116] hover:border-[#0E1116] transition-colors"
        >
          <span>Meet the team</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </>
  );
};
