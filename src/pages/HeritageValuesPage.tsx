import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { ScrollFillText } from '../components/ScrollFillText';
import { Button } from '../components/Button';

export const HeritageValuesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Heritage"
        headlineLines={['Odia words.', 'Ideas that stay.']}
        imageSrc={IMAGES.contemplativeMonkCourtyard}
        imageAlt="A contemplative monk in a sunlit courtyard."
        subtitle="Odia language and Swami Vivekananda’s writing give children words to return to and questions to discuss."
      />

      {/* Large Quote Section with Word-by-Word Scroll Fill */}
      <section className="bg-navy text-on-navy py-section-md lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-md">
          <span className="eyebrow text-lime">A quote</span>
          <ScrollFillText
            as="blockquote"
            text="“Arise, awake, and stop not until the goal is reached.”"
            startColor="#636B92"
            endColor="#F4F1EA"
            className="quote text-balance"
          />
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            The words invite a useful question: what can I learn, and what will I do with it?
          </p>
        </div>
      </section>

      {/* School life and learning */}
      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="At school"
            line1="Assembly,"
            line2="songs and stories."
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <div className="lg:col-span-7">
              <RevealImage
                src={IMAGES.heritageMorningAssembly}
                alt="Students gathered in the school courtyard."
                speed={0.96}
                className="w-full h-[320px] lg:h-[400px] rounded-sm"
              />
              <p className="font-title text-title-lg text-light-on-surface mt-3">
                A moment to gather before the day begins.
              </p>
            </div>
            <div className="lg:col-span-5">
              <RevealImage
                src={IMAGES.featuredAnnualDay}
                alt="Students taking part in an outdoor school activity."
                speed={1.06}
                className="w-full h-[320px] lg:h-[400px] rounded-sm"
              />
              <p className="font-title text-title-lg text-light-on-surface mt-3">
                Learning continues beyond the classroom.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Read about" line2="the school’s values." />
          <Button to="/about" variant="primary">
            Read our story
          </Button>
        </div>
      </section>
    </main>
  );
};
