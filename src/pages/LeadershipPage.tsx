import React from 'react';
import { IMAGES } from '../data/schoolData';
import { TEACHING_STAFF } from '../data/leadership';
import { InnerHero } from '../components/InnerHero';
import { LeadershipStory } from '../components/LeadershipStory';
import { TwoToneHeading } from '../components/TwoToneHeading';

const TEACHING_PLACEHOLDER_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" fill="none">
      <rect width="300" height="400" fill="#F3F1EC"/>
      <circle cx="150" cy="140" r="42" stroke="#B5BAC2" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M80 310c0-38 31-68 70-68s70 30 70 68" stroke="#B5BAC2" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
    </svg>`
  );

export const LeadershipPage: React.FC = () => (
  <>
    <InnerHero
      sectionLabel="Leadership"
      line1="The people"
      line2="behind the school."
      description="Stewardship, academic direction, and everyday care across our classrooms and campus."
      image={IMAGES.principalPortrait}
      imageAlt="Educators guiding students at Vivekananda ShikyaKendra"
      ctaLabel="Explore our story"
      ctaTo="/our-story"
    />

    <LeadershipStory />

    <section
      id="teaching-staff"
      className="py-section-md lg:py-section-lg bg-light-surface-container-low border-t border-divider"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <TwoToneHeading
          sectionLabel="Faculty"
          line1="Teaching"
          line2="staff."
          as="h2"
          size="headline-lg"
        />

        <div className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {TEACHING_STAFF.map((teacher) => (
            <article
              key={teacher.id}
              className="snap-start shrink-0 w-44 sm:w-48"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[#F3F1EC]">
                <img
                  src={
                    teacher.photo && teacher.photo !== '[Add photo]'
                      ? teacher.photo
                      : TEACHING_PLACEHOLDER_SVG
                  }
                  alt={`${teacher.name} — ${teacher.subject}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-3 font-title text-title-sm text-[#0E1116]">
                {teacher.name}
              </h3>
              <p className="font-label text-label-sm text-[#7B818A] mt-0.5">
                {teacher.subject}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);
