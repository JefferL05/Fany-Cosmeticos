import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SHOWCASE_MODE, INSTAGRAM_HANDLE, showcaseProducts } from '../lib/vitrine.ts';

test('vitrine ligada: vendas pausadas até a retomada', () => {
  assert.equal(SHOWCASE_MODE, true);
  assert.equal(INSTAGRAM_HANDLE, '@velunacosmeticos');
});

test('vitrine tem os 10 coreanos com preços previstos', () => {
  assert.deepEqual(
    showcaseProducts.map(p => [p.brand, p.referencePrice]),
    [
      ['Beauty of Joseon', 179],
      ['COSRX', 189],
      ['Rom&nd', 99],
      ['SKIN1004', 119],
      ['COSRX', 109],
      ['Beauty of Joseon', 179],
      ['Anua', 139],
      ['TIRTIR', 189],
      ['Anua', 159],
      ['COSRX', 39],
    ],
  );
  for (const product of showcaseProducts) {
    assert.ok(product.name.length > 0);
    assert.ok(product.size.length > 0);
    // Vitrine não carrega campos de venda (estoque, pix, parcelas).
    assert.equal('stock' in product, false);
    assert.equal('pixPrice' in product, false);
    assert.match(product.image, /^(https:\/\/.+\.jpe?g(\?.*)?|\/produtos\/.+\.svg)$/);
    // Textos da marca sem travessão.
    assert.doesNotMatch(`${product.tagline} ${product.description}`, /—|–/);
  }
  const cushion = showcaseProducts.find(p => p.id === 'tirtir-mask-fit-red-cushion');
  assert.match(cushion.description, /tom será escolhido no lançamento/);
});

test('carrinho e checkout não são renderizados no modo vitrine', () => {
  const storefront = readFileSync(new URL('../components/Storefront.tsx', import.meta.url), 'utf8');
  assert.match(storefront, /\{!SHOWCASE_MODE && <CartDrawer/);
  assert.match(storefront, /\{!SHOWCASE_MODE && checkoutOpen && <CheckoutModal/);
  assert.match(storefront, /if \(SHOWCASE_MODE\) return;/);
});

test('aba cabelos tem 4 capilares coreanos com preços previstos', async () => {
  const { hairProducts } = await import('../lib/vitrine.ts');
  assert.deepEqual(
    hairProducts.map(p => [p.brand, p.referencePrice]),
    [['Elizavecca', 149], ['Elizavecca', 119], ['Elizavecca', 99], ['Elizavecca', 109]],
  );
  for (const product of hairProducts) {
    assert.match(product.image, /^\/produtos\/.+\.svg$/);
    assert.doesNotMatch(`${product.tagline} ${product.description}`, /—|–/);
  }
});

test('todos os produtos têm apresentação com slides, sem travessão', async () => {
  const { presentations, hairProducts } = await import('../lib/vitrine.ts');
  for (const product of [...showcaseProducts, ...hairProducts]) {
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
