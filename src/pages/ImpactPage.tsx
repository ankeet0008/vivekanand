import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const IMPACT_BANNERS = [
  {
    kicker: '(01) · Learning',
    img: IMAGES.impactBannerLearning,
    alt: 'Students gathered for a school assembly.',
    caption: 'A new word, a worked example and a question that opens another door.',
  },
  {
    kicker: '(02) · Wellbeing',
    img: IMAGES.healthMiddayMeal,
    alt: 'Children taking part in a school community event.',
    caption: 'Care begins with the everyday things that help children feel ready to learn.',
  },
  {
    kicker: '(03) · Safety',
    img: IMAGES.safetyEvacuationDrill,
    alt: 'Students gathered for a school assembly.',
    caption: 'Clear routines help children and families know what to do next.',
  },
];

export const ImpactPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Impact"
        headlineLines={['A school day,', 'in small moments.']}
        imageSrc={IMAGES.impactBannerLearning}
        imageAlt="Students gathered for a school assembly."
        subtitle="A new word, a worked example and a question that opens another door."
      />

      <section className="py-section-md lg:py-section-lg flex flex-col gap-gutter-xl max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        {IMPACT_BANNERS.map((item) => (
          <div
            key={item.kicker}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center border border-divider rounded-sm p-gutter-lg bg-light-surface"
          >
            <div className="lg:col-span-6">
              <RevealImage
                src={item.img}
                alt={item.alt}
                speed={1.04}
                className="w-full h-[240px] lg:h-[300px] rounded-sm"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-navy">{item.kicker}</span>
              <p className="font-headline text-headline-md text-light-on-surface">{item.caption}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="py-section-md lg:py-section-lg border-t border-divider bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <div>
            <TwoToneHeading
              sectionLabel="In class"
              line1="Read a school"
              line2="day in detail."
            />
          </div>
          <Button to="/insights" variant="primary">
            Read a story
          </Button>
        </div>
      </section>
    </main>
  );
};
