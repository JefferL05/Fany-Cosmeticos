import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHOWCASE_MODE, INSTAGRAM_HANDLE, showcaseProducts } from '../lib/vitrine.ts';

test('vitrine ligada: vendas pausadas até a retomada', () => {
  assert.equal(SHOWCASE_MODE, true);
  assert.equal(INSTAGRAM_HANDLE, '@fanycosmeticos2026');
});

test('vitrine tem os 3 coreanos do lote com preços previstos', () => {
  assert.deepEqual(
    showcaseProducts.map(p => [p.brand, p.referencePrice]),
    [['Beauty of Joseon', 179], ['COSRX', 189], ['Rom&nd', 99]],
  );
  for (const product of showcaseProducts) {
    assert.ok(product.name.length > 0);
    assert.ok(product.size.length > 0);
    // Vitrine não carrega campos de venda (estoque, pix, parcelas).
    assert.equal('stock' in product, false);
    assert.equal('pixPrice' in product, false);
    assert.match(product.image, /^https:\/\/.+\.jpe?g(\?.*)?$/);
  }
});

test('carrinho e checkout não são renderizados no modo vitrine', () => {
  const storefront = readFileSync(new URL('../components/Storefront.tsx', import.meta.url), 'utf8');
  assert.match(storefront, /\{!SHOWCASE_MODE && <CartDrawer/);
  assert.match(storefront, /\{!SHOWCASE_MODE && checkoutOpen && <CheckoutModal/);
  assert.match(storefront, /if \(SHOWCASE_MODE\) return;/);
});
