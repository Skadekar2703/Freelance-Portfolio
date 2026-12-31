import React from 'react';
import { motion } from 'framer-motion';
import { TECH_CATEGORIES } from '../data/techStack';
import { TechIcon } from './TechIcons';

export const TechStack: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative border-b border-white/5 bg-[#0D0F0D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
            Tech Stack
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technologies I Work With
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Tools and technologies I use to build modern digital solutions.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECH_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className={`rounded-2xl border border-white/8 bg-[#121512] p-6 transition-all duration-300 hover:border-[#39FF88]/35 hover:shadow-[0_0_28px_rgba(57,255,136,0.08)] ${
                idx === TECH_CATEGORIES.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">{category.subtitle}</p>
                </div>
                <span className="rounded-md bg-[#39FF88]/10 px-2 py-0.5 font-mono text-xs font-medium text-[#39FF88]">
                  {category.items.length}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-2 rounded-xl border border-white/8 bg-[#0D0F0D] px-3 py-2 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-[#39FF88]/45 hover:bg-[#050505] hover:text-white"
                  >
                    <TechIcon
                      iconKey={tech.iconKey}
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
