import React from 'react';
import { motion } from 'motion/react';

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children,
  delay = 0,
  className,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHeader: React.FC<{
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}> = ({ id, index, eyebrow, title, description, aside }) => (
  <Reveal className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-mono text-xs text-scarlet" aria-hidden="true">
          {index}
        </span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 id={id} className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{description}</p>}
    </div>
    {aside}
  </Reveal>
);
