import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { ScrollFillText } from '../components/ScrollFillText';
import { StackedPanels } from '../components/StackedPanels';
import { PhotoStrip } from '../components/PhotoStrip';
import { StatsGrid } from '../components/StatsGrid';
import { RevealImage } from '../components/RevealImage';
import { ProgrammeList, ProgrammeItem } from '../components/ProgrammeList';
import { Button } from '../components/Button';
import { PullQuote } from '../components/EditorialType';

const LEARNING_STATS = [
  { value: 'Read', label: 'Meet a new idea' },
  { value: 'Try', label: 'Work it through' },
  { value: 'Explain', label: 'Share the reasoning' },
];

const PROGRAMMES: ProgrammeItem[] = [
  {
    titleLine1: 'First',
    titleLine2: 'Discoveries',
    subtitle: 'Early learning',
    description:
      'Stories, sounds, shapes and hands-on tasks give young learners room to explore at their own pace.',
    details: [
      'Listen, speak and notice new words',
      'Sort, count and compare',
      'Make, draw and describe',
    ],
    thumbSrc: IMAGES.learningStripPlay,
    thumbAlt: 'Balvatika children playing with wooden blocks',
  },
  {
    titleLine1: 'Building',
    titleLine2: 'Foundations',
    subtitle: 'Reading, writing and number work',
    description:
      'Reading, writing and number work grow through regular practice, clear examples and time to ask questions.',
    details: [
      'Read a passage and talk about it',
      'Try a sum in more than one way',
      'Put a new idea into your own words',
    ],
    thumbSrc: IMAGES.commitmentLearning,
    thumbAlt: 'Students sitting together during a school gathering.',
  },
  {
    titleLine1: 'Growing',
    titleLine2: 'Independence',
    subtitle: 'Ideas, evidence and explanation',
    description:
      'Longer texts and bigger questions invite learners to compare ideas, look for evidence and explain a solution.',
    details: [
      'Notice patterns in the world around us',
      'Plan a small piece of work',
      'Explain what changed and why',
    ],
    thumbSrc: IMAGES.featuredScienceFair,
    thumbAlt: 'Students visiting an aerospace exhibit on a school trip.',
  },
];

export const LearningClassesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      {/* Full-screen opening image */}
      <InnerHero
        sectionLabel="Learning"
        headlineLines={['Read a line. Work a sum.', 'Then ask why.']}
        imageSrc={IMAGES.learningHeroClassroom}
        imageAlt="Students sitting together during a school gathering."
      />

      {/* Intro follows the image */}
      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Learning"
              line1="We learn by"
              line2="asking why."
              as="h2"
              size="display-lg"
            />
          </div>
          <div className="lg:col-span-4 flex flex-col gap-gutter-md pb-2">
            <p className="font-body text-body-lg text-body-grey text-pretty">
              A good lesson leaves room to read, practise, compare ideas and ask the question that comes next.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Word-by-Word Scroll Fill Statement */}
      <section className="border-t border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop text-center">
          <ScrollFillText
            text="A word read aloud. A sum tried again. A question carried home."
            className="font-display text-display-md leading-tight"
          />
        </div>
      </section>

      {/* 4. Stacked Pinned Full-Bleed Photo Panels */}
      <StackedPanels
        panels={[
          {
            label: '01 · The classroom',
            headlineLines: ['Start with the question.', 'Stay for the answer.'],
            description:
              'Read a line, work through an example, then explain the thinking behind it.',
            imageSrc: IMAGES.impactBannerLearning,
            imageAlt: 'Students gathered for a school assembly.',
          },
          {
            label: '02 · The teacher',
            headlineLines: ['A clear explanation.', 'Another try.'],
            description:
              'A clear explanation can turn a difficult first attempt into a useful next step.',
            imageSrc: IMAGES.impactBannerTeachers,
            imageAlt: 'Teacher guiding students with a classroom globe',
          },
        ]}
      />

      {/* 5. Horizontal Scrubbing 8-Photo Strip */}
      <section className="border-b border-divider pt-section-md lg:pt-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <TwoToneHeading
            sectionLabel="In class"
            line1="Books, slates,"
            line2="and open questions."
          />
        </div>
        <PhotoStrip />
      </section>

      {/* 6. 3x2 Animated StatsGrid */}
      <section id="stats" className="border-b border-divider py-section-md lg:py-section-lg bg-light-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-xl">
          <TwoToneHeading
            sectionLabel="A learning rhythm"
            line1="Read. Try."
            line2="Explain."
          />
          <StatsGrid stats={LEARNING_STATS} />
        </div>
      </section>

      {/* 7. Full-Bleed Quote Image */}
      <section className="relative w-full h-[420px] lg:h-[500px] bg-navy overflow-hidden flex items-center">
        <RevealImage
          src={IMAGES.learningQuoteBanner}
          alt="Children taking part in a school community event."
          speed={1.06}
          className="absolute inset-0 w-full h-full opacity-45"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-lime">Swami Vivekananda</span>
          <PullQuote author="Swami Vivekananda">
            Education is the manifestation of the perfection already in man.
          </PullQuote>
        </div>
      </section>

      {/* 8. Interactive ProgrammeList with Floating Cursor Thumbnail */}
      <section className="border-b border-divider py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Classrooms"
              line1="What we teach,"
              line2="day by day."
            />
          </div>
          <ProgrammeList items={PROGRAMMES} />
        </div>
      </section>

      {/* 9. Closing Collaborate CTA */}
      <section id="collaborate" className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-light-on-surface">Visit</span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <TwoToneHeading line1="Come see" line2="the school." size="display-lg" />
            <p className="font-body text-body-lg text-body-grey max-w-2xl text-pretty">
              Ask the school office about a convenient time to visit and see the classrooms.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button to="/admissions" variant="primary">
                Ask about admission
              </Button>
              <Button to="/contact" variant="secondary">
                Send a question
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
