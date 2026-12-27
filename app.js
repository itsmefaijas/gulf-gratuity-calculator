(function () {
  'use strict';
  var T = {
    en: {
      title: 'Gulf Gratuity Calculator',
      lead: 'End-of-service gratuity for private-sector employees in the UAE and for non-Omani employees in Oman. Your numbers stay on this device.',
      country: 'Country', uae: 'UAE', oman: 'Oman',
      basic: 'Last basic monthly wage', basicHint: 'Basic wage only. Housing and other allowances are not included.',
      start: 'First working day', end: 'Last working day', unpaid: 'Unpaid absence days',
      daily: 'Daily wage based on', d30: 'Basic ÷ 30 (common practice)', d365: 'Basic × 12 ÷ 365',
      calc: 'Calculate', result: 'Your estimate', part: 'Part', years: 'Years', amount: 'Amount',
      print: 'Print', copy: 'Copy summary', copied: 'Copied',
      extrasTitle: 'Final settlement (optional)', extrasLead: 'Add other dues to see the full amount you can expect on your last day.',
      gross: 'Gross monthly wage', grossHint: 'Basic plus allowances. Used for notice pay and pending salary. Leave empty to use the basic wage.',
      leave: 'Unused annual leave days', notice: 'Notice period days paid', salary: 'Pending salary days', deduct: 'Deductions (loans, advances)',
      settleTitle: 'Final settlement estimate', settleTotal: 'Total on your last day',
      parts: { gratuity: 'End-of-service gratuity', leave: 'Unused leave ({n} days at basic)', notice: 'Notice pay ({n} days)', salary: 'Pending salary ({n} days)', deductions: 'Deductions' },
      tenure: 'Length of service: {y} years, {m} months, {d} days.',
      projTitle: 'If you stay longer', projEnd: 'Last day',
      share: 'Copy share link', csv: 'Download CSV', reset: 'Clear', linkCopied: 'Link copied. Anyone with it sees the same numbers.',
      summary: '{days} days of service ({years} years). Daily wage {daily}.',
      capped: 'The total was limited to two years of basic wage ({cap}), as Article 51 requires.',
      notEligible: 'Less than one year of continuous service, so no gratuity is due under UAE Article 51.',
      errBasic: 'Enter the basic monthly wage.', errDates: 'Enter both dates. The last day must be on or after the first day.',
      rulesTitle: 'The rules used',
      rulesUAE: '<h3>UAE</h3><p>Federal Decree-Law No. 33 of 2021, Article 51: one year or more of continuous service is needed. 21 days of basic wage for each of the first five years, 30 days for each year after that, part years pro rata, unpaid absence not counted, and the total may not exceed two years of wage.</p>',
      rulesOM: '<h3>Oman (non-Omani employees)</h3><p>Labour Law, Royal Decree 53/2023, in force from 31 July 2023: one month of basic wage for each year of service, part years pro rata. Service before that date follows the old Labour Law (Royal Decree 35/2003): 15 days for each of the first three years and one month for each later year, payable after at least one year of service.</p>',
      disclaimer: 'This is an estimate, not legal advice. Contracts, unpaid salary, notice pay and leave balance are not included. Check with the Ministry or a lawyer for your case.',
      lines: {
        'First 5 years at 21 days/year': 'First 5 years at 21 days/year',
        'Years after 5 at 30 days/year': 'Years after 5 at 30 days/year',
        'Old law: first 3 years at 15 days/year': 'Before 31 Jul 2023: first 3 years at 15 days/year',
        'Old law: later years at 30 days/year': 'Before 31 Jul 2023: later years at 30 days/year',
        'New law: one month per year': 'From 31 Jul 2023: one month per year',
        'Service before 31 Jul 2023 (old law needs 1 full year)': 'Before 31 Jul 2023 (needs 1 full year of service)'
      }
    },
    ar: {
      title: 'حاسبة مكافأة نهاية الخدمة الخليجية',
      lead: 'مكافأة نهاية الخدمة لموظفي القطاع الخاص في الإمارات وللموظفين غير العُمانيين في سلطنة عُمان. أرقامك تبقى على جهازك.',
      country: 'الدولة', uae: 'الإمارات', oman: 'عُمان',
      basic: 'آخر راتب أساسي شهري', basicHint: 'الراتب الأساسي فقط، دون بدل السكن والبدلات الأخرى.',
      start: 'أول يوم عمل', end: 'آخر يوم عمل', unpaid: 'أيام الغياب دون أجر',
      daily: 'حساب الأجر اليومي', d30: 'الأساسي ÷ 30 (المعمول به عادة)', d365: 'الأساسي × 12 ÷ 365',
      calc: 'احسب', result: 'التقدير', part: 'البند', years: 'السنوات', amount: 'المبلغ',
      print: 'طباعة', copy: 'نسخ الملخص', copied: 'تم النسخ',
      extrasTitle: 'التسوية النهائية (اختياري)', extrasLead: 'أضف المستحقات الأخرى لترى المبلغ الكامل المتوقع في آخر يوم عمل.',
      gross: 'الراتب الشهري الإجمالي', grossHint: 'الأساسي مع البدلات. يُستخدم لبدل الإنذار والراتب المتأخر. اتركه فارغًا لاستخدام الأساسي.',
      leave: 'أيام الإجازة السنوية غير المستخدمة', notice: 'أيام فترة الإنذار المدفوعة', salary: 'أيام الراتب المتأخر', deduct: 'الخصومات (قروض، سلف)',
      settleTitle: 'تقدير التسوية النهائية', settleTotal: 'المجموع في آخر يوم عمل',
      parts: { gratuity: 'مكافأة نهاية الخدمة', leave: 'إجازة غير مستخدمة ({n} يومًا بالأساسي)', notice: 'بدل الإنذار ({n} يومًا)', salary: 'راتب متأخر ({n} يومًا)', deductions: 'الخصومات' },
      tenure: 'مدة الخدمة: {y} سنة و{m} شهر و{d} يوم.',
      projTitle: 'إذا بقيت مدة أطول', projEnd: 'آخر يوم',
      share: 'نسخ رابط المشاركة', csv: 'تنزيل CSV', reset: 'مسح', linkCopied: 'تم نسخ الرابط. من يفتحه يرى الأرقام نفسها.',
      summary: 'مدة الخدمة {days} يومًا ({years} سنة). الأجر اليومي {daily}.',
      capped: 'تم تحديد المجموع بأجر سنتين ({cap}) كما تنص المادة 51.',
      notEligible: 'مدة الخدمة المتصلة أقل من سنة، لذلك لا تستحق مكافأة وفق المادة 51 في الإمارات.',
      errBasic: 'أدخل الراتب الأساسي الشهري.', errDates: 'أدخل التاريخين، ويجب أن يكون آخر يوم في أول يوم أو بعده.',
      rulesTitle: 'القواعد المستخدمة',
      rulesUAE: '<h3>الإمارات</h3><p>المرسوم بقانون اتحادي رقم 33 لسنة 2021، المادة 51: يشترط إتمام سنة خدمة متصلة أو أكثر. أجر 21 يومًا من الراتب الأساسي عن كل سنة من السنوات الخمس الأولى، و30 يومًا عن كل سنة بعدها، وتُحسب أجزاء السنة بالتناسب، ولا تُحسب أيام الغياب دون أجر، ولا يزيد المجموع على أجر سنتين.</p>',
      rulesOM: '<h3>عُمان (الموظفون غير العُمانيين)</h3><p>قانون العمل الصادر بالمرسوم السلطاني 53/2023، النافذ من 31 يوليو 2023: أجر شهر أساسي عن كل سنة خدمة، وتُحسب أجزاء السنة بالتناسب. الخدمة قبل هذا التاريخ تخضع لقانون العمل السابق (المرسوم السلطاني 35/2003): أجر 15 يومًا عن كل سنة من السنوات الثلاث الأولى وأجر شهر عن كل سنة بعدها، بشرط إتمام سنة خدمة على الأقل.</p>',
      disclaimer: 'هذا تقدير وليس استشارة قانونية. لا يشمل العقود الخاصة أو الرواتب المتأخرة أو بدل الإنذار أو رصيد الإجازات. راجع الوزارة أو محاميًا لحالتك.',
      lines: {
        'First 5 years at 21 days/year': 'السنوات الخمس الأولى بواقع 21 يومًا للسنة',
        'Years after 5 at 30 days/year': 'ما بعد السنة الخامسة بواقع 30 يومًا للسنة',
        'Old law: first 3 years at 15 days/year': 'قبل 31 يوليو 2023: السنوات الثلاث الأولى بواقع 15 يومًا',
        'Old law: later years at 30 days/year': 'قبل 31 يوليو 2023: السنوات التالية بواقع 30 يومًا',
        'New law: one month per year': 'من 31 يوليو 2023: شهر عن كل سنة',
        'Service before 31 Jul 2023 (old law needs 1 full year)': 'قبل 31 يوليو 2023 (يشترط سنة خدمة كاملة)'
      }
    }
  };

  var lang = localStorage.getItem('ggc-lang') || ((navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en');
  var $ = function (id) { return document.getElementById(id); };
  var last = null;

  function t(k) { return T[lang][k]; }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function country() { return document.querySelector('input[name=country]:checked').value; }
  function cur() { return country() === 'UAE' ? 'AED' : 'OMR'; }
  function money(n) {
    var dp = country() === 'UAE' ? 2 : 3;
    return Number(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    $('lang').textContent = lang === 'ar' ? 'English' : 'العربية';
    if (last) render(last);
  }

  function toggleCountry() {
    document.querySelectorAll('.uae-only').forEach(function (el) { el.hidden = country() !== 'UAE'; });
  }

  function render(r) {
    $('out').hidden = false;
    $('total').textContent = money(r.total);
    $('cur').textContent = cur();
    $('summary').textContent = fmt(t('summary'), { days: r.serviceDays, years: r.years.toFixed(2), daily: money(r.dailyWage) });
    var tb = $('lines').tBodies[0];
    tb.innerHTML = '';
    r.lines.forEach(function (l) {
      var tr = document.createElement('tr');
      [t('lines')[l.label] || l.label, l.years.toFixed(2), money(l.amount)].forEach(function (v) {
        var td = document.createElement('td'); td.textContent = v; tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    $('lines').hidden = r.lines.length === 0;
    var note = !r.eligible ? t('notEligible') : r.cappedAt ? fmt(t('capped'), { cap: money(r.cappedAt) + ' ' + cur() }) : '';
    $('note').hidden = !note;
    $('note').textContent = note;
    renderExtras();
  }

  var FIELDS = ['basic', 'start', 'end', 'unpaid', 'dailyBase', 'gross', 'leaveDays', 'noticeDays', 'salaryDays', 'deductions'];
  var lastOpts = null, lastSettle = null, lastProj = null;

  function extras() {
    return { gross: $('gross').value, leaveDays: $('leaveDays').value, noticeDays: $('noticeDays').value,
      salaryDays: $('salaryDays').value, deductions: $('deductions').value };
  }

  function row(tb, cells) {
    var tr = document.createElement('tr');
    cells.forEach(function (v) { var td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
    tb.appendChild(tr);
  }

  function renderExtras() {
    if (!last || !lastOpts) return;
    var ten = Gratuity.tenure(lastOpts.start, lastOpts.end);
    $('tenure').textContent = fmt(t('tenure'), { y: ten.years, m: ten.months, d: ten.days });
    var ex = extras();
    lastSettle = Gratuity.settlement(last, lastOpts.basic, ex);
    var used = lastSettle.parts.some(function (p) { return p.key !== 'gratuity' && p.amount !== 0; });
    $('settleBox').hidden = !used;
    var tb = $('settle').tBodies[0]; tb.innerHTML = '';
    lastSettle.parts.forEach(function (p) {
      if (p.key !== 'gratuity' && p.amount === 0) return;
      row(tb, [fmt(t('parts')[p.key], { n: p.days }), money(p.amount)]);
    });
    $('settleTotal').textContent = money(lastSettle.total) + ' ' + cur();
    lastProj = Gratuity.projection(lastOpts);
    var pb = $('proj').tBodies[0]; pb.innerHTML = '';
    lastProj.forEach(function (p) { row(pb, [p.end, money(p.total) + ' ' + cur()]); });
  }

  function state() {
    var o = { c: country() };
    FIELDS.forEach(function (f) { if ($(f).value !== '' && $(f).value !== '0') o[f] = $(f).value; });
    return o;
  }
  function restore(o) {
    if (!o) return;
    if (o.c) { var r = document.querySelector('input[name=country][value="' + (o.c === 'UAE' ? 'UAE' : 'OM') + '"]'); if (r) r.checked = true; }
    FIELDS.forEach(function (f) { if (o[f] != null) $(f).value = o[f]; });
    if (o.gross || o.leaveDays || o.noticeDays || o.salaryDays || o.deductions) document.querySelector('.extras').open = true;
  }
  function save() { try { localStorage.setItem('ggc-form', JSON.stringify(state())); } catch (e) { /* storage off */ } }
  function toast(msg) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 2600);
  }

  function showError(msg) { $('error').hidden = !msg; $('error').textContent = msg || ''; }

  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var basic = parseFloat($('basic').value);
    if (!(basic > 0)) return showError(t('errBasic'));
    var start = $('start').value, end = $('end').value;
    if (!start || !end || end < start) return showError(t('errDates'));
    showError('');
    try {
      lastOpts = {
        country: country(), basic: basic, start: start, end: end,
        unpaidDays: parseInt($('unpaid').value, 10) || 0, dailyBase: $('dailyBase').value === 'calendar' ? 'calendar' : 30
      };
      last = Gratuity.calculate(lastOpts);
      render(last);
      save();
      $('out').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) { showError(err.message); }
  });

  document.querySelectorAll('input[name=country]').forEach(function (r) {
    r.addEventListener('change', function () { toggleCountry(); last = null; $('out').hidden = true; });
  });
  $('lang').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('ggc-lang', lang);
    applyLang();
  });
  $('print').addEventListener('click', function () { window.print(); });
  $('copy').addEventListener('click', function () {
    if (!last) return;
    var text = t('result') + ': ' + money(last.total) + ' ' + cur() + '\n' + $('summary').textContent + '\n' +
      last.lines.map(function (l) { return '- ' + (t('lines')[l.label] || l.label) + ': ' + money(l.amount); }).join('\n');
    navigator.clipboard.writeText(text).then(function () {
      var b = $('copy'); b.textContent = t('copied'); setTimeout(function () { b.textContent = t('copy'); }, 1500);
    });
  });

  $('share').addEventListener('click', function () {
    var url = location.href.split('#')[0] + '#' + new URLSearchParams(state()).toString();
    navigator.clipboard.writeText(url).then(function () { toast(t('linkCopied')); });
  });
  $('csv').addEventListener('click', function () {
    if (!last) return;
    var rows = [[t('part'), t('years'), t('amount') + ' (' + cur() + ')']];
    last.lines.forEach(function (l) { rows.push([t('lines')[l.label] || l.label, l.years.toFixed(2), l.amount]); });
    rows.push([t('result'), last.years.toFixed(2), last.total]);
    if (lastSettle) {
      rows.push([]);
      lastSettle.parts.forEach(function (p) { rows.push([fmt(t('parts')[p.key], { n: p.days }), '', p.amount]); });
      rows.push([t('settleTotal'), '', lastSettle.total]);
    }
    var csv = '\ufeff' + rows.map(function (r) {
      return r.map(function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',');
    }).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'gratuity-' + lastOpts.end + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  });
  $('reset').addEventListener('click', function () {
    $('form').reset(); localStorage.removeItem('ggc-form');
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    last = null; lastOpts = null; $('out').hidden = true; toggleCountry();
  });
  ['gross', 'leaveDays', 'noticeDays', 'salaryDays', 'deductions'].forEach(function (f) {
    $(f).addEventListener('input', function () { if (last) { renderExtras(); save(); } });
  });

  var fromHash = location.hash.length > 1 ? Object.fromEntries(new URLSearchParams(location.hash.slice(1))) : null;
  var saved = null; try { saved = JSON.parse(localStorage.getItem('ggc-form') || 'null'); } catch (e) { saved = null; }
  restore(fromHash || saved);
  toggleCountry();
  applyLang();
  if ($('basic').value && $('start').value && $('end').value) $('form').requestSubmit ? $('form').requestSubmit() : $('form').dispatchEvent(new Event('submit'));
})();
