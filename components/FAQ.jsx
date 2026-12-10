'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CANCELLATION_POLICY_SHORT,
  WALLET_REFUND_NOTE,
} from '../lib/offer';
import { getCommunityLoginUrl } from '../lib/urls';
import { useReveal } from '../lib/motion';

const faqs = [
  {
    q: 'What is included in Your AI Biz — All-in-One?',
    a: 'Your own GoHighLevel account set up for your business, AI Employee Unlimited (subject to fair use), A2P 10DLC registration, step-by-step training, and AI Biz community access — including weekly AI Biz Live, a niche template library, 7-day quick-start, and a monthly hot seat. Templates are for use in your account only; no resale or white-label rights.',
  },
  {
    q: 'What is Founding Member pricing?',
    a: 'Founding Members pay $197/month for Your AI Biz — All-in-One for the first 50 clients, and keep that rate only while subscribed. Setup is free for clients 1–20 and $249 for clients 21–50. After the founding period, pricing is $297/month plus $497 setup.',
  },
  {
    q: 'How do phone, SMS, and carrier fees work?',
    a: 'Phone number fees, SMS, voice minutes, and carrier fees are billed from your prepaid wallet with auto-recharge. WhatsApp is not included.',
  },
  {
    q: 'How do I cancel? Are refunds available?',
    a: `To cancel, email info@publiexpert.com. ${CANCELLATION_POLICY_SHORT} ${WALLET_REFUND_NOTE} Wallet funds already spent are not refunded.`,
  },
  {
    q: 'Do I need technical experience?',
    a: 'No. Training and the 7-day quick-start are designed to walk you through setup step by step, whether you are new to GoHighLevel or refining an existing account.',
  },
  {
    q: 'How do I access the community if I’m already a member?',
    a: 'Log in with the credentials you received when you joined.',
    communityLink: true,
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const communityUrl = getCommunityLoginUrl();
  const headerMotion = useReveal(20);
  const listMotion = useReveal(20, 0.6);

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div className="text-center mb-14" {...headerMotion}>
          <p className="eyebrow-center mb-5">FAQ</p>
          <h2 className="font-serif text-4xl lg:text-5xl leading-[1.05] tracking-tight text-cream">
            Questions, <em className="text-muted">answered.</em>
          </h2>
        </motion.div>

        <motion.div className="flex flex-col gap-3" {...listMotion}>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="card overflow-hidden">
                <button
                  type="button"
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
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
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