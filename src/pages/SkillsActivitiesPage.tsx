import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const ACTIVITIES = [
  {
    title: 'Make something',
    desc: 'A drawing, a folded page or a model can turn an idea into something you can hold.',
    img: IMAGES.commitmentSkills,
    alt: 'A quiet outdoor area beside the school.',
  },
  {
    title: 'Find a rhythm',
    desc: 'Songs and movement give children another way to listen, remember and work together.',
    img: IMAGES.featuredAnnualDay,
    alt: 'Students taking part in a school gathering.',
  },
  {
    title: 'Play with purpose',
    desc: 'A shared game makes room for movement, patience and taking turns.',
    img: IMAGES.commitmentHealth,
    alt: 'Students spending time together outdoors.',
  },
  {
    title: 'Look closely',
    desc: 'A leaf, a shadow or a question from the classroom can be the start of an investigation.',
    img: IMAGES.skillsGardening,
    alt: 'Students gathered outside their school building.',
  },
];

export const SkillsActivitiesPage: React.FC = () => {
  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Activities"
        headlineLines={['Put an idea', 'to work.']}
        imageSrc={IMAGES.skillsGardening}
        imageAlt="Students gathered outside their school building."
      />

      <section className="pt-section-md lg:pt-section-lg pb-gutter-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8">
            <TwoToneHeading
              sectionLabel="Activities"
              line1="Make a mark."
              line2="Find out why."
              as="h2"
              size="display-lg"
            />
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="font-body text-body-lg text-body-grey">
              Learning can happen through making, movement, play and close attention to the world around us.
            </p>
          </div>
        </div>
      </section>

      {/* Activity Cards Grid */}
      <section id="activities" className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="Activities"
              line1="A different way"
              line2="to learn."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ACTIVITIES.map((act) => (
              <article
                key={act.title}
                className="border border-divider rounded-sm overflow-hidden flex flex-col bg-light-surface group"
              >
                <RevealImage src={act.img} alt={act.alt} className="w-full h-56" />
                <div className="p-gutter-lg flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-light-on-surface">{act.title}</h3>
                  <p className="font-body text-body-md text-body-grey">{act.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to take an idea further */}
      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5">
            <TwoToneHeading
              sectionLabel="Try another way"
              line1="Make room"
              line2="for curiosity."
            />
          </div>
          <div className="lg:col-span-7 divide-y divide-divider border-t border-b border-divider">
            {[
              ['Notice', 'What changed when the light moved across the room?'],
              ['Make', 'Can a quick sketch help explain the idea?'],
              ['Share', 'What did a classmate notice that you missed?'],
            ].map(([label, prompt]) => (
              <div key={label} className="py-gutter-lg grid grid-cols-12 gap-gutter-md">
                <span className="col-span-3 font-mono text-mono-sm text-navy">{label}</span>
                <p className="col-span-9 font-body text-body-lg text-body-grey">{prompt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop flex flex-wrap items-center justify-between gap-6">
          <TwoToneHeading line1="Bring a question." line2="Let’s talk." />
          <Button to="/admissions" variant="primary">
            Ask about admission
          </Button>
        </div>
      </section>
    </main>
  );
};
