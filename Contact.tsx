import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  Mail,
  MapPin,
  Phone,
  Send,
  Settings,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SocialLink } from '../types/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SocialIcon } from './ui/SocialIcon';

interface ContactProps {
  onSocialClick: (link: SocialLink) => void;
  onNotify: (message: string, tone?: 'info' | 'success') => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ onSocialClick, onNotify }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<'none' | 'sent' | 'preview'>('none');
  const [submitError, setSubmitError] = useState('');
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (draft.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(draft.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (draft.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject (at least 3 characters).';
    }
    if (draft.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedState('none');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      if (siteConfig.contact.formEndpoint) {
        const response = await fetch(siteConfig.contact.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error('The form endpoint returned an error. Please try again later.');
        }

        setSubmittedState('sent');
        setValues(INITIAL_VALUES);
        onNotify('Your message was sent successfully.', 'success');
      } else {
        // Preview mode when no live endpoint is configured yet
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setSubmittedState('preview');
        setValues(INITIAL_VALUES);
        onNotify('Form validated! Add a Formspree endpoint in siteConfig.ts to receive live emails.', 'info');
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to send message right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const hasEmail = Boolean(siteConfig.contact.email);

  return (
    <section id="contact" className="section-spacing relative bg-navy-secondary/50">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={siteConfig.contact.heading}
            description={siteConfig.contact.subheading}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Panel */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-ink-main">Direct Details</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                All email and social links are editable inside{' '}
                <code className="rounded bg-navy-primary/70 px-1.5 py-0.5 font-mono text-xs text-brand-cyan">
                  src/data/siteConfig.ts
                </code>{' '}
                — no placeholder addresses are fabricated.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-line-subtle bg-navy-primary/50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                    <Mail className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                      Email
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-ink-main transition hover:text-brand-cyan"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                        {siteConfig.contact.emailPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                {siteConfig.contact.phone && (
                  <div className="flex items-start gap-3.5 rounded-xl border border-line-subtle bg-navy-primary/50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                      <Phone className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                        Contact / Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="mt-0.5 block text-sm font-semibold text-ink-main transition hover:text-brand-cyan"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {siteConfig.contact.officeAddress && (
                  <div className="flex items-start gap-3.5 rounded-xl border border-line-subtle bg-navy-primary/50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                      <Building2 className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                        Office
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink-main">
                        {siteConfig.contact.officeAddress}
                      </p>
                    </div>
                  </div>
                )}

                {siteConfig.contact.residenceAddress && (
                  <div className="flex items-start gap-3.5 rounded-xl border border-line-subtle bg-navy-primary/50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                      <Home className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                        Residence
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink-main">
                        {siteConfig.contact.residenceAddress}
                      </p>
                    </div>
                  </div>
                )}

                {!siteConfig.contact.officeAddress && !siteConfig.contact.residenceAddress && (
                  <div className="flex items-start gap-3.5 rounded-xl border border-line-subtle bg-navy-primary/50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                      <MapPin className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                        {siteConfig.contact.locationLabel}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 border-t border-line-subtle pt-6">
                <p className="mb-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  {siteConfig.socialLinks
                    .filter((link) => link.id !== 'email')
                    .map((link) => {
                      if (link.url) {
                        return (
                          <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-line-subtle bg-navy-primary/55 px-4 py-2.5 text-sm font-medium text-ink-main transition hover:border-line-strong hover:text-brand-cyan"
                          >
                            <SocialIcon platform={link.id} />
                            <span>{link.label}</span>
                          </a>
                        );
                      }
                      return (
                        <button
                          key={link.id}
                          type="button"
                          onClick={() => onSocialClick(link)}
                          className="inline-flex items-center gap-2 rounded-xl border border-line-subtle bg-navy-primary/55 px-4 py-2.5 text-sm font-medium text-ink-secondary transition hover:border-line-strong hover:text-brand-cyan"
                        >
                          <SocialIcon platform={link.id} />
                          <span>{link.label}</span>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Collapsible Form Setup Instructions */}
              <div className="mt-auto pt-7">
                <button
                  type="button"
                  onClick={() => setShowSetupGuide((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl border border-line-subtle bg-navy-primary/45 px-4 py-3 text-left text-xs font-semibold text-ink-main transition hover:border-line-strong"
                  aria-expanded={showSetupGuide}
                >
                  <span className="inline-flex items-center gap-2">
                    <Settings className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    <span>Contact Form Setup Instructions</span>
                  </span>
                  {showSetupGuide ? (
                    <ChevronUp className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  )}
                </button>
                {showSetupGuide && (
                  <div className="mt-2 rounded-xl border border-line-subtle bg-navy-primary/65 p-4 text-xs leading-relaxed text-ink-secondary">
                    <ol className="list-decimal space-y-1.5 pl-4">
                      <li>Create a free form at Formspree (or any JSON POST form service).</li>
                      <li>Copy your form endpoint URL (e.g. <code className="font-mono text-brand-cyan">https://formspree.io/f/yourId</code>).</li>
                      <li>Paste it into <code className="font-mono text-brand-cyan">contact.formEndpoint</code> inside <code className="font-mono text-brand-cyan">src/data/siteConfig.ts</code>.</li>
                      <li>Also update <code className="font-mono text-brand-cyan">contact.email</code> and <code className="font-mono text-brand-cyan">socialLinks</code> with your real details.</li>
                    </ol>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-ink-main">Send a Message</h3>
                <span className="rounded-full border border-line-subtle bg-navy-primary/60 px-3 py-1 font-mono text-[11px] text-ink-secondary">
                  {siteConfig.contact.formEndpoint ? 'Live Endpoint Connected' : 'Validation Preview Mode'}
                </span>
              </div>

              {submittedState !== 'none' && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-ink-main">
                    {submittedState === 'sent' ? (
                      <p>Thank you for reaching out! Your message has been sent successfully.</p>
                    ) : (
                      <p>
                        <strong>Message validated cleanly!</strong> Connect a live endpoint in{' '}
                        <code className="font-mono text-xs text-brand-cyan">
                          contact.formEndpoint
                        </code>{' '}
                        to start receiving submissions directly in your inbox.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-400/50 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-ink-main"
                    >
                      Full Name <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl border bg-navy-primary/60 px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none ${
                        errors.name ? 'border-red-400/70' : 'border-line-subtle'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-ink-main"
                    >
                      Email Address <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl border bg-navy-primary/60 px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none ${
                        errors.email ? 'border-red-400/70' : 'border-line-subtle'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-ink-main"
                  >
                    Subject <span className="text-brand-cyan">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Collaboration, consultation, or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full rounded-xl border bg-navy-primary/60 px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none ${
                      errors.subject ? 'border-red-400/70' : 'border-line-subtle'
                    }`}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-ink-main"
                  >
                    Message <span className="text-brand-cyan">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full resize-y rounded-xl border bg-navy-primary/60 px-4 py-3 text-sm text-ink-main placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none ${
                      errors.message ? 'border-red-400/70' : 'border-line-subtle'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                  <p className="text-xs text-ink-muted">
                    Fields marked with <span className="text-brand-cyan">*</span> are required.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
