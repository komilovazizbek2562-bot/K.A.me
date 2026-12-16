import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost';
  strength?: number;
  ariaLabel?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

/**
 * Interactive button or anchor with magnetic cursor physics on fine pointers.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  variant = 'primary',
  strength = 0.28,
  ariaLabel,
  cursorLabel,
  disabled = false,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = elRef.current;
    if (!el || reducedMotion || disabled) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'elastic.out(1, 0.45)' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, strength, disabled]);

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 text-white shadow-[0_12px_36px_-10px_rgba(59,130,246,0.55)] hover:shadow-[0_18px_44px_-8px_rgba(59,130,246,0.7)] border border-white/15'
      : variant === 'secondary'
        ? 'glass-panel text-white/90 hover:text-white hover:border-blue-400/40 hover:bg-white/[0.06]'
        : 'text-white/75 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/[0.04]';

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 disabled:opacity-50 ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor="magnetic"
        data-cursor-label={cursorLabel}
        className={baseClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor="magnetic"
      data-cursor-label={cursorLabel}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
}

