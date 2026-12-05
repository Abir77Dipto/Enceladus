import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { calculateCartTotals, formatPrice, type CartItem } from '../utils/catalogLogic';
import type { AppRoute } from './Header';
import { ProductArtwork } from './ProductArtwork';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}) => {
  const totals = calculateCartTotals(items);
  const [recipientName, setRecipientName] = useState('');
  const [deliveryRegion, setDeliveryRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderRef: string;
    total: number;
    recipient: string;
    itemCount: number;
  } | null>(null);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !deliveryRegion.trim() || !postalCode.trim()) {
      setFormError('Please complete recipient name, delivery region, and postal code.');
      return;
    }
    setFormError('');
    const refNumber = `ENC-${String(1040 + totals.itemCount * 7)}`;
    setConfirmedOrder({
      orderRef: refNumber,
      total: totals.total,
      recipient: recipientName.trim(),
      itemCount: totals.itemCount,
    });
    onClearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-700 dark:text-emerald-400 mb-4" />
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9]">
          Order {confirmedOrder.orderRef} Confirmed
        </h1>
        <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-3 leading-relaxed">
          Preparing shipment for {confirmedOrder.recipient} ({confirmedOrder.itemCount}{' '}
          {confirmedOrder.itemCount === 1 ? 'piece' : 'pieces'}). Total due:{' '}
          <span className="font-semibold tabular-nums text-[#191816] dark:text-[#F2EFE9]">
            {formatPrice(confirmedOrder.total)}
          </span>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmedOrder(null);
            onNavigate({ name: 'collection', category: 'Bags' });
          }}
          className="mt-8 px-6 py-3 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest hover:opacity-90"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-10">
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9]">
            Shopping Bag
          </h1>
          <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-1 tabular-nums">
            {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'collection', category: 'Bags' })}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#191816] dark:text-[#F2EFE9] hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-base font-medium text-[#191816] dark:text-[#F2EFE9]">
            Your shopping bag is currently empty.
          </p>
          <p className="text-sm text-[#6B655D] dark:text-[#9A958C] mt-1">
            Explore our leather bags, duffles, backpacks, belts, and wallets.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'collection', category: 'Bags' })}
            className="mt-6 px-6 py-3 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest hover:opacity-90"
          >
            Browse Bags
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
          {/* Itemized List */}
          <div className="lg:col-span-7 divide-y divide-black/10 dark:divide-white/10">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="py-6 flex gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'product', id: product.id })}
                  className="w-24 h-24 rounded-md overflow-hidden border border-black/10 dark:border-white/10 shrink-0"
                >
                  <ProductArtwork product={product} />
                </button>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'product', id: product.id })}
                        className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9] hover:underline text-left"
                      >
                        {product.name}
                      </button>
                      <p className="text-xs text-[#6B655D] dark:text-[#9A958C] mt-0.5">
                        {product.style} · {product.material}
                      </p>
                    </div>
                    <p className="text-sm font-semibold tabular-nums text-[#191816] dark:text-[#F2EFE9]">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-black/15 dark:border-white/15 rounded-md overflow-hidden">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-9 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="inline-flex items-center gap-1 text-xs text-[#6B655D] hover:text-red-700 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}
          <form
            onSubmit={handleCheckout}
            className="lg:col-span-5 border border-black/10 dark:border-white/10 rounded-lg p-6 bg-[#FAF7F2] dark:bg-[#191816] space-y-5 self-start"
          >
            <h2 className="text-base font-semibold text-[#191816] dark:text-[#F2EFE9]">
              Order Summary &amp; Dispatch
            </h2>

            <div className="space-y-2 text-sm border-b border-black/10 dark:border-white/10 pb-4">
              <div className="flex justify-between text-[#4B4742] dark:text-[#C5BFB6]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4B4742] dark:text-[#C5BFB6]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}
                </span>
              </div>
              {totals.freeShippingRemaining > 0 && (
                <p className="text-xs text-[#6B655D] dark:text-[#9A958C]">
                  Add {formatPrice(totals.freeShippingRemaining)} more for complimentary delivery.
                </p>
              )}
              <div className="flex justify-between font-semibold text-base text-[#191816] dark:text-[#F2EFE9] pt-2">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(totals.total)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="recipient-name"
                  className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1"
                >
                  Recipient Name
                </label>
                <input
                  id="recipient-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Full name for delivery manifest"
                  className="w-full px-3 py-2 text-sm rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#111110] text-[#191816] dark:text-[#F2EFE9]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="delivery-region"
                    className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1"
                  >
                    Delivery Zone
                  </label>
                  <input
                    id="delivery-region"
                    type="text"
                    value={deliveryRegion}
                    onChange={(e) => setDeliveryRegion(e.target.value)}
                    placeholder="District / Zone"
                    className="w-full px-3 py-2 text-sm rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#111110] text-[#191816] dark:text-[#F2EFE9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="postal-code"
                    className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1"
                  >
                    Postal Code
                  </label>
                  <input
                    id="postal-code"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="e.g. 1207"
                    className="w-full px-3 py-2 text-sm rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#111110] text-[#191816] dark:text-[#F2EFE9]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors ${
                      paymentMethod === 'cod'
                        ? 'bg-[#191816] text-[#F3EFE8] border-[#191816] dark:bg-[#F2EFE9] dark:text-[#111110] dark:border-[#F2EFE9]'
                        : 'border-black/15 dark:border-white/15 text-[#4B4742] dark:text-[#C5BFB6] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-3 text-xs font-medium rounded-md border transition-colors ${
                      paymentMethod === 'card'
                        ? 'bg-[#191816] text-[#F3EFE8] border-[#191816] dark:bg-[#F2EFE9] dark:text-[#111110] dark:border-[#F2EFE9]'
                        : 'border-black/15 dark:border-white/15 text-[#4B4742] dark:text-[#C5BFB6] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    Card / Digital
                  </button>
                </div>
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Confirm Order ({formatPrice(totals.total)})
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
