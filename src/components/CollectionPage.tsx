import React, { useMemo, useState } from 'react';
import { BarChart3, ChevronDown, RotateCcw } from 'lucide-react';
import {
  ALL_MATERIALS,
  ALL_PRICE_TIERS,
  ALL_STYLES,
  CATEGORY_INFO,
  PRODUCTS,
  type LeatherMaterial,
  type PriceTier,
  type ProductCategory,
  type ProductStyle,
} from '../data/catalog';
import {
  filterProducts,
  formatPrice,
  getCatalogBreakdown,
  type FilterCriteria,
} from '../utils/catalogLogic';
import type { AppRoute } from './Header';
import { ProductArtwork } from './ProductArtwork';

interface CollectionPageProps {
  category: ProductCategory | 'All';
  onNavigate: (route: AppRoute) => void;
}

export const CollectionPage: React.FC<CollectionPageProps> = ({ category, onNavigate }) => {
  const [styleFilter, setStyleFilter] = useState<ProductStyle | 'All'>('All');
  const [materialFilter, setMaterialFilter] = useState<LeatherMaterial | 'All'>('All');
  const [priceTierFilter, setPriceTierFilter] = useState<PriceTier | 'All'>('All');
  const [sortBy, setSortBy] = useState<FilterCriteria['sortBy']>('featured');
  const [showAnalysis, setShowAnalysis] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    return filterProducts(PRODUCTS, {
      category,
      style: styleFilter,
      material: materialFilter,
      priceTier: priceTierFilter,
      availability: 'All',
      query: '',
      sortBy,
    });
  }, [category, styleFilter, materialFilter, priceTierFilter, sortBy]);

  const categoryProducts = useMemo(() => {
    return category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const breakdown = useMemo(() => getCatalogBreakdown(categoryProducts), [categoryProducts]);

  const activeCategoryMeta = category === 'All' ? null : CATEGORY_INFO[category];
  const hasActiveSubFilters =
    styleFilter !== 'All' || materialFilter !== 'All' || priceTierFilter !== 'All';

  const resetFilters = () => {
    setStyleFilter('All');
    setMaterialFilter('All');
    setPriceTierFilter('All');
    setSortBy('featured');
  };

  return (
    <div className="min-h-[70vh]">
      {/* Category Header Strip */}
      <section className="border-b border-black/10 dark:border-white/10 bg-[#ECE6DC]/60 dark:bg-[#171614]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-5">
            {activeCategoryMeta && (
              <div className="w-16 h-16 rounded-full overflow-hidden border border-black/10 dark:border-white/15 shrink-0 bg-[#E4DFD6] dark:bg-[#22211E]">
                <img
                  src={activeCategoryMeta.coverImage}
                  alt={activeCategoryMeta.label}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight uppercase text-[#191816] dark:text-[#F2EFE9]">
                {category === 'All' ? 'All Collection' : activeCategoryMeta?.label}
              </h1>
              <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-1 tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
                {hasActiveSubFilters ? ` (filtered from ${categoryProducts.length})` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAnalysis((prev) => !prev)}
            aria-expanded={showAnalysis}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 ${
              showAnalysis
                ? 'bg-[#191816] text-[#F3EFE8] border-[#191816] dark:bg-[#F2EFE9] dark:text-[#111110] dark:border-[#F2EFE9]'
                : 'border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1E1D1A] text-[#191816] dark:text-[#F2EFE9] hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Categorization: Style, Material &amp; Price</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                showAnalysis ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </section>

      {/* Expandable Categorization Analysis Matrix */}
      {showAnalysis && (
        <section
          aria-label="Collection Analysis by Style, Material, and Price Point"
          className="border-b border-black/10 dark:border-white/10 bg-[#FAF7F2] dark:bg-[#151412]"
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <h2 className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9]">
                  {category === 'All' ? 'Collection' : category} Matrix — Style, Material &amp; Price Point
                </h2>
                <p className="text-xs text-[#6B655D] dark:text-[#9A958C] mt-0.5">
                  Select any classification row below to filter the product grid immediately.
                </p>
              </div>
              {hasActiveSubFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#191816] dark:text-[#F2EFE9] underline underline-offset-4"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset active filters</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Style Breakdown */}
              <div className="border border-black/10 dark:border-white/10 rounded-lg p-5 bg-[#F3EFE8]/60 dark:bg-[#1B1A18]">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[#5E5952] dark:text-[#A39E95] mb-3">
                  By Style
                </h3>
                <div className="divide-y divide-black/5 dark:divide-white/5">
                  {breakdown.byStyle.map((bucket) => {
                    const active = styleFilter === bucket.label;
                    return (
                      <button
                        key={bucket.label}
                        type="button"
                        onClick={() =>
                          setStyleFilter(active ? 'All' : (bucket.label as ProductStyle))
                        }
                        className={`w-full py-2.5 flex items-center justify-between text-left text-xs transition-colors px-2 -mx-2 rounded ${
                          active
                            ? 'bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110]'
                            : 'hover:bg-black/5 dark:hover:bg-white/5 text-[#191816] dark:text-[#E5E0D8]'
                        }`}
                      >
                        <span className="font-medium">{bucket.label}</span>
                        <span className="tabular-nums opacity-80">
                          {bucket.count} · {formatPrice(bucket.minPrice)}
                          {bucket.maxPrice !== bucket.minPrice
                            ? `–${formatPrice(bucket.maxPrice)}`
                            : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material Breakdown */}
              <div className="border border-black/10 dark:border-white/10 rounded-lg p-5 bg-[#F3EFE8]/60 dark:bg-[#1B1A18]">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[#5E5952] dark:text-[#A39E95] mb-3">
                  By Leather Material
                </h3>
                <div className="divide-y divide-black/5 dark:divide-white/5">
                  {breakdown.byMaterial.map((bucket) => {
                    const active = materialFilter === bucket.label;
                    return (
                      <button
                        key={bucket.label}
                        type="button"
                        onClick={() =>
                          setMaterialFilter(
                            active ? 'All' : (bucket.label as LeatherMaterial)
                          )
                        }
                        className={`w-full py-2.5 flex items-center justify-between text-left text-xs transition-colors px-2 -mx-2 rounded ${
                          active
                            ? 'bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110]'
                            : 'hover:bg-black/5 dark:hover:bg-white/5 text-[#191816] dark:text-[#E5E0D8]'
                        }`}
                      >
                        <span className="font-medium">{bucket.label}</span>
                        <span className="tabular-nums opacity-80">
                          {bucket.count} · {formatPrice(bucket.minPrice)}
                          {bucket.maxPrice !== bucket.minPrice
                            ? `–${formatPrice(bucket.maxPrice)}`
                            : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Tier Breakdown */}
              <div className="border border-black/10 dark:border-white/10 rounded-lg p-5 bg-[#F3EFE8]/60 dark:bg-[#1B1A18]">
                <h3 className="text-xs font-semibold tracking-wider uppercase text-[#5E5952] dark:text-[#A39E95] mb-3">
                  By Price Point
                </h3>
                <div className="divide-y divide-black/5 dark:divide-white/5">
                  {breakdown.byPriceTier.map((bucket) => {
                    const active = priceTierFilter === bucket.label;
                    return (
                      <button
                        key={bucket.label}
                        type="button"
                        onClick={() =>
                          setPriceTierFilter(active ? 'All' : (bucket.label as PriceTier))
                        }
                        className={`w-full py-2.5 flex items-center justify-between text-left text-xs transition-colors px-2 -mx-2 rounded ${
                          active
                            ? 'bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110]'
                            : 'hover:bg-black/5 dark:hover:bg-white/5 text-[#191816] dark:text-[#E5E0D8]'
                        }`}
                      >
                        <span className="font-medium">{bucket.label}</span>
                        <span className="tabular-nums opacity-80">
                          {bucket.count} {bucket.count === 1 ? 'item' : 'items'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter Bar & Product Grid */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
            {/* Category Select */}
            <label className="sr-only" htmlFor="category-filter">
              Category
            </label>
            <select
              id="category-filter"
              aria-label="Filter by category"
              value={category}
              onChange={(e) => {
                const next = e.target.value as ProductCategory | 'All';
                resetFilters();
                onNavigate({ name: 'collection', category: next });
              }}
              className="px-3.5 py-2 text-xs sm:text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-[#191816]/30 dark:focus:ring-white/30"
            >
              <option value="All">All Categories</option>
              <option value="Bags">Bags</option>
              <option value="Belt">Belt</option>
              <option value="Misc">Misc</option>
              <option value="Wallet">Wallet</option>
            </select>

            {/* Style Select */}
            <label className="sr-only" htmlFor="style-filter">
              Style
            </label>
            <select
              id="style-filter"
              aria-label="Filter by style"
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value as ProductStyle | 'All')}
              className="px-3.5 py-2 text-xs sm:text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-[#191816]/30 dark:focus:ring-white/30"
            >
              <option value="All">All Styles</option>
              {ALL_STYLES.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>

            {/* Material Select */}
            <label className="sr-only" htmlFor="material-filter">
              Material
            </label>
            <select
              id="material-filter"
              aria-label="Filter by material"
              value={materialFilter}
              onChange={(e) =>
                setMaterialFilter(e.target.value as LeatherMaterial | 'All')
              }
              className="px-3.5 py-2 text-xs sm:text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-[#191816]/30 dark:focus:ring-white/30"
            >
              <option value="All">All Materials</option>
              {ALL_MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>

            {/* Price Point Select */}
            <label className="sr-only" htmlFor="price-tier-filter">
              Price Point
            </label>
            <select
              id="price-tier-filter"
              aria-label="Filter by price point"
              value={priceTierFilter}
              onChange={(e) => setPriceTierFilter(e.target.value as PriceTier | 'All')}
              className="px-3.5 py-2 text-xs sm:text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-[#191816]/30 dark:focus:ring-white/30"
            >
              <option value="All">All Price Points</option>
              {ALL_PRICE_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>

            {hasActiveSubFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5E5952] dark:text-[#C5BFB6] hover:text-[#191816] dark:hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-filter" className="text-xs text-[#6B655D] dark:text-[#9A958C]">
              Sort
            </label>
            <select
              id="sort-filter"
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as FilterCriteria['sortBy'])}
              className="px-3 py-2 text-xs sm:text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] focus:outline-none"
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Alphabetical</option>
            </select>
          </div>
        </div>

        {/* 4-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border border-black/10 dark:border-white/10 rounded-lg py-16 px-6 text-center bg-[#FAF7F2]/60 dark:bg-[#181715]">
            <p className="text-base font-medium text-[#191816] dark:text-[#F2EFE9]">
              No items match the selected combination.
            </p>
            <p className="text-sm text-[#6B655D] dark:text-[#9A958C] mt-1">
              Adjust your style, leather material, or price tier filters to view more pieces.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 text-xs font-medium rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] hover:opacity-90 transition-opacity"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
          >
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onNavigate({ name: 'product', id: product.id })}
                className="group text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#191816] dark:focus-visible:ring-white rounded-sm"
              >
                <div className="relative w-full aspect-square overflow-hidden bg-[#E5E0D7] dark:bg-[#1C1B19] border border-black/5 dark:border-white/10">
                  <ProductArtwork product={product} hoverPreview />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                      product.available
                        ? 'bg-[#FAF7F2]/95 text-[#191816]'
                        : 'bg-[#191816]/85 text-[#F3EFE8]'
                    }`}
                  >
                    {product.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>

                <div className="pt-3.5 space-y-1">
                  <h3 className="text-[15px] font-medium text-[#191816] dark:text-[#F2EFE9] group-hover:underline underline-offset-4 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#4B4742] dark:text-[#C5BFB6] tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                  <p className="text-xs text-[#6B655D] dark:text-[#948E84] flex items-center gap-1.5 pt-0.5">
                    <span>{product.style}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.material}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
