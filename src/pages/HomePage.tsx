import React from 'react';
import { IMAGES } from '../data/schoolData';
import { CommitmentsList, CommitmentItem } from '../components/CommitmentsList';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { PhotoStrip } from '../components/PhotoStrip';
import { ScrollFillText } from '../components/ScrollFillText';
import { StackedPanels } from '../components/StackedPanels';
import { Button } from '../components/Button';
import { FullBleedImage } from '../components/LayoutPrimitives';
import { TwoToneHeading } from '../components/TwoToneHeading';

const COMMITMENTS: CommitmentItem[] = [
  {
    title: 'Learning',
    description: 'Read a line, work through a sum and make room for the next question.',
    img: IMAGES.commitmentLearning,
    alt: 'Students sitting together during a school gathering.',
    to: '/learning',
  },
  {
    title: 'Care',
    description: 'A warm welcome and a steady routine help children settle into the day.',
    img: IMAGES.commitmentHealth,
    alt: 'Students gathered together at school.',
    to: '/health',
  },
  {
    title: 'Activities',
    description: 'Make, move and learn alongside classmates.',
    img: IMAGES.commitmentSkills,
    alt: 'Students taking part in an outdoor school activity.',
    to: '/activities',
  },
];

export const HomePage: React.FC = () => (
  <main>
    <FullBleedImage
      src={IMAGES.contemplativeMonkCourtyard}
      alt="A contemplative monk in a sunlit courtyard"
      caption="Ask why."
      to="/admissions"
      actionLabel="Ask about admission"
      className="home-hero"
    />

    <section className="pt-section-md lg:pt-section-lg pb-gutter-xl border-b border-divider">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-7">
          <TwoToneHeading
            sectionLabel="A school day"
            line1="The morning bell."
            line2="A room full of questions."
            as="h2"
            size="display-lg"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-gutter-md pb-2">
          <p className="font-body text-body-lg text-body-grey text-pretty">
            Bags by the door. Chalk on the board. The day begins with familiar sounds and a chance to learn something new.
          </p>
          <p className="font-body text-body-md text-body-grey text-pretty">
            At Vivekananda ShikyaKendra in Kuruda, lessons are part of a larger rhythm: listen, try, take a break, then begin again.
          </p>
          <Button to="/about" variant="secondary">
            Read our story
          </Button>
        </div>
      </div>
    </section>

    <section className="border-b border-divider py-section-md lg:py-section-lg">
      <div className="max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop text-center">
        <ScrollFillText
          text="A word read aloud. A sum tried again. A question carried home."
          className="font-display text-display-md leading-tight"
        />
      </div>
    </section>

    <section className="py-section-md lg:py-section-lg">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop mb-gutter-xl">
        <TwoToneHeading
          sectionLabel="In the classroom"
          line1="First we listen."
          line2="Then we try."
        />
      </div>
      <StackedPanels
        panels={[
          {
            label: 'In the classroom',
            headlineLines: ['First we listen.', 'Then we try.'],
            description: 'A teacher explains. Children compare ideas, work through an example and find their own way into the lesson.',
            imageSrc: IMAGES.learningHeroClassroom,
            imageAlt: 'Students sitting together during a school gathering.',
          },
          {
            label: 'At assembly',
            headlineLines: ['We begin', 'together.'],
            description: 'A shared start brings the school together before the day opens into its separate rooms and lessons.',
            imageSrc: IMAGES.heroSchoolChildren,
            imageAlt: 'Students gathered for a school assembly.',
          },
        ]}
      />
    </section>

    <section className="border-t border-b border-divider pt-section-md lg:pt-section-lg">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <TwoToneHeading
          sectionLabel="Around school"
          line1="Books, slates,"
          line2="and open questions."
        />
      </div>
      <PhotoStrip />
    </section>

    <section className="py-section-md lg:py-section-lg border-b border-divider">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
        <TwoToneHeading
          sectionLabel="What matters"
          line1="Room to learn."
          line2="People to learn with."
        />
        <CommitmentsList items={COMMITMENTS} />
      </div>
    </section>

    <section className="py-section-md lg:py-section-lg bg-light-surface-container-low border-b border-divider">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <FeaturedCarousel />
      </div>
    </section>

    <FullBleedImage
      src={IMAGES.featuredAdmissions}
      alt="Students arriving at the school entrance."
      caption="Come see the classrooms."
      to="/admissions"
      actionLabel="Ask about admission"
      loading="lazy"
      className="home-admissions"
    />
  </main>
);
