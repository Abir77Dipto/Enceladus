import React from 'react';
import type { Product } from '../data/catalog';

interface ProductArtworkProps {
  product: Product;
  className?: string;
  angleIndex?: number;
  hoverPreview?: boolean;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  product,
  className = '',
  angleIndex = 0,
  hoverPreview = false,
}) => {
  const activeAngle = product.angles[angleIndex] ?? product.angles[0];
  const secondaryAngle = hoverPreview && product.angles.length > 1 ? product.angles[1] : null;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#E6E0D6] dark:bg-[#1D1C1A] ${className}`}
    >
      <img
        src={activeAngle.src}
        alt={`${product.name} — ${activeAngle.label}`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      {secondaryAngle && (
        <img
          src={secondaryAngle.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        />
      )}
    </div>
  );
};
