import React from 'react';
import { IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { RevealImage } from '../components/RevealImage';
import { Button } from '../components/Button';

const SCHOOL_ROLES = [
  {
    group: 'Governance',
    roles: [
      {
        title: 'Owner or trustee',
        description:
          'Stewardship keeps the school’s purpose, resources and long-term responsibilities in view.',
        members: [
          { name: 'Mr. Rajesh Kumar Panda', role: 'Trustee' },
          { name: 'Mrs. Sunita Mohanty', role: 'Trustee' },
        ],
      },
      {
        title: 'President',
        description:
          'A president can represent the institution’s direction and help guide its wider responsibilities.',
      },
      {
        title: 'School management',
        description:
          'Management connects planning, administration and the practical needs of the school community.',
      },
    ],
  },
  {
    group: 'School leadership',
    roles: [
      {
        title: 'Principal or head of school',
        description:
          'The head of school coordinates the daily learning environment and supports students, families and staff.',
        members: [{ name: 'Dr. Arvind Kumar Mishra', role: 'Principal' }],
      },
      {
        title: 'Vice principal or coordinator',
        description:
          'Coordination helps lessons, communication and day-to-day routines work together.',
        members: [{ name: 'Mrs. Priya Nair', role: 'Vice Principal' }],
      },
      {
        title: 'Academic leadership',
        description:
          'Academic planning gives teachers a shared direction for lessons, practice and student progress.',
      },
    ],
  },
  {
    group: 'Teaching and care',
    roles: [
      {
        title: 'Class teachers',
        description:
          'Teachers explain, listen, encourage another attempt and help children make sense of new ideas.',
      },
      {
        title: 'Subject and activity teachers',
        description:
          'Specialist teaching and activity roles can bring another perspective to the classroom and school day.',
      },
      {
        title: 'Student support',
        description:
          'Support roles help children feel heard and help families find the right person for a question.',
      },
      {
        title: 'Library and learning resources',
        description:
          'A well-kept collection helps children find stories, facts and new subjects to explore.',
      },
    ],
  },
  {
    group: 'School operations',
    roles: [
      {
        title: 'Office and admissions',
        description:
          'The office helps families with visits, everyday questions and the steps involved in an enquiry.',
      },
      {
        title: 'Transport coordination',
        description:
          'Where transport is offered, coordination helps families understand routes, timing and supervision.',
      },
      {
        title: 'Campus support',
        description:
          'The people who care for shared spaces help keep classrooms and the grounds ready for the day.',
      },
      {
        title: 'Family communication',
        description:
          'Clear updates help families know where to ask when plans or questions change.',
      },
    ],
  },
];

export const LeadershipPage: React.FC = () => (
  <main className="min-h-screen">
    <InnerHero
      sectionLabel="People and roles"
      headlineLines={['Many hands', 'shape a school.']}
      imageSrc={IMAGES.impactBannerTeachers}
      imageAlt="A classroom lesson in progress."
      subtitle="From leadership to the classroom, every role helps make room for learning, care and good questions."
    />

    <section className="border-b border-divider py-section-md lg:py-section-lg">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <TwoToneHeading
            sectionLabel="Leadership and faculty"
            line1="The work behind"
            line2="the school day."
            as="h2"
            size="display-lg"
          />
          <p className="font-body text-body-lg text-body-grey max-w-xl">
            A school depends on people with different responsibilities. These roles describe how the work fits
            together; current names and appointments are best confirmed directly with {SCHOOL_INFO.name}.
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <RevealImage
            src={IMAGES.parentPortrait}
            alt="Students gathered at school."
            className="w-full aspect-[4/5] rounded-sm"
          />
        </div>
      </div>
    </section>

    {SCHOOL_ROLES.map((group, index) => (
      <section
        key={group.group}
        className={`py-section-md lg:py-section-lg border-b border-divider ${
          index === 1 ? 'bg-light-surface-container-low' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4">
            <TwoToneHeading
              sectionLabel={`0${index + 1}`}
              line1={group.group}
              line2="at a glance."
              as="h2"
              size="headline-lg"
            />
          </div>
          <div className="lg:col-span-8 divide-y divide-divider border-t border-divider">
            {group.roles.map((role, roleIndex) => (
              <article
                key={role.title}
                className="py-gutter-lg grid grid-cols-1 sm:grid-cols-12 gap-gutter-md"
              >
                <span className="sm:col-span-1 font-mono text-mono-sm text-navy">
                  0{roleIndex + 1}
                </span>
                <div className="sm:col-span-11">
                  <h3 className="font-title text-title-lg text-light-on-surface">{role.title}</h3>
                  <p className="font-body text-body-md text-body-grey mt-2 max-w-2xl">
                    {role.description}
                  </p>
                  {'members' in role && role.members && (
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                      {role.members.map((member) => (
                        <div
                          key={member.name}
                          className="flex items-center gap-4 p-3 rounded-sm border border-divider bg-light-surface-container-low"
                        >
                          <div
                            className="w-14 h-14 shrink-0 rounded-sm bg-white border border-dashed border-divider"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-title text-title-sm text-light-on-surface">
                              {member.name}
                            </p>
                            <p className="font-label text-label-sm text-body-grey mt-0.5">
                              {member.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    ))}

    <section className="py-section-md lg:py-section-lg bg-navy text-on-navy">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-8">
          <TwoToneHeading
            sectionLabel="Meet the team"
            line1="Ask who to"
            line2="speak with."
            dark
          />
          <p className="font-body text-body-lg text-dark-on-surface-variant mt-gutter-md max-w-2xl">
            For current role holders, introductions and school information, visit the office in Kuruda.
          </p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Button to="/contact" variant="primary">
            School location
          </Button>
        </div>
      </div>
    </section>
  </main>
);
