import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { ScrollFillText } from '../components/ScrollFillText';
import { RevealImage } from '../components/RevealImage';
import { ValuesSection } from '../components/ValuesSection';
import { Button } from '../components/Button';

export const OurStoryPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      {/* 1. Inner Hero */}
      <InnerHero
        sectionLabel="Our story"
        headlineLines={[
          'A school in Kuruda.',
          'A place to begin.',
        ]}
        imageSrc={IMAGES.heritageMorningAssembly}
        imageAlt="Students gathered at Vivekananda ShikyaKendra"
        subtitle="In Kuruda, Bahanaga, Balasore, a school day begins with familiar sounds: the assembly bell, a book opening and the first question."
      />

      {/* 2. The Heart Of Our Mission */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">
              What matters here
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <ScrollFillText
              text="The bell rings. Children settle at their desks. A lesson starts with the first question."
              className="quote"
            />
            <div>
              <Button to="/leadership" variant="primary">
                Meet the teachers
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission beside Tall Portrait */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div>
              <span className="font-label text-label-sm uppercase text-navy">Our Vision</span>
              <p className="font-body text-body-lg text-body-grey mt-2">
                Every child should have room to read, think, practise and build confidence one step at a time.
              </p>
            </div>
            <div className="border-t border-divider pt-gutter-lg">
              <span className="font-label text-label-sm uppercase text-navy">Our Mission</span>
              <p className="font-body text-body-lg text-body-grey mt-2">
                Make learning clear, give children time to try, and treat each question with care.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <RevealImage
              src={IMAGES.megaMenuCampus}
              alt="Sunlit school veranda and courtyard"
              speed={1.05}
              className="w-full h-[360px] lg:h-[500px] rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* 4. ValuesSection (Pinned Scrub Timeline on Desktop, Accordion on Mobile) */}
      <ValuesSection />

      {/* 5. What a child should carry forward */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading sectionLabel="The work ahead" line1="Learn something." line2="Carry it forward." />
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {[
              ['A question', 'Leave with a new thing to wonder about.'],
              ['A skill', 'Read a little more clearly, count with more confidence, or explain an idea.'],
              ['A place', 'Know that local words, stories and seasons belong in learning.'],
            ].map(([title, copy]) => (
              <article key={title} className="border-t border-divider pt-gutter-md">
                <h3 className="font-title text-title-lg text-light-on-surface">{title}</h3>
                <p className="font-body text-body-md text-body-grey mt-gutter-sm">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
