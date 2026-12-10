'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCommunityLoginUrl } from '../lib/urls';

const faqs = [
  {
    q: 'What exactly is included in Your AI Biz — All-in-One?',
    a: 'The All-in-One package includes access to the professional tool stack (GoHighLevel Pro, Followr AI, Answerly, New Oaks, Elementor Pro, Divi Pro, and managed hosting), live training, done-for-you playbooks, white-label templates, and AI Biz private community access.',
  },
  {
    q: 'Do I need technical experience to get value from AI Biz?',
    a: 'No. The playbooks and trainings are designed for entrepreneurs at every level. Many members start with zero automation experience and follow the step-by-step systems to launch their first funnels within weeks.',
  },
  {
    q: 'What is Founding Member pricing?',
    a: 'Founding Members pay $197/month for Your AI Biz — All-in-One. That rate is available to the first 50 clients and stays in place only while you remain subscribed. The first 20 Founding Members also receive free setup.',
  },
  {
    q: 'Can I cancel anytime? Are refunds available?',
    a: 'Yes, you can cancel anytime from your account dashboard and keep access until the end of your billing period. We do not offer refunds. See our cancellation policy for details.',
  },
  {
    q: 'Can I use the white-label materials with my own clients?',
    a: 'Absolutely. The white-label templates, scripts, and workflows are licensed for you to rebrand and use in your own client work — that’s one of the most popular reasons members join.',
  },
  {
    q: 'How do I access the community if I’m already a member?',
    a: `Log in with the credentials you received when you joined at your community portal.`,
    communityLink: true,
  },
  {
    q: 'How do the tool licenses work?',
    a: 'Tool access is provisioned through PubliExpert partner accounts as part of your All-in-One package. As long as your subscription is active, your access stays active.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const communityUrl = getCommunityLoginUrl();

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow-center mb-5">FAQ</p>
          <h2 className="font-serif text-4xl lg:text-5xl leading-[1.05] tracking-tight text-cream">
            Questions, <em className="text-muted">answered.</em>
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-[15px] text-cream tracking-tight">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-muted shrink-0"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-6 pb-6 text-[15px] text-muted leading-relaxed">
                        {faq.a}
                        {faq.communityLink ? (
                          <>
                            {' '}
                            <a
                              href={communityUrl}
                              className="text-cream/80 hover:text-cream underline underline-offset-2"
                            >
                              Log in to the community
                            </a>
                            .
                          </>
                        ) : null}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}