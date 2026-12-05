import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ALL_MATERIALS, ALL_STYLES, PRODUCTS } from '../data/catalog';
import { formatPrice } from '../utils/catalogLogic';

export const BulkOrdersPage: React.FC = () => {
  const [organization, setOrganization] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('Office Bag');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('Full-Grain Cowhide');
  const [quantity, setQuantity] = useState<number>(25);
  const [debossing, setDebossing] = useState<'none' | 'blind' | 'foil'>('blind');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  const matchingSample =
    PRODUCTS.find((p) => p.style === selectedStyle) ?? PRODUCTS[0];
  const discountRate = quantity >= 100 ? 0.2 : quantity >= 50 ? 0.15 : 0.1;
  const estimatedUnit = Math.round(matchingSample.price * (1 - discountRate));
  const estimatedTotal = estimatedUnit * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organization.trim() || quantity < 10) {
      setError('Please enter an organization name and a minimum batch of 10 units.');
      return;
    }
    setError('');
    setSubmittedRef(`BULK-${2040 + quantity}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12">
      <div className="border-b border-black/10 dark:border-white/10 pb-8 mb-10">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6B655D] dark:text-[#9A958C]">
          Enceladus Corporate Atelier
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#191816] dark:text-[#F2EFE9] mt-1">
          Bulk &amp; Bespoke Orders
        </h1>
        <p className="text-sm text-[#5E5952] dark:text-[#A39E95] mt-2 max-w-2xl">
          Configure custom-crafted executive leather batches with optional blind debossing and
          tiered atelier pricing starting at 10 units.
        </p>
      </div>

      {submittedRef ? (
        <div className="border border-black/10 dark:border-white/10 rounded-lg p-10 bg-[#FAF7F2] dark:bg-[#191816] text-center space-y-4">
          <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-700 dark:text-emerald-400" />
          <h2 className="font-display text-3xl font-semibold text-[#191816] dark:text-[#F2EFE9]">
            Specification {submittedRef} Recorded
          </h2>
          <p className="text-sm text-[#5E5952] dark:text-[#A39E95] max-w-md mx-auto">
            Batch specification for {organization} ({quantity} units · {selectedStyle} in{' '}
            {selectedMaterial}) is prepared. Estimated batch total:{' '}
            <span className="font-semibold tabular-nums text-[#191816] dark:text-[#F2EFE9]">
              {formatPrice(estimatedTotal)}
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="mt-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110]"
          >
            Configure Another Batch
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            <div>
              <label
                htmlFor="bulk-org"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5"
              >
                Organization / Studio Name
              </label>
              <input
                id="bulk-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Enter organization name"
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#181715]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="bulk-style"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5"
                >
                  Silhouette Style
                </label>
                <select
                  id="bulk-style"
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#181715]"
                >
                  {ALL_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bulk-material"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5"
                >
                  Preferred Leather
                </label>
                <select
                  id="bulk-material"
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#181715]"
                >
                  {ALL_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="bulk-qty"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5"
                >
                  Batch Quantity (Min 10)
                </label>
                <input
                  id="bulk-qty"
                  type="number"
                  min={10}
                  max={1000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(10, Number(e.target.value) || 10))}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#181715] tabular-nums"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5">
                  Personalization
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'none', label: 'Plain' },
                      { id: 'blind', label: 'Blind Stamp' },
                      { id: 'foil', label: 'Gold Foil' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDebossing(opt.id)}
                      className={`py-2 text-xs font-medium rounded-md border transition-colors ${
                        debossing === opt.id
                          ? 'bg-[#191816] text-[#F3EFE8] border-[#191816] dark:bg-[#F2EFE9] dark:text-[#111110] dark:border-[#F2EFE9]'
                          : 'border-black/15 dark:border-white/15 text-[#4B4742] dark:text-[#C5BFB6] hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="bulk-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5E5952] dark:text-[#A39E95] mb-1.5"
              >
                Tailoring &amp; Packaging Notes
              </label>
              <textarea
                id="bulk-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specify lining palette, dust bag monogram, or target timeline..."
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-black/15 dark:border-white/15 bg-[#FAF7F2] dark:bg-[#181715]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-6 py-3.5 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest hover:opacity-90"
            >
              Generate Batch Specification
            </button>
          </form>

          <aside className="lg:col-span-5 border border-black/10 dark:border-white/10 rounded-lg p-6 bg-[#FAF7F2] dark:bg-[#191816] space-y-4 self-start">
            <h2 className="text-sm font-semibold text-[#191816] dark:text-[#F2EFE9]">
              Live Batch Estimate
            </h2>
            <dl className="space-y-3 text-sm border-t border-black/10 dark:border-white/10 pt-4">
              <div className="flex justify-between">
                <dt className="text-[#6B655D] dark:text-[#9A958C]">Reference Model</dt>
                <dd className="font-medium">{matchingSample.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B655D] dark:text-[#9A958C]">Volume Tier Discount</dt>
                <dd className="font-medium tabular-nums">{Math.round(discountRate * 100)}%</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B655D] dark:text-[#9A958C]">Estimated Unit Rate</dt>
                <dd className="font-medium tabular-nums">{formatPrice(estimatedUnit)}</dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-black/10 dark:border-white/10 text-base font-semibold">
                <dt>Estimated Total</dt>
                <dd className="tabular-nums">{formatPrice(estimatedTotal)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
};
