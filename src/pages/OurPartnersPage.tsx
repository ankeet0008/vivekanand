import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const COMMUNITY_ROLES = [
  {
    title: 'Families',
    copy: 'A conversation about a child’s day helps home and school understand what is going well and where support is needed.',
  },
  {
    title: 'Teachers',
    copy: 'Teachers bring lessons to life, notice how children learn and make space for the next question.',
  },
  {
    title: 'The neighbourhood',
    copy: 'Local language, weather, stories and everyday knowledge give learning a place to begin.',
  },
];

export const OurPartnersPage: React.FC = () => (
  <main className="min-h-screen">
    <InnerHero
      sectionLabel="Community"
      headlineLines={['A school is', 'part of a place.']}
      imageSrc={IMAGES.heritageMorningAssembly}
      imageAlt="Students gathered for a school morning."
      subtitle="Learning grows through conversation: between a child, a teacher, a family and the world just outside the classroom."
    />

    <section className="py-section-md lg:py-section-lg border-b border-divider">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <RevealImage
            src={IMAGES.parentPortrait}
            alt="Students spending time together at school."
            className="w-full aspect-[4/5] rounded-sm"
          />
        </div>
        <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-gutter-md">
          <TwoToneHeading
            sectionLabel="Shared work"
            line1="A child does"
            line2="not learn alone."
            as="h2"
            size="display-lg"
          />
          <p className="font-body text-body-lg text-body-grey">
            A school community is made in ordinary moments: someone listens, a question gets answered, and a child
            returns to the next lesson ready to try.
          </p>
        </div>
      </div>
    </section>

    <section className="py-section-md lg:py-section-lg bg-light-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
        <div className="mb-gutter-xl">
          <TwoToneHeading
            sectionLabel="People around a child"
            line1="Many ways"
            line2="to take part."
            as="h2"
            size="display-lg"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {COMMUNITY_ROLES.map((role, index) => (
            <article key={role.title} className="border-t border-divider pt-gutter-md">
              <span className="font-mono text-mono-sm text-navy">0{index + 1}</span>
              <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-md">{role.title}</h3>
              <p className="font-body text-body-md text-body-grey mt-gutter-sm">{role.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-section-md lg:py-section-lg">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7">
          <RevealImage
            src={IMAGES.megaMenuCampus}
            alt="The school courtyard and veranda."
            className="w-full aspect-[3/2] rounded-sm"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-navy">A conversation</span>
          <h2 className="font-display text-display-md text-light-on-surface">Start with a question.</h2>
          <p className="font-body text-body-lg text-body-grey">
            Families and community members can visit the school office in Kuruda to ask about the school day and ways
            to get involved.
          </p>
          <Button to="/contact" variant="primary">
            Find the school
          </Button>
        </div>
      </div>
    </section>
  </main>
);
