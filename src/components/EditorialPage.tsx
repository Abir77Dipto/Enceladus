import React from 'react';
import type { AppRoute } from './Header';

interface EditorialPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

const EDITORIAL_CONTENT: Record<
  string,
  { kicker: string; title: string; paragraphs: string[] }
> = {
  'about-us': {
    kicker: 'House of Enceladus',
    title: 'About Us',
    paragraphs: [
      'Enceladus designs architectural leather carry goods engineered for quiet longevity. Every silhouette balances structured proportion with supple tactile hides.',
      'From compact Nappa utility kits to full-grain work totes and expedition Crazy Horse weekenders, each model undergoes multi-stage edge burnishing, reinforced stress-point stitching, and solid metal hardware assembly.',
    ],
  },
  'enceladus-origin': {
    kicker: 'Material Provenance',
    title: 'Enceladus Origin',
    paragraphs: [
      'The Enceladus archive began with a focus on unembellished geometry—removing loud external insignia in favor of balanced stitch cadence, clean gussets, and enduring leather grain.',
      'Our workshop sources select full-grain cowhide, drum-dyed Nappa, cross-hatch Saffiano, oil-waxed Crazy Horse, and velvet split suede.',
    ],
  },
  'premium-leather-goods': {
    kicker: 'Craftsmanship Standard',
    title: 'Premium Leather Goods',
    paragraphs: [
      'Each hide grade serves a distinct architectural purpose: Saffiano resists daily abrasion on structured handbags, Nappa folds softly for compact duffles and wallets, and Crazy Horse records travel patina over years of use.',
      'Hardware pairings—antique brass, brushed gold, and satin gunmetal—are matched individually to each leather tone.',
    ],
  },
  blog: {
    kicker: 'Enceladus Journal',
    title: 'Journal & Care Notes',
    paragraphs: [
      'Caring for Full-Grain & Pull-Up Hides: Store bags stuffed with acid-free tissue inside breathable cotton dust covers away from direct heat.',
      'Understanding Crazy Horse Patina: Oil-waxed leather develops lighter tonal creases along natural flex points, which buff gently back with dry cloth warmth.',
    ],
  },
  terms: {
    kicker: 'Storefront Governance',
    title: 'Terms & Conditions',
    paragraphs: [
      'All Enceladus pieces include a 1-year craftsmanship warranty covering seam integrity, zippers, and metal clasps under normal everyday carry.',
      'Unused items may be returned within 14 days in original unworn condition with tags and protective packaging intact.',
    ],
  },
  privacy: {
    kicker: 'Data Stewardship',
    title: 'Privacy Policy',
    paragraphs: [
      'Enceladus respects visitor privacy and collects only essential dispatch details entered voluntarily during order specification.',
      'No personal data is sold, shared with third-party marketing networks, or retained beyond fulfillment requirements.',
    ],
  },
};

export const EditorialPage: React.FC<EditorialPageProps> = ({ slug, onNavigate }) => {
  const content = EDITORIAL_CONTENT[slug] ?? EDITORIAL_CONTENT['about-us'];

  return (
    <article className="max-w-3xl mx-auto px-6 sm:px-10 py-14 space-y-6">
      <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B655D] dark:text-[#9A958C]">
        {content.kicker}
      </p>
      <h1 className="font-display text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9]">
        {content.title}
      </h1>
      <div className="space-y-4 text-base text-[#4B4742] dark:text-[#C5BFB6] leading-relaxed pt-2">
        {content.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="pt-6 border-t border-black/10 dark:border-white/10">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'collection', category: 'Bags' })}
          className="px-5 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] hover:opacity-90"
        >
          Explore Bags Collection
        </button>
      </div>
    </article>
  );
};
