import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MOBILE_APPS } from '../data/mobileApps';
import { CRM_PROJECTS, WEBSITE_PROJECTS } from '../data/webProjects';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

const CATEGORIES: ProjectCategory[] = ['All', 'Websites', 'Mobile Apps', 'CRM Systems'];

const ALL_PROJECTS: PortfolioProject[] = [
  ...WEBSITE_PROJECTS,
  ...CRM_PROJECTS,
  ...MOBILE_APPS,
];

interface ProjectsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return ALL_PROJECTS;
    return ALL_PROJECTS.filter((project) => project.filterCategory === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative border-b border-white/5 bg-[#0D0F0D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
              Portfolio
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projects &amp; Work
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Explore some of the digital solutions I build.
            </p>
          </motion.div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-[#39FF88] bg-[#39FF88] text-[#050505] shadow-[0_0_20px_rgba(57,255,136,0.3)]'
                      : 'border border-white/10 bg-[#121512] text-zinc-300 hover:border-[#39FF88]/45 hover:text-[#39FF88]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const key = project.kind === 'mobile' ? project.slug : project.id;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className="flex"
              >
                <div className="flex w-full [&>article]:w-full">
                  <ProjectCard project={project} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
