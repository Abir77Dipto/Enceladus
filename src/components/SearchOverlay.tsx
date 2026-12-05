import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { filterProducts, formatPrice } from '../utils/catalogLogic';
import { ProductArtwork } from './ProductArtwork';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (id: number) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    return filterProducts(PRODUCTS, {
      category: 'All',
      style: 'All',
      material: 'All',
      priceTier: 'All',
      availability: 'All',
      query,
      sortBy: 'featured',
    }).slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Enceladus Collection"
    >
      <div className="w-full max-w-2xl bg-[#FAF7F2] dark:bg-[#191816] border border-black/10 dark:border-white/10 rounded-lg shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/10 dark:border-white/10">
          <Search className="w-4 h-4 text-[#6B655D]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product, style, leather material, or SKU..."
            aria-label="Search products"
            className="w-full bg-transparent text-sm text-[#191816] dark:text-[#F2EFE9] placeholder:text-[#7A746C] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 text-[#4B4742] dark:text-[#C5BFB6]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-black/5 dark:divide-white/5">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[#6B655D] dark:text-[#A39E95]">
              No leather goods matched "{query}". Try searching "Tote", "Nappa", "Duffle", or "Saffiano".
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProduct(item.id);
                  onClose();
                }}
                className="w-full flex items-center gap-4 px-5 py-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
              >
                <div className="w-14 h-14 rounded-sm overflow-hidden shrink-0 border border-black/10 dark:border-white/10">
                  <ProductArtwork product={item} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-[#191816] dark:text-[#F2EFE9] truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#6B655D] dark:text-[#A39E95] flex items-center gap-1.5 mt-0.5">
                    <span>{item.style}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.material}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.available ? 'Available' : 'Unavailable'}</span>
                  </div>
                </div>
                <div className="text-sm font-medium tabular-nums text-[#191816] dark:text-[#F2EFE9] shrink-0">
                  {formatPrice(item.price)}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
