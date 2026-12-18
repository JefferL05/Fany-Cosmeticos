import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShipdayCsv,
  formatDeliveryAddress,
  hasShipdayAddress,
  isValidTrackingUrl,
  shipdayOrderSummary,
} from '../lib/shipday.ts';

const order = {
  id: '11111111-1111-4111-8111-111111111111',
  customer_name: 'Maria Silva',
  customer_phone: '67999998888',
  shipping_street: 'Rua das Flores',
  shipping_number: '123',
  shipping_complement: 'Casa 2',
  shipping_neighborhood: 'Centro',
  shipping_city: 'Ponta Porã',
  shipping_uf: 'MS',
  shipping_cep: '79950000',
  items: [{ name: 'Sérum facial', quantity: 2 }],
  total: '149.80',
};

test('address is formatted for Shipday with country', () => {
  assert.equal(
    formatDeliveryAddress(order),
    'Rua das Flores, 123, Casa 2, Centro, Ponta Porã - MS, CEP 79950000, Brasil',
  );
  assert.equal(hasShipdayAddress(order), true);
  assert.equal(hasShipdayAddress({ ...order, shipping_street: null }), false);
});

test('csv has Shipday headers and escapes commas', () => {
  const csv = buildShipdayCsv([order]);
  const [header, row] = csv.split('\n');
  assert.match(header, /^Order Number,Customer Name,Customer Phone/);
  assert.match(row, /^11111111,Maria Silva,67999998888,,"Rua das Flores, 123/);
  assert.match(row, /2x Sérum facial/);
});

test('summary and tracking url validation', () => {
  assert.match(shipdayOrderSummary(order), /Cliente: Maria Silva/);
  assert.equal(isValidTrackingUrl('https://shipday.com/track/abc'), true);
  assert.equal(isValidTrackingUrl('http://shipday.com/track/abc'), false);
  assert.equal(isValidTrackingUrl('não é url'), false);
});
