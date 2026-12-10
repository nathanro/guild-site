'use client';

import { motion } from 'framer-motion';
import { getPrimaryCtaUrl } from '../lib/urls';

export default function FinalCTA() {
  const goToPrimaryCta = () => {
    window.location.href = getPrimaryCtaUrl();
  };

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        className="max-w-3xl mx-auto text-center relative"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="font-serif text-5xl lg:text-7xl leading-[1.02] tracking-tight text-cream mb-6">
          Stop paying for
          <br />
          <em className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
            ten subscriptions.
          </em>
        </h2>
        <p className="text-lg text-muted max-w-xl mx-auto mb-10 leading-relaxed">
          Replace scattered tool bills with Your AI Biz — All-in-One and get the
          community, training, and stack in one place.
        </p>
        <button onClick={goToPrimaryCta} className="btn-primary !px-10 !py-4 !text-base">
          Get Your AI Biz
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </motion.div>
    </section>
  );
}