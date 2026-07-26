import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  IndianRupee,
  MapPin,
  Send,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { CAREERS_EMAIL } from '../../lib/site';

const responsibilities = [
  'Generate leads and approach potential clients.',
  'Present our website design and digital services.',
  'Understand client requirements and recommend suitable solutions.',
  'Follow up with prospects until the deal is closed.',
  'Represent our brand professionally and build lasting client relationships.',
];

const requirements = [
  'Excellent communication and interpersonal skills.',
  'Self-motivated and target-driven.',
  'Basic understanding of websites and digital services is a plus (training will be provided if needed).',
  'Ability to meet clients across Bengaluru when required.',
];

const perks = [
  'Work part-time or full-time — your choice.',
  'Earn 15% commission on every successful sale.',
  'Unlimited earning potential.',
  'Flexible working hours.',
  'Sales training and marketing support.',
  'Grow with a fast-growing digital agency.',
  'High performers may be considered for future leadership roles.',
];

export const CareersPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CAREERS_EMAIL}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error('Failed to send');
      setSubmitted(true);
      form.reset();
    } catch {
      // Fallback: open mail client with intro details (resume must be attached manually)
      const name = String(data.get('name') || '');
      const phone = String(data.get('phone') || '');
      const email = String(data.get('email') || '');
      const intro = String(data.get('introduction') || '');
      const subject = encodeURIComponent('Sales Executive Application — Velniq Labs');
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nIntroduction:\n${intro}\n\n(Please attach your resume before sending.)`
      );
      window.location.href = `mailto:${CAREERS_EMAIL}?subject=${subject}&body=${body}`;
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pb-14">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,180,216,0.2),transparent_50%)] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-10 sm:pb-12">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 border border-brand-400/30 text-[10px] font-black uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5" />
                Careers at Velniq Labs
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                Hiring now
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white tracking-tight leading-[1.1]">
              Build your career. Earn what you close.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Join our sales team in Bengaluru and help businesses get online with affordable,
              professional website design. Flexible hours, clear commission, and real growth.
            </p>
          </div>
        </div>
      </section>

      {/* Role overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <ScrollReveal>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
                  Open role
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
                  Sales Executive (Commission-Based)
                </h2>
                <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    Bengaluru, Karnataka (On-site / Field Sales)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-500" />
                    Full-time or part-time
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-brand-500" />
                    15% commission · no fixed salary
                  </span>
                </div>
              </div>
              <a
                href="#apply"
                className="btn-primary self-start text-sm shrink-0"
              >
                Apply now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              {[
                { icon: IndianRupee, title: '15% per sale', desc: 'Commission on every closed deal' },
                { icon: Target, title: 'No earning cap', desc: 'More clients = higher income' },
                { icon: Users, title: 'Flexible fit', desc: 'Students, freelancers & pros welcome' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 px-4 py-3.5 space-y-1"
                >
                  <item.icon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  <p className="text-sm font-bold text-slate-900 dark:text-white font-display">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* About + Compensation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <ScrollReveal className="space-y-3">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
              About the role
            </p>
            <h3 className="text-xl font-extrabold font-display text-slate-900 dark:text-white">
              Help businesses establish their online presence
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We&apos;re looking for motivated, confident Sales Executives to introduce our website
              design and digital solutions to businesses across Bengaluru.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This is a flexible, commission-based opportunity — full-time or part-time. Whether
              you&apos;re a student, freelancer, working professional, or looking for extra income,
              you&apos;re welcome to apply.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.05} className="rounded-2xl bg-navy-950 text-white p-6 sm:p-7 space-y-3">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-400">
              Compensation
            </p>
            <h3 className="text-xl font-extrabold font-display">Commission-only · 15% per sale</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              There is <strong className="text-white">no fixed monthly salary</strong>. You earn{' '}
              <strong className="text-brand-300">15% commission on every successful sale</strong>{' '}
              you close. There is <strong className="text-white">no limit</strong> to how much you
              can earn — the more clients you bring in, the higher your income.
            </p>
            <p className="text-xs text-slate-400 pt-1">
              Example: close a ₹33,999 package → you earn ~₹5,100 on that sale.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Responsibilities / Requirements / Why join */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <ScrollReveal className="space-y-3">
            <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
              Responsibilities
            </h3>
            <ul className="space-y-2">
              {responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.05} className="space-y-3">
            <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
              Requirements
            </h3>
            <ul className="space-y-2">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <Check className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="space-y-3">
            <h3 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
              Why join us?
            </h3>
            <ul className="space-y-2">
              {perks.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Apply form */}
      <section id="apply" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 scroll-mt-24">
        <ScrollReveal className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs uppercase font-extrabold tracking-widest text-brand-600 dark:text-brand-400">
              Interested?
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              Send your resume
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Share a short introduction and attach your resume. Applications go directly to{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">{CAREERS_EMAIL}</span>.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-2">
              <Check className="w-8 h-8 text-emerald-500 mx-auto" />
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                Application sent
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Thanks for applying. We&apos;ll review your resume and get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline pt-2"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 space-y-4"
              encType="multipart/form-data"
            >
              <input type="hidden" name="_subject" value="Sales Executive Application — Velniq Labs" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Full name *</span>
                  <input
                    name="name"
                    required
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                    placeholder="Your name"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone *</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                    placeholder="+91 …"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Email *</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Brief introduction *
                </span>
                <textarea
                  name="introduction"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500/40 resize-y"
                  placeholder="Tell us about your sales experience, availability (part-time/full-time), and why you'd like to join…"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Resume (PDF / DOC) *
                </span>
                <input
                  name="attachment"
                  type="file"
                  required
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="w-full text-sm text-slate-600 dark:text-slate-400 file:mr-3 file:rounded-full file:border-0 file:bg-brand-500/15 file:px-4 file:py-2 file:text-xs file:font-bold file:text-brand-700 dark:file:text-brand-300"
                />
              </label>

              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full justify-center text-sm disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {sending ? 'Sending…' : 'Send Resume'}
              </button>

              <p className="text-[11px] text-center text-slate-500">
                By submitting, you agree we may contact you about this role at Velniq Labs.
              </p>
            </form>
          )}
        </ScrollReveal>
      </section>
    </div>
  );
};
