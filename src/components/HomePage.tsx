import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_INFO, PRODUCTS, productAssetUrl, type ProductCategory } from '../data/catalog';
import { formatPrice } from '../utils/catalogLogic';
import type { AppRoute } from './Header';
import { ProductArtwork } from './ProductArtwork';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredBags = PRODUCTS.filter((p) => p.category === 'Bags').slice(0, 4);

  return (
    <div>
      {/* Hero Campaign Split */}
      <section className="border-b border-black/10 dark:border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B655D] dark:text-[#9A958C]">
              Enceladus Leather Goods
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#191816] dark:text-[#F2EFE9] leading-[1.08] text-balance">
              Architectural leather crafted for daily transit.
            </h1>
            <p className="text-base text-[#4B4742] dark:text-[#C5BFB6] max-w-xl leading-relaxed">
              Structured work totes, travel duffles, heritage backpacks, and slim pocket
              essentials fashioned from full-grain cowhide, Nappa, Saffiano, and Crazy Horse
              leathers.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'collection', category: 'Bags' })}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] hover:opacity-90 transition-opacity"
              >
                <span>Shop Bags Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'collection', category: 'All' })}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-widest rounded-md border border-black/20 dark:border-white/20 text-[#191816] dark:text-[#F2EFE9] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <span>Explore All 34 Pieces</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'product', id: 41 })}
              className="aspect-square rounded-lg overflow-hidden border border-black/10 dark:border-white/10 group"
            >
              <img
                src={productAssetUrl('marlowe-noir-0.jpg')}
                alt="Marlowe Tote - Noir"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'product', id: 53 })}
              className="aspect-square rounded-lg overflow-hidden border border-black/10 dark:border-white/10 group"
            >
              <img
                src={productAssetUrl('transit-sandstone-0.jpg')}
                alt="Transit Duffle - Sandstone"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Bags */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 py-14">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B655D] dark:text-[#9A958C]">
              Featured Collection
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#191816] dark:text-[#F2EFE9] mt-1">
              Signature Bags
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'collection', category: 'Bags' })}
            className="text-xs font-medium text-[#191816] dark:text-[#F2EFE9] underline underline-offset-4 hover:opacity-75"
          >
            View all 14 bags →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBags.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate({ name: 'product', id: item.id })}
              className="group text-left flex flex-col"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-[#E5E0D7] dark:bg-[#1C1B19] border border-black/5 dark:border-white/10">
                <ProductArtwork product={item} hoverPreview />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase bg-[#FAF7F2]/95 text-[#191816]">
                  Available
                </span>
              </div>
              <div className="pt-3.5 space-y-1">
                <h3 className="text-[15px] font-medium text-[#191816] dark:text-[#F2EFE9] group-hover:underline underline-offset-4">
                  {item.name}
                </h3>
                <p className="text-sm text-[#4B4742] dark:text-[#C5BFB6] tabular-nums">
                  {formatPrice(item.price)}
                </p>
                <p className="text-xs text-[#6B655D] dark:text-[#948E84]">
                  {item.style} · {item.material}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Categories Directory */}
      <section className="border-t border-black/10 dark:border-white/10 bg-[#ECE6DC]/45 dark:bg-[#161513]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-14">
          <h2 className="font-display text-3xl font-semibold text-[#191816] dark:text-[#F2EFE9] mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['Bags', 'Belt', 'Misc', 'Wallet'] as ProductCategory[]).map((cat) => {
              const meta = CATEGORY_INFO[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onNavigate({ name: 'collection', category: cat })}
                  className="group text-left border border-black/10 dark:border-white/10 rounded-lg overflow-hidden bg-[#FAF7F2] dark:bg-[#1B1A18] hover:-translate-y-0.5 transition-transform"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={meta.coverImage}
                      alt={meta.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-[#191816] dark:text-[#F2EFE9]">
                        {meta.label}
                      </h3>
                      <span className="text-xs text-[#6B655D] dark:text-[#9A958C] tabular-nums">
                        {meta.count} {meta.count === 1 ? 'piece' : 'pieces'}
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5952] dark:text-[#A39E95] mt-2 leading-relaxed">
                      {meta.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
