import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';

export const LegalPoliciesPage: React.FC = () => {
  const { type } = useParams<{ type?: string }>();

  const activeSection =
    type === 'terms' ? 'terms' : type === 'cookies' ? 'cookies' : 'privacy';

  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Policies"
        headlineLines={['Privacy, terms', 'and cookies.']}
        imageSrc={IMAGES.heritageVivekanandaPortrait}
        imageAlt="A portrait of Swami Vivekananda."
        subtitle="Read how this site handles information and what to know before relying on its content."
      />

      <section className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left Sticky TOC */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 flex flex-col gap-gutter-sm border-l border-divider pl-gutter-md">
              <span className="font-label text-label-sm uppercase text-navy">Contents</span>
              <Link
                to="/legal/privacy"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'privacy'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                1. Privacy Policy
              </Link>
              <Link
                to="/legal/terms"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'terms'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                2. Terms &amp; Conditions
              </Link>
              <Link
                to="/legal/cookies"
                className={`font-body text-body-md transition-colors ${
                  activeSection === 'cookies'
                    ? 'text-navy font-semibold'
                    : 'text-body-grey hover:text-navy'
                }`}
              >
                3. Cookie Policy
              </Link>
            </div>
          </aside>

          {/* Right Text Column */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl max-w-2xl">
            <section
              id="privacy"
              className={`flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'privacy' ? 'border-l-2 border-navy pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                1. Privacy Policy
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                The contact and admissions forms on this site are previews. They do not send or save the details you
                enter; those values remain only in the open page and are cleared when you leave or refresh it. Please
                do not enter sensitive personal information.
              </p>
            </section>
            <section
              id="terms"
              className={`border-t border-divider pt-gutter-lg flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'terms' ? 'border-l-2 border-navy pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                2. Terms &amp; Conditions
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                Site content is general information, not an official notice about current classes, fees, schedules or
                admission availability. Confirm those details directly with the school office before making plans.
              </p>
            </section>
            <section
              id="cookies"
              className={`border-t border-divider pt-gutter-lg flex flex-col gap-3 scroll-mt-28 transition-colors ${
                activeSection === 'cookies' ? 'border-l-2 border-navy pl-4' : ''
              }`}
            >
              <h2 className="font-headline text-headline-md text-light-on-surface">
                3. Cookie Policy
              </h2>
              <p className="font-body text-body-lg text-body-grey">
                This site uses browser storage only to remember your cookie choice. No analytics or marketing services
                are active.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};
