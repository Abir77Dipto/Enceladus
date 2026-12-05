import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_LOGO_URL } from '../data/catalog';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#FAF7F2] dark:bg-[#161513] text-[#191816] dark:text-[#F2EFE9]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left Column: Enceladus Brand & Copyright only (zero contact/location/email) */}
          <div className="md:col-span-5 md:pr-10 md:border-r md:border-black/10 md:dark:border-white/10 flex flex-col justify-between gap-6">
            <div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'home' })}
                className="inline-flex items-center gap-3.5 text-left hover:opacity-80 transition-opacity"
              >
                <span className="h-11 w-20 rounded-sm overflow-hidden border border-[#C59633]/40 bg-[#0D0C0B] shadow-xs shrink-0">
                  <img
                    src={COMPANY_LOGO_URL}
                    alt="Enceladus lion crest"
                    className="w-full h-full object-cover object-center scale-[1.26]"
                  />
                </span>
                <span className="text-base font-semibold tracking-[0.42em] uppercase text-[#191816] dark:text-[#F2EFE9]">
                  ENCELADUS
                </span>
              </button>
              <p className="mt-4 text-sm text-[#5E5952] dark:text-[#A39E95] max-w-sm leading-relaxed">
                Structured leather silhouettes engineered for daily carry, executive travel, and enduring patina.
              </p>
            </div>
            <p className="text-xs text-[#6B655D] dark:text-[#8E8980]">
              © 2026 Enceladus. All rights reserved.
            </p>
          </div>

          {/* Right Column: Quick Navigate */}
          <div className="md:col-span-7 md:pl-6">
            <h3 className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9] mb-5">
              Quick Navigate
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#4B4742] dark:text-[#C5BFB6]">
              <div className="flex flex-col items-start gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'about-us' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'enceladus-origin' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  Enceladus Origin
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'premium-leather-goods' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  Premium Leather Goods
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'collection', category: 'All' })}
                  className="inline-flex items-center gap-1.5 font-medium text-[#191816] dark:text-[#F2EFE9] underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-col items-start gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'blog' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  Journal
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'terms' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'page', slug: 'privacy' })}
                  className="hover:text-[#191816] dark:hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
