import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Sprout,
} from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';

interface ProjectCardProps {
  project: PortfolioProject;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isMobile = project.kind === 'mobile';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0D0B] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#39FF88]/40 hover:bg-[#101310] hover:shadow-[0_0_36px_rgba(57,255,136,0.08)] sm:p-8">
      <div>
        {/* Top Row: App Logo (Mobile only) + Category Tag */}
        <div className="flex items-center justify-between gap-4">
          {isMobile && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#151815] transition-colors duration-300 group-hover:border-[#39FF88]/30">
              {project.logo ? (
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Sprout
                  className="h-5 w-5 text-zinc-200 transition-colors group-hover:text-[#39FF88]"
                  aria-hidden="true"
                />
              )}
            </div>
          )}

          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 transition-colors group-hover:text-[#39FF88]/80">
            {project.categoryLabel}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        {/* Clean Divider + Tech Stack List */}
        <div className="mt-6 border-t border-white/[0.06] pt-5">
          <ul className="space-y-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-2.5 text-xs font-medium text-zinc-300"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#39FF88]/80"
                  aria-hidden="true"
                />
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Minimalist Bottom Action Row: Left = Details, Right = Install APK / Visit */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-200 group-hover:gap-2.5 group-hover:text-[#39FF88]"
        >
          <span>View Project Details</span>
          <ArrowRight className="h-4 w-4 text-[#39FF88]" aria-hidden="true" />
        </Link>

        {isMobile ? (
          <a
            href={project.apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={project.apkDownloadFilename}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#39FF88]/35 bg-[#39FF88]/10 px-3.5 py-1.5 text-xs font-semibold text-[#39FF88] transition-all hover:bg-[#39FF88] hover:text-[#050505]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Install APK</span>
          </a>
        ) : (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#39FF88]/35 bg-[#39FF88]/10 px-3.5 py-1.5 text-xs font-semibold text-[#39FF88] transition-all hover:bg-[#39FF88] hover:text-[#050505]"
          >
            <span>Visit</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};
