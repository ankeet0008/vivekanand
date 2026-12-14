import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES, INSIGHT_ARTICLES } from '../data/schoolData';
import {
  Container,
  Eyebrow,
  FullBleedImage,
  Headline,
  ImageText,
  Lead,
  ResponsiveImage,
  Section,
} from '../components/LayoutPrimitives';
import { PhotoStrip } from '../components/PhotoStrip';
import { StackedPanels } from '../components/StackedPanels';

export type PageKey =
  | 'learning'
  | 'health'
  | 'activities'
  | 'safety'
  | 'heritage'
  | 'about'
  | 'leadership'
  | 'partners'
  | 'resources'
  | 'insights'
  | 'impact'
  | 'admissions';

type EditorialPageData = {
  hero: keyof typeof IMAGES;
  heroAlt: string;
  title: string;
  intro: string;
  sections: Array<{
    image: keyof typeof IMAGES;
    alt: string;
    title: string;
    text: string;
    caption?: string;
  }>;
  action: string;
  actionLabel: string;
};

const PAGES: Record<PageKey, EditorialPageData> = {
  learning: {
    hero: 'heroSchoolChildren',
    heroAlt: 'Students gather for a school assembly.',
    title: 'Small rooms.\nBig questions.',
    intro: 'The bell rings, books open, and the day finds its rhythm. Lessons make room for reading, numbers, conversation and the questions children bring with them.',
    sections: [
      {
        image: 'learningHeroClassroom',
        alt: 'Students sitting together during a school gathering.',
        title: 'Start with one good question.',
        text: 'A line of chalk, an open book, and room to try. Teachers guide the class through examples, practice and discussion.',
        caption: 'A school gathering.',
      },
      {
        image: 'learningStripComputers',
        alt: 'Students visiting an aerospace exhibit on a school trip.',
        title: 'A visit can spark a question.',
        text: 'Seeing something new gives children a place to follow an idea, notice details and return with something to ask.',
      },
    ],
    action: '/contact',
    actionLabel: 'Visit the school',
  },
  health: {
    hero: 'commitmentHealth',
    heroAlt: 'Students gathered together at school.',
    title: 'Care belongs\nin every school day.',
    intro: 'Learning takes energy. Time to gather, move, eat and rest gives children space to settle into the day and take part.',
    sections: [
      {
        image: 'healthMiddayMeal',
        alt: 'Children taking part in a school community event.',
        title: 'Care is often quiet.',
        text: 'A kind welcome, a drink of water, a moment to settle. Small gestures can make a school feel easier to enter.',
      },
      {
        image: 'commitmentHealth',
        alt: 'Children taking part in a school community event.',
        title: 'Move, then return to class.',
        text: 'A change of pace helps a long day feel lighter. Play brings movement, laughter and a reason to work together.',
      },
    ],
    action: '/contact',
    actionLabel: 'Ask a question',
  },
  activities: {
    hero: 'featuredAnnualDay',
    heroAlt: 'Students taking part in a school gathering.',
    title: 'Learning leaves\nthe desk.',
    intro: 'A school day is more than a page in a notebook. Children learn by moving, making things, listening closely and sharing what they discover.',
    sections: [
      {
        image: 'skillsGardening',
        alt: 'Students gathered outside their school building.',
        title: 'Notice what is around you.',
        text: 'A courtyard can become a place to watch the weather, notice a plant or take a breath between lessons.',
      },
      {
        image: 'featuredScienceFair',
        alt: 'Students visiting an aerospace exhibit on a school trip.',
        title: 'See an idea up close.',
        text: 'A visit gives children a chance to notice details, ask questions and share what they discover.',
      },
    ],
    action: '/insights',
    actionLabel: 'Read school stories',
  },
  safety: {
    hero: 'safetyEvacuationDrill',
    heroAlt: 'Students gathered for a school assembly.',
    title: 'Clear steps.\nCalm classrooms.',
    intro: 'Children and families need information they can understand. Ask the school office about arrival, collection and the routines that shape the school day.',
    sections: [
      {
        image: 'safetyEvacuationDrill',
        alt: 'Students gathered for a school assembly.',
        title: 'Familiar routines help.',
        text: 'Knowing where to go and whom to ask makes a busy morning feel more settled for children and their families.',
      },
      {
        image: 'heroSchoolChildren',
        alt: 'Students gathered for a school assembly.',
        title: 'Families need clear updates.',
        text: 'For current information about a school day, contact the office directly. A short conversation can clear up the small details.',
      },
    ],
    action: '/contact',
    actionLabel: 'Ask about safety',
  },
  heritage: {
    hero: 'contemplativeMonkCourtyard',
    heroAlt: 'A contemplative monk in a sunlit courtyard',
    title: 'A name with\na history.',
    intro: 'The school carries Swami Vivekananda’s name. It is a reminder to meet each day with attention, courage and a willingness to learn.',
    sections: [
      {
        image: 'heritageVivekanandaPortrait',
        alt: 'A contemplative monk in a sunlit courtyard',
        title: 'Begin with the day in front of you.',
        text: 'A thoughtful idea matters when it becomes a small action: listen carefully, finish the work and make room for another question.',
      },
      {
        image: 'heritageMorningAssembly',
        alt: 'Students gathered for a morning assembly',
        title: 'A shared start to the day.',
        text: 'A shared gathering gives the school a moment to pause before lessons begin and to turn towards the day ahead.',
      },
    ],
    action: '/about',
    actionLabel: 'Read our story',
  },
  about: {
    hero: 'heroSchoolChildren',
    heroAlt: 'Students gathered in a school courtyard.',
    title: 'A school in\nKuruda.',
    intro: 'Vivekananda ShikyaKendra is in Kuruda, Bahanaga, Balasore. Here, school life is measured in familiar faces, open books and the steady work of learning.',
    sections: [
      {
        image: 'founderPortrait',
        alt: 'A contemplative monk in a sunlit courtyard',
        title: 'Every school has a beginning.',
        text: 'The school’s name looks to Swami Vivekananda. Its story continues in the children who come through the gate each morning.',
      },
      {
        image: 'learningHeroClassroom',
        alt: 'Students sitting together during a school gathering.',
        title: 'The work happens each day.',
        text: 'Lessons, conversations and small acts of care make up a school day. Each part matters, even when it looks ordinary.',
      },
    ],
    action: '/contact',
    actionLabel: 'Visit the school',
  },
  leadership: {
    hero: 'impactBannerTeachers',
    heroAlt: 'A teacher guiding students during a lesson.',
    title: 'The people\nbehind the lessons.',
    intro: 'Good teaching begins with paying attention. It takes preparation, patience and the skill to explain an idea in more than one way.',
    sections: [
      {
        image: 'principalPortrait',
        alt: 'A teacher guiding students in class.',
        title: 'One question at a time.',
        text: 'A teacher listens for what a child understands, then finds a clear next step. Progress often comes in small pieces.',
      },
      {
        image: 'teacherPortrait1',
        alt: 'Students working together in the library.',
        title: 'A classroom is shared work.',
        text: 'Teachers set the direction. Students bring their attention, effort and different ways of seeing a problem.',
      },
    ],
    action: '/contact',
    actionLabel: 'Contact the school',
  },
  partners: {
    hero: 'parentPortrait',
    heroAlt: 'Students gathered together at school.',
    title: 'School life\nis shared.',
    intro: 'Children arrive with a home, a language and a world of their own. School works best when families feel welcome to share what a child needs.',
    sections: [
      {
        image: 'impactBannerTeachers',
        alt: 'A teacher working with students in class.',
        title: 'Many perspectives help.',
        text: 'A quick note from home can help a teacher understand a child’s day. The best partnerships start with listening.',
      },
      {
        image: 'heroSchoolChildren',
        alt: 'Students gathered at a school entrance.',
        title: 'Start with a conversation.',
        text: 'Families can contact the school office to ask about ways to be involved.',
      },
    ],
    action: '/contact',
    actionLabel: 'Get in touch',
  },
  resources: {
    hero: 'learningStripComputers',
    heroAlt: 'Students visiting an aerospace exhibit on a school trip.',
    title: 'Useful things,\nin one place.',
    intro: 'Looking for a form, a date or class information? Contact the office for the latest details rather than relying on an old notice.',
    sections: [
      {
        image: 'learningHeroClassroom',
        alt: 'Students sitting together during a school gathering.',
        title: 'Keep the basics close.',
        text: 'Ask the school office about classes, application forms and the documents to bring. The staff can help you find the right information.',
      },
      {
        image: 'safetyEvacuationDrill',
        alt: 'Students gathered for a school assembly.',
        title: 'Dates and notices.',
        text: 'For term dates, holidays and notices, check with the office. A quick confirmation can save an unnecessary trip.',
      },
    ],
    action: '/contact',
    actionLabel: 'Request a document',
  },
  insights: {
    hero: 'featuredAnnualDay',
    heroAlt: 'Students taking part in a school gathering.',
    title: 'Notes from\nschool life.',
    intro: 'A small moment can tell you a lot about a school: a question that keeps going, a room settling into work or friends helping one another.',
    sections: [
      {
        image: 'featuredScienceFair',
        alt: 'Students visiting an aerospace exhibit on a school trip.',
        title: 'Follow the question.',
        text: 'A science lesson can begin with something ordinary: a shadow changing shape, rain on the ground or a seed opening.',
      },
      {
        image: 'featuredAnnualDay',
        alt: 'Students gathered for an outdoor school activity.',
        title: 'Make a little room to play.',
        text: 'An open space, a few friends and a shared game can turn an ordinary afternoon into a lesson in taking turns.',
      },
    ],
    action: '/contact',
    actionLabel: 'Share a school story',
  },
  impact: {
    hero: 'impactBannerLearning',
    heroAlt: 'Students gathered for a school assembly.',
    title: 'Show the work.\nSay what changed.',
    intro: 'A school’s impact is more than a number. It is also the confidence to ask for help, the patience to keep practising and the pleasure of understanding something new.',
    sections: [
      {
        image: 'impactBannerTeachers',
        alt: 'A teacher guiding a lesson.',
        title: 'Notice the small changes.',
        text: 'A child reads a longer sentence, joins a discussion or comes back to a difficult task. These moments deserve attention too.',
      },
      {
        image: 'learningHeroClassroom',
        alt: 'Students sitting together during a school gathering.',
        title: 'Count carefully. Listen closely.',
        text: 'Good reporting uses clear measures and honest context. It also listens to students, families and teachers.',
      },
    ],
    action: '/contact',
    actionLabel: 'Ask about the school',
  },
  admissions: {
    hero: 'featuredAdmissions',
    heroAlt: 'Students arriving at the school entrance.',
    title: 'Come see\nthe classrooms.',
    intro: 'Choosing a school starts with questions. Come see the classrooms, meet the staff and ask what a usual day looks like.',
    sections: [
      {
        image: 'heroSchoolChildren',
        alt: 'Students gathered for a school assembly.',
        title: 'Begin with a visit.',
        text: 'Walk through the school, get a feel for the daily rhythm and talk with someone who can explain the next steps.',
      },
      {
        image: 'learningHeroClassroom',
        alt: 'Students sitting together during a school gathering.',
        title: 'Bring your questions.',
        text: 'Ask about class options, the application process and the documents your family may need. The office can share current details.',
      },
    ],
    action: '/contact',
    actionLabel: 'Ask about admission',
  },
};

