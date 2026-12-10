'use client';

import { motion } from 'framer-motion';
import { getPrimaryCtaUrl } from '../lib/urls';
import { useReveal } from '../lib/motion';

export default function FinalCTA() {
  const primaryCta = getPrimaryCtaUrl();
  const motionProps = useReveal(24, 0.7);

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <motion.div className="max-w-3xl mx-auto text-center relative" {...motionProps}>
        <h2 className="font-serif text-5xl lg:text-7xl leading-[1.02] tracking-tight text-cream mb-6">
          Ready for
          <br />
          <em className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
            Your AI Biz?
          </em>
        </h2>
        <p className="text-lg text-muted max-w-xl mx-auto mb-10 leading-relaxed">
          Get your GoHighLevel account, AI Employee Unlimited, training, and
          the AI Biz community in one All-in-One plan.
        </p>
        <a href={primaryCta} className="btn-primary !px-10 !py-4 !text-base inline-flex">
          Get Your AI Biz
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}