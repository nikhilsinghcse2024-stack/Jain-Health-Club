import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionProps {
  id: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  children: React.ReactNode;
}

export function Section({
  id,
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
  children,
}: SectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {(kicker || title || subtitle) && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`mb-10 md:mb-12 ${
              align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {kicker && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A373] mb-2.5">
                {kicker}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold uppercase tracking-tight text-[#F7F3EE] leading-[1.05]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3.5 text-sm sm:text-base text-[#9CA3B5] leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
