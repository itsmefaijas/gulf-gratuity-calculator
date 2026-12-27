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

test('tenure gives years, months and days', () => {
  assert.deepEqual(G.tenure('2021-01-01', '2023-12-31'), { years: 3, months: 0, days: 0 });
  assert.deepEqual(G.tenure('2022-03-15', '2024-05-20'), { years: 2, months: 2, days: 6 });
  assert.deepEqual(G.tenure('2024-03-01', '2024-03-31'), { years: 0, months: 1, days: 0 });
});

test('addYears keeps the day and handles 29 February', () => {
  assert.equal(G.addYears('2023-05-10', 2), '2025-05-10');
  assert.equal(G.addYears('2024-02-29', 1), '2025-02-28');
});

test('settlement adds leave, notice and salary and takes off deductions', () => {
  const r = G.uae({ basic: 3000, start: '2021-01-01', end: '2023-12-31' }); // 6300
  const s = G.settlement(r, 3000, { gross: 4500, leaveDays: 10, noticeDays: 30, salaryDays: 15, deductions: 500 });
  // leave 10 * 100 = 1000; notice 30 * 150 = 4500; salary 15 * 150 = 2250
  assert.equal(s.total, 6300 + 1000 + 4500 + 2250 - 500);
  assert.equal(s.parts.find(p => p.key === 'deductions').amount, -500);
});

test('settlement uses basic when gross is missing and ignores bad numbers', () => {
  const r = G.oman({ basic: 600, start: '2024-01-01', end: '2024-12-30' });
  const s = G.settlement(r, 600, { leaveDays: 'x', noticeDays: 30, salaryDays: -4 });
  assert.equal(s.total, 600 + 600);
});

test('projection shows the gratuity for later leaving dates', () => {
  const p = G.projection({ country: 'UAE', basic: 3000, start: '2021-01-01', end: '2023-12-31' });
  assert.equal(p.length, 3);
  assert.equal(p[0].end, '2024-12-31');
  assert.ok(p[0].total > 6300 && p[1].total > p[0].total && p[2].total > p[1].total);
});
