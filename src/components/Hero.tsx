import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { useContent } from '../content';

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC = () => {
  const { profile, ui } = useContent();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-stone/15 blur-[120px]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow mb-8"
          >
            {profile.role} · {profile.alias}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {profile.name}
            <span className="text-scarlet">.</span>
            <span className="mt-4 block text-3xl font-medium leading-tight text-stone sm:text-4xl lg:text-[2.75rem]">
              {profile.headline}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#work" className="btn-primary">
              {ui.hero.ctaWork} <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              {ui.hero.ctaContact}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl border border-stone/30" />
          <div className="relative overflow-hidden rounded-2xl border border-navy-line bg-navy-raised">
            {photoFailed ? (
              <div className="grid-bg flex aspect-[4/5] w-full items-center justify-center">
                <span className="font-display text-8xl font-semibold text-stone/60">FR</span>
              </div>
            ) : (
              <img
                src={profile.photoUrl}
                alt={ui.hero.photoAlt}
                width={800}
                height={1000}
                fetchPriority="high"
                decoding="async"
                onError={() => setPhotoFailed(true)}
                className="aspect-[4/5] w-full object-cover"
              />
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-transparent p-6 pt-20">
              <div className="flex items-center gap-2 font-mono text-xs text-stone-light">
                <MapPin size={13} className="text-scarlet" />
                {profile.location}
              </div>
              <div className="mt-1 font-display text-lg text-white">{ui.hero.disciplines}</div>
            </div>
          </div>
          <div className="absolute -top-3 -left-3 h-6 w-6 bg-scarlet" />
        </motion.div>
      </div>

      <div className="container-x relative mt-20 md:mt-28">
        <dl className="grid grid-cols-1 divide-y divide-navy-line border-y border-navy-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.stats.map((s) => (
            <div key={s.label} className="flex flex-row-reverse items-baseline justify-end gap-4 px-2 py-6 sm:px-8 first:sm:pl-0">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
