/* =========================================================
   Client discovery questionnaire
   One question at a time, saved on the client's own device.
   Nothing is sent until they press Send.
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.ELEVARTEMIS_DISCOVERY;
  var main = document.getElementById('main');
  var savedEl = document.getElementById('dqSaved');
  var homeBtn = document.getElementById('dqHome');
  var reviewBtn = document.getElementById('dqReview');
  var ASIDES = { voice: "I'll send a voice memo", unsure: 'Not sure yet', talk: "Let's talk it through" };
  var stopListening = null;

  var name = DATA.client;
  var KEY = 'elevartemis-discovery:' + name.toLowerCase();

  /* ---------- saved answers: { a: { '0-0-0': {text, picks, aside, seen} }, at, sent } ---------- */
  var store = { a: {}, at: null, sent: {} };
  try {
    var old = JSON.parse(localStorage.getItem(KEY));
    if (old && old.a) store = { a: old.a, at: old.at || null, sent: old.sent || {} };
  } catch (e) { /* start fresh */ }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      savedEl.textContent = 'Saved';
    } catch (e) {
      savedEl.textContent = "Can't save on this device";
    }
  }
  function id(p, c, q) { return p + '-' + c + '-' + q; }
  function ans(p, c, q) { return store.a[id(p, c, q)] || {}; }
  function has(a) { return !!((a.text && a.text.trim()) || (a.picks && a.picks.length) || a.aside); }
  function chapter(p, c) { return DATA.parts[p].chapters[c]; }
  // skipping counts as progress, so there's no penalty for it
  function progress(p, c) {
    var qs = chapter(p, c).qs, n = 0, open = 0;
    qs.forEach(function (_, q) { var a = ans(p, c, q); if (has(a) || a.seen) n++; if (!has(a)) open++; });
    return { n: n, of: qs.length, open: open, part: n / qs.length };
  }
  function firstNew(p, c) {
    var qs = chapter(p, c).qs;
    for (var q = 0; q < qs.length; q++) { var a = ans(p, c, q); if (!has(a) && !a.seen) return q; }
    return -1;
  }
  function firstOpen(p, c) {
    for (var q = 0; q < chapter(p, c).qs.length; q++) if (!has(ans(p, c, q))) return q;
    return 0;
  }
  function nextChapter(p) {
    for (var c = 0; c < DATA.parts[p].chapters.length; c++) if (firstNew(p, c) > -1) return c;
    return -1;
  }
  function answerText(p, c, q) {
    var a = ans(p, c, q), out = [];
    if (a.picks && a.picks.length) {
      var s = chapter(p, c).qs[q].scale;
      out.push(s ? a.picks[0] + ' out of 5 (1 = ' + s[0] + ', 5 = ' + s[1] + ')' : a.picks.join(', '));
    }
    if (a.text && a.text.trim()) out.push(a.text.trim());
    if (a.aside) out.push('[' + ASIDES[a.aside] + ']');
    return out.join('\n');
  }

  /* ---------- tiny DOM helper (text is always text, never markup) ---------- */
  function el(tag, props) {
    var n = document.createElement(tag), k;
    for (k in props || {}) {
      if (k === 'on') n.addEventListener('click', props.on);
      else if (k === 'text') n.textContent = props.text;
      else n.setAttribute(k, props[k]);
    }
    if (tag === 'button') n.type = 'button';
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) n.appendChild(arguments[i]);
    return n;
  }
  function art(ch, amount) { var s = window.DiscoveryArt.make(ch.art); s.ink(amount); return s; }

  /* ---------- moving between screens (browser Back works) ---------- */
  function go(view, replace) {
    history[replace ? 'replaceState' : 'pushState'](view, '');
    render(view);
  }
  window.addEventListener('popstate', function (e) { render(e.state || { s: 'home', p: 0 }); });

  function render(v) {
    if (stopListening) stopListening();
    main.textContent = '';
    homeBtn.hidden = v.s === 'home';
    reviewBtn.hidden = v.s === 'review' || !Object.keys(store.a).length;
    homeBtn.onclick = function () { go({ s: 'home', p: v.p }); };
    reviewBtn.onclick = function () { go({ s: 'review', p: v.p }); };
    screens[v.s](v);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function focusTitle() { var h = main.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }

  function openChapter(p, c) {
    var q = firstNew(p, c);
    go({ s: 'ask', p: p, c: c, q: q > -1 ? q : firstOpen(p, c) });
  }

  var screens = {
    home: function (v) {
      var p = v.p, part = DATA.parts[p], next = nextChapter(p);
      var started = part.chapters.some(function (_, c) { return progress(p, c).n > 0; });
      var sheet = el('ul', { 'class': 'dq-sheet dq-paper' });
      part.chapters.forEach(function (ch, c) {
        var g = progress(p, c);
        var note = g.n === 0 ? g.of + ' questions' : g.n < g.of ? g.n + ' of ' + g.of : g.open ? g.open + ' set aside' : 'All inked';
        sheet.appendChild(el('li', {}, el('button', { on: function () { openChapter(p, c); } },
          art(ch, g.part), el('strong', { text: ch.name }), el('span', { text: note }))));
      });
      var tabs = el('div', { 'class': 'dq-parts', role: 'group', 'aria-label': 'Choose a part' });
      DATA.parts.forEach(function (pt, i) {
        tabs.appendChild(el('button', { 'aria-pressed': String(i === p), text: 'Part ' + (i ? 'two' : 'one') + ': ' + pt.name, on: function () { go({ s: 'home', p: i }, true); main.querySelectorAll('.dq-parts button')[i].focus(); } }));
      });
      var hi = (started ? 'Welcome back' : p ? 'Ready for part two' : 'Hi') + (name ? ', ' + name : '') + (started ? '.' : p ? '?' : '!');
      if (!started && !p && name) hi = 'Hi ' + name + '!';
      var start = next < 0
        ? el('button', { 'class': 'dq-btn', text: 'Read it over and send', on: function () { go({ s: 'review', p: p }); } })
        : el('button', { 'class': 'dq-btn', text: started ? 'Pick up where I left off' : 'Start with ' + part.chapters[next].name.replace(/^Y/, 'y'), on: function () {
          // resume the most recent spot if it's in this part and unfinished
          var at = store.at, c = at && at[0] === p && firstNew(p, at[1]) > -1 ? at[1] : next;
          openChapter(p, c);
        } });
      main.appendChild(el('div', { 'class': 'dq-wrap dq-home' },
        el('div', {},
          el('h1', { text: hi }),
          el('p', { 'class': 'dq-note', text: part.intro }),
          el('p', { 'class': 'dq-sign' }, el('img', { src: '../images/robyn-founder-elevartemis-marketing.webp', alt: '' }), el('span', { text: 'Robyn' })),
          start,
          el('p', { 'class': 'dq-fine', text: 'Every answer inks a little more of the drawing. Go in any order and stop whenever you like. Your answers save in this browser, so come back on the same device. Nothing goes to Robyn until you send it.' })),
        el('div', {}, tabs, sheet)));
    },

    ask: function (v) {
      var p = v.p, c = v.c, q = v.q, ch = chapter(p, c), item = ch.qs[q], key = id(p, c, q);
      var a = store.a[key] = store.a[key] || {};
      store.at = [p, c];
      reviewBtn.hidden = false;
      var g = progress(p, c);
      var drawing = art(ch, g.part);
      var qText = item.q;

      var next = el('button', { 'class': 'dq-btn', on: forward });
      function changed() {
        if (store.sent[p]) store.sent[p] = 'edited';
        save();
        next.textContent = has(a) ? 'Next' : 'Skip for now';
        drawing.ink(progress(p, c).part);
      }
      function forward() {
        a.seen = true; save();
        drawing.ink(progress(p, c).part);
        go(q + 1 < ch.qs.length ? { s: 'ask', p: p, c: c, q: q + 1 } : { s: 'done', p: p, c: c });
      }

      var box = el('div', { 'class': 'dq-q' }, el('h1', { id: 'dqQ', text: qText }));

      /* tap answers, word pickers, scales and palettes */
      function toggle(value, single) {
        var list = a.picks || [], i = list.indexOf(value);
        if (i > -1) list.splice(i, 1);
        else if (single) list = [value];
        else if (!item.max || list.length < item.max) list.push(value);
        a.picks = list;
        changed();
      }
      function picked(value) { return (a.picks || []).indexOf(value) > -1; }

      if (item.tap) {
        var taps = el('div', { 'class': 'dq-taps', role: 'group', 'aria-labelledby': 'dqQ' });
        var count = item.max ? el('p', { 'class': 'dq-count', role: 'status' }) : null;
        var addTap = function (t) {
          var b = el('button', { 'class': 'dq-tap', text: t, on: function () { toggle(t, item.one); paint(); } });
          b.value = t; taps.appendChild(b);
        };
        var paint = function () {
          var full = item.max && (a.picks || []).length >= item.max;
          taps.querySelectorAll('button').forEach(function (b) {
            b.setAttribute('aria-pressed', String(picked(b.value)));
            b.disabled = !!full && !picked(b.value);
          });
          if (count) count.textContent = (a.picks || []).length + ' of ' + item.max + ' picked' + (full ? '. Tap one to swap it out.' : '');
        };
        item.tap.concat((a.picks || []).filter(function (x) { return item.tap.indexOf(x) < 0; })).forEach(addTap);
        box.appendChild(taps);
        if (count) box.appendChild(count);
        if (item.own) {
          var own = el('input', { id: 'dqOwn', type: 'text', maxlength: '40', placeholder: 'Add your own', 'aria-label': 'Add your own', autocomplete: 'off' });
          var add = function () {
            var t = own.value.trim();
            if (!t) return;
            if (item.max && (a.picks || []).length >= item.max) { count.textContent = 'You have ' + item.max + ' already. Tap one to swap it out.'; return; }
            var match = Array.prototype.filter.call(taps.children, function (b) { return b.value.toLowerCase() === t.toLowerCase(); })[0];
            if (!match) addTap(t); else t = match.value;
            if (!picked(t)) toggle(t);
            own.value = ''; paint();
          };
          own.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add(); } });
          box.appendChild(el('div', { 'class': 'dq-own' }, own, el('button', { 'class': 'dq-btn is-quiet', text: 'Add', on: add })));
        }
        paint();
      }
      if (item.scale) {
        var stops = el('div', { 'class': 'dq-stops', role: 'group', 'aria-labelledby': 'dqQ' });
        [1, 2, 3, 4, 5].forEach(function (n) {
          var lab = n + ' of 5' + (n === 1 ? ', ' + item.scale[0] : n === 5 ? ', ' + item.scale[1] : '');
          stops.appendChild(el('button', { 'aria-label': lab, 'aria-pressed': String(picked(n)), on: function () {
            toggle(n, true);
            Array.prototype.forEach.call(stops.children, function (b, i) { b.setAttribute('aria-pressed', String(picked(i + 1))); });
          } }));
        });
        box.appendChild(el('div', { 'class': 'dq-scale' }, stops,
          el('div', { 'class': 'dq-ends', 'aria-hidden': 'true' }, el('span', { text: item.scale[0] }), el('span', { text: item.scale[1] }))));
      }
      if (item.looks) {
        var looks = el('div', { 'class': 'dq-looks', role: 'group', 'aria-label': 'Color palettes' });
        DATA.palettes.forEach(function (pal) {
          var strip = el('i');
          pal.c.forEach(function (col) { var b = el('b'); b.style.background = col; strip.appendChild(b); });
          var btn = el('button', { 'aria-pressed': String(picked(pal.name)), on: function () { toggle(pal.name); btn.setAttribute('aria-pressed', String(picked(pal.name))); } }, strip, el('span', { text: pal.name }));
          looks.appendChild(btn);
        });
        box.appendChild(looks);
      }

      /* writing */
      var tapped = item.tap || item.scale || item.looks;
      var text = el('textarea', { id: 'dqText', 'aria-labelledby': 'dqQ', rows: tapped ? '3' : '5', placeholder: item.sms ? 'Text back the way you really would' : tapped ? 'Anything to add? (optional)' : 'Say it however it comes out' });
      text.value = a.text || '';
      text.addEventListener('input', function () { a.text = text.value; changed(); });
      text.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); forward(); } });
      box.appendChild(item.sms ? el('div', { 'class': 'dq-sms' }, el('p', { text: item.sms }), text) : text);

      /* nudge and dictation */
      var tools = el('div', { 'class': 'dq-row dq-help' });
      if (item.hint) {
        var hint = el('p', { 'class': 'dq-hint', id: 'dqHint', text: item.hint, hidden: '' });
        var nudge = el('button', { 'class': 'dq-link', text: 'Need a nudge?', 'aria-expanded': 'false', 'aria-controls': 'dqHint', on: function () {
          hint.hidden = !hint.hidden;
          nudge.setAttribute('aria-expanded', String(!hint.hidden));
        } });
        tools.appendChild(nudge);
      }
      var Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (Speech) tools.appendChild(dictation(Speech, text));
      if (tools.children.length) box.appendChild(tools);
      if (item.hint) box.appendChild(hint);

      /* it's fine not to write anything */
      var asides = el('div', { 'class': 'dq-taps' });
      Object.keys(ASIDES).forEach(function (k) {
        asides.appendChild(el('button', { 'class': 'dq-tap', text: ASIDES[k], 'aria-pressed': String(a.aside === k), on: function () {
          a.aside = a.aside === k ? '' : k;
          Array.prototype.forEach.call(asides.children, function (b, i) { b.setAttribute('aria-pressed', String(a.aside === Object.keys(ASIDES)[i])); });
          changed();
        } }));
      });
      box.appendChild(el('fieldset', { 'class': 'dq-aside' }, el('legend', { text: 'Or leave a note instead' }), asides));

      box.appendChild(el('div', { 'class': 'dq-nav' },
        el('button', { 'class': 'dq-link', text: 'Back', on: function () { go(q ? { s: 'ask', p: p, c: c, q: q - 1 } : { s: 'home', p: p }); } }), next));
      next.textContent = has(a) ? 'Next' : 'Skip for now';

      main.appendChild(el('div', { 'class': 'dq-wrap dq-ask' },
        el('aside', { 'class': 'dq-side dq-paper', 'aria-label': 'Where you are' }, drawing,
          el('strong', { text: ch.name }), el('span', { text: 'Question ' + (q + 1) + ' of ' + ch.qs.length })),
        box));

      // keyboard users can type straight away; phones don't get a surprise keyboard
      if (!tapped && window.matchMedia('(hover: hover) and (pointer: fine)').matches) text.focus({ preventScroll: true });
      else focusTitle();
    },

    done: function (v) {
      var p = v.p, c = v.c, ch = chapter(p, c), g = progress(p, c), next = nextChapter(p);
      var drawing = art(ch, 0);
      var line = g.open === 0 ? 'Every question answered. Thank you for sharing all of that.'
        : 'You set ' + g.open + (g.open === 1 ? ' question' : ' questions') + ' aside. ' + (g.open === 1 ? "It'll" : "They'll") + ' wait for you, or leave ' + (g.open === 1 ? 'it' : 'them') + ' blank.';
      var row = el('div', { 'class': 'dq-row' });
      if (next > -1) {
        line += ' This is a good place to stretch, too.';
        row.appendChild(el('button', { 'class': 'dq-btn', text: 'Next: ' + chapter(p, next).name, on: function () { openChapter(p, next); } }));
        row.appendChild(el('button', { 'class': 'dq-link', text: 'Take a break', on: function () { go({ s: 'home', p: p }); } }));
      } else {
        line += " That's every chapter in part " + (p ? 'two' : 'one') + '.';
        row.appendChild(el('button', { 'class': 'dq-btn', text: 'Read it over and send', on: function () { go({ s: 'review', p: p }); } }));
      }
      if (g.open) row.appendChild(el('button', { 'class': 'dq-link', text: 'Revisit what I set aside', on: function () { go({ s: 'ask', p: p, c: c, q: firstOpen(p, c) }); } }));
      main.appendChild(el('div', { 'class': 'dq-wrap dq-done' }, el('div', { 'class': 'dq-paper' }, drawing),
        el('div', {}, el('h1', { text: ch.name + (g.part === 1 ? ', inked.' : ', so far.') }), el('p', { text: line }), row)));
      drawing.getBoundingClientRect(); // so the full drawing inks itself in once
      drawing.ink(g.part);
      focusTitle();
    },

    review: function (v) {
      var p = v.p, part = DATA.parts[p], count = 0;
      part.chapters.forEach(function (ch, c) { ch.qs.forEach(function (_, q) { if (has(ans(p, c, q))) count++; }); });
      var word = p ? 'two' : 'one';
      var status = el('p', { 'class': 'dq-status', role: 'status' });
      if (store.sent[p] === 'sent') status.textContent = 'Robyn has these. If you change anything, you can send it again.';
      if (store.sent[p] === 'edited') status.textContent = "You've made changes since you last sent this.";
      var send = el('button', { 'class': 'dq-btn', text: (store.sent[p] ? 'Send again' : 'Send part ' + word + ' to Robyn'), on: function () { deliver(p, send, status); } });
      send.disabled = !count;
      var tabs = el('div', { 'class': 'dq-parts', role: 'group', 'aria-label': 'Choose a part' });
      DATA.parts.forEach(function (pt, i) {
        tabs.appendChild(el('button', { 'aria-pressed': String(i === p), text: 'Part ' + (i ? 'two' : 'one') + ': ' + pt.name, on: function () { go({ s: 'review', p: i }, true); } }));
      });
      var wrap = el('div', { 'class': 'dq-wrap dq-review' }, tabs,
        el('h1', { text: 'Your answers' }),
        el('p', { 'class': 'dq-note', text: count ? "Have a look through. It doesn't need to be finished or polished: send what you have, and send again if you add more." : 'Nothing here yet. Answer a question or two and they\'ll show up.' }),
        el('div', { 'class': 'dq-send' },
          el('div', { 'class': 'dq-row' }, send, count ? el('button', { 'class': 'dq-link', text: 'Save a copy for myself', on: function () { download(p); } }) : null), status));
      part.chapters.forEach(function (ch, c) {
        wrap.appendChild(el('h2', { text: ch.name }));
        ch.qs.forEach(function (item, q) {
          var t = answerText(p, c, q);
          wrap.appendChild(el('div', { 'class': 'dq-item' }, el('p', { text: item.q }),
            el('p', { 'class': 'dq-ans' + (t ? '' : ' is-empty'), text: t || 'Blank for now' }),
            el('button', { 'class': 'dq-link', text: t ? 'Edit' : 'Answer', 'aria-label': (t ? 'Edit: ' : 'Answer: ') + item.q, on: function () { go({ s: 'ask', p: p, c: c, q: q }); } })));
        });
      });
      main.appendChild(wrap);
      focusTitle();
    }
  };

  /* ---------- speak instead of type ---------- */
  function dictation(Speech, text) {
    var rec = null;
    var btn = el('button', { 'class': 'dq-link', text: 'Speak instead of typing', on: function () {
      if (rec) { rec.stop(); return; }
      var base = text.value ? text.value.replace(/\s*$/, ' ') : '', failed = '';
      rec = new Speech();
      rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
      var live = rec;
      rec.onresult = function (e) {
        if (live !== rec) return;
        var said = '';
        for (var i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
        text.value = base + said;
        text.dispatchEvent(new Event('input'));
      };
      rec.onerror = function (e) { if (e.error !== 'no-speech' && e.error !== 'aborted') failed = "The microphone isn't available. Your keyboard's mic key may work."; };
      rec.onend = function () { rec = null; stopListening = null; btn.textContent = failed || 'Speak instead of typing'; };
      stopListening = function () { var r = rec; rec = null; stopListening = null; if (r) r.abort(); };
      btn.textContent = 'Listening. Tap to stop';
      try { rec.start(); } catch (err) { rec = null; stopListening = null; btn.textContent = 'Speak instead of typing'; }
    } });
    return btn;
  }

  /* ---------- sending ---------- */
  function transcript(p) {
    var part = DATA.parts[p], n = 0;
    var out = [(name || 'Client') + ': part ' + (p ? 'two' : 'one') + ', ' + part.name, ''];
    part.chapters.forEach(function (ch, c) {
      out.push('=== ' + ch.name + ' ===', '');
      ch.qs.forEach(function (item, q) { n++; out.push(n + '. ' + item.q, answerText(p, c, q) || '(blank)', ''); });
    });
    return out.join('\n');
  }
  function download(p) {
    var a = el('a', { download: 'my-answers-part-' + (p ? 'two' : 'one') + '.txt' });
    a.href = URL.createObjectURL(new Blob([transcript(p)], { type: 'text/plain;charset=utf-8' }));
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function deliver(p, btn, status) {
    var subject = 'Questionnaire part ' + (p ? 'two' : 'one') + (name ? ' from ' + name : '');
    if (DATA.action) {
      var label = btn.textContent, body = transcript(p), before = JSON.stringify(store.a);
      btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
      fetch(DATA.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: subject, name: name || 'Client', answers: body })
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        store.sent[p] = JSON.stringify(store.a) === before ? 'sent' : 'edited';
        save();
        btn.textContent = 'Send again';
        status.textContent = 'Sent! Thank you for taking the time to share this' + (name ? ', ' + name : '') + '.' + (p ? '' : " Part two is there whenever you're ready.");
      }).catch(function () {
        btn.textContent = label;
        status.textContent = "That didn't go through, but your answers are still saved here. Try again, or save a copy and email it to " + DATA.email + '.';
      }).then(function () { btn.disabled = false; });
      return;
    }
    // no form service yet: too long for an email link, so copy it and open an email to paste into
    var mail = function () { location.href = 'mailto:' + DATA.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent('(Paste your answers here)\n\n'); };
    var copied = navigator.clipboard ? navigator.clipboard.writeText(transcript(p)) : Promise.reject();
    copied.then(function () {
      status.textContent = 'Your answers are copied. Paste them into the email that just opened and press send. No email? Write to ' + DATA.email + '.';
      mail();
    }, function () {
      download(p);
      status.textContent = 'We saved your answers as a file. Please email it to ' + DATA.email + '.';
    });
  }

  document.querySelector('.skip-link').addEventListener('click', function (e) { e.preventDefault(); main.focus(); });

  go({ s: 'home', p: store.at ? store.at[0] : 0 }, true);
})();
