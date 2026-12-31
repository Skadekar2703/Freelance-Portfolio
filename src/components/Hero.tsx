import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const ROLES = [
  'Freelance Web Developer',
  'Android App Developer',
  'Full-Stack Developer',
  'CRM Developer',
];

const GREETING_TEXT = 'Hi, I am';
const NAME_TEXT = 'SOHAM KADEKAR';

export const Hero: React.FC = () => {
  const [introChars, setIntroChars] = useState(0);
  const fullIntro = `${GREETING_TEXT}\n${NAME_TEXT}`;
  const introDone = introChars >= fullIntro.length;

  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing animation for the main heading introduction
  useEffect(() => {
    if (introChars >= fullIntro.length) return;
    const timer = window.setTimeout(() => {
      setIntroChars((prev) => prev + 1);
    }, 45);
    return () => window.clearTimeout(timer);
  }, [introChars, fullIntro.length]);

  // Smooth typewriter cycle for roles after intro finishes
  useEffect(() => {
    if (!introDone) return;

    const currentRole = ROLES[roleIndex];
    let timeout: number;

    if (!isDeleting && roleText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setRoleText(currentRole.slice(0, roleText.length + 1));
      }, 65);
    } else if (!isDeleting && roleText.length === currentRole.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && roleText.length > 0) {
      timeout = window.setTimeout(() => {
        setRoleText(currentRole.slice(0, roleText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => window.clearTimeout(timeout);
  }, [introDone, isDeleting, roleIndex, roleText]);

  const typedSlice = fullIntro.slice(0, introChars);
  const [typedGreeting, typedName = ''] = typedSlice.split('\n');

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/5 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      {/* Minimal dark grid background with radial fade */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      {/* Subtle ambient green glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#39FF88]/8 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#39FF88]/30 bg-[#0D0F0D] px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-[0_0_20px_rgba(57,255,136,0.08)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#39FF88] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#39FF88]" />
            </span>
            <span>Available for Freelance Projects</span>
          </div>

          {/* Main Heading with typing reveal */}
          <div className="mt-5 min-h-[76px] sm:min-h-[96px]">
            <p className="font-mono text-base font-medium tracking-wide text-zinc-400 sm:text-lg">
              {typedGreeting}
              {!introDone && introChars <= GREETING_TEXT.length && (
                <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#39FF88] align-middle" />
              )}
            </p>
            <h1 className="mt-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {typedName}
              {!introDone && introChars > GREETING_TEXT.length && (
                <span className="ml-1 inline-block h-9 w-[3px] animate-pulse bg-[#39FF88] align-middle sm:h-12" />
              )}
            </h1>
          </div>

          {/* Cycling Role Line */}
          <div className="mt-1.5 flex min-h-[32px] items-center font-mono text-lg font-semibold text-[#39FF88] sm:text-xl">
            <span className="mr-2 text-zinc-500">&gt;</span>
            <span>{roleText}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-5 w-[2px] animate-[pulse_0.9s_ease-in-out_infinite] bg-[#39FF88]"
            />
          </div>

          {/* Short Introduction */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I&apos;m a freelance developer passionate about building modern websites,
            powerful mobile applications and scalable business solutions. I help
            businesses turn their ideas into functional, user-friendly digital
            products.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#39FF88] px-6 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_0_24px_rgba(57,255,136,0.28)] transition-all duration-200 hover:bg-[#52ff98] hover:shadow-[0_0_32px_rgba(57,255,136,0.45)]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0D0F0D] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#39FF88]/60 hover:bg-[#121512] hover:text-[#39FF88] hover:shadow-[0_0_20px_rgba(57,255,136,0.12)]"
            >
              <Sparkles className="h-4 w-4 text-[#39FF88]" />
              <span>Explore My Work</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="group relative flex items-center justify-center">
            {/* Subtle outer orbital ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full border border-[#39FF88]/15 transition-all duration-500 group-hover:scale-105 group-hover:border-[#39FF88]/35"
            />
            {/* Soft neon radial backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#39FF88]/15 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
            />

            {/* Circular Photo Frame */}
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-[#39FF88]/70 bg-[#0D0F0D] shadow-[0_0_45px_rgba(57,255,136,0.2)] transition-all duration-300 group-hover:scale-[1.02] group-hover:border-[#39FF88] group-hover:shadow-[0_0_60px_rgba(57,255,136,0.32)] sm:h-76 sm:w-76 lg:h-84 lg:w-84">
              <img
                src="/images/self_photo.jpg"
                alt="Soham Kadekar — Freelance Web, Mobile & CRM Developer"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
