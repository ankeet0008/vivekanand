import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline-dark';

interface BaseButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
  arrowName?: string;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  to: string;
  href?: never;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
}

interface AnchorButtonProps extends BaseButtonProps {
  href: string;
  to?: never;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseButtonProps {
  to?: never;
  href?: never;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const arrowGlyph = (name?: string) => {
  if (name === 'arrow_upward') return '↑';
  if (name === 'arrow_back') return '←';
  return '→';
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  showArrow = true,
  arrowName,
  ariaLabel,
  ...rest
}) => {
  const variantClass = `button--${variant}`;
  const sharedClassName = `button button-text ${variantClass} ${className}`;
  const inner = (
    <>
      <span className="button__wipe" aria-hidden="true" />
      <span className="button__content">
        {children}
        {showArrow && <span className="button__arrow" aria-hidden="true">{arrowGlyph(arrowName)}</span>}
      </span>
    </>
  );

  if ('to' in rest && typeof rest.to === 'string') {
    return (
      <Link to={rest.to} onClick={rest.onClick} aria-label={ariaLabel} className={sharedClassName}>
        {inner}
      </Link>
    );
  }

  if ('href' in rest && typeof rest.href === 'string') {
    return (
      <a
        href={rest.href}
        onClick={rest.onClick}
        target={rest.target}
        rel={rest.rel}
        aria-label={ariaLabel}
        className={sharedClassName}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onClick={rest.onClick}
      disabled={rest.disabled}
      aria-label={ariaLabel}
      className={sharedClassName}
    >
      {inner}
    </button>
  );
};
