import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import {
  buildFleetbaseOrder,
  deliveryStatusForEvent,
  hasCompleteDeliveryAddress,
  shouldApplyDeliveryStatus,
  verifyFleetbaseSignature,
} from '../supabase/functions/_shared/fleetbase.ts';

const order = {
  id: '11111111-1111-4111-8111-111111111111',
  customer_name: 'Maria Silva',
  customer_phone: '67999998888',
  shipping_cep: '79950000',
  shipping_street: 'Rua das Flores',
  shipping_number: '123',
  shipping_complement: 'Casa 2',
  shipping_neighborhood: 'Centro',
  shipping_city: 'Ponta Porã',
  shipping_uf: 'MS',
  items: [{ name: 'Sérum facial', quantity: 2 }],
  total: '149.80',
  shipping: '24.90',
  payment_method: 'pix',
};
const pickup = { name: 'Fany Cosméticos', street1: 'Av. Brasil, 1000', city: 'Ponta Porã', province: 'MS', postal_code: '79950000' };

test('complete address is required before a delivery can be created', () => {
  assert.equal(hasCompleteDeliveryAddress(order), true);
  // Legacy demo orders only carry the UF.
  assert.equal(hasCompleteDeliveryAddress({ ...order, shipping_street: null, shipping_number: null, customer_phone: null }), false);
  assert.equal(hasCompleteDeliveryAddress({ ...order, shipping_cep: '79950' }), false);
  assert.equal(hasCompleteDeliveryAddress({ ...order, customer_phone: '9999' }), false);
});

test('order maps to a Fleetbase payload with internal_id deduplication', () => {
  const payload = buildFleetbaseOrder(order, pickup);
  assert.equal(payload.internal_id, order.id);
  assert.equal(payload.payload.pickup.name, 'Fany Cosméticos');
  assert.equal(payload.payload.pickup.country, 'BR');
  assert.equal(payload.payload.dropoff.name, 'Maria Silva');
  assert.equal(payload.payload.dropoff.street1, 'Rua das Flores, 123');
  assert.equal(payload.payload.dropoff.street2, 'Casa 2');
  assert.equal(payload.payload.dropoff.neighborhood, 'Centro');
  assert.equal(payload.payload.dropoff.province, 'MS');
  assert.equal(payload.payload.dropoff.postal_code, '79950000');
  assert.equal(payload.payload.dropoff.phone, '67999998888');
  assert.equal(payload.meta.external_order_id, order.id);
  assert.deepEqual(payload.meta.items, [{ name: 'Sérum facial', quantity: 2 }]);
  assert.equal(payload.meta.total_brl, 149.8);
});

test('webhook events map to delivery statuses and never regress', () => {
  assert.equal(deliveryStatusForEvent('order.created'), 'created');
  assert.equal(deliveryStatusForEvent('order.dispatched'), 'dispatched');
  assert.equal(deliveryStatusForEvent('order.completed'), 'delivered');
  assert.equal(deliveryStatusForEvent('order.cancelled'), 'cancelled');
  assert.equal(deliveryStatusForEvent('driver.location_updated'), null);
  assert.equal(shouldApplyDeliveryStatus('not_created', 'created'), true);
  assert.equal(shouldApplyDeliveryStatus('created', 'dispatched'), true);
  assert.equal(shouldApplyDeliveryStatus('dispatched', 'created'), false);
  assert.equal(shouldApplyDeliveryStatus('delivered', 'dispatched'), false);
  assert.equal(shouldApplyDeliveryStatus('cancelled', 'delivered'), false);
  assert.equal(shouldApplyDeliveryStatus('failed', 'created'), true);
});

test('webhook signature accepts documented HMAC shapes and rejects forgeries', async () => {
  const secret = 'whsec_test';
  const body = JSON.stringify({ event: 'order.dispatched', data: { public_id: 'order_abc' } });
  const digest = createHmac('sha256', secret).update(body).digest('hex');
  assert.equal(await verifyFleetbaseSignature(`sha256=${digest}`, body, secret), true);
  assert.equal(await verifyFleetbaseSignature(digest, body, secret), true);
  const ts = '1794300000';
  const tsDigest = createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex');
  assert.equal(await verifyFleetbaseSignature(`t=${ts},v1=${tsDigest}`, body, secret), true);
  assert.equal(await verifyFleetbaseSignature(`sha256=${digest}`, body + ' ', secret), false);
  assert.equal(await verifyFleetbaseSignature(`sha256=${'0'.repeat(64)}`, body, secret), false);
  assert.equal(await verifyFleetbaseSignature('', body, secret), false);
  assert.equal(await verifyFleetbaseSignature(`sha256=${digest}`, body, ''), false);
});
