import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { Button } from '../components/Button';

const SAFETY_PILLARS = [
  {
    num: '01',
    title: 'Arrivals and visitors',
    desc: 'On a first visit, ask where families should check in and whom they should meet.',
  },
  {
    num: '02',
    title: 'Weather and travel',
    desc: 'During heavy rain or a cyclone alert, check current school updates before setting out.',
  },
  {
    num: '03',
    title: 'First aid and support',
    desc: 'Ask the school office who families should speak with when a child needs help.',
  },
  {
    num: '04',
    title: 'Getting to school',
    desc: 'If transport is needed, ask about current routes, supervision and arrival arrangements.',
  },
  {
    num: '05',
    title: 'A trusted adult',
    desc: 'Children should know which trusted adult to approach when something feels wrong.',
  },
  {
    num: '06',
    title: 'Clear communication',
    desc: 'Ask which channel the school uses for urgent notices and changes to the school day.',
  },
];

export const SafetyPreparednessPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Safety"
        headlineLines={['Know the plan.', 'Ask for help.']}
        imageSrc={IMAGES.safetyEvacuationDrill}
        imageAlt="Students gathered in the school courtyard."
      />

      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Safety"
              line1="A clear plan"
              line2="helps everyone."
              as="h2"
              size="display-lg"
            />
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey">
              Clear information helps families plan a visit, a journey and a safe start to the school day.
            </p>
          </div>
        </div>
      </section>

      {/* Numbered Steps Layout */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading
              sectionLabel="Family checklist"
              line1="Good questions"
              line2="before you go."
            />
          </div>
          <div className="lg:col-span-8 flex flex-col divide-y divide-divider border-t border-b border-divider">
            {SAFETY_PILLARS.map((pillar) => (
              <div key={pillar.num} className="py-gutter-lg grid grid-cols-12 gap-gutter-md items-start">
                <span className="col-span-2 font-mono text-mono-sm text-navy">{pillar.num}</span>
                <div className="col-span-10">
                  <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-md text-body-grey mt-1">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Need a current" line2="school detail?" />
          <Button to="/contact" variant="primary">
            Visit the contact page
          </Button>
        </div>
      </section>
    </main>
  );
};
