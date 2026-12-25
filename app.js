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
      last = Gratuity.calculate({
        country: country(), basic: basic, start: start, end: end,
        unpaidDays: parseInt($('unpaid').value, 10) || 0, dailyBase: $('dailyBase').value === 'calendar' ? 'calendar' : 30
      });
      render(last);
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

  toggleCountry();
  applyLang();
})();
