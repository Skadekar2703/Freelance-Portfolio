import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  projectType: 'Android App' | 'iOS App' | 'Website' | 'Other';
  budget: string;
  description: string;
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  projectType: 'Android App',
  budget: '',
  description: '',
};

const WHATSAPP_NUMBER = '918432703811';
const EMAIL_ADDRESS = 'skadekar00@gmail.com';

const EmailBrandIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 6.5L12 13l8.5-6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhatsAppBrandIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1.01-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38z" />
  </svg>
);

const LinkedInBrandIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const GitHubBrandIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
  </svg>
);

const CONTACT_CHANNELS = [
  {
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    icon: EmailBrandIcon,
    hint: 'Direct inquiry',
    external: false,
  },
  {
    label: 'WhatsApp',
    value: '+91 8432703811',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: WhatsAppBrandIcon,
    hint: 'Quick chat',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/soham-kadekar-22b405365',
    href: 'https://www.linkedin.com/in/soham-kadekar-22b405365/',
    icon: LinkedInBrandIcon,
    hint: 'Professional network',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Skadekar2703',
    href: 'https://github.com/Skadekar2703',
    icon: GitHubBrandIcon,
    hint: 'Code & repositories',
    external: true,
  },
];

interface ContactProps {
  defaultProjectType?: ContactFormState['projectType'];
  eyebrow?: string;
  subtitle?: string;
}

export const Contact: React.FC<ContactProps> = ({
  defaultProjectType = 'Android App',
  eyebrow = 'Get In Touch',
  subtitle = "Let's collaborate and turn your idea into something amazing.",
}) => {
  const [form, setForm] = useState<ContactFormState>({
    ...INITIAL_FORM,
    projectType: defaultProjectType,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedEnquiry, setPreparedEnquiry] = useState<ContactFormState | null>(null);

  const validate = (values: ContactFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (values.phone.replace(/[^\d]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!values.budget.trim()) {
      nextErrors.budget = 'Please select or enter an estimated budget.';
    }

    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description =
        'Please describe your project (at least 15 characters).';
    }

    return nextErrors;
  };

  const buildWhatsappUrl = (data: ContactFormState) => {
    const message = [
      'Hello Soham! I would like to discuss a project:',
      '',
      `*Name:* ${data.fullName.trim()}`,
      `*Email:* ${data.email.trim()}`,
      `*Phone:* ${data.phone.trim()}`,
      `*Project Type:* ${data.projectType}`,
      `*Budget:* ${data.budget.trim()}`,
      `*Description:* ${data.description.trim()}`,
    ].join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (preparedEnquiry) setPreparedEnquiry(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const submittedData = { ...form };
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setPreparedEnquiry(submittedData);
      setForm({ ...INITIAL_FORM, projectType: defaultProjectType });
      setErrors({});
      window.open(buildWhatsappUrl(submittedData), '_blank', 'noopener,noreferrer');
    }, 350);
  };

  const whatsappHref = preparedEnquiry ? buildWhatsappUrl(preparedEnquiry) : undefined;
  const mailtoHref = preparedEnquiry
    ? `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        `Project Enquiry: ${preparedEnquiry.projectType} - ${preparedEnquiry.fullName}`
      )}&body=${encodeURIComponent(
        `Name: ${preparedEnquiry.fullName}\nEmail: ${preparedEnquiry.email}\nPhone: ${preparedEnquiry.phone}\nProject Type: ${preparedEnquiry.projectType}\nBudget: ${preparedEnquiry.budget}\n\nProject Description:\n${preparedEnquiry.description}`
      )}`
    : undefined;

  return (
    <section id="contact" className="relative bg-[#050505] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_bottom,black_30%,transparent_80%)]"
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
            {eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Discuss Your Project
          </h2>
          <p className="mt-3 text-base text-zinc-400">{subtitle}</p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {CONTACT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0D0F0D] p-5 transition-all duration-200 hover:border-[#39FF88]/45 hover:bg-[#121512] hover:shadow-[0_0_24px_rgba(57,255,136,0.09)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39FF88]/25 bg-[#39FF88]/10 text-[#39FF88] transition-colors group-hover:bg-[#39FF88] group-hover:text-[#050505]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-semibold text-white">
                        {channel.label}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        &bull; {channel.hint}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm text-zinc-400 transition-colors group-hover:text-[#39FF88]">
                      {channel.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </motion.div>

          {/* Contact Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-white/10 bg-[#0D0F0D] p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Full Name <span className="text-[#39FF88]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-xl border bg-[#121512] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/10 focus:border-[#39FF88]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Email Address <span className="text-[#39FF88]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#121512] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/10 focus:border-[#39FF88]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Phone Number <span className="text-[#39FF88]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-xl border bg-[#121512] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                      errors.phone
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-white/10 focus:border-[#39FF88]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-projectType"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Project Type <span className="text-[#39FF88]">*</span>
                  </label>
                  <select
                    id="contact-projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#121512] px-4 py-3 text-sm text-white transition-colors focus:border-[#39FF88] focus:outline-none"
                  >
                    <option value="Android App">Android App</option>
                    <option value="iOS App">iOS App</option>
                    <option value="Website">Website</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-budget"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Project Budget <span className="text-[#39FF88]">*</span>
                </label>
                <input
                  id="contact-budget"
                  name="budget"
                  type="text"
                  required
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="e.g., ₹25,000 - ₹50,000 or $500 - $1,500"
                  aria-invalid={Boolean(errors.budget)}
                  className={`w-full rounded-xl border bg-[#121512] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                    errors.budget
                      ? 'border-red-500/70 focus:border-red-400'
                      : 'border-white/10 focus:border-[#39FF88]'
                  }`}
                />
                {errors.budget && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.budget}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-description"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Project Description <span className="text-[#39FF88]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your app idea, key features, timeline, and goals..."
                  aria-invalid={Boolean(errors.description)}
                  className={`w-full resize-none rounded-xl border bg-[#121512] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none ${
                    errors.description
                      ? 'border-red-500/70 focus:border-red-400'
                      : 'border-white/10 focus:border-[#39FF88]'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              {preparedEnquiry && (
                <div
                  role="status"
                  className="rounded-xl border border-[#39FF88]/35 bg-[#39FF88]/10 p-4 text-sm text-zinc-200"
                >
                  <div className="flex items-start gap-2.5 text-[#39FF88]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold">
                        Enquiry ready! Opening WhatsApp...
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">
                        Your project details have been formatted for WhatsApp (+91 8432703811). If WhatsApp didn&apos;t open automatically, click below:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {whatsappHref && (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#39FF88] px-3.5 py-1.5 text-xs font-semibold text-[#050505] hover:bg-[#52ff98]"
                          >
                            <WhatsAppBrandIcon className="h-3.5 w-3.5" />
                            <span>Send on WhatsApp</span>
                          </a>
                        )}
                        {mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#121512] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-[#39FF88]/50 hover:text-[#39FF88]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send via Email</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#39FF88] px-6 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_0_24px_rgba(57,255,136,0.25)] transition-all duration-200 hover:bg-[#52ff98] hover:shadow-[0_0_32px_rgba(57,255,136,0.45)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Preparing WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
