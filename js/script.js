/* ==========================================================================
   Operation: Let Me Graduate: behaviour
   No dependencies. Everything the page shows about money derives from CONFIG.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     CENTRAL CONFIGURATION: edit this block only.
     ------------------------------------------------------------------------ */
  const CONFIG = {
    campaign: {
      title: 'অপারেশন: আমাকে গ্র্যাজুয়েট হতে দিন!',
      description:
        'চার বছর ইঞ্জিনিয়ারিং পড়লাম, এখন বাবা-মাকে নিয়ে নিজের সমাবর্তনে ঢুকতে চাঁদা তুলতে হচ্ছে। প্রতিবাদটা সার্কাজম করে, কিন্তু টাকা পাঠালে সেটা সত্যিই পৌঁছায়।',
      shareText:
        'ডিগ্রি পেয়েছি, কিন্তু সমাবর্তনে ঢোকার টাকা নেই 🎓 বাবা-মাকে নিয়ে যেতে লাগবে {total}! একটা ব্যঙ্গাত্মক প্রতিবাদ, দেখে আসুন:',
    },

    event: {
      date: '2027-01-12', // YYYY-MM-DD
      registrationDeadline: '2026-11-30', // last date of registration & fee payment (official site), inclusive
      // All date logic (deadline, countdown, "last updated") runs on this clock, not the visitor's,
      // so someone abroad sees the same state as someone in Khulna.
      timeZone: 'Asia/Dhaka',
    },

    fees: {
      graduate: 7000, // per degree
      accompanyingPerson: 4000, // per person
      // One entry per accompanying person; the count is this list's length.
      accompanyingPersons: ['বাবা', 'মা'],
    },

    fundraising: {
      // 'auto'   = open until the end of registrationDeadline (in event.timeZone), closed afterwards.
      // 'open'   = force open (e.g. if the deadline is extended and you haven't updated it yet).
      // 'closed' = force closed early.
      // When closed, the dashboard shows final results; payment methods stay up with a no-pressure note,
      // while the amount picker and share appeal are hidden.
      status: 'auto',
      target: null, // null = auto (graduate fee + all accompanying persons). Or set a number.
      raised: 7000, // UPDATE MANUALLY after verifying in your bKash/Rocket app
      supporters: 1, // UPDATE MANUALLY
      // 'auto' = today's date, refreshed daily, but never later than lastUpdatedMax.
      // Or set a fixed 'YYYY-MM-DD'. Leave '' to hide. Shown under the dashboard.
      lastUpdated: 'auto',
      lastUpdatedMax: '2027-01-12', // YYYY-MM-DD; the date stops advancing after this day. '' = registrationDeadline
    },

    payment: {
      bkash: '01710919645',
      rocket: '01710919645 9', // shown with the space before the check digit; copied without it
      reference: 'Convocation',
      banglaQr: {
        ready: true, // set to true once `image` points at your real Bangla QR
        image: 'assets/images/bangla_qr_code.png',
        accountName: 'MD. RIFAT HASAN JIHAN', // optional: name the payer's app will show, so they can verify it
      },
    },

    contact: {
      label: '', // e.g. 'email' or 'Facebook'
      value: '', // e.g. 'you@example.com' or a profile URL. Leave empty to hide.
    },

    excessFundsPolicy:
      'লক্ষ্যের বেশি যা উঠবে, তা প্রথমে খুলনা যাওয়া-আসা ও থাকার খরচে লাগবে। এরপরও কিছু বাঁচলে সেটা আর্থিক টানাটানিতে থাকা অন্য কোনো গ্র্যাজুয়েট বন্ধুর রেজিস্ট্রেশন ফি-তে দেওয়া হবে।',

    donationTiers: [
      { amount: 50, emoji: '🫶', name: 'নৈতিক সমর্থন', message: 'এক কাপ চা আর দুইটা সিঙ্গাড়ার বাজেট আপনি আমার সমাবর্তনে লগ্নি করছেন। নৈতিক সমর্থন সাদরে গৃহীত।' },
      { amount: 100, emoji: '🩹', name: 'ক্ষুদ্র আর্থিক হস্তক্ষেপ', message: 'ছোট, কিন্তু হস্তক্ষেপ তো হস্তক্ষেপই। বড় বড় বেইলআউটও এভাবেই শুরু হয়।' },
      { amount: 200, emoji: '🚨', name: 'জরুরি ইঞ্জিনিয়ারিং তহবিল', message: 'জরুরি তহবিল সক্রিয় করা হলো। গাউনের অন্তত একটা হাতা এখন আপনার স্পন্সরে।' },
      { amount: 500, emoji: '🏅', name: 'সম্মানিত স্পন্সর', message: 'আপনাকে ‘সম্মানিত স্পন্সর’ ঘোষণা করা হলো। ক্রেস্ট দিতে পারছি না; ক্রেস্টের টাকাটাও তো আপনার কাছেই চাইতে হতো।' },
      { amount: 1000, emoji: '🦸', name: 'জাতীয় বীর', message: 'জাতীয় বীর শনাক্ত হয়েছে! সমাবর্তনের ছবিতে মনে মনে আপনাকে ট্যাগ করা হবে।' },
    ],
    customTier: { name: 'নিজস্ব ফর্মুলা', message: 'নিজের অঙ্ক নিজেই কষেছেন। ইঞ্জিনিয়ারসুলভ আচরণ। যেকোনো অঙ্কই সমান আদরে গৃহীত।' },

    // Shown under the progress bar. First entry whose `upTo` >= percent funded wins.
    progressMoods: [
      { upTo: 0, text: 'মানিব্যাগে এখনো শুধু বাতাস। প্রথম সাহসী মানুষটির অপেক্ষায়।' },
      { upTo: 24, text: 'শুরু হয়েছে! গাউনের বোতামগুলোর টাকা উঠে গেছে মনে হচ্ছে।' },
      { upTo: 49, text: 'আস্তে আস্তে জমছে। টুপিটা অন্তত নিজের টাকায় হবে।' },
      { upTo: 74, text: 'অর্ধেকের বেশি! বাবা-মায়ের একজন এখন নিশ্চিন্তে ব্যাগ গোছাতে পারেন।' },
      { upTo: 99, text: 'প্রায় হয়ে গেছে। মা শাড়ি বাছতে শুরু করেছেন।' },
      { upTo: Infinity, text: 'লক্ষ্য পূরণ! আপনারা সত্যিই আমাকে গ্র্যাজুয়েট হতে দিলেন। 🎉' },
    ],
    // While open: replaces the percentage mood once my own graduate fee is covered (but target isn't).
    feeCoveredMood: '{raised} উঠে গেছে, আমার নিজের রেজিস্ট্রেশন ফি পুরোটাই কভার! গাউনটা নিশ্চিত, এবার বাবা-মায়ের আসনের পালা।',

    // Shown under the progress bar after the campaign closes. {raised} = amount raised.
    closedMoods: {
      none: 'রেজিস্ট্রেশনের সময় শেষ। মানিব্যাগে বাতাস ছাড়া কিছু ওঠেনি। তবু যাঁরা শেয়ার করেছেন, পাশে ছিলেন, সবাইকে ধন্যবাদ।',
      partial: 'রেজিস্ট্রেশনের সময় শেষ। উঠেছে {raised}। পুরো ফি না হলেও এর প্রতিটা টাকা আমার কাছে ডিগ্রির মতোই দামি। ধন্যবাদ।',
      feeCovered:
        'অভিযান শেষ, আর ফলাফলটা মাথা উঁচু করার মতো: উঠেছে {raised}। আমার নিজের রেজিস্ট্রেশন ফি পুরোটাই আপনারা দিয়ে দিয়েছেন। গাউন পরে মঞ্চে উঠব আপনাদের ভরসায়; সার্টিফিকেট হাতে নেওয়ার মুহূর্তের হাততালিটা আপনাদের পাওনা। 🎓',
      funded: 'লক্ষ্য পূরণ করেই অভিযান শেষ! আপনারা সত্যিই আমাকে গ্র্যাজুয়েট হতে দিলেন। 🎉',
    },
  };

  /* ------------------------------------------------------------------------
     Formatting helpers (Bangla digits via Intl)
     ------------------------------------------------------------------------ */
  const LOCALE = 'bn-BD';
  const numberFmt = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });
  const percentFmt = new Intl.NumberFormat(LOCALE, { style: 'percent', maximumFractionDigits: 1 });
  const dateFmt = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

  const formatNumber = (n) => numberFmt.format(n);
  const formatTaka = (n) => '৳' + numberFmt.format(n);
  const formatPercent = (ratio) => percentFmt.format(ratio);

  /** Parse 'YYYY-MM-DD' as a local date (avoids UTC off-by-one). Returns null if invalid. */
  function parseLocalDate(str) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return Number.isNaN(d.getTime()) ? null : d;
  }

  const isISODate = (str) => parseLocalDate(str) !== null;

  /**
   * Today's calendar date as 'YYYY-MM-DD' in the campaign's time zone.
   * For testing, `?asOf=YYYY-MM-DD` in the URL overrides it (e.g. ?asOf=2026-12-01).
   */
  function todayISO(timeZone) {
    const override = new URLSearchParams(window.location.search).get('asOf');
    if (isISODate(override)) return override;
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(new Date())
        .reduce((acc, p) => ((acc[p.type] = p.value), acc), {});
      return `${parts.year}-${parts.month}-${parts.day}`;
    } catch (e) {
      // Unknown time zone or no Intl time-zone support: fall back to the visitor's clock.
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }
  }

  /** Whole calendar days from one 'YYYY-MM-DD' to another (DST-safe: computed in UTC). */
  function daysBetween(fromISO, toISO) {
    const utc = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
    return Math.round((utc(toISO) - utc(fromISO)) / 86400000);
  }

  /**
   * 'open' or 'closed'. In 'auto' the deadline day itself is still open (inclusive);
   * the campaign closes at the first moment of the next day in the campaign's time zone.
   */
  function resolvePhase(cfg, today) {
    const status = String(cfg.fundraising.status || 'auto').toLowerCase();
    if (status === 'open' || status === 'closed') return status;
    const deadline = cfg.event.registrationDeadline;
    return isISODate(deadline) && today > deadline ? 'closed' : 'open';
  }

  /**
   * Resolve the "last updated" date.
   * 'auto' -> today (campaign time zone), capped at lastUpdatedMax (default: registration deadline).
   * A fixed 'YYYY-MM-DD' is used as-is.
   */
  function resolveLastUpdated(cfg, today) {
    const fund = cfg.fundraising;
    if (String(fund.lastUpdated).toLowerCase() !== 'auto') return parseLocalDate(fund.lastUpdated);
    const max = [fund.lastUpdatedMax, cfg.event.registrationDeadline].find(isISODate);
    return parseLocalDate(max && today > max ? max : today);
  }

  const toSafeAmount = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : 0);

  /* ------------------------------------------------------------------------
     Derived values: single source for everything rendered
     ------------------------------------------------------------------------ */
  function computeDerived(cfg) {
    const graduateFee = toSafeAmount(cfg.fees.graduate);
    const guestFee = toSafeAmount(cfg.fees.accompanyingPerson);
    const guests = cfg.fees.accompanyingPersons || [];
    const guestsTotal = guestFee * guests.length;
    const total = graduateFee + guestsTotal;

    const target = toSafeAmount(cfg.fundraising.target) || total;
    const raised = toSafeAmount(cfg.fundraising.raised);
    const supporters = Math.floor(toSafeAmount(cfg.fundraising.supporters));
    const remaining = Math.max(target - raised, 0);
    const ratio = target > 0 ? raised / target : 0;

    return { graduateFee, guestFee, guests, guestsTotal, total, target, raised, supporters, remaining, ratio };
  }

  function pickMood(cfg, d, phase) {
    const fill = (text) => String(text || '').replace('{raised}', formatTaka(d.raised));
    const funded = d.target > 0 && d.raised >= d.target;
    const feeCovered = d.graduateFee > 0 && d.raised >= d.graduateFee;

    if (phase === 'closed') {
      const m = cfg.closedMoods || {};
      if (funded) return fill(m.funded);
      if (feeCovered) return fill(m.feeCovered);
      return fill(d.raised > 0 ? m.partial : m.none);
    }
    if (!funded && feeCovered && cfg.feeCoveredMood) return fill(cfg.feeCoveredMood);
    const pct = Math.floor(d.ratio * 100);
    const hit = cfg.progressMoods.find((m) => pct <= m.upTo);
    return hit ? hit.text : '';
  }

  /* ------------------------------------------------------------------------
     DOM helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v);
    });
    children.forEach((c) => node.append(c));
    return node;
  }

  /** Fill every [data-bind="key"] element with values[key]. */
  function bindText(values) {
    $$('[data-bind]').forEach((node) => {
      const key = node.dataset.bind;
      if (Object.prototype.hasOwnProperty.call(values, key)) node.textContent = values[key];
    });
  }

  /* ------------------------------------------------------------------------
     Toast + clipboard
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(message) {
    const toast = $('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function legacyCopy(text) {
    const ta = el('textarea', { readonly: '', 'aria-hidden': 'true' });
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
    document.body.append(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  /** Copy text; resolves true/false. Uses async Clipboard API, falls back to execCommand. */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) { /* fall through to legacy path */ }
    }
    return legacyCopy(text);
  }

  async function copyWithFeedback(text, okMessage) {
    const ok = await copyText(text);
    showToast(ok ? okMessage : 'কপি করা গেল না। একটু কষ্ট করে হাতে লিখে নিন: ' + text);
    return ok;
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderFeeRows(d) {
    const tbody = $('[data-fee-rows]');
    if (!tbody) return;
    const row = (label, amount) =>
      el('tr', {}, [el('th', { scope: 'row', text: label }), el('td', { class: 'num', text: formatTaka(amount) })]);
    tbody.replaceChildren(
      row('গ্র্যাজুয়েট রেজিস্ট্রেশন (আমি নিজে)', d.graduateFee),
      ...d.guests.map((name) => row('সঙ্গী: ' + name, d.guestFee))
    );
  }

  function renderProgress(d) {
    const meter = $('[data-meter]');
    const fill = $('[data-meter-fill]');
    const cap = $('[data-meter-cap]');
    if (!meter || !fill) return;
    const pct = Math.min(d.ratio * 100, 100);
    meter.setAttribute('aria-valuenow', String(Math.round(pct)));
    meter.setAttribute('aria-valuetext', `${formatTaka(d.target)}-এর মধ্যে ${formatTaka(d.raised)} উঠেছে`);
    // Animate from 0 once the dashboard scrolls into view.
    const apply = () => {
      fill.style.width = pct + '%';
      if (cap) cap.style.left = pct + '%';
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { apply(); io.disconnect(); }
      }, { threshold: 0.4 });
      io.observe(meter);
    } else {
      apply();
    }
  }

  function renderCountdown(cfg, today) {
    const node = $('[data-countdown]');
    const { date, registrationDeadline } = cfg.event;
    if (!node || !isISODate(date)) return;
    const days = daysBetween(today, date);
    const deadline = parseLocalDate(registrationDeadline);
    const deadlineDays = deadline ? daysBetween(today, registrationDeadline) : -1;
    if (deadline && deadlineDays < 0 && days > 0)
      node.textContent = `🔒 রেজিস্ট্রেশন বন্ধ হয়েছে ${dateFmt.format(deadline)}। সমাবর্তনের আর ${formatNumber(days)} দিন বাকি।`;
    else if (deadlineDays > 0) node.textContent = `⏳ ফি জমার শেষ দিন ${dateFmt.format(deadline)}, হাতে আছে ${formatNumber(deadlineDays)} দিন। টাকা নেই একটাও।`;
    else if (deadlineDays === 0) node.textContent = '⏳ ফি জমার শেষ দিন আজই। টাকা নেই একটাও।';
    else if (days > 0) node.textContent = `⏳ হাতে সময় আছে ${formatNumber(days)} দিন। টাকা নেই একটাও।`;
    else if (days === 0) node.textContent = '🎓 আজই সেই দিন!';
    else node.textContent = 'সমাবর্তন হয়ে গেছে। বিলের স্মৃতি রয়ে গেছে।';
    node.hidden = false;
  }

  function renderContact(cfg) {
    const node = $('[data-contact]');
    const { label, value } = cfg.contact || {};
    if (!node || !value) return;
    node.append('কোনো প্রশ্ন, সন্দেহ বা হিসাব জানতে চাইলে যোগাযোগ করুন: ' + (label ? label + ': ' : ''));
    if (/^https?:\/\//.test(value)) node.append(el('a', { href: value, target: '_blank', rel: 'noopener noreferrer', text: value }));
    else if (/^[^@\s]+@[^@\s]+$/.test(value)) node.append(el('a', { href: 'mailto:' + value, text: value }));
    else node.append(value);
    node.hidden = false;
  }

  /**
   * Switch the page into its post-deadline state. Markup hooks:
   *   [data-open-only]   hidden once closed (amount picker, share appeal, step numbers)
   *   [data-closed-only] shown once closed
   *   [data-closed-text] text replaced with this attribute's value once closed
   *   [data-closed-href] href replaced with this attribute's value once closed
   */
  function applyPhase(phase) {
    document.documentElement.dataset.phase = phase;
    if (phase !== 'closed') return;
    $$('[data-open-only]').forEach((n) => { n.hidden = true; });
    $$('[data-closed-only]').forEach((n) => { n.hidden = false; });
    $$('[data-closed-text]').forEach((n) => { n.textContent = n.dataset.closedText; });
    $$('[data-closed-href]').forEach((n) => n.setAttribute('href', n.dataset.closedHref));
  }

  /* ------------------------------------------------------------------------
     Payment cards
     ------------------------------------------------------------------------ */
  const normalizeAccount = (raw) => String(raw || '').replace(/[\s-]/g, '');
  const isAccountConfigured = (raw) => /^\+?\d{11,14}$/.test(normalizeAccount(raw));

  function initPaymentCards(cfg) {
    $$('[data-pay]').forEach((card) => {
      const raw = cfg.payment[card.dataset.pay];
      const numberNode = $('[data-pay-number]', card);
      const button = $('[data-copy-number]', card);
      const serviceName = $('h4', card).textContent;

      if (!isAccountConfigured(raw)) {
        numberNode.textContent = 'নম্বর এখনো বসানো হয়নি, শীঘ্রই আসছে';
        numberNode.classList.add('is-pending');
        button.disabled = true;
        return;
      }
      const account = normalizeAccount(raw);
      // Display keeps the owner's spacing (non-breaking, so the check digit never wraps alone).
      numberNode.textContent = String(raw).trim().replace(/\s+/g, '\u00A0');
      button.addEventListener('click', () =>
        copyWithFeedback(account, `${serviceName} নম্বর কপি হয়েছে। এবার অ্যাপে গিয়ে Send Money।`)
      );
    });
  }

  function initBanglaQr(cfg) {
    const card = $('[data-qr]');
    const qr = cfg.payment.banglaQr;
    if (!card || !qr) return;
    const img = $('[data-qr-img]', card);
    const pending = $('[data-qr-pending]', card);
    const nameNode = $('[data-qr-name]', card);

    if (!qr.ready || !qr.image) {
      card.classList.add('is-pending'); // placeholder stays, overlaid with "coming soon"
      return;
    }
    img.src = qr.image;
    img.alt = 'টাকা পাঠানোর Bangla QR কোড';
    pending.hidden = true;
    const zoom = $('[data-qr-zoom]', card);
    if (zoom) { zoom.href = qr.image; zoom.hidden = false; }
    if (qr.accountName) {
      nameNode.replaceChildren('স্ক্যান করলে প্রাপকের নাম দেখাবে:', el('br'), el('strong', { text: qr.accountName }));
      nameNode.hidden = false;
    }
  }

  /* ------------------------------------------------------------------------
     Donation amount selector
     ------------------------------------------------------------------------ */
  function initDonationSelector(cfg, d) {
    const wrap = $('[data-tiers]');
    const panel = $('[data-selection]');
    const form = $('[data-custom-form]');
    if (!wrap || !panel) return;
    const errorNode = $('[data-custom-error]');
    let selectedAmount = 0;

    function select(amount, tier, sourceButton) {
      selectedAmount = amount;
      $$('.tier', wrap).forEach((b) => b.setAttribute('aria-pressed', String(b === sourceButton)));
      $('[data-selection-title]', panel).textContent = tier.name;
      $('[data-selection-amount]', panel).textContent = formatTaka(amount);
      $('[data-selection-msg]', panel).textContent = tier.message;
      const share = d.target > 0 ? amount / d.target : 0;
      $('[data-selection-impact]', panel).textContent =
        `হিসাব বলছে: এটা ${formatTaka(d.target)} লক্ষ্যের ${formatPercent(share)}।`;
      panel.hidden = false;
      // Restart the pop animation on each selection.
      panel.style.animation = 'none';
      void panel.offsetWidth;
      panel.style.animation = '';
    }

    cfg.donationTiers.forEach((tier) => {
      const btn = el('button', { type: 'button', class: 'tier', 'aria-pressed': 'false' }, [
        el('span', { class: 'tier__emoji', 'aria-hidden': 'true', text: tier.emoji }),
        el('span', { class: 'tier__amount', text: formatTaka(tier.amount) }),
        el('span', { class: 'tier__name', text: tier.name }),
      ]);
      btn.addEventListener('click', () => {
        if (errorNode) errorNode.hidden = true;
        select(tier.amount, tier, btn);
      });
      wrap.append(btn);
    });

    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = Number(form.elements.amount.value);
        if (!Number.isInteger(value) || value < 1 || value > 10000000) {
          errorNode.textContent = 'একটা পূর্ণ সংখ্যা লিখুন, যেমন 150। ভগ্নাংশ আর ঋণাত্মক সংখ্যা আপাতত নিচ্ছি না।';
          errorNode.hidden = false;
          return;
        }
        errorNode.hidden = true;
        select(value, cfg.customTier, null);
      });
    }

    $('[data-copy-amount]', panel).addEventListener('click', () => {
      if (!selectedAmount) return;
      // Latin digits, so it can be pasted straight into the bKash/Rocket amount field.
      copyWithFeedback(String(selectedAmount), `${formatTaka(selectedAmount)} কপি হয়েছে। অ্যাপের Amount ঘরে পেস্ট করুন।`);
    });
  }

  /* ------------------------------------------------------------------------
     FAQ accordion (one panel open at a time)
     ------------------------------------------------------------------------ */
  function initAccordion() {
    $$('[data-accordion]').forEach((root) => {
      const buttons = $$('.acc__btn', root);
      const setOpen = (btn, open) => {
        btn.setAttribute('aria-expanded', String(open));
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.classList.toggle('is-open', open);
      };
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const willOpen = btn.getAttribute('aria-expanded') !== 'true';
          buttons.forEach((other) => setOpen(other, false));
          setOpen(btn, willOpen);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Navigation (mobile menu)
     ------------------------------------------------------------------------ */
  function initNav() {
    const toggle = $('.nav-toggle');
    const nav = $('#site-nav');
    if (!toggle || !nav) return;
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sharing
     ------------------------------------------------------------------------ */
  function initShare(cfg, d) {
    const url = window.location.href.split('#')[0];
    const text = cfg.campaign.shareText.replace('{total}', formatTaka(d.total));

    const shareBtn = $('[data-share]');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
          try { await navigator.share({ title: cfg.campaign.title, text, url }); } catch (e) { /* user cancelled */ }
        } else {
          copyWithFeedback(`${text} ${url}`, 'শেয়ার করার লেখা কপি হয়েছে। যেখানে খুশি পেস্ট করুন।');
        }
      });
    }
    const copyLink = $('[data-copy-link]');
    if (copyLink) copyLink.addEventListener('click', () => copyWithFeedback(url, 'লিংক কপি হয়েছে। এবার ব্যাচের গ্রুপে ছেড়ে দিন।'));

    const fb = $('[data-share-fb]');
    if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    const wa = $('[data-share-wa]');
    if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(`${text} ${url}`);
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((n) => io.observe(n));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    document.documentElement.classList.add('js');
    const d = computeDerived(CONFIG);
    const eventDate = parseLocalDate(CONFIG.event.date);
    const today = todayISO(CONFIG.event.timeZone);
    const phase = resolvePhase(CONFIG, today);
    const lastUpdated = resolveLastUpdated(CONFIG, today);
    const deadline = parseLocalDate(CONFIG.event.registrationDeadline);

    bindText({
      total: formatTaka(d.total),
      graduateFee: formatTaka(d.graduateFee),
      guestFee: formatTaka(d.guestFee),
      guestsTotal: formatTaka(d.guestsTotal),
      target: formatTaka(d.target),
      raised: formatTaka(d.raised),
      remaining: formatTaka(d.remaining),
      supporters: formatNumber(d.supporters),
      percent: formatPercent(d.ratio),
      mood: pickMood(CONFIG, d, phase),
      closedNotice: deadline
        ? `🔒 রেজিস্ট্রেশন ও ফি জমার শেষ দিন ছিল ${dateFmt.format(deadline)}। অভিযান আনুষ্ঠানিকভাবে শেষ। নিচের সংখ্যাগুলোই চূড়ান্ত হিসাব।`
        : '🔒 অভিযান আনুষ্ঠানিকভাবে শেষ। নিচের সংখ্যাগুলোই চূড়ান্ত হিসাব।',
      eventDate: eventDate ? dateFmt.format(eventDate) : '',
      lastUpdated: lastUpdated ? `সর্বশেষ আপডেট: ${dateFmt.format(lastUpdated)}।` : '',
      excessPolicy: CONFIG.excessFundsPolicy,
      reference: CONFIG.payment.reference,
    });

    renderFeeRows(d);
    renderProgress(d);
    applyPhase(phase);
    renderCountdown(CONFIG, today);
    renderContact(CONFIG);
    initPaymentCards(CONFIG);
    initBanglaQr(CONFIG);
    initDonationSelector(CONFIG, d);
    initAccordion();
    initNav();
    initShare(CONFIG, d);
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
