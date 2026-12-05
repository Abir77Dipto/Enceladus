/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { BrochurePage } from './components/BrochurePage';
import { BulkOrdersPage } from './components/BulkOrdersPage';
import { CartPage } from './components/CartPage';
import { CollectionPage } from './components/CollectionPage';
import { EditorialPage } from './components/EditorialPage';
import { Footer } from './components/Footer';
import { Header, type AppRoute } from './components/Header';
import { HomePage } from './components/HomePage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SearchOverlay } from './components/SearchOverlay';
import { PRODUCTS, type Product, type ProductCategory } from './data/catalog';
import { calculateCartTotals, type CartItem } from './utils/catalogLogic';

function parseRouteFromLocation(): AppRoute {
  const { hash, pathname, search } = window.location;
  const rawHash = hash.startsWith('#') ? hash.slice(1) : '';

  let targetPath = pathname;
  let targetSearch = search;

  if (rawHash) {
    const qIndex = rawHash.indexOf('?');
    targetPath = qIndex >= 0 ? rawHash.slice(0, qIndex) : rawHash;
    targetSearch = qIndex >= 0 ? rawHash.slice(qIndex) : '';
  }

  if (targetPath === '/brochure') return { name: 'brochure' };
  if (targetPath === '/corporate-orders') return { name: 'corporate' };
  if (targetPath === '/cart') return { name: 'cart' };
  if (targetPath === '/home') return { name: 'home' };
  if (targetPath.startsWith('/page/')) {
    return { name: 'page', slug: targetPath.replace('/page/', '') || 'about-us' };
  }

  const productMatch = targetPath.match(/^\/collection\/(\d+)$/);
  if (productMatch) {
    return { name: 'product', id: Number(productMatch[1]) };
  }

  if (targetPath === '/collection') {
    const params = new URLSearchParams(targetSearch);
    const cat = params.get('category');
    if (cat === 'Bags' || cat === 'Belt' || cat === 'Misc' || cat === 'Wallet') {
      return { name: 'collection', category: cat };
    }
    return { name: 'collection', category: 'All' };
  }

  return { name: 'collection', category: 'Bags' };
}

function routeToHash(route: AppRoute): string {
  switch (route.name) {
    case 'home':
      return '#/home';
    case 'collection':
      return route.category === 'All'
        ? '#/collection'
        : `#/collection?category=${encodeURIComponent(route.category)}`;
    case 'product':
      return `#/collection/${route.id}`;
    case 'brochure':
      return '#/brochure';
    case 'corporate':
      return '#/corporate-orders';
    case 'cart':
      return '#/cart';
    case 'page':
      return `#/page/${route.slug}`;
  }
}

const VALID_CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'Bags',
  'Belt',
  'Misc',
  'Wallet',
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromLocation());
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('enceladus_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('enceladus_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved) as Array<{ id: number; quantity: number }>;
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('enceladus_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'enceladus_cart',
        JSON.stringify(cart.map((c) => ({ id: c.product.id, quantity: c.quantity })))
      );
    } catch {
      // ignore storage failure
    }
  }, [cart]);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity: number, openCart = false) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    if (openCart) {
      navigate({ name: 'cart' });
    }
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const { itemCount } = calculateCartTotals(cart);

  const renderMain = () => {
    if (route.name === 'home') {
      return <HomePage onNavigate={navigate} />;
    }
    if (route.name === 'collection') {
      const safeCat = VALID_CATEGORIES.includes(route.category)
        ? route.category
        : 'Bags';
      return <CollectionPage category={safeCat} onNavigate={navigate} />;
    }
    if (route.name === 'product') {
      const found = PRODUCTS.find((p) => p.id === route.id) ?? PRODUCTS[0];
      return (
        <ProductDetailPage
          product={found}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
        />
      );
    }
    if (route.name === 'brochure') {
      return <BrochurePage onNavigate={navigate} />;
    }
    if (route.name === 'corporate') {
      return <BulkOrdersPage />;
    }
    if (route.name === 'cart') {
      return (
        <CartPage
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCart([])}
          onNavigate={navigate}
        />
      );
    }
    if (route.name === 'page') {
      return <EditorialPage slug={route.slug} onNavigate={navigate} />;
    }
    return <CollectionPage category="Bags" onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EFE8] text-[#191816] dark:bg-[#111110] dark:text-[#F2EFE9]">
      <Header
        route={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        cartCount={itemCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="flex-1">{renderMain()}</main>

      <Footer onNavigate={navigate} />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(id) => navigate({ name: 'product', id })}
      />

      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} />
    </div>
  );
}
