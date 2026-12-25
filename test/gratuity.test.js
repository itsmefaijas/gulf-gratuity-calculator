const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../gratuity.js');

test('service days count both first and last day', () => {
  assert.equal(G.serviceDays('2024-01-01', '2024-01-01'), 1);
  assert.equal(G.serviceDays('2023-01-01', '2023-12-31'), 365);
  assert.throws(() => G.serviceDays('2024-02-01', '2024-01-01'));
  assert.throws(() => G.serviceDays('2024-02-30', '2024-03-01'));
});

test('UAE: under one year gives nothing', () => {
  const r = G.uae({ basic: 3000, start: '2024-01-01', end: '2024-12-29' }); // 364 days
  assert.equal(r.eligible, false);
  assert.equal(r.total, 0);
});

test('UAE: exactly 3 years at 21 days', () => {
  // 1095 days = 3 years; 3 * 21 * (3000/30) = 6300
  const r = G.uae({ basic: 3000, start: '2021-01-01', end: '2023-12-31' });
  assert.equal(r.serviceDays, 1095);
  assert.equal(r.total, 6300);
});

test('UAE: 7 years mixes 21 and 30 day rates', () => {
  // 2555 days = 7 years; 5*21*100 + 2*30*100 = 10500 + 6000
  const r = G.uae({ basic: 3000, start: '2017-01-01', end: '2023-12-30' });
  assert.equal(r.serviceDays, 2555);
  assert.equal(r.total, 16500);
  assert.equal(r.lines.length, 2);
});

test('UAE: unpaid absence is removed from service', () => {
  const r = G.uae({ basic: 3000, start: '2021-01-01', end: '2023-12-31', unpaidDays: 365 });
  assert.equal(r.serviceDays, 730);
  assert.equal(r.total, 4200);
});

test('UAE: total is capped at two years of wage', () => {
  const r = G.uae({ basic: 1000, start: '1990-01-01', end: '2024-12-31' });
  assert.equal(r.total, 24000);
  assert.equal(r.cappedAt, 24000);
});

test('Oman: service fully under new law is one month per year, no minimum', () => {
  const r = G.oman({ basic: 600, start: '2024-01-01', end: '2024-12-30' }); // 365 days
  assert.equal(r.total, 600);
  const half = G.oman({ basic: 600, start: '2024-01-01', end: '2024-07-01' }); // 183 days
  assert.equal(half.total, Math.round(183 / 365 * 600 * 1000) / 1000);
});

test('Oman: service before 31 Jul 2023 follows old law tiers', () => {
  // 2019-07-31 .. 2023-07-30 is 1461 days (4 years incl. leap day) under old law,
  // then 2023-07-31 .. 2024-07-29 is 365 days under new law.
  const r = G.oman({ basic: 600, start: '2019-07-31', end: '2024-07-29' });
  const daily = 20;
  const oldYears = 1461 / 365;
  const expected = 3 * 15 * daily + (oldYears - 3) * 30 * daily + 600;
  assert.ok(Math.abs(r.total - expected) < 0.01, r.total + ' vs ' + expected);
  assert.equal(r.lines.length, 3);
});

test('Oman: short service only under old law earns nothing', () => {
  const r = G.oman({ basic: 600, start: '2023-01-01', end: '2023-07-30' });
  assert.equal(r.total, 0);
});

test('calculate dispatches by country and rejects bad input', () => {
  assert.equal(G.calculate({ country: 'UAE', basic: 3000, start: '2021-01-01', end: '2023-12-31' }).total, 6300);
  assert.throws(() => G.calculate({ country: 'XX', basic: 1, start: '2020-01-01', end: '2021-01-01' }));
  assert.throws(() => G.uae({ basic: -5, start: '2020-01-01', end: '2021-01-01' }));
});
