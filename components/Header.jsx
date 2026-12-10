'use client';

import { useState, useEffect, useRef, useId } from 'react';
import { motion } from 'framer-motion';
import { getPrimaryCtaUrl, IN_PAGE_ANCHORS } from '../lib/urls';
import { usePrefersReducedMotion } from '../lib/motion';

const navLinks = [
  { href: IN_PAGE_ANCHORS.features, label: 'Membership' },
  { href: IN_PAGE_ANCHORS.stack, label: "What's included" },
  { href: IN_PAGE_ANCHORS.pricing, label: 'Pricing' },
  { href: IN_PAGE_ANCHORS.faq, label: 'FAQ' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = usePrefersReducedMotion();
  const primaryCta = getPrimaryCtaUrl();
  const headerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/85 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-6 py-4">
        <a href="/" className="flex items-center gap-2.5 group shrink-0 min-w-0">
          <span className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-ink font-bold text-sm">
            ⌘
          </span>
          <span className="font-semibold text-[15px] tracking-tight text-cream whitespace-nowrap">
            PubliExpert{' '}
            <span className="text-muted font-normal">AI Biz</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-0.5 shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-muted hover:text-cream transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block shrink-0">
          <a
            href={primaryCta}
            className="btn-primary !px-5 !py-2.5 !text-sm whitespace-nowrap"
          >
            Get Your AI Biz
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden text-cream p-2 shrink-0"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {isOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <motion.div
          id={menuId}
          className="lg:hidden bg-ink/95 backdrop-blur-xl border-b border-white/[0.06] px-6 py-6 flex flex-col gap-1"
          initial={false}
          animate={{ opacity: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 0.2 }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3 text-muted hover:text-cream transition-colors border-b border-white/[0.04]"
            >
              {link.label}
            </a>
          ))}
          <a href={primaryCta} className="btn-primary mt-4 text-center">
            Get Your AI Biz
          </a>
        </motion.div>
      )}
    </header>
  );
}