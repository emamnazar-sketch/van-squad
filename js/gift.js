/* Van Squads — "Give a service as a gift" page (/gift/).
   A gift here is a normal quote request with a gift note in the message:
   the giver picks a service and the recipient's ZIP, we match the top
   active business serving that ZIP in that category (the same search the
   browse page uses), and the request lands with that business through
   the standard store.createRequest path — notification included.
   No payment ever happens on Van Squads: the business and the giver
   arrange the visit and the payment between themselves. */
(function () {
  'use strict';

  var DRAFT_KEY = 'vs_gift_draft';

  function h(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Fallback list if data.js somehow fails to load: the categories with
     live businesses in the directory today. */
  var FALLBACK_CATEGORIES = [
    'House cleaning', 'Deep cleaning', 'Handyman', 'Mobile auto detailing',
    'Mobile pet grooming', 'Pool cleaning & maintenance', 'Pressure washing'
  ];

  function fillCategories(sel) {
    var groups = (window.VS_DATA && window.VS_DATA.SERVICE_GROUPS) || [];
    var html = '<option value="">Pick a service…</option>';
    if (groups.length) {
      html += groups.map(function (g) {
        var opts = g.categories.map(function (c) {
          return '<option value="' + h(c.name) + '">' + h(c.name) + '</option>';
        }).join('');
        return '<optgroup label="' + h(g.name) + '">' + opts + '</optgroup>';
      }).join('');
    } else {
      html += FALLBACK_CATEGORIES.map(function (name) {
        return '<option value="' + h(name) + '">' + h(name) + '</option>';
      }).join('');
    }
    sel.innerHTML = html;
  }

  /* The message the business reads in their workspace. Plain words, and
     it says up front that this request is a gift for someone else. */
  function buildMessage(g) {
    var lines = [];
    lines.push('This is a gift for ' + g.recipientName + '. ' + g.giverName +
      ' is arranging a ' + g.category.toLowerCase() + ' visit for them in ' +
      g.city + ' (ZIP ' + g.zip + ').');
    if (g.note) lines.push(g.note);
    var contact = [];
    if (g.giverEmail) contact.push(g.giverEmail);
    if (g.giverPhone) contact.push(g.giverPhone);
    lines.push('Please contact ' + g.giverName + ' to arrange the visit and payment' +
      (contact.length ? ': ' + contact.join(' · ') : '.'));
    return lines.join('\n\n');
  }

  /* Top match = first business the browse search returns for this
     category + ZIP that has a service to book. Sample listings only win
     when nothing real matches. */
  function pickBusiness(list) {
    var withListing = (list || []).filter(function (b) {
      return b && b.listings && b.listings.length;
    });
    if (!withListing.length) return null;
    var real = withListing.filter(function (b) { return !b.isSample; });
    return (real.length ? real : withListing)[0];
  }

  function readForm(form) {
    var fd = new FormData(form);
    return {
      giverName: String(fd.get('giverName') || '').trim(),
      giverEmail: String(fd.get('giverEmail') || '').trim(),
      giverPhone: String(fd.get('giverPhone') || '').trim(),
      recipientName: String(fd.get('recipientName') || '').trim(),
      category: String(fd.get('category') || '').trim(),
      city: String(fd.get('city') || '').trim(),
      zip: String(fd.get('zip') || '').trim(),
      note: String(fd.get('note') || '').trim(),
      alsoSend: fd.get('alsoSend') === 'on'
    };
  }

  function validate(g) {
    if (!g.giverName) return 'Tell us your name first.';
    if (!g.giverEmail && !g.giverPhone) return 'Give us your email or your phone number — the business needs a way to reach you.';
    if (g.giverEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.giverEmail)) return 'That email doesn’t look right — check it and try again.';
    if (!g.recipientName) return 'Tell us who the gift is for — a first name is fine.';
    if (!g.category) return 'Pick the service you want to gift.';
    if (!g.city) return 'Tell us the city they live in.';
    if (!/^\d{5}$/.test(g.zip)) return 'Enter their 5-digit ZIP code.';
    return '';
  }

  function saveDraft(g) {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(g)); } catch (e) {}
  }
  function loadDraft() {
    try {
      var raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }

  function applyDraft(form, g) {
    if (!g) return;
    ['giverName', 'giverEmail', 'giverPhone', 'recipientName', 'city', 'zip', 'note'].forEach(function (name) {
      var el = form.elements[name];
      if (el && g[name]) el.value = g[name];
    });
    if (g.category && form.elements.category) form.elements.category.value = g.category;
    var cb = form.elements.alsoSend;
    if (cb && g.alsoSend === false) cb.checked = false;
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var form = document.getElementById('gift-form');
    if (!form) return;
    var err = document.getElementById('gift-err');
    var btn = document.getElementById('gift-submit');
    var signinBox = document.getElementById('gift-signin');
    var statusLine = document.getElementById('gift-status');
    var result = document.getElementById('gift-result');

    fillCategories(form.elements.category);

    function showErr(msg) {
      err.innerHTML = msg;
      err.style.display = 'block';
      err.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function hideErr() { err.style.display = 'none'; }

    /* If a Google sign-in ever lands back on this page with tokens in
       the hash, finish it the same way the main app does. */
    if (location.hash.indexOf('access_token') >= 0) {
      try { await window.VS.store.completeOAuthFromFragment(); } catch (e) {}
      if (window.history && history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }

    var user = null;
    try { user = await window.VS.store.currentUser(); } catch (e) {}

    var draft = loadDraft();
    if (draft) {
      applyDraft(form, draft);
      if (user) {
        statusLine.innerHTML = 'Welcome back — your gift details are still here. Check them over and hit send when you’re ready.';
        statusLine.style.display = 'block';
      }
    }
    if (user) {
      if (!form.elements.giverName.value && user.name) form.elements.giverName.value = user.name;
      if (!form.elements.giverEmail.value && user.email) form.elements.giverEmail.value = user.email;
    }

    document.getElementById('gift-google-btn').addEventListener('click', function () {
      var g = readForm(form);
      var problem = validate(g);
      if (problem) { showErr(problem); return; }
      saveDraft(g);
      window.VS.loginWithGoogle();
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      hideErr();
      signinBox.style.display = 'none';
      var g = readForm(form);
      var problem = validate(g);
      if (problem) { showErr(problem); return; }

      btn.disabled = true; btn.textContent = 'Finding a pro…';
      var biz = null;
      try {
        var matches = await window.VS.store.searchBusinesses({ category: g.category, zip: g.zip });
        biz = pickBusiness(matches);
      } catch (ex) { biz = null; }
      if (!biz) {
        btn.disabled = false; btn.textContent = 'Send gift request →';
        showErr('We don’t have a ' + h(g.category) + ' pro covering ZIP ' + h(g.zip) +
          ' yet. New pros join every week, so it’s worth trying again soon — or ' +
          '<a href="/#/browse?cat=' + encodeURIComponent(g.category) + '">see who serves nearby areas</a>.');
        return;
      }

      if (!user) {
        try { user = await window.VS.store.currentUser(); } catch (ex) {}
      }
      if (!user) {
        /* Requests need a signed-in sender, same as a normal booking —
           that is how the business knows the request is real. */
        saveDraft(g);
        btn.disabled = false; btn.textContent = 'Send gift request →';
        signinBox.style.display = 'block';
        signinBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      btn.textContent = 'Sending…';
      var listing = biz.listings[0];
      try {
        await window.VS.store.createRequest({
          listingId: listing.id, businessId: biz.id,
          message: buildMessage(g), zip: g.zip, preferredTime: '',
          photos: [], alsoSend: g.alsoSend
        });
      } catch (ex) {
        btn.disabled = false; btn.textContent = 'Send gift request →';
        showErr('Something went wrong sending your gift request. Please try again in a moment.');
        return;
      }
      clearDraft();
      form.style.display = 'none';
      result.innerHTML =
        '<p class="eyebrow">Gift request sent</p>' +
        '<h2 style="margin-top:0">Your gift is on its way to ' + h(biz.name) + '.</h2>' +
        '<p class="muted">They cover ' + h(g.category) + ' in ZIP ' + h(g.zip) +
        '. They’ll contact you to set up the visit for ' + h(g.recipientName) +
        ' and agree on the price — you pay the business directly, and nothing is charged here.</p>' +
        '<p class="muted">You can follow the request under <a class="link-btn" href="/#/customer" style="padding:0;min-height:0">My account</a>.</p>' +
        '<a class="btn btn-outline" href="/#/browse">Keep exploring</a>';
      result.style.display = 'block';
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.scrollTo(0, 0);
    });
  });

  /* Exposed for testing the pure helpers. */
  window.VSGift = { buildMessage: buildMessage, pickBusiness: pickBusiness, validate: validate };
})();
