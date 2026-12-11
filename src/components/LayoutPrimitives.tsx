import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { IMAGE_SRCSETS } from '../data/schoolData';

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  as?: 'section' | 'main' | 'div' | 'footer';
  flush?: boolean;
};

export const Section: React.FC<SectionProps> = ({
  as: Tag = 'section',
  className = '',
  flush = false,
  children,
  ...props
}) => (
  <Tag className={`section ${flush ? 'section--flush' : ''} ${className}`} {...props}>
    {children}
  </Tag>
);

export const Container: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...props
}) => (
  <div className={`container ${className}`} {...props}>
    {children}
  </div>
);

export const Grid: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = '',
  children,
  ...props
}) => (
  <div className={`layout-grid ${className}`} {...props}>
    {children}
  </div>
);

type StackProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';
};

export const Stack: React.FC<StackProps> = ({
  gap = '5',
  className = '',
  children,
  style,
  ...props
}) => (
  <div
    className={`stack ${className}`}
    style={{ ...style, '--stack-gap': `var(--s-${gap})` } as React.CSSProperties}
    {...props}
  >
    {children}
  </div>
);

export const Eyebrow: React.FC<React.HTMLAttributes<HTMLSpanElement> & { index?: string }> = ({
  index,
  className = '',
  children,
  ...props
}) => (
  <span className={`eyebrow eyebrow-marker ${className}`} {...props}>
    {index && <span className="eyebrow__index">({index})</span>}
    {children}
  </span>
);

type HeadlineProps = React.HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2' | 'h3';
  scale?: 'display' | 'h1' | 'h2' | 'h3';
};

export const Headline: React.FC<HeadlineProps> = ({
  as: Tag = 'h2',
  scale = 'h2',
  className = '',
  children,
  ...props
}) => {
  const rootRef = useRef<HTMLHeadingElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const lines = typeof children === 'string' ? children.split('\n') : [children];

  useGSAP(
    () => {
      const lineNodes = rootRef.current?.querySelectorAll('.headline-line');
      if (!lineNodes?.length) return;
      if (prefersReducedMotion) {
        gsap.set(lineNodes, { yPercent: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        lineNodes,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%', once: true },
        }
      );
    },
    { scope: rootRef, dependencies: [prefersReducedMotion, children] }
  );

  return (
    <Tag ref={rootRef} className={`${scale} headline ${className}`} {...props}>
      {lines.map((line, index) => (
        <span className="headline-mask" key={index}>
          <span className="headline-line">{line}</span>
        </span>
      ))}
    </Tag>
  );
};

export const Lead: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  className = '',
  children,
  ...props
}) => {
  const leadRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const element = leadRef.current;
      if (!element || prefersReducedMotion) return;
      gsap.fromTo(
        element,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 85%', once: true },
        }
      );
    },
    { scope: leadRef, dependencies: [prefersReducedMotion, children] }
  );

  return (
    <p ref={leadRef} className={`lead ${className}`} {...props}>
      {children}
    </p>
  );
};

type PictureProps = {
  src: string;
  alt: string;
  sizes?: string;
  srcSet?: string;
  loading?: 'eager' | 'lazy';
  fullBleed?: boolean;
  className?: string;
};

export const ResponsiveImage: React.FC<PictureProps> = ({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 58vw',
  srcSet,
  loading = 'lazy',
  fullBleed = false,
  className = '',
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const responsiveSrcSet = srcSet ?? IMAGE_SRCSETS[src];

  useGSAP(
    () => {
      const image = imageRef.current;
      const frame = frameRef.current;
      if (!image || !frame) return;
      if (prefersReducedMotion) {
        gsap.set(image, { clipPath: 'inset(0 0 0 0)', scale: 1 });
        return;
      }

      gsap.fromTo(
        image,
        { clipPath: 'inset(100% 0 0 0)', scale: 1.15 },
        {
          clipPath: 'inset(0 0 0 0)',
          scale: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: fullBleed ? undefined : { trigger: frame, start: 'top 90%', once: true },
        }
      );

      if (fullBleed) {
        gsap.to(image, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    },
    { scope: frameRef, dependencies: [src, fullBleed, prefersReducedMotion] }
  );

  return (
    <div ref={frameRef} className={`photo-frame ${fullBleed ? 'photo-frame--full' : ''} ${className}`}>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        sizes={sizes}
        srcSet={responsiveSrcSet}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      />
    </div>
  );
};

type FullBleedImageProps = {
  src: string;
  alt: string;
  caption?: string;
  to?: string;
  actionLabel?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
};

export const FullBleedImage: React.FC<FullBleedImageProps> = ({
  src,
  alt,
  caption,
  to,
  actionLabel,
  loading = 'eager',
  className = '',
}) => (
  <section className={`full-bleed-image ${className}`}>
    <ResponsiveImage src={src} alt={alt} loading={loading} sizes="100vw" fullBleed />
    {caption && (
      <div className="full-bleed-image__copy">
        <Headline as="h1" scale="display" className="full-bleed-image__title">
          {caption}
        </Headline>
        {to && actionLabel && (
          <Link className="button button--primary button-text" to={to}>
            {actionLabel} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    )}
  </section>
);

type ImageTextProps = {
  src: string;
  alt: string;
  title: string;
  text: string;
  layout?: 'left' | 'right';
  link?: { label: string; to: string };
  imageCaption?: string;
  className?: string;
};

export const ImageText: React.FC<ImageTextProps> = ({
  src,
  alt,
  title,
  text,
  layout = 'left',
  link,
  imageCaption,
  className = '',
}) => (
  <Section className={`image-text image-text--${layout} ${className}`}>
    <Container>
      <Grid className="image-text__grid">
        <figure className="image-text__figure">
          <ResponsiveImage src={src} alt={alt} />
          {imageCaption && <figcaption className="caption">{imageCaption}</figcaption>}
        </figure>
        <div className="image-text__copy">
          <Headline scale="h2">{title}</Headline>
          <Lead>{text}</Lead>
          {link && (
            <Link className="text-link button-text" to={link.to}>
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </Grid>
    </Container>
  </Section>
);

export const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="stat-block">
    <span className="stat" data-tabular>
      {value}
    </span>
    <span className="small">{label}</span>
  </div>
);
