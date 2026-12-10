'use client';

import { motion } from 'framer-motion';
import {
  APPROVED_INCLUDES,
  CANCELLATION_POLICY_SHORT,
  WALLET_REFUND_NOTE,
} from '../lib/offer';
import { getCommunityLoginUrl, getPrimaryCtaUrl } from '../lib/urls';
import { useReveal } from '../lib/motion';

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
  const primaryCta = getPrimaryCtaUrl();
  const communityUrl = getCommunityLoginUrl();
  const leftMotion = useReveal(20);
  const cardMotion = useReveal(28, 0.7);

  return (
    <section id="pricing" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div {...leftMotion}>
            <p className="eyebrow mb-5">Pricing</p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] tracking-tight text-cream mb-6">
              Founding Member
              <br />
              <em className="text-muted">All-in-One.</em>
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-6 max-w-md">
              AI Biz community access is included in Your AI Biz — All-in-One at
              $197/month for Founding Members (first 50 clients; rate kept only
              while subscribed).
            </p>
            <p className="text-sm text-muted leading-relaxed mb-6 max-w-md">
              After the founding period: $297/month plus $497 setup. Setup is free
              for clients 1–20 and $249 for clients 21–50. Phone number fees,
              SMS, voice minutes, and carrier fees are billed from your prepaid
              wallet with auto-recharge. WhatsApp is not included.
            </p>
            <div className="space-y-3 text-sm text-muted max-w-md">
              <p className="text-cream/90">{CANCELLATION_POLICY_SHORT}</p>
              <p>{WALLET_REFUND_NOTE}</p>
              <div className="flex items-start gap-2 pt-2">
                <Check />
                <a
                  href={communityUrl}
                  className="text-cream/80 hover:text-cream underline underline-offset-2 break-words min-w-0"
                >
                  Current members: log in to the community
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div className="relative" {...cardMotion}>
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
                Founding Member pricing for the first 50 clients, locked only while
                you stay subscribed.
              </p>
              <p className="text-sm text-cream/85 mb-6">
                Free setup for clients 1–20. $249 setup for clients 21–50.
              </p>

              <div className="grid grid-cols-1 gap-y-3 mb-9">
                {APPROVED_INCLUDES.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <Check />
                    <span className="text-[14px] text-cream/85">{item}</span>
                  </div>
                ))}
              </div>

              <a href={primaryCta} className="btn-primary w-full justify-center">
                Get Your AI Biz
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <p className="text-center text-xs text-muted mt-4 leading-relaxed">
                {CANCELLATION_POLICY_SHORT}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}