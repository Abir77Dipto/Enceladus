import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { COMPANY_LOGO_URL, type ProductCategory } from '../data/catalog';

export type AppRoute =
  | { name: 'home' }
  | { name: 'collection'; category: ProductCategory | 'All' }
  | { name: 'product'; id: number }
  | { name: 'brochure' }
  | { name: 'corporate' }
  | { name: 'cart' }
  | { name: 'page'; slug: string };

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  cartCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  onOpenSearch,
  onOpenAccount,
  cartCount,
  darkMode,
  onToggleDarkMode,
}) => {
  const [collectionMenuOpen, setCollectionMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCollectionMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateAndClose = (nextRoute: AppRoute) => {
    setCollectionMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(nextRoute);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 dark:border-white/10 bg-[#F3EFE8]/95 dark:bg-[#111110]/95 backdrop-blur-md">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Navigation Zone */}
        <div className="flex items-center gap-5 lg:gap-7">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 -ml-2 text-[#191816] dark:text-[#F2EFE9] rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCollectionMenuOpen((prev) => !prev)}
              aria-expanded={collectionMenuOpen}
              className={`inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1.5 ${
                route.name === 'collection'
                  ? 'text-[#191816] dark:text-white underline underline-offset-4'
                  : 'text-[#4B4742] dark:text-[#C5BFB6] hover:text-[#191816] dark:hover:text-white'
              }`}
            >
              <span>All Collection</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  collectionMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {collectionMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-[#FBF8F3] dark:bg-[#1B1A18] border border-black/10 dark:border-white/10 rounded-lg shadow-lg py-2 z-50">
                {(
                  [
                    { label: 'All Collection (34)', category: 'All' },
                    { label: 'Bags (14)', category: 'Bags' },
                    { label: 'Belt (2)', category: 'Belt' },
                    { label: 'Misc (1)', category: 'Misc' },
                    { label: 'Wallet (17)', category: 'Wallet' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() =>
                      navigateAndClose({ name: 'collection', category: item.category })
                    }
                    className="w-full text-left px-4 py-2 text-sm text-[#2A2825] dark:text-[#E5E0D8] hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 text-sm text-[#4B4742] dark:text-[#C5BFB6] hover:text-[#191816] dark:hover:text-white transition-colors p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
            aria-label="Search collection"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'brochure' })}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              route.name === 'brochure'
                ? 'bg-[#191816] text-[#F3EFE8] border-[#191816] dark:bg-[#F2EFE9] dark:text-[#111110] dark:border-[#F2EFE9]'
                : 'border-black/15 dark:border-white/15 text-[#2A2825] dark:text-[#E5E0D8] hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <span>Product Brochure</span>
          </button>
        </div>

        {/* Center Brand Crest & Wordmark */}
        <button
          type="button"
          onClick={() => navigateAndClose({ name: 'home' })}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          aria-label="Enceladus Home"
        >
          <span className="h-8 w-14 sm:h-9 sm:w-16 rounded-sm overflow-hidden border border-[#C59633]/40 bg-[#0D0C0B] shadow-xs shrink-0">
            <img
              src={COMPANY_LOGO_URL}
              alt="Enceladus lion crest"
              className="w-full h-full object-cover object-center scale-[1.28]"
            />
          </span>
          <span className="text-xs sm:text-base font-semibold tracking-[0.34em] sm:tracking-[0.42em] uppercase text-[#191816] dark:text-[#F2EFE9]">
            ENCELADUS
          </span>
        </button>

        {/* Right Actions Zone */}
        <div className="flex items-center gap-4 lg:gap-6 shrink-0">
          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'corporate' })}
            className={`hidden md:inline-block text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              route.name === 'corporate'
                ? 'text-[#191816] dark:text-white underline underline-offset-4'
                : 'text-[#4B4742] dark:text-[#C5BFB6] hover:text-[#191816] dark:hover:text-white'
            }`}
          >
            Bulk Orders
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose({ name: 'cart' })}
            className="relative inline-flex items-center gap-1.5 p-1.5 text-[#191816] dark:text-[#F2EFE9] hover:opacity-75 transition-opacity shrink-0"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span
                data-testid="cart-badge"
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-semibold tabular-nums bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] rounded-sm"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#4B4742] dark:text-[#C5BFB6] hover:text-[#191816] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
          >
            <User className="w-4 h-4 md:hidden" />
            <span>Login</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Toggle day and night mode"
            aria-pressed={darkMode}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 text-[#191816] dark:text-[#F2EFE9] hover:bg-black/10 dark:hover:bg-white/10 transition-colors shrink-0"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-black/10 dark:border-white/10 bg-[#F3EFE8] dark:bg-[#111110] px-4 py-4 space-y-2"
        >
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-black/10 dark:border-white/10">
            {(['All', 'Bags', 'Belt', 'Misc', 'Wallet'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => navigateAndClose({ name: 'collection', category: cat })}
                className="text-left px-3 py-2 text-sm rounded-md bg-black/5 dark:bg-white/5 text-[#191816] dark:text-[#F2EFE9]"
              >
                {cat === 'All' ? 'All Collection' : cat}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-1 pt-1">
            <button
              type="button"
              onClick={() => navigateAndClose({ name: 'brochure' })}
              className="text-left px-3 py-2 text-sm text-[#2A2825] dark:text-[#E5E0D8]"
            >
              Product Brochure
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose({ name: 'corporate' })}
              className="text-left px-3 py-2 text-sm text-[#2A2825] dark:text-[#E5E0D8]"
            >
              Bulk Orders
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="text-left px-3 py-2 text-sm text-[#2A2825] dark:text-[#E5E0D8]"
            >
              Login
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
