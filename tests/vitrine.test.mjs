import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHOWCASE_MODE, INSTAGRAM_HANDLE, showcaseProducts } from '../lib/vitrine.ts';

test('vitrine ligada: vendas pausadas até a retomada', () => {
  assert.equal(SHOWCASE_MODE, true);
  assert.equal(INSTAGRAM_HANDLE, '@velunacosmeticos');
});

test('vitrine só com Anua, Dr. Althea e Medicube', () => {
  assert.equal(showcaseProducts.length, 20);
  assert.deepEqual(
    [...new Set(showcaseProducts.map(p => p.brand))].sort(),
    ['Anua', 'Dr. Althea', 'Medicube'],
  );
  for (const brand of ['Anua', 'Dr. Althea']) {
    assert.equal(showcaseProducts.filter(p => p.brand === brand).length, 5);
  }
  assert.equal(showcaseProducts.filter(p => p.brand === 'Medicube' && !p.category).length, 5);
  const hair = showcaseProducts.filter(p => p.category === 'cabelos');
  assert.equal(hair.length, 5);
  assert.ok(hair.every(p => p.brand === 'Medicube'));
  for (const product of showcaseProducts) {
    assert.ok(product.name.length > 0);
    assert.ok(product.size.length > 0);
    if (product.category === 'cabelos') {
      assert.equal(product.referencePrice, null);
    } else {
      assert.ok(product.referencePrice > 0);
    }
    assert.equal('stock' in product, false);
    assert.equal('pixPrice' in product, false);
    assert.match(product.image, /^\/produtos\/.+\.svg$/);
    assert.doesNotMatch(`${product.tagline} ${product.description}`, /—|–/);
  }
});

test('carrinho e checkout não são renderizados no modo vitrine', () => {
  const storefront = readFileSync(new URL('../components/Storefront.tsx', import.meta.url), 'utf8');
  assert.match(storefront, /\{!SHOWCASE_MODE && <CartDrawer/);
  assert.match(storefront, /\{!SHOWCASE_MODE && checkoutOpen && <CheckoutModal/);
  assert.match(storefront, /if \(SHOWCASE_MODE\) return;/);
});


test('todos os produtos têm apresentação com slides, sem travessão', async () => {
  const { presentations } = await import('../lib/vitrine.ts');
  for (const product of showcaseProducts) {
    const data = presentations[product.id];
    assert.ok(data, `apresentação de ${product.id}`);
    assert.ok(data.benefits.length >= 3);
    assert.ok(data.routine.length >= 3);
    assert.ok(data.faq.length >= 2);
    const text = JSON.stringify(data);
    assert.doesNotMatch(text, /—|–/);
    assert.doesNotMatch(text, /comprar agora|adicionar ao carrinho/i);
  }
  const component = readFileSync(new URL('../components/ProductPresentation.tsx', import.meta.url), 'utf8');
  assert.match(component, /presentation-track/);
  assert.match(component, /Avise-me no lançamento/);
  assert.doesNotMatch(component, /Adicionar ao carrinho|Finalizar compra/);
  const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
  assert.match(css, /scroll-snap-type: x mandatory/);
});


test('capilares sem preço, com preço a confirmar no lançamento', () => {
  const showcase = readFileSync(new URL('../components/ShowcaseSection.tsx', import.meta.url), 'utf8');
  const presentation = readFileSync(new URL('../components/ProductPresentation.tsx', import.meta.url), 'utf8');
  assert.match(showcase, /Preço a confirmar no lançamento/);
  assert.match(presentation, /Preço a confirmar no lançamento/);
  assert.doesNotMatch(showcase, /money\.format\(shampoo\.referencePrice\)/);
});
