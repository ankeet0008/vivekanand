import React from 'react';
import { IMAGES } from '../data/schoolData';
import { InnerHero } from '../components/InnerHero';
import { RevealImage } from '../components/RevealImage';

type ExamClass = '10' | '12';

interface Honouree {
  id: string;
  name: string;
  examClass: ExamClass;
  percentage: number;
  portraitStyle: 'saffron' | 'lime' | 'blue' | 'rose';
  photo: string;
}

const VERIFIED_HONOUREES: Honouree[] = [];

const DEMO_HONOUREES: Honouree[] = [
  {
    id: 'demo-class-10-01',
    name: 'Demo Learner 01',
    examClass: '10',
    percentage: 96.4,
    portraitStyle: 'saffron',
    photo: '',
  },
  {
    id: 'demo-class-10-02',
    name: 'Demo Learner 02',
    examClass: '10',
    percentage: 92.8,
    portraitStyle: 'lime',
    photo: '',
  },
  {
    id: 'demo-class-10-03',
    name: 'Demo Learner 03',
    examClass: '10',
    percentage: 94.1,
    portraitStyle: 'rose',
    photo: '',
  },
  {
    id: 'demo-class-10-04',
    name: 'Demo Learner 04',
    examClass: '10',
    percentage: 91.7,
    portraitStyle: 'blue',
    photo: '',
  },
  {
    id: 'demo-class-10-05',
    name: 'Demo Learner 05',
    examClass: '10',
    percentage: 97.2,
    portraitStyle: 'saffron',
    photo: '',
  },
  {
    id: 'demo-class-10-06',
    name: 'Demo Learner 06',
    examClass: '10',
    percentage: 90.8,
    portraitStyle: 'lime',
    photo: '',
  },
  {
    id: 'demo-class-12-01',
    name: 'Demo Learner 07',
    examClass: '12',
    percentage: 98.1,
    portraitStyle: 'blue',
    photo: '',
  },
  {
    id: 'demo-class-12-02',
    name: 'Demo Learner 08',
    examClass: '12',
    percentage: 93.6,
    portraitStyle: 'rose',
    photo: '',
  },
  {
    id: 'demo-class-12-03',
    name: 'Demo Learner 09',
    examClass: '12',
    percentage: 95.7,
    portraitStyle: 'saffron',
    photo: '',
  },
  {
    id: 'demo-class-12-04',
    name: 'Demo Learner 10',
    examClass: '12',
    percentage: 91.4,
    portraitStyle: 'lime',
    photo: '',
  },
  {
    id: 'demo-class-12-05',
    name: 'Demo Learner 11',
    examClass: '12',
    percentage: 96.8,
    portraitStyle: 'rose',
    photo: '',
  },
  {
    id: 'demo-class-12-06',
    name: 'Demo Learner 12',
    examClass: '12',
    percentage: 92.3,
    portraitStyle: 'blue',
    photo: '',
  },
];

const HONOUREES = import.meta.env.DEV ? DEMO_HONOUREES : VERIFIED_HONOUREES;

const HonoureeGroup: React.FC<{ examClass: ExamClass; students: Honouree[] }> = ({
  examClass,
  students,
}) => (
  <section
    data-exam-class={examClass}
    className="py-section-md lg:py-section-lg border-b border-divider"
  >
    <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin-desktop">
      <div className="mb-gutter-xl flex flex-col gap-gutter-sm">
        <span className="eyebrow text-body-grey">Exam results</span>
        <h2 className="font-display text-display-md text-light-on-surface">
          Class {examClass}
        </h2>
        <p className="font-body text-body-md text-body-grey">
          Students recognized for scoring above 90%.
        </p>
      </div>

      {students.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {students.map((student) => (
            <article key={student.id} className="flex flex-col gap-gutter-md">
              {student.id.startsWith('demo-') ? (
                <div
                  role="img"
                  aria-label={`Fictional color portrait for ${student.name}`}
                  className={`hall-of-fame__portrait hall-of-fame__portrait--${student.portraitStyle}`}
                >
                  <span aria-hidden="true">{student.name.slice(-2)}</span>
                  <span className="hall-of-fame__portrait-note">Demo only</span>
                </div>
              ) : student.photo ? (
                <RevealImage
                  src={student.photo}
                  alt={`Portrait of ${student.name}`}
                  className="w-full aspect-[4/5] rounded-sm"
                />
              ) : null}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">{student.name}</h3>
                  <p className="font-mono text-mono-sm text-body-grey mt-1">Class {student.examClass}</p>
                </div>
                <p className="stat text-navy shrink-0">
                  {student.percentage}%
                </p>
              </div>
              {student.id.startsWith('demo-') && (
                <span className="font-mono text-mono-sm text-body-grey">Fictional demo result</span>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="border-t border-divider pt-gutter-md font-body text-body-md text-body-grey max-w-2xl">
          Student profiles will appear here after the school verifies the result and receives permission to share each
          student’s name and photograph.
        </p>
      )}
    </div>
  </section>
);

export const HallOfFamePage: React.FC = () => {
  const verifiedHonourees = HONOUREES.filter(
    (student) =>
      (student.examClass === '10' || student.examClass === '12') &&
      Number.isFinite(student.percentage) &&
      student.percentage > 90 &&
      (student.id.startsWith('demo-') || student.photo.trim().length > 0)
  );

  return (
    <main className="min-h-screen">
      <InnerHero
        sectionLabel="Hall of Fame"
        headlineLines={['Hard work.', 'Bright futures.']}
        imageSrc={IMAGES.parentPortrait}
        imageAlt="Students gathered together at school."
        subtitle="A celebration of students who score above 90% in Class 10 or Class 12. Real names, results and photographs are published only after they are verified and permission is given."
      />

      {import.meta.env.DEV && (
        <p className="bg-lime px-page-margin-mobile py-gutter-sm text-center font-label text-label-sm text-light-on-surface">
          Design preview only — the names and percentages below are fictional examples, not school results.
        </p>
      )}

      <HonoureeGroup
        examClass="10"
        students={verifiedHonourees.filter((student) => student.examClass === '10')}
      />
      <HonoureeGroup
        examClass="12"
        students={verifiedHonourees.filter((student) => student.examClass === '12')}
      />
    </main>
  );
};
