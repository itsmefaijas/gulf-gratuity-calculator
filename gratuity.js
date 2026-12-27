/*
 * Gulf end-of-service gratuity logic (UAE and Oman).
 * Pure functions, no DOM. Works in the browser (window.Gratuity) and in Node (module.exports).
 *
 * UAE: Federal Decree-Law No. 33 of 2021, Article 51.
 *   - Needs 1 year or more of continuous service.
 *   - 21 days of basic wage per year for the first 5 years, 30 days per year after that.
 *   - Part years are paid pro rata. Unpaid absence days are not counted.
 *   - Total may not exceed 2 years of wage.
 *
 * Oman (non-Omani employees): Royal Decree 53/2023 (Labour Law), in force from 31 July 2023.
 *   - One month of basic wage for each year of service, part years pro rata, no minimum.
 *   - Service before the new law follows the old Labour Law (Royal Decree 35/2003):
 *     15 days per year for the first 3 years, one month per year after that,
 *     and only if total service is at least one year.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Gratuity = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;
  var OMAN_NEW_LAW_START = '2023-07-31';

  function parseDate(s) {
    if (s instanceof Date) return Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) throw new Error('Date must be YYYY-MM-DD');
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    var d = new Date(t);
    if (d.getUTCMonth() !== +m[2] - 1) throw new Error('Invalid date: ' + s);
    return t;
  }

  /** Days of service, counting both the first and the last working day. */
  function serviceDays(start, end) {
    var a = parseDate(start), b = parseDate(end);
    if (b < a) throw new Error('End date is before start date');
    return Math.round((b - a) / DAY_MS) + 1;
  }

  function round(n, dp) {
    var f = Math.pow(10, dp);
    return Math.round((n + Number.EPSILON) * f) / f;
  }

  function checkWage(w) {
    w = Number(w);
    if (!isFinite(w) || w < 0) throw new Error('Basic wage must be a positive number');
    return w;
  }

  /**
   * UAE gratuity.
   * opts: { basic, start, end, unpaidDays = 0, dailyBase = 30 | 'calendar' }
   * dailyBase 30: daily wage = basic / 30 (common practice).
   * dailyBase 'calendar': daily wage = basic * 12 / 365.
   */
  function uae(opts) {
    var basic = checkWage(opts.basic);
    var unpaid = Math.max(0, Math.floor(Number(opts.unpaidDays) || 0));
    var days = serviceDays(opts.start, opts.end) - unpaid;
    if (days < 0) days = 0;
    var years = days / 365;
    var daily = opts.dailyBase === 'calendar' ? (basic * 12) / 365 : basic / 30;
    var result = {
      country: 'UAE', serviceDays: days, years: round(years, 4), dailyWage: round(daily, 4),
      eligible: years >= 1, lines: [], cappedAt: null, total: 0
    };
    if (!result.eligible) {
      result.note = 'Less than one year of continuous service: no gratuity under Article 51.';
      return result;
    }
    var first = Math.min(years, 5);
    var rest = Math.max(years - 5, 0);
    var a1 = first * 21 * daily;
    var a2 = rest * 30 * daily;
    result.lines.push({ label: 'First 5 years at 21 days/year', years: round(first, 4), daysPerYear: 21, amount: round(a1, 3) });
    if (rest > 0) result.lines.push({ label: 'Years after 5 at 30 days/year', years: round(rest, 4), daysPerYear: 30, amount: round(a2, 3) });
    var total = a1 + a2;
    var cap = basic * 24;
    if (total > cap) { result.cappedAt = round(cap, 3); total = cap; }
    result.total = round(total, 3);
    return result;
  }

  /**
   * Oman gratuity for non-Omani employees.
   * opts: { basic, start, end, unpaidDays = 0, newLawStart = '2023-07-31' }
   */
  function oman(opts) {
    var basic = checkWage(opts.basic);
    var cut = parseDate(opts.newLawStart || OMAN_NEW_LAW_START);
    var s = parseDate(opts.start), e = parseDate(opts.end);
    if (e < s) throw new Error('End date is before start date');
    var unpaid = Math.max(0, Math.floor(Number(opts.unpaidDays) || 0));

    var oldDays = 0, newDays = 0;
    if (s < cut) oldDays = Math.round((Math.min(e, cut - DAY_MS) - s) / DAY_MS) + 1;
    if (e >= cut) newDays = Math.round((e - Math.max(s, cut)) / DAY_MS) + 1;
    // Unpaid absence is taken from the later period first.
    var take = Math.min(unpaid, newDays); newDays -= take; unpaid -= take;
    oldDays = Math.max(0, oldDays - unpaid);

    var totalYears = (oldDays + newDays) / 365;
    var daily = basic / 30;
    var result = {
      country: 'Oman', serviceDays: oldDays + newDays, years: round(totalYears, 4), dailyWage: round(daily, 4),
      eligible: true, lines: [], cappedAt: null, total: 0
    };

    var oldYears = oldDays / 365;
    if (oldYears > 0) {
      if (totalYears < 1) {
        result.lines.push({ label: 'Service before 31 Jul 2023 (old law needs 1 full year)', years: round(oldYears, 4), daysPerYear: 0, amount: 0 });
      } else {
        var o1 = Math.min(oldYears, 3), o2 = Math.max(oldYears - 3, 0);
        result.lines.push({ label: 'Old law: first 3 years at 15 days/year', years: round(o1, 4), daysPerYear: 15, amount: round(o1 * 15 * daily, 3) });
        if (o2 > 0) result.lines.push({ label: 'Old law: later years at 30 days/year', years: round(o2, 4), daysPerYear: 30, amount: round(o2 * 30 * daily, 3) });
      }
    }
    var newYears = newDays / 365;
    if (newYears > 0) {
      result.lines.push({ label: 'New law: one month per year', years: round(newYears, 4), daysPerYear: 30, amount: round(newYears * basic, 3) });
    }
    var total = 0;
    result.lines.forEach(function (l) { total += l.amount; });
    result.total = round(total, 3);
    return result;
  }


  /** Calendar length between two dates as { years, months, days }, counting the last day. */
  function tenure(start, end) {
    var a = new Date(parseDate(start)), b = new Date(parseDate(end) + DAY_MS);
    if (b <= a) throw new Error('End date is before start date');
    var y = b.getUTCFullYear() - a.getUTCFullYear();
    var m = b.getUTCMonth() - a.getUTCMonth();
    var d = b.getUTCDate() - a.getUTCDate();
    if (d < 0) {
      m -= 1;
      d += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate();
    }
    if (m < 0) { y -= 1; m += 12; }
    return { years: y, months: m, days: d };
  }

  /** Add whole years to a YYYY-MM-DD date. Feb 29 falls back to Feb 28. */
  function addYears(date, n) {
    var d = new Date(parseDate(date));
    var y = d.getUTCFullYear() + n, mo = d.getUTCMonth(), day = d.getUTCDate();
    var last = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    var t = new Date(Date.UTC(y, mo, Math.min(day, last)));
    return t.toISOString().slice(0, 10);
  }

  /**
   * Final settlement estimate on top of the gratuity.
   * extras: { gross, leaveDays, noticeDays, salaryDays, deductions }
   * Unused leave is paid at the daily basic wage. Notice pay and pending salary use the
   * daily gross wage (gross / 30); gross falls back to basic when it is not given.
   */
  function settlement(result, basic, extras) {
    extras = extras || {};
    basic = checkWage(basic);
    var gross = Number(extras.gross) > 0 ? Number(extras.gross) : basic;
    var dailyBasic = result && result.dailyWage ? result.dailyWage : basic / 30;
    var dailyGross = gross / 30;
    function n(v) { v = Number(v); return isFinite(v) && v > 0 ? v : 0; }
    var parts = [
      { key: 'gratuity', amount: round(result ? result.total : 0, 3) },
      { key: 'leave', days: n(extras.leaveDays), amount: round(n(extras.leaveDays) * dailyBasic, 3) },
      { key: 'notice', days: n(extras.noticeDays), amount: round(n(extras.noticeDays) * dailyGross, 3) },
      { key: 'salary', days: n(extras.salaryDays), amount: round(n(extras.salaryDays) * dailyGross, 3) },
      { key: 'deductions', amount: -round(n(extras.deductions), 3) }
    ];
    var total = 0;
    parts.forEach(function (p) { total += p.amount; });
    return { parts: parts, total: round(total, 3) };
  }

  /** Gratuity if the employee stays 1, 2 and 3 more years at the same basic wage. */
  function projection(opts, yearsAhead) {
    var out = [];
    (yearsAhead || [1, 2, 3]).forEach(function (n) {
      var o = {}; for (var k in opts) o[k] = opts[k];
      o.end = addYears(opts.end, n);
      out.push({ yearsAhead: n, end: o.end, total: calculate(o).total });
    });
    return out;
  }

  function calculate(opts) {
    if (opts.country === 'UAE') return uae(opts);
    if (opts.country === 'OM' || opts.country === 'Oman') return oman(opts);
    throw new Error('Country must be UAE or OM');
  }

  return {
    serviceDays: serviceDays, tenure: tenure, addYears: addYears, uae: uae, oman: oman, calculate: calculate,
    settlement: settlement, projection: projection, OMAN_NEW_LAW_START: OMAN_NEW_LAW_START
  };
});
