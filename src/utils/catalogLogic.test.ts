import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORY_INFO, COMPANY_LOGO_URL, PRODUCTS } from '../data/catalog';
import {
  calculateCartTotals,
  filterProducts,
  formatPrice,
  getCatalogBreakdown,
  getRelatedProducts,
} from './catalogLogic';

test('catalog contains expected counts across all four categories', () => {
  assert.equal(PRODUCTS.length, 34);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Bags').length, 14);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Belt').length, 2);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Misc').length, 1);
  assert.equal(PRODUCTS.filter((p) => p.category === 'Wallet').length, 17);
});

test('every product provides multiple studio angles with valid local jpg assets', () => {
  const publicRoot = path.resolve(process.cwd(), 'public');

  for (const product of PRODUCTS) {
    assert.ok(
      product.angles.length >= 3,
      `${product.name} should have at least 3 angles`
    );

    const seenSrcs = new Set<string>();
    for (const angle of product.angles) {
      assert.ok(angle.label.trim().length > 0, `${product.name} angle requires a label`);
      assert.match(angle.src, /assets\/products\/[a-z0-9-]+\.jpg$/);
      assert.equal(seenSrcs.has(angle.src), false, `Duplicate angle image on ${product.name}`);
      seenSrcs.add(angle.src);

      const relPath = angle.src.replace(/^\.\//, '');
      const diskPath = path.join(publicRoot, relPath);
      assert.equal(fs.existsSync(diskPath), true, `Missing angle asset on disk: ${relPath}`);
    }
  }

  const nomad = PRODUCTS.find((p) => p.name === 'Nomad Weekender');
  assert.ok(nomad);
  assert.equal(nomad.angles.length, 4);

  for (const cat of Object.values(CATEGORY_INFO)) {
    const relPath = cat.coverImage.replace(/^\.\//, '');
    assert.equal(fs.existsSync(path.join(publicRoot, relPath)), true, `Missing cover: ${relPath}`);
  }

  const logoRel = COMPANY_LOGO_URL.replace(/^\.\//, '');
  assert.equal(fs.existsSync(path.join(publicRoot, logoRel)), true, `Missing logo: ${logoRel}`);

  for (const iconFile of ['favicon.ico', 'favicon-32x32.png', 'favicon-16x16.png', 'apple-touch-icon.png']) {
    assert.equal(fs.existsSync(path.join(publicRoot, iconFile)), true, `Missing favicon: ${iconFile}`);
  }
});

test('catalog metadata stays rebranded to Enceladus without legacy marks or contact info', () => {
  const serialized = JSON.stringify({ CATEGORY_INFO, PRODUCTS }).toLowerCase();
  assert.equal(serialized.includes('amnt'), false);
  assert.equal(serialized.includes('@'), false);
  assert.equal(serialized.includes('whatsapp'), false);
  assert.equal(serialized.includes('৳'), false);
});

test('filterProducts filters Bags by style, material, and priceTier accurately', () => {
  const base = {
    category: 'Bags' as const,
    style: 'All' as const,
    material: 'All' as const,
    priceTier: 'All' as const,
    availability: 'All' as const,
    query: '',
    sortBy: 'featured' as const,
  };

  const duffles = filterProducts(PRODUCTS, { ...base, style: 'Dufflebag' });
  assert.equal(duffles.length, 4);

  const saffiano = filterProducts(PRODUCTS, { ...base, material: 'Saffiano Leather' });
  assert.equal(saffiano.length, 1);
  assert.equal(saffiano[0]?.name, 'Duke Handbag');

  const reserve = filterProducts(PRODUCTS, {
    ...base,
    priceTier: 'Reserve (Above €115)',
  });
  assert.equal(reserve.length, 1);
  assert.equal(reserve[0]?.name, 'Nomad Weekender');
});

test('getCatalogBreakdown groups Bags accurately by style, material, and price tier', () => {
  const bags = PRODUCTS.filter((p) => p.category === 'Bags');
  const breakdown = getCatalogBreakdown(bags);

  const totalByStyle = breakdown.byStyle.reduce((sum, b) => sum + b.count, 0);
  const totalByMaterial = breakdown.byMaterial.reduce((sum, b) => sum + b.count, 0);
  const totalByTier = breakdown.byPriceTier.reduce((sum, b) => sum + b.count, 0);

  assert.equal(totalByStyle, 14);
  assert.equal(totalByMaterial, 14);
  assert.equal(totalByTier, 14);
});

test('calculateCartTotals computes subtotal, free shipping threshold, and item count', () => {
  const harrow = PRODUCTS.find((p) => p.id === 36)!;
  const marlowe = PRODUCTS.find((p) => p.id === 41)!;

  const lowTotals = calculateCartTotals([{ product: harrow, quantity: 2 }]);
  assert.equal(lowTotals.itemCount, 2);
  assert.equal(lowTotals.subtotal, 50);
  assert.equal(lowTotals.shipping, 5);
  assert.equal(lowTotals.total, 55);

  const freeTotals = calculateCartTotals([{ product: marlowe, quantity: 1 }]);
  assert.equal(freeTotals.shipping, 0);
  assert.equal(freeTotals.total, 94);
});

test('formatPrice and getRelatedProducts work deterministically', () => {
  assert.equal(formatPrice(94), '€94');
  const harrow = PRODUCTS.find((p) => p.id === 36)!;
  const related = getRelatedProducts(PRODUCTS, harrow, 4);
  assert.equal(related.length, 4);
  assert.equal(
    related.some((r) => r.id === harrow.id),
    false
  );
});
