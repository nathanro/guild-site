'use client';

import { motion } from 'framer-motion';
import { APPROVED_INCLUDES } from '../lib/offer';
import { usePrefersReducedMotion, useReveal, useStaggerChild } from '../lib/motion';

export default function IncludedStack() {
  const reduced = usePrefersReducedMotion();
  const headerMotion = useReveal(20);
  const row = useStaggerChild(reduced);

  return (
    <section id="stack" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/60 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto relative">
        <motion.div className="text-center mb-14" {...headerMotion}>
          <p className="eyebrow-center mb-5">What&apos;s included</p>
          <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] tracking-tight text-cream mb-5">
            Your AI Biz
            <em className="text-muted"> — All-in-One.</em>
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto">
            One plan: your GoHighLevel account, AI Employee Unlimited, training,
            and the AI Biz community.
          </p>
        </motion.div>

        <motion.div
          className="card overflow-hidden !rounded-3xl"
          initial={reduced ? false : 'hidden'}
          whileInView={reduced ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: reduced ? 0 : 0.07 }}
        >
          {APPROVED_INCLUDES.map((label, i) => (
            <motion.div
              key={label}
              variants={reduced ? undefined : row}
              className={`flex items-center gap-4 px-6 sm:px-8 py-5 ${
                i !== 0 ? 'border-t border-white/[0.05]' : ''
              }`}
            >
              <span className="font-mono text-[11px] text-muted w-6 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1 font-medium text-cream text-[15px] tracking-tight">
                {label}
              </div>
              <div className="text-primary font-mono text-xs shrink-0">✓</div>
            </motion.div>
          ))}

          <div className="px-6 sm:px-8 py-6 border-t border-white/[0.09] bg-primary/[0.04] text-[15px] text-muted leading-relaxed space-y-2">
            <p>
              Phone number fees, SMS, voice minutes, and carrier fees are billed
              from your prepaid wallet with auto-recharge. WhatsApp is not
              included.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}