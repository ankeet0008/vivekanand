import React from 'react';

interface EyebrowProps {
  children: React.ReactNode;
  index?: string;
  className?: string;
}

export const Eyebrow: React.FC<EyebrowProps> = ({ children, index, className = '' }) => (
  <span className={`eyebrow inline-flex items-center gap-gutter-sm ${className}`}>
    {index && <span className="text-muted">({index})</span>}
    {children}
  </span>
);

interface HeadlineProps {
  as?: 'h1' | 'h2' | 'h3';
  children: React.ReactNode;
  className?: string;
}

export const Headline: React.FC<HeadlineProps> = ({ as: Tag = 'h2', children, className = 'h2' }) => (
  <Tag className={className}>{children}</Tag>
);

interface LeadProps {
  children: React.ReactNode;
  className?: string;
}

export const Lead: React.FC<LeadProps> = ({ children, className = '' }) => (
  <p className={`lead ${className}`}>{children}</p>
);

interface PullQuoteProps {
  children: React.ReactNode;
  author: string;
  className?: string;
}

export const PullQuote: React.FC<PullQuoteProps> = ({ children, author, className = '' }) => (
  <figure className={className}>
    <blockquote className="quote">
      {children}
    </blockquote>
    <figcaption className="caption text-lime mt-gutter-md">{author}</figcaption>
  </figure>
);

interface StatProps {
  value: React.ReactNode;
  label: React.ReactNode;
  footnote?: React.ReactNode;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  footnoteClassName?: string;
}

export const Stat: React.FC<StatProps> = ({
  value,
  label,
  footnote,
  className = '',
  valueClassName = '',
  labelClassName = '',
  footnoteClassName = '',
}) => (
  <div className={className}>
    <div className={`stat tabular-nums ${valueClassName}`}>{value}</div>
    <div className="stat-caption mt-gutter-xs">
      <p className={`body ${labelClassName}`}>{label}</p>
      {footnote && <span className={`caption mt-gutter-xs block ${footnoteClassName}`}>{footnote}</span>}
    </div>
  </div>
);
