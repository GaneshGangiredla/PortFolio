import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../config/portfolioData';
import SectionHeading from './SectionHeading';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  description: '',
};

export default function Contact() {
  const { personal, contact } = portfolioData;
  const { serviceId, templateId, publicKey } = contact.emailjs;
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Ganesh,\n\n${form.description.trim()}\n\nBest regards,\n${form.fullName.trim()}\n${form.email.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    if (!isEmailJsConfigured) {
      // Do NOT pretend the message was sent when EmailJS credentials are missing.
      setStatus({
        type: 'unconfigured',
        message:
          'Direct form sending is awaiting EmailJS configuration (.env). Use the "Open in Email App" button below to send this message directly to ganeshgangiredla65@gmail.com.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.description.trim(),
          to_email: personal.email,
        },
        { publicKey }
      );
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent. I will get back to you shortly.',
      });
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message: `Unable to send via EmailJS right now. Please email me directly at ${personal.email}.`,
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full rounded-xl px-4 py-3 text-sm bg-slate-50/90 dark:bg-surface-950/70 border text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/40';

  return (
    <section
      id="contact"
      className="section-padding relative"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          subtitle={contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Direct Contact
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Prefer reaching out directly? Use email, phone, or connect on LinkedIn and GitHub.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={personal.social.email}
                      className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 break-all transition-colors"
                    >
                      {personal.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.06] transition-colors shrink-0"
                    title="Copy email"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={personal.phoneHref}
                      className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/70 dark:border-white/[0.08] flex flex-wrap gap-3">
                <a
                  href={personal.social.email}
                  className="btn-primary flex-1 min-w-[140px] py-2.5 text-xs"
                >
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2.5 px-4 text-xs"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2.5 px-4 text-xs"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {!isEmailJsConfigured && (
              <div className="rounded-2xl p-4 bg-amber-500/[0.08] border border-amber-500/25 flex items-start gap-3">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 dark:text-amber-200/90 leading-relaxed">
                  <strong>Setup note:</strong> EmailJS keys aren&apos;t configured yet. Add{' '}
                  <code className="font-mono">VITE_EMAILJS_*</code> values in{' '}
                  <code className="font-mono">.env</code> (see{' '}
                  <code className="font-mono">.env.example</code>) to enable instant in-page
                  email delivery. Until then, visitors can send straight from their email app.
                </p>
              </div>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${
                      errors.fullName
                        ? 'border-rose-500/70'
                        : 'border-slate-300/80 dark:border-white/[0.1] focus:border-indigo-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBase} ${
                      errors.email
                        ? 'border-rose-500/70'
                        : 'border-slate-300/80 dark:border-white/[0.1] focus:border-indigo-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Subject <span className="text-rose-500">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity, collaboration, or question..."
                  aria-invalid={Boolean(errors.subject)}
                  className={`${inputBase} ${
                    errors.subject
                      ? 'border-rose-500/70'
                      : 'border-slate-300/80 dark:border-white/[0.1] focus:border-indigo-500'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Tell me about the role, team, or opportunity..."
                  aria-invalid={Boolean(errors.description)}
                  className={`${inputBase} resize-y min-h-[128px] ${
                    errors.description
                      ? 'border-rose-500/70'
                      : 'border-slate-300/80 dark:border-white/[0.1] focus:border-indigo-500'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.description}</p>
                )}
              </div>

              {/* Status Alerts */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs sm:text-sm text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}
              {status.type === 'unconfigured' && (
                <div
                  role="status"
                  className="flex flex-col gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-amber-800 dark:text-amber-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="btn-secondary self-start text-xs py-2 px-4"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open in Email App
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Message
                    </>
                  )}
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isEmailJsConfigured
                    ? 'Powered by EmailJS'
                    : 'Validates input & prepares email'}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
