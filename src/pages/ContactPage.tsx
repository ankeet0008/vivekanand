import React from 'react';
import { IMAGES, SCHOOL_INFO } from '../data/schoolData';
import {
  Container,
  Eyebrow,
  Grid,
  ResponsiveImage,
  Section,
} from '../components/LayoutPrimitives';
import { ContactForm } from '../components/ContactForm';
import { InnerHero } from '../components/InnerHero';

export const ContactPage: React.FC = () => (
  <main>
    <InnerHero
      sectionLabel="Contact"
      headlineLines={['Questions', 'start here.']}
      imageSrc={IMAGES.learningHeroClassroom}
      imageAlt="Students sitting together during a school gathering."
      subtitle="Ask about a visit, classes or admission. The form below is a preview and does not send messages."
    />

    <Section className="contact-layout">
      <Container>
        <Grid>
          <aside className="contact-layout__details">
            <div>
              <Eyebrow>School office</Eyebrow>
              <address className="small">
                {SCHOOL_INFO.addressLines.map((line) => <span key={line}>{line}</span>)}
              </address>
            </div>
            <div>
              <Eyebrow>Admissions</Eyebrow>
              <p>Visit the school office to ask about current classes, openings and the next steps.</p>
            </div>
            <div>
              <Eyebrow>Visit</Eyebrow>
              <p>For a first visit, come to Kuruda and ask at the school office.</p>
            </div>
          </aside>

          <div className="contact-layout__form">
            <ContactForm />
          </div>

          <figure className="contact-layout__image">
            <ResponsiveImage
              src={IMAGES.learningHeroClassroom}
              alt="Students sitting together during a school gathering."
              sizes="(max-width: 1024px) 100vw, 25vw"
              loading="lazy"
            />
          </figure>
        </Grid>
      </Container>
    </Section>
  </main>
);
