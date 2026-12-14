import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { StatsGrid } from '../components/StatsGrid';
import { ProgrammeList, ProgrammeItem } from '../components/ProgrammeList';
import { Button } from '../components/Button';

const HEALTH_STATS = [
  { value: 'Food', label: 'Energy to learn and play' },
  { value: 'Movement', label: 'Room to stretch and reset' },
  { value: 'Care', label: 'A trusted adult to talk to' },
];

const WELLBEING_PILLARS: ProgrammeItem[] = [
  {
    titleLine1: 'Food and',
    titleLine2: 'Energy',
    subtitle: 'The basics of a good day',
    description:
      'Children learn better when they have the energy to take part. Families can ask the school office about current meal and drinking-water arrangements.',
    details: [
      'Ask what food arrangements are in place',
      'Check how children can access drinking water',
    ],
    thumbSrc: IMAGES.healthMiddayMeal,
    thumbAlt: 'Children taking part in a school community event.',
  },
  {
    titleLine1: 'Care and',
    titleLine2: 'Hygiene',
    subtitle: 'Small habits matter',
    description:
      'Clean hands, a safe place to learn and an adult who listens all help children feel ready for the day.',
    details: [
      'Make time for handwashing',
      'Tell a trusted adult when something feels wrong',
    ],
    thumbSrc: IMAGES.heroSchoolChildren,
    thumbAlt: 'Healthy primary school students',
  },
  {
    titleLine1: 'Movement',
    titleLine2: 'and Rest',
    subtitle: 'Learning uses the whole day',
    description:
      'A short stretch, a game outside or a quiet moment can help children return to a task with fresh attention.',
    details: [
      'Move safely and take turns',
      'Pause when a task feels difficult',
    ],
    thumbSrc: IMAGES.commitmentHealth,
    thumbAlt: 'Children taking part in a school community event.',
  },
];

export const HealthWellbeingPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Wellbeing"
        headlineLines={['Time to eat.', 'Time to move.']}
        imageSrc={IMAGES.commitmentHealth}
        imageAlt="Children gathered outdoors at school."
      />

      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Wellbeing"
              line1="A good school day"
              line2="makes room to move."
              as="h2"
              size="display-lg"
            />
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey text-pretty">
              Food, movement, rest and care shape how a child feels through the school day. Ask the school office about its current arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="The day"
              line1="Meals, movement,"
              line2="and time to reset."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <RevealImage
                src={IMAGES.healthMiddayMeal}
                alt="Children taking part in a school community event."
                speed={0.96}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">01 · A school gathering</span>
            </div>
            <div className="flex flex-col gap-2 md:mt-8">
              <RevealImage
                src={IMAGES.commitmentHealth}
                alt="Children taking part in a school community event."
                speed={1.06}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">02 · Time outdoors</span>
            </div>
            <div className="flex flex-col gap-2">
              <RevealImage
                src={IMAGES.heroSchoolChildren}
                alt="Smiling healthy children"
                speed={0.96}
                className="w-full h-[300px] rounded-sm"
              />
              <span className="font-label text-label-sm uppercase text-navy">03 · Learning together</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section id="health-stats" className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <StatsGrid stats={HEALTH_STATS} columnsClassName="grid-cols-1 md:grid-cols-3" />
        </div>
      </section>

      {/* Programme Blocks */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Wellbeing Pillars"
              line1="Complete care across"
              line2="nutrition, movement & health."
            />
          </div>
          <ProgrammeList items={WELLBEING_PILLARS} />
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">Ask us</span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <TwoToneHeading line1="What happens" line2="at school?" size="display-lg" />
            <p className="font-body text-body-lg text-body-grey max-w-2xl">
              Ask which wellbeing services are currently available at the Kuruda school.
            </p>
            <div>
              <Button to="/contact" variant="primary">
                Send a question
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
