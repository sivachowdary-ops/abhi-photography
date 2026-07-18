'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { fastTransition } from '@/lib/animations';

type ButtonVariant = 'gold' | 'outline' | 'whatsapp';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

interface ButtonAsAnchor extends ButtonBaseProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  gold: [
    'bg-accent-gold text-bg-primary font-semibold',
    'hover:bg-accent-gold-light',
    'hover:shadow-[0_0_20px_rgba(201,162,75,0.3)]',
    'transition-all duration-300 ease-out-expo',
  ].join(' '),
  outline: [
    'border-2 border-accent-gold text-accent-gold',
    'hover:bg-accent-gold hover:text-bg-primary',
    'transition-all duration-300 ease-out-expo',
  ].join(' '),
  whatsapp: [
    'bg-whatsapp-green text-white font-semibold',
    'hover:brightness-110',
    'transition-all duration-300 ease-out-expo',
  ].join(' '),
};

const baseStyles = [
  'inline-flex items-center justify-center',
  'min-h-[44px] px-7 py-3',
  'rounded-card',
  'font-body text-sm tracking-wide uppercase',
  'cursor-pointer select-none',
  'active:scale-95',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
].join(' ');

export default function Button(props: ButtonProps) {
  const {
    variant = 'gold',
    children,
    className = '',
    fullWidth = false,
    ...rest
  } = props;

  const combinedClassName = [
    baseStyles,
    variantStyles[variant],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('href' in props && props.href) {
    const { href, target, rel, onClick, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        className={combinedClassName}
        whileTap={{ scale: 0.95 }}
        transition={fastTransition}
        {...(anchorRest as Omit<HTMLMotionProps<'a'>, 'className' | 'whileTap' | 'transition'>)}
      >
        {children}
      </motion.a>
    );
  }

  const { onClick, type, disabled, ...buttonRest } = rest as ButtonAsButton;
  return (
    <motion.button
      type={type || 'button'}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
      whileTap={{ scale: 0.95 }}
      transition={fastTransition}
      {...(buttonRest as Omit<HTMLMotionProps<'button'>, 'className' | 'whileTap' | 'transition'>)}
    >
      {children}
    </motion.button>
  );
}
