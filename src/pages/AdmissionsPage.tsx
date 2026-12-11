import React, { useState } from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { Accordion, AccordionItem } from '../components/Accordion';
import { Button } from '../components/Button';

const FAQS: AccordionItem[] = [
  {
    question: 'Which classes can I ask about?',
    answer:
      'Ask the school office which classes are currently accepting enquiries and what information is useful for your child’s year of study.',
  },
  {
    question: 'Is transport available?',
    answer:
      'If your family needs transport, ask the office about current routes, availability and supervision before making plans.',
  },
  {
    question: 'Where can I find fee details?',
    answer:
      'Request the current fee information directly from the school office so you receive the approved and up-to-date details.',
  },
  {
    question: 'When can we visit?',
    answer:
      'Visit the school office in Kuruda to ask about a suitable time and the next steps for your family.',
  },
];

export const AdmissionsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    parentName: '',
    childName: '',
    classApplying: 'Early learning',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Admissions"
        headlineLines={['Ask a question.', 'Come and see.']}
        imageSrc={IMAGES.featuredAdmissions}
        imageAlt="The school grounds in natural light."
        subtitle="A visit is a good way to get a feel for the classrooms, meet the school team and ask what your child needs next."
      />

      <section className="py-section-md lg:py-section-lg border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
          <div className="mb-gutter-xl">
            <TwoToneHeading
              sectionLabel="A first visit"
              line1="One clear step"
              line2="at a time."
              as="h2"
              size="display-lg"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              ['Ask', 'Tell the office what you would like to know.'],
              ['Visit', 'See the school and ask about the school day.'],
              ['Talk', 'Share the class or learning questions on your mind.'],
              ['Plan', 'The office can explain the current next steps.'],
            ].map(([title, copy], index) => (
              <article key={title} className="border-t border-divider pt-gutter-md">
                <span className="font-mono text-mono-sm text-navy">0{index + 1}</span>
                <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-md">{title}</h3>
                <p className="font-body text-body-md text-body-grey mt-gutter-sm">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section-md lg:py-section-lg bg-light-surface-container-low border-b border-divider">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <TwoToneHeading
              sectionLabel="Before you visit"
              line1="Bring your"
              line2="questions."
              as="h2"
              size="display-lg"
            />
            <p className="font-body text-body-lg text-body-grey">
              Ask which classes have openings, what documents are needed, how fees are arranged and when the school
              office can meet you. Current details are best confirmed in person.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Accordion items={FAQS} />
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="py-section-md lg:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading
              sectionLabel="Enquiry preview"
              line1="What would"
              line2="you like to ask?"
              as="h2"
              size="headline-lg"
            />
            <p className="font-body text-body-md text-body-grey mt-gutter-md">
              This sample form does not send or save personal details. Please visit the school office to make a real
              admissions enquiry.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Parent or guardian</span>
                <input
                  type="text"
                  value={formState.parentName}
                  onChange={(event) => setFormState({ ...formState, parentName: event.target.value })}
                  placeholder="Your name"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Child’s name</span>
                <input
                  type="text"
                  value={formState.childName}
                  onChange={(event) => setFormState({ ...formState, childName: event.target.value })}
                  placeholder="Child’s name"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Class of interest</span>
                <select
                  value={formState.classApplying}
                  onChange={(event) => setFormState({ ...formState, classApplying: event.target.value })}
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none bg-light-surface"
                >
                  <option>Early learning</option>
                  <option>Primary</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Phone</span>
                <input
                  type="tel"
                  value={formState.phone}
                  onChange={(event) => setFormState({ ...formState, phone: event.target.value })}
                  placeholder="Phone number"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md">Email</span>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(event) => setFormState({ ...formState, email: event.target.value })}
                  placeholder="Email address"
                  className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md">Question</span>
              <textarea
                rows={4}
                value={formState.message}
                onChange={(event) => setFormState({ ...formState, message: event.target.value })}
                placeholder="What would you like to ask?"
                className="border border-divider rounded-sm px-4 py-3 font-body text-body-md focus:border-navy focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button type="submit" variant="primary">
                Preview enquiry
              </Button>
              {submitted && (
                <span role="status" className="font-body text-body-md text-navy font-medium">
                  Preview complete. Nothing was sent or saved.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};
