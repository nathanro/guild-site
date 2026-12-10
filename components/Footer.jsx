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
      { label: "What's included", href: IN_PAGE_ANCHORS.stack },
      { label: 'Pricing', href: IN_PAGE_ANCHORS.pricing },
      { label: 'FAQ', href: IN_PAGE_ANCHORS.faq },
    ],
  },
  {
    title: 'Resources',
    getLinks: () => {
      const login = communityLogin();
      return [
        { label: 'Community login', href: login, external: true },
        { label: 'AI Biz Live', href: login, external: true },
        { label: 'Template library', href: login, external: true },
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
      { label: 'info@publiexpert.com', href: 'mailto:info@publiexpert.com' },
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
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-14">
          <div className="col-span-2 min-w-0">
            <a href={DEFAULT_URLS.home} className="flex items-center gap-2.5 mb-4 group min-w-0">
              <span className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-ink font-bold text-sm">
                ⌘
              </span>
              <span className="font-semibold text-[15px] tracking-tight text-cream group-hover:text-cream/90 truncate">
                PubliExpert <span className="text-muted font-normal">AI Biz</span>
              </span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Your AI Biz — All-in-One: GoHighLevel, AI Employee Unlimited,
              training, and community.
            </p>
            <p className="text-sm text-muted mt-4 break-words">
              <a
                href={communityLogin()}
                className="text-cream/80 hover:text-cream underline underline-offset-4 decoration-white/20 break-all"
              >
                Members: log in to the community
              </a>
            </p>
          </div>

          {columns.map((col) => {
            const links = col.getLinks ? col.getLinks() : col.links;
            return (
              <div key={col.title} className="min-w-0">
                <h3 className="font-mono text-[11px] uppercase tracking-widest2 text-muted mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label} className="min-w-0 break-words">
                      <a
                        href={link.href}
                        className="text-sm text-cream/70 hover:text-cream transition-colors break-all"
                        {...(link.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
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