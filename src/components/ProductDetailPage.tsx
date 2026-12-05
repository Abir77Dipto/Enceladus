import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS, type Product } from '../data/catalog';
import { FREE_SHIPPING_THRESHOLD, formatPrice, getRelatedProducts } from '../utils/catalogLogic';
import type { AppRoute } from './Header';
import { ProductArtwork } from './ProductArtwork';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (product: Product, quantity: number, openCart?: boolean) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigate,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [angleIndex, setAngleIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'desc' | 'specs' | 'angle' | 'shipping' | null>(
    'desc'
  );

  useEffect(() => {
    setQuantity(1);
    setAngleIndex(0);
    setAddedFeedback(false);
    setOpenAccordion('desc');
  }, [product.id]);

  const relatedProducts = useMemo(() => getRelatedProducts(PRODUCTS, product, 4), [product]);

  const handleAdd = (buyNow = false) => {
    if (!product.available) return;
    onAddToCart(product, quantity, buyNow);
    if (!buyNow) {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 1800);
    }
  };

  const angleCount = product.angles.length;

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#6B655D] dark:text-[#9A958C] mb-8"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="hover:text-[#191816] dark:hover:text-white transition-colors"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button
          type="button"
          onClick={() => onNavigate({ name: 'collection', category: product.category })}
          className="hover:text-[#191816] dark:hover:text-white transition-colors"
        >
          {product.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#191816] dark:text-[#F2EFE9] font-medium truncate">
          {product.name}
        </span>
      </nav>

      {/* Main Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-[#E5E0D7] dark:bg-[#1B1A18]">
            <ProductArtwork product={product} angleIndex={angleIndex} />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom product image"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#191816]/80 text-[#F3EFE8] flex items-center justify-center hover:bg-[#191816] transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span
              className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                product.available
                  ? 'bg-[#FAF7F2]/95 text-[#191816]'
                  : 'bg-[#191816]/85 text-[#F3EFE8]'
              }`}
            >
              {product.available ? 'Available' : 'Unavailable'}
            </span>
          </div>

          <div className={`grid gap-3 ${angleCount >= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
            {product.angles.map((angle, idx) => (
              <button
                key={angle.src}
                type="button"
                onClick={() => setAngleIndex(idx)}
                className={`group text-left rounded-md overflow-hidden border transition-colors ${
                  angleIndex === idx
                    ? 'border-[#191816] dark:border-[#F2EFE9]'
                    : 'border-black/10 dark:border-white/10 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden">
                  <ProductArtwork product={product} angleIndex={idx} />
                </div>
                <div className="px-2 py-1.5 text-[11px] font-medium text-[#4B4742] dark:text-[#C5BFB6] truncate bg-[#FAF7F2] dark:bg-[#181715]">
                  {angle.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B655D] dark:text-[#9A958C]">
              ENCELADUS
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9] mt-1">
              {product.name}
            </h1>
            <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-1.5 flex flex-wrap items-center gap-2">
              <span>{product.style}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
              <span aria-hidden="true">·</span>
              <span>{product.priceTier}</span>
            </p>

            <div className="flex items-center gap-2.5 mt-3">
              <div className="flex items-center gap-0.5 text-[#C59633]" aria-label="5 out of 5 rating">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-medium text-[#2A2825] dark:text-[#E5E0D8] underline underline-offset-4">
                Authentic Leather Craft
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-black/10 dark:border-white/10">
            <p className="text-2xl sm:text-3xl font-semibold tabular-nums text-[#191816] dark:text-[#F2EFE9]">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-[#6B655D] dark:text-[#9A958C] mt-1">
              Complimentary delivery on orders above {formatPrice(FREE_SHIPPING_THRESHOLD)}. Shipping calculated at checkout.
            </p>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-2">
                Quantity
              </span>
              <div className="inline-flex items-center border border-black/15 dark:border-white/15 rounded-md overflow-hidden bg-[#FAF7F2] dark:bg-[#1A1917]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={!product.available || quantity <= 1}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#191816] dark:text-[#F2EFE9] hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span
                  data-testid="pdp-quantity"
                  className="w-12 text-center text-sm font-medium tabular-nums text-[#191816] dark:text-[#F2EFE9]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  disabled={!product.available}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] hover:opacity-90 disabled:opacity-40 transition-opacity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                disabled={!product.available}
                onClick={() => handleAdd(false)}
                className="w-full py-3.5 px-6 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-40 transition-opacity"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {!product.available
                    ? 'Currently Unavailable'
                    : addedFeedback
                      ? 'Added to Bag'
                      : 'Add to cart'}
                </span>
              </button>

              <button
                type="button"
                disabled={!product.available}
                onClick={() => handleAdd(true)}
                className="w-full py-3.5 px-6 rounded-md border border-black/20 dark:border-white/20 bg-[#FAF7F2] dark:bg-[#1B1A18] text-[#191816] dark:text-[#F2EFE9] text-xs font-semibold uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 transition-colors"
              >
                Buy it now
              </button>
            </div>
          </div>

          {/* 3-Column Trust Row */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: ShieldCheck, label: '100% Authentic' },
              { icon: Truck, label: 'Fast Delivery' },
              { icon: Award, label: '1-Year Warranty' },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-black/10 dark:border-white/10 rounded-md py-3.5 px-2 text-center bg-[#FAF7F2]/80 dark:bg-[#191816]"
              >
                <item.icon className="w-4 h-4 mx-auto text-[#191816] dark:text-[#F2EFE9] mb-1.5" />
                <p className="text-[11px] font-semibold tracking-wide uppercase text-[#4B4742] dark:text-[#C5BFB6]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Accordions */}
          <div className="border-t border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10">
            {/* Product Description */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'desc' ? null : 'desc')
                }
                aria-expanded={openAccordion === 'desc'}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9]">
                  Product description
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B655D] transition-transform ${
                    openAccordion === 'desc' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'desc' && (
                <p className="pb-4 text-sm text-[#4B4742] dark:text-[#C5BFB6] leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            {/* Specifications */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'specs' ? null : 'specs')
                }
                aria-expanded={openAccordion === 'specs'}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <div>
                  <span className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9] block">
                    Specifications
                  </span>
                  <span className="text-xs text-[#6B655D] dark:text-[#9A958C]">
                    Style, material, price point, and hardware details
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B655D] transition-transform ${
                    openAccordion === 'specs' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'specs' && (
                <dl className="pb-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Category</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.category}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Style</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.style}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Material</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.material}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Price Tier</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.priceTier}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Colorway</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.color}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Hardware</dt>
                  <dd className="font-medium text-[#191816] dark:text-[#F2EFE9]">
                    {product.hardware}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">Dimensions</dt>
                  <dd className="font-medium font-mono-tabular text-[#191816] dark:text-[#F2EFE9]">
                    {product.dimensions}
                  </dd>
                  <dt className="text-[#6B655D] dark:text-[#9A958C]">SKU</dt>
                  <dd className="font-medium font-mono-tabular text-[#191816] dark:text-[#F2EFE9]">
                    {product.sku}
                  </dd>
                </dl>
              )}
            </div>

            {/* Visual Studio Angle Note */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'angle' ? null : 'angle')
                }
                aria-expanded={openAccordion === 'angle'}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9]">
                  Studio Presentation Notes
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B655D] transition-transform ${
                    openAccordion === 'angle' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'angle' && (
                <p className="pb-4 text-xs text-[#4B4742] dark:text-[#C5BFB6] leading-relaxed">
                  {product.angleNote}
                </p>
              )}
            </div>

            {/* Shipping & Returns */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')
                }
                aria-expanded={openAccordion === 'shipping'}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9]">
                  Shipping &amp; returns
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B655D] transition-transform ${
                    openAccordion === 'shipping' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'shipping' && (
                <p className="pb-4 text-xs text-[#4B4742] dark:text-[#C5BFB6] leading-relaxed">
                  Cash on delivery is supported alongside standard card dispatch. Unused pieces
                  may be returned within 14 days in original dust-bag packaging.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 pt-12 border-t border-black/10 dark:border-white/10">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B655D] dark:text-[#9A958C]">
              You may also like
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#191816] dark:text-[#F2EFE9] mt-1">
              More from Enceladus
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'collection', category: product.category })}
            className="text-xs font-medium text-[#191816] dark:text-[#F2EFE9] underline underline-offset-4 hover:opacity-75"
          >
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate({ name: 'product', id: item.id })}
              className="group text-left flex flex-col"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-[#E5E0D7] dark:bg-[#1C1B19] border border-black/5 dark:border-white/10">
                <ProductArtwork product={item} />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                    item.available
                      ? 'bg-[#FAF7F2]/95 text-[#191816]'
                      : 'bg-[#191816]/85 text-[#F3EFE8]'
                  }`}
                >
                  {item.available ? 'Available' : 'Unavailable'}
                </span>
              </div>
              <div className="pt-3 space-y-1">
                <h3 className="text-[15px] font-medium text-[#191816] dark:text-[#F2EFE9] group-hover:underline underline-offset-4">
                  {item.name}
                </h3>
                <p className="text-sm text-[#4B4742] dark:text-[#C5BFB6] tabular-nums">
                  {formatPrice(item.price)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Zoom Lightbox */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} zoomed preview`}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-2xl aspect-square rounded-lg overflow-hidden">
            <ProductArtwork product={product} angleIndex={angleIndex} />
          </div>
        </div>
      )}
    </div>
  );
};
