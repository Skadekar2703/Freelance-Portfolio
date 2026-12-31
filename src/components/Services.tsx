import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe, LayoutDashboard, Smartphone } from 'lucide-react';
import { SERVICES } from '../data/services';
import type { ProjectCategory } from '../types/portfolio';

interface ServicesProps {
  onExploreService: (category: Exclude<ProjectCategory, 'All'>) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'website-development': <Globe className="h-6 w-6 text-[#39FF88]" />,
  'mobile-app-development': <Smartphone className="h-6 w-6 text-[#39FF88]" />,
  'crm-business-solutions': <LayoutDashboard className="h-6 w-6 text-[#39FF88]" />,
};

export const Services: React.FC<ServicesProps> = ({ onExploreService }) => {
  return (
    <section
      id="services"
      className="relative border-b border-white/5 bg-[#050505] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#39FF88]">
            Services
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What I Can Build For You
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            End-to-end digital product engineering tailored to your business goals.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0F0D] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#39FF88]/45 hover:bg-[#121512] hover:shadow-[0_0_36px_rgba(57,255,136,0.12)]"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#39FF88]/25 bg-[#39FF88]/10 transition-colors duration-300 group-hover:border-[#39FF88]/60 group-hover:bg-[#39FF88]/15">
                  {SERVICE_ICONS[service.id]}
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#39FF88]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href="#projects"
                  onClick={() => onExploreService(service.filterCategory)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#39FF88] transition-all duration-200 hover:gap-2.5"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
