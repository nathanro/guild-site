/**
 * Central URL configuration for AI Biz landing page.
 * Override primary CTA or community login at build time via NEXT_PUBLIC_* env vars.
 */

export const DEFAULT_URLS = {
  home: '/',
  primaryCta: 'https://aibiz.publiexpert.com',
  communityLogin:
    'https://clients.publiexpert.com/communities/groups/publiexpert-ai-guild/home',
  terms: 'https://aibiz.publiexpert.com/terms',
  cancellationPolicy: 'https://aibiz.publiexpert.com/cancellation-policy',
  privacy: 'https://publiexpert.com/privacy',
  publiexpert: 'https://publiexpert.com',
};

/** Primary funnel CTA — hardcoded default with optional env override. */
export function getPrimaryCtaUrl() {
  return process.env.NEXT_PUBLIC_PRIMARY_CTA || DEFAULT_URLS.primaryCta;
}

/** Existing members community login — optional env override (legacy NEXT_PUBLIC_GUILD_REDIRECT supported). */
export function getCommunityLoginUrl() {
  return (
    process.env.NEXT_PUBLIC_COMMUNITY_LOGIN ||
    process.env.NEXT_PUBLIC_GUILD_REDIRECT ||
    DEFAULT_URLS.communityLogin
  );
}

export const IN_PAGE_ANCHORS = {
  features: '#features',
  stack: '#stack',
  pricing: '#pricing',
  faq: '#faq',
};