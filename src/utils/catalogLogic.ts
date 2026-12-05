import type {
  LeatherMaterial,
  PriceTier,
  Product,
  ProductCategory,
  ProductStyle,
} from '../data/catalog';

export interface FilterCriteria {
  category: ProductCategory | 'All';
  style: ProductStyle | 'All';
  material: LeatherMaterial | 'All';
  priceTier: PriceTier | 'All';
  availability: 'All' | 'Available' | 'Unavailable';
  query: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BreakdownBucket {
  label: string;
  count: number;
  minPrice: number;
  maxPrice: number;
  availableCount: number;
  items: string[];
}

export interface CatalogBreakdown {
  byStyle: BreakdownBucket[];
  byMaterial: BreakdownBucket[];
  byPriceTier: BreakdownBucket[];
}

export function formatPrice(amount: number): string {
  return `€${amount.toLocaleString('en-US')}`;
}

export function filterProducts(products: Product[], criteria: FilterCriteria): Product[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (criteria.category !== 'All' && product.category !== criteria.category) {
      return false;
    }
    if (criteria.style !== 'All' && product.style !== criteria.style) {
      return false;
    }
    if (criteria.material !== 'All' && product.material !== criteria.material) {
      return false;
    }
    if (criteria.priceTier !== 'All' && product.priceTier !== criteria.priceTier) {
      return false;
    }
    if (criteria.availability === 'Available' && !product.available) {
      return false;
    }
    if (criteria.availability === 'Unavailable' && product.available) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        product.name,
        product.category,
        product.style,
        product.material,
        product.color,
        product.sku,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  if (criteria.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (criteria.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  if (criteria.sortBy === 'name-asc') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  return filtered;
}

function groupByKey(products: Product[], selector: (p: Product) => string): BreakdownBucket[] {
  const map = new Map<string, Product[]>();
  for (const product of products) {
    const key = selector(product);
    const list = map.get(key) ?? [];
    list.push(product);
    map.set(key, list);
  }

  return Array.from(map.entries()).map(([label, group]) => {
    const prices = group.map((p) => p.price);
    return {
      label,
      count: group.length,
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      availableCount: group.filter((p) => p.available).length,
      items: group.map((p) => p.name),
    };
  });
}

export function getCatalogBreakdown(products: Product[]): CatalogBreakdown {
  return {
    byStyle: groupByKey(products, (p) => p.style).sort((a, b) => b.count - a.count),
    byMaterial: groupByKey(products, (p) => p.material).sort((a, b) => b.count - a.count),
    byPriceTier: groupByKey(products, (p) => p.priceTier).sort((a, b) => a.minPrice - b.minPrice),
  };
}

export const FREE_SHIPPING_THRESHOLD = 80;
export const STANDARD_SHIPPING_FEE = 5;

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  freeShippingRemaining: number;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return {
    itemCount,
    subtotal,
    shipping,
    total,
    freeShippingRemaining,
  };
}

export function getRelatedProducts(products: Product[], target: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== target.id && p.category === target.category
  );
  const sameStyleFirst = [
    ...sameCategory.filter((p) => p.style === target.style),
    ...sameCategory.filter((p) => p.style !== target.style),
  ];
  if (sameStyleFirst.length >= limit) {
    return sameStyleFirst.slice(0, limit);
  }
  const others = products.filter(
    (p) => p.id !== target.id && p.category !== target.category
  );
  return [...sameStyleFirst, ...others].slice(0, limit);
}