const CTA: React.FC<{ title: string; to: string; label: string }> = ({ title, to, label }) => (
  <Section className="page-cta">
    <Container className="page-cta__inner">
      <Headline scale="h2">{title}</Headline>
      <Link to={to} className="button button--primary button-text">
        {label} <span aria-hidden="true">→</span>
      </Link>
    </Container>
  </Section>
);

export const ImageLedPage: React.FC<{ page: PageKey }> = ({ page }) => {
  const content = PAGES[page];

  return (
    <main>
      <FullBleedImage
        src={IMAGES[content.hero]}
        alt={content.heroAlt}
        caption={content.title}
      />
      <Section className="page-intro">
        <Container>
          <Lead>{content.intro}</Lead>
        </Container>
      </Section>
      {content.sections.map((section, index) => (
        <ImageText
          key={`${page}-${section.title}`}
          src={IMAGES[section.image]}
          alt={section.alt}
          title={section.title}
          text={section.text}
          imageCaption={section.caption}
          layout={index % 2 === 0 ? 'left' : 'right'}
        />
      ))}
      <CTA title="Come and see the school." to={content.action} label={content.actionLabel} />
    </main>
  );
};

export const InsightsArticlePage: React.FC<{ slug?: string }> = ({ slug }) => {
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return <ImageLedPage page="insights" />;
  }

  return (
    <main>
      <FullBleedImage src={article.img} alt={article.imgAlt} caption={article.title} />
      <Section className="page-intro">
        <Container className="article-intro">
          <Eyebrow>{article.category}</Eyebrow>
          <Lead>{article.excerpt}</Lead>
        </Container>
      </Section>
      {article.body.slice(0, 2).map((paragraph, index) => (
        <Section className="article-copy" key={index}>
          <Container>
            <p className="body">{paragraph}</p>
          </Container>
        </Section>
      ))}
      <CTA title="More from school life." to="/insights" label="Read school stories" />
    </main>
  );
};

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

    <Section className="home-intro">
      <Container>
        <Eyebrow index="01">A school day</Eyebrow>
        <div className="home-intro__grid">
          <Headline scale="h2">The morning bell. A room full of questions.</Headline>
          <div className="home-intro__copy">
            <Lead>
              Bags by the door. Chalk on the board. The day begins with familiar sounds and a chance to learn something new.
            </Lead>
            <p className="body">
              At Vivekananda ShikyaKendra in Kuruda, lessons are part of a larger rhythm: listen, try, take a break, then begin again.
            </p>
          </div>
        </div>
      </Container>
    </Section>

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

    <Section className="home-photo-intro">
      <Container>
        <Eyebrow index="02">Around school</Eyebrow>
        <Headline scale="h2">A few scenes from the day.</Headline>
        <Lead>
          The classroom, the library, the walk across the courtyard. School life is made of places children return to.
        </Lead>
      </Container>
    </Section>
    <PhotoStrip />

    <Section className="home-classroom">
      <Container>
        <figure>
          <ResponsiveImage
            src={IMAGES.learningHeroClassroom}
            alt="Students sitting together during a school gathering."
            sizes="(max-width: 768px) 100vw, 83vw"
            loading="lazy"
            className="photo-frame--landscape"
          />
          <figcaption className="caption">One lesson, one question, one next step.</figcaption>
        </figure>
      </Container>
    </Section>

    <Section className="home-tiles-section">
      <Container>
        <Eyebrow index="03">Explore</Eyebrow>
        <Headline scale="h2">Different ways into learning.</Headline>
        <Lead className="home-tiles__lead">
          Follow a subject, find a story or ask the school about the things that matter to your family.
        </Lead>
        <div className="home-tiles">
          {[
            { title: 'Learning', image: IMAGES.learningHeroClassroom, to: '/learning', reveal: 'Read. Ask. Try again.' },
            { title: 'Activities', image: IMAGES.featuredAnnualDay, to: '/activities', reveal: 'Make room to explore.' },
            { title: 'Heritage', image: IMAGES.heritageMorningAssembly, to: '/heritage', reveal: 'A shared start to the day.' },
          ].map((item) => (
            <Link className="image-tile" to={item.to} key={item.title}>
              <ResponsiveImage
                src={item.image}
                alt=""
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                className="image-tile__image"
              />
              <span className="image-tile__caption">
                <span className="h3">{item.title}</span>
                <span className="image-tile__reveal small">{item.reveal}</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>

    <Section className="home-story">
      <Container className="home-story__grid">
        <div>
          <Eyebrow index="04">Small moments</Eyebrow>
          <Headline scale="h2">A little progress adds up.</Headline>
        </div>
        <div className="home-story__copy">
          <Lead>
            A sentence read aloud. A sums problem solved. A hand raised to ask why. These moments are small; they are also the work of a school.
          </Lead>
          <p className="body">
            When the Balasore monsoon arrives, mornings sound different. The bell still rings, school bags find their place, and the next lesson begins.
          </p>
        </div>
      </Container>
    </Section>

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
