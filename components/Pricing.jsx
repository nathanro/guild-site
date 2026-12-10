'use client';

import { motion } from 'framer-motion';
import { getCommunityLoginUrl, getPrimaryCtaUrl } from '../lib/urls';

const includes = [
  'Your AI Biz — All-in-One package',
  'AI Biz private community access',
  'Complete professional tool stack',
  'Live training & workshops',
  'Done-for-you playbooks',
  'White-label templates',
  'Practical guides & resources',
  'Priority support',
];

const Check = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-primary shrink-0"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function Pricing() {
  const goToPrimaryCta = () => {
    window.location.href = getPrimaryCtaUrl();
  };

  return (
    <section id="pricing" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-5">Pricing</p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] tracking-tight text-cream mb-6">
              All-in-One.
              <br />
              <em className="text-muted">Community included.</em>
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-8 max-w-md">
              AI Biz community access is included in Your AI Biz — All-in-One.
              Founding Member pricing is for the first clients who join at this
              rate and keep it only while subscribed.
            </p>
            <div className="flex flex-col gap-3 text-sm text-muted">
              <div className="flex items-center gap-2">
                <Check /> Cancel anytime
              </div>
              <div className="flex items-center gap-2">
                <Check /> No refunds — see our cancellation policy
              </div>
              <div className="flex items-center gap-2">
                <Check />
                <a
                  href={getCommunityLoginUrl()}
                  className="text-cream/80 hover:text-cream underline underline-offset-2"
                >
                  Current members: log in to the community
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] blur-2xl pointer-events-none" />

            <div className="relative card !bg-surface !rounded-3xl p-8 lg:p-10 !border-white/10">
              <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest2 text-muted">
                  Your AI Biz — All-in-One
                </span>
                <span className="inline-flex items-center rounded-full bg-primary/10 border border-primary/25 px-3 py-1 font-mono text-[11px] text-primary">
                  Founding Member
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-serif text-7xl text-cream">$197</span>
                <span className="text-muted">/month</span>
              </div>
              <p className="text-sm text-muted mb-4">
                Founding Member price for the first 50 clients, locked only while
                you stay subscribed.
              </p>
              <p className="text-sm text-cream/85 mb-8">
                Free setup for the first 20 Founding Members.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 mb-9">
                {includes.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <Check />
                    <span className="text-[14px] text-cream/85">{item}</span>
                  </div>
                ))}
              </div>

              <button onClick={goToPrimaryCta} className="btn-primary w-full">
                Get Your AI Biz
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <p className="text-center text-xs text-muted mt-4">
                Billed monthly · Cancel anytime · No refunds
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}