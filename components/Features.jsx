'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion, useReveal, useStaggerChild } from '../lib/motion';

const Icon = ({ path }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {path}
  </svg>
);

const features = [
  {
    icon: <Icon path={<><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></>} />,
    title: 'GoHighLevel, ready for you',
    description:
      'Your own GoHighLevel account set up for your business — CRM, funnels, and automation in one place.',
    span: 'lg:col-span-2',
  },
  {
    icon: <Icon path={<><path d="M12 2a4 4 0 0 1 4 4v1h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z" /></>} />,
    title: 'AI Employee Unlimited',
    description:
      'AI Employee Unlimited to run workflows and client-facing tasks, subject to fair use.',
    span: '',
  },
  {
    icon: <Icon path={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>} />,
    title: 'AI Biz community',
    description:
      'Private community with weekly AI Biz Live, a niche template library, 7-day quick-start, and a monthly hot seat.',
    span: '',
  },
  {
    icon: <Icon path={<><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>} />,
    title: 'Training',
    description:
      'Step-by-step training so you can configure GoHighLevel and AI Employee for your offers.',
    span: '',
  },
  {
    icon: <Icon path={<><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></>} />,
    title: 'A2P 10DLC registration',
    description:
      'A2P 10DLC registration included so you can send compliant SMS from your account.',
    span: '',
  },
  {
    icon: <Icon path={<><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></>} />,
    title: 'Template library',
    description:
      'Niche templates you can deploy in your own account. No resale or white-label rights.',
    span: 'lg:col-span-2',
  },
];

export default function Features() {
  const reduced = usePrefersReducedMotion();
  const introMotion = useReveal(20);
  const card = useStaggerChild(reduced);

  const container = reduced
    ? {}
    : {
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1, delayChildren: 0.1 },
        },
      };

  return (
    <section id="features" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div className="mb-16 max-w-2xl" {...introMotion}>
          <p className="eyebrow mb-5">Membership</p>
          <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] tracking-tight text-cream mb-5">
            Everything you need.
            <br />
            <em className="text-muted">Nothing extra.</em>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            AI Biz bundles your GoHighLevel account, AI Employee Unlimited,
            training, and community — without promising tools or rights that
            are not part of this plan.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={container}
          initial={reduced ? false : 'hidden'}
          whileInView={reduced ? undefined : 'visible'}
          viewport={{ once: true, margin: '-80px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className={`card p-8 group ${feature.span}`}
              variants={reduced ? undefined : card}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary/15 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-cream mb-2.5 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-[15px] text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}