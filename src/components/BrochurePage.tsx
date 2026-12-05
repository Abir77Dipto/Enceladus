import React from 'react';
import { Printer } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { formatPrice, getCatalogBreakdown } from '../utils/catalogLogic';
import type { AppRoute } from './Header';

interface BrochurePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const BrochurePage: React.FC<BrochurePageProps> = ({ onNavigate }) => {
  const bags = PRODUCTS.filter((p) => p.category === 'Bags');
  const breakdown = getCatalogBreakdown(bags);

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-12 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-black/10 dark:border-white/10">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B655D] dark:text-[#9A958C]">
            Enceladus Lookbook &amp; Spec Sheet
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9] mt-1">
            Product Brochure
          </h1>
          <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-2 max-w-2xl">
            Complete categorization of the Enceladus Bags collection across structural style,
            hide specification, dimensions, and price point.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] hover:opacity-90 self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Summary Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 bg-[#FAF7F2] dark:bg-[#191816]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#9A958C] mb-4">
            Bag Styles (14 Total)
          </h2>
          <ul className="space-y-2.5 text-sm">
            {breakdown.byStyle.map((s) => (
              <li key={s.label} className="flex justify-between">
                <span>{s.label}</span>
                <span className="tabular-nums text-[#6B655D] dark:text-[#A39E95]">
                  {s.count} models
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 bg-[#FAF7F2] dark:bg-[#191816]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#9A958C] mb-4">
            Leather Materials
          </h2>
          <ul className="space-y-2.5 text-sm">
            {breakdown.byMaterial.map((m) => (
              <li key={m.label} className="flex justify-between">
                <span>{m.label}</span>
                <span className="tabular-nums text-[#6B655D] dark:text-[#A39E95]">
                  {m.count} models
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 bg-[#FAF7F2] dark:bg-[#191816]">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B655D] dark:text-[#9A958C] mb-4">
            Price Tiers
          </h2>
          <ul className="space-y-2.5 text-sm">
            {breakdown.byPriceTier.map((t) => (
              <li key={t.label} className="flex justify-between">
                <span>{t.label}</span>
                <span className="tabular-nums text-[#6B655D] dark:text-[#A39E95]">
                  {t.count} models
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="overflow-x-auto border border-black/10 dark:border-white/10 rounded-lg bg-[#FAF7F2] dark:bg-[#181715]">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-[#6B655D] dark:text-[#9A958C]">
              <th className="py-3.5 px-4">SKU</th>
              <th className="py-3.5 px-4">Model</th>
              <th className="py-3.5 px-4">Style</th>
              <th className="py-3.5 px-4">Material</th>
              <th className="py-3.5 px-4">Dimensions</th>
              <th className="py-3.5 px-4">Price Point</th>
              <th className="py-3.5 px-4 text-right">Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {bags.map((bag) => (
              <tr
                key={bag.id}
                className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-4 font-mono-tabular text-xs text-[#6B655D]">
                  {bag.sku}
                </td>
                <td className="py-3 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'product', id: bag.id })}
                    className="hover:underline underline-offset-4 text-left"
                  >
                    {bag.name}
                  </button>
                </td>
                <td className="py-3 px-4 text-[#4B4742] dark:text-[#C5BFB6]">{bag.style}</td>
                <td className="py-3 px-4 text-[#4B4742] dark:text-[#C5BFB6]">
                  {bag.material}
                </td>
                <td className="py-3 px-4 font-mono-tabular text-xs text-[#5E5952] dark:text-[#A39E95]">
                  {bag.dimensions}
                </td>
                <td className="py-3 px-4 text-xs text-[#5E5952] dark:text-[#A39E95]">
                  {bag.priceTier}
                </td>
                <td className="py-3 px-4 text-right font-semibold tabular-nums">
                  {formatPrice(bag.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
