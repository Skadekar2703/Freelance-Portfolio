import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  LayoutDashboard,
  Smartphone,
  Sprout,
} from 'lucide-react';
import { MOBILE_APPS } from '../data/mobileApps';
import { CRM_PROJECTS, WEBSITE_PROJECTS } from '../data/webProjects';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { Contact } from '../components/Contact';
import { TechIcon } from '../components/TechIcons';
import type { PortfolioProject } from '../types/portfolio';

const ALL_PROJECTS: PortfolioProject[] = [
  ...WEBSITE_PROJECTS,
  ...CRM_PROJECTS,
  ...MOBILE_APPS,
];

export const AppDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = ALL_PROJECTS.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.name} — ${project.categoryLabel} | Soham Kadekar`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', `${project.name}: ${project.shortDescription}`);
    }
    return () => {
      document.title = 'Soham Kadekar — Freelance Web, Mobile & CRM Developer';
    };
  }, [project]);

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
          404 &bull; Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          Project Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm text-zinc-400">
          The requested project could not be located.
        </p>
        <Link
          to="/#projects"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#39FF88] px-5 py-3 text-sm font-semibold text-[#050505] hover:bg-[#52ff98]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  const isMobile = project.kind === 'mobile';
  const isCrm = project.filterCategory === 'CRM Systems';

  return (
    <div className="bg-[#050505]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/5 bg-[#050505] pt-8 pb-14 sm:pt-12 sm:pb-16">
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D0F0D] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#39FF88]/50 hover:text-[#39FF88]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#0B0D0B]/90 p-6 backdrop-blur-sm sm:p-9 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              {/* App Logo (Mobile Apps only) */}
              {isMobile && (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#39FF88]/30 bg-[#121512] shadow-[0_0_28px_rgba(57,255,136,0.12)] sm:h-24 sm:w-24">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Sprout className="h-10 w-10 text-[#39FF88]" aria-hidden="true" />
                  )}
                </div>
              )}

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39FF88]/30 bg-[#39FF88]/10 px-3 py-1 font-mono text-xs font-medium text-[#39FF88]">
                  {isMobile ? (
                    <Smartphone className="h-3.5 w-3.5" />
                  ) : isCrm ? (
                    <LayoutDashboard className="h-3.5 w-3.5" />
                  ) : (
                    <Globe className="h-3.5 w-3.5" />
                  )}
                  {project.categoryLabel}
                </span>

                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {project.name}
                </h1>

                <p className="mt-2 max-w-2xl text-base text-zinc-400 sm:text-lg">
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="shrink-0">
              {isMobile ? (
                <a
                  href={project.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={project.apkDownloadFilename}
                  className="inline-flex w-fit items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#39FF88] px-5 py-3 text-sm font-bold text-[#050505] shadow-[0_0_24px_rgba(57,255,136,0.28)] transition-all hover:bg-[#52ff98] hover:shadow-[0_0_32px_rgba(57,255,136,0.45)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download APK / Install App</span>
                </a>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#39FF88] px-5 py-3 text-sm font-bold text-[#050505] shadow-[0_0_24px_rgba(57,255,136,0.28)] transition-all hover:bg-[#52ff98] hover:shadow-[0_0_32px_rgba(57,255,136,0.45)]"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SCREENSHOTS GALLERY (Mobile Apps only) */}
      {isMobile && (
        <section className="border-b border-white/5 bg-[#050505] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ScreenshotGallery
              appName={project.name}
              screenshots={project.screenshots}
            />
          </div>
        </section>
      )}

      {/* 2. TECHNOLOGY STACK & ARCHITECTURE (Above Project Description) */}
      <section className="border-b border-white/5 bg-[#0D0F0D] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
              Proposed Client-Ready Architecture
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Technology Stack
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Full-stack architecture tailored for {project.name}&apos;s business
              requirements and production scalability.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {project.techArchitecture
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-white/10 bg-[#121512] p-5 transition-colors duration-200 hover:border-[#39FF88]/35"
                >
                  <h3 className="border-b border-white/8 pb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {group.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0D0F0D] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#39FF88]/45 hover:text-white"
                      >
                        <TechIcon
                          iconKey={tech.iconKey}
                          className="h-4 w-4 shrink-0"
                        />
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 3. PROJECT DESCRIPTION */}
      <section className="border-b border-white/5 bg-[#050505] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Project Overview + Design & Experience */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
                Project Overview
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                About {project.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {project.overview}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D0F0D] p-6 lg:col-span-5">
              <h3 className="font-display text-base font-bold text-white">
                Design &amp; Experience
              </h3>
              <ul className="mt-4 space-y-3">
                {project.uiHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39FF88]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Functionality (Pointwise Modules) */}
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
              Capabilities &amp; Modules
            </span>
            <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              Core Functionality
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.coreFeatures.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-white/10 bg-[#0D0F0D] p-6 transition-colors duration-200 hover:border-[#39FF88]/30"
                >
                  <h4 className="font-display text-base font-bold text-white">
                    {group.title}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39FF88]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT SECTION WITH NEW HEADING */}
      <Contact
        defaultProjectType={isMobile ? 'Android App' : 'Website'}
        eyebrow="WANT A PROJECT LIKE THIS?"
        subtitle="Have an idea or looking for a digital solution? Let's collaborate and bring your vision to life."
      />
    </div>
  );
};
