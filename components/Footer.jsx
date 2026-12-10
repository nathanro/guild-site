'use client';

import {
  DEFAULT_URLS,
  getCommunityLoginUrl,
  IN_PAGE_ANCHORS,
} from '../lib/urls';

const communityLogin = () => getCommunityLoginUrl();

const columns = [
  {
    title: 'AI Biz',
    links: [
      { label: 'Membership', href: IN_PAGE_ANCHORS.features },
      { label: 'The Stack', href: IN_PAGE_ANCHORS.stack },
      { label: 'Pricing', href: IN_PAGE_ANCHORS.pricing },
      { label: 'FAQ', href: IN_PAGE_ANCHORS.faq },
    ],
  },
  {
    title: 'Resources',
    getLinks: () => {
      const login = communityLogin();
      return [
        { label: 'Training', href: login, external: true },
        { label: 'Templates', href: login, external: true },
        { label: 'Playbooks', href: login, external: true },
      ];
    },
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: DEFAULT_URLS.privacy, external: true },
      { label: 'Terms of Service', href: DEFAULT_URLS.terms, external: true },
      {
        label: 'Cancellation Policy',
        href: DEFAULT_URLS.cancellationPolicy,
        external: true,
      },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'nathan@publiexpert.com', href: 'mailto:nathan@publiexpert.com' },
      {
        label: 'publiexpert.com',
        href: DEFAULT_URLS.publiexpert,
        external: true,
      },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] px-6 pt-16 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          <div className="col-span-2">
            <a href={DEFAULT_URLS.home} className="flex items-center gap-2.5 mb-4 group">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-ink font-bold text-sm">
                ⌘
              </span>
              <span className="font-semibold text-[15px] tracking-tight text-cream group-hover:text-cream/90">
                PubliExpert <span className="text-muted font-normal">AI Biz</span>
              </span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Your AI Biz — All-in-One: the stack, training, and community to
              grow your business with AI.
            </p>
            <p className="text-sm text-muted mt-4">
              <a
                href={communityLogin()}
                className="text-cream/80 hover:text-cream underline underline-offset-4 decoration-white/20"
              >
                Members: log in to the community
              </a>
            </p>
          </div>

          {columns.map((col) => {
            const links = col.getLinks ? col.getLinks() : col.links;
            return (
              <div key={col.title}>
                <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-muted mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="text-sm text-cream/70 hover:text-cream transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-[13px] text-muted">
          <p>© {currentYear} PubliExpert LLC. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-widest2">
            Built for entrepreneurs
          </p>
        </div>
      </div>
    </footer>
  );
}