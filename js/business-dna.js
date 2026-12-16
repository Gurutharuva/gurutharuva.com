/* Business DNA guide: quiz flow, growing SVG mind map, scoring and results.
   Runs fully in the browser. Nothing is saved or sent anywhere. */
(function () {
  var B = window.BDNA;
  var root = document.getElementById('bdna');
  if (!B || !root) return;

  var NS = 'http://www.w3.org/2000/svg';
  var html = document.documentElement;
  var Q = B.QUESTIONS;
  var state = { screen: 'intro', i: 0, ans: {}, result: null };

  function lang() { return html.getAttribute('data-lang') === 'si' ? 'si' : 'en'; }
  function T(k) { return B.UI[lang()][k]; }
  function L(obj) { return obj[lang()]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(s, m) { return s.replace(/\{(\w+)\}/g, function (_, k) { return m[k] != null ? m[k] : ''; }); }
  function arr(v) { return v == null ? [] : (Array.isArray(v) ? v : [v]); }
  function inter(a, b) { return a.filter(function (x) { return b.indexOf(x) > -1; }); }

  function optOf(key, v) {
    for (var i = 0; i < Q.length; i++) {
      if (Q[i].key !== key) continue;
      for (var j = 0; j < Q[i].opts.length; j++) if (Q[i].opts[j].v === v) return Q[i].opts[j];
    }
    return null;
  }
  function shortLbl(key, v) { var o = optOf(key, v); return o ? (lang() === 'si' ? o.ssi : o.sen) : v; }
  function longLbl(key, v) { var o = optOf(key, v); return o ? L(o) : v; }

  /* ---------- profile from answers ---------- */
  function profile() {
    var a = state.ans, sc = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    ['p1', 'p2', 'p3'].forEach(function (id) { if (a[id]) sc[a[id]] += 2; });
    arr(a.skills).forEach(function (s) { (B.SKILL_RIASEC[s] || '').split('').forEach(function (l) { sc[l] += 0.5; }); });
    var order = 'RIASEC'.split('').sort(function (x, y) { return sc[y] - sc[x] || 'RIASEC'.indexOf(x) - 'RIASEC'.indexOf(y); });
    var max = sc[order[0]] || 1, norm = {};
    Object.keys(sc).forEach(function (k) { norm[k] = sc[k] / max; });
    return {
      code: order.slice(0, 3), norm: norm,
      skills: arr(a.skills), res: arr(a.have).filter(function (x) { return x !== 'none'; }), resNone: arr(a.have).indexOf('none') > -1,
      place: arr(a.place), story: arr(a.story).filter(function (x) { return x !== 'none'; }), interests: arr(a.spark),
      cap: a.cap == null ? 1 : a.cap, time: a.time == null ? 1 : a.time, risk: a.risk == null ? 1 : a.risk, cust: arr(a.cust)
    };
  }

  var BIG = ['land', 'rooms', 'vehicle'];
  var STORY_NEED = { parent: 8, heritage: 4, abroad: 4, recovery: 4 };
  function scoreIdea(d, p) {
    var s = 0, why = [];
    // personality (Holland code)
    var w = [1, 0.6, 0.4], fit = 0, wsum = 0;
    d.r.split('').forEach(function (l, k) { fit += w[k] * (p.norm[l] || 0); wsum += w[k]; });
    var rs = wsum ? 30 * fit / wsum : 0; s += rs;
    if (p.code.slice(0, 2).indexOf(d.r[0]) > -1) why.push(['type', d.r[0]]);
    // skills
    var sk = inter(d.s, p.skills);
    if (d.s.length) s += 25 * Math.min(1, sk.length / Math.min(2, d.s.length));
    if (sk.length) why.push(['skill', sk]);
    // what they already have
    var rh = inter(d.res, p.res);
    if (!d.res.length) s += 6;
    else if (rh.length) { s += 12; why.push(['res', rh]); }
    else if (inter(d.res, BIG).length) s -= 8;
    else s -= 3;
    // place
    if (p.place.length) {
      var ph = inter(d.pl, p.place);
      if (ph.length) { s += 12; why.push(['place', ph]); }
      else if (d.pl.indexOf('any') > -1) s += 6;
      else s -= 6;
    }
    // story and interests
    var st = inter(d.st, p.story); s += Math.min(10, st.length * 5); if (st.length) why.push(['story', st]);
    // ideas built on a life situation the person does not have drop down
    var miss = 0; d.st.forEach(function (x) { if (STORY_NEED[x] && p.story.indexOf(x) < 0) miss = Math.max(miss, STORY_NEED[x]); });
    if (!st.length) s -= miss;
    var it = inter(d.i, p.interests); s += Math.min(10, it.length * 5); if (it.length) why.push(['spark', it]);
    // customers
    var cu = inter(d.c, p.cust); if (cu.length) { s += 6; why.push(['cust', cu]); }
    // money and time
    if (d.cap > p.cap) s -= (d.cap - p.cap) * (p.risk === 2 ? 8 : 12);
    else { why.push(['budget']); if (p.cap === 0 && d.cap === 0) s += 3; }
    if (d.t > p.time) s -= 6 * (d.t - p.time);
    else if (p.time === 0 && d.t === 0) why.push(['side']);
    var pct = Math.round(50 + 48 * s / 105);
    return { idea: d, score: s, pct: Math.max(50, Math.min(98, pct)), why: why };
  }

  function compute() {
    var p = profile();
    var all = B.IDEAS.map(function (d) { return scoreIdea(d, p); }).sort(function (a, b) { return b.score - a.score; });
    var top = [], perLens = {}, used = {};
    for (var i = 0; i < all.length && top.length < 5; i++) {
      var l = all[i].idea.lens;
      if ((perLens[l] || 0) >= 2) continue;
      perLens[l] = (perLens[l] || 0) + 1; used[all[i].idea.id] = 1; top.push(all[i]);
    }
    var wild = [], wl = {};
    Object.keys(perLens).forEach(function (l) { wl[l] = 1; });
    for (i = 0; i < all.length && wild.length < 3; i++) {
      var r = all[i]; if (used[r.idea.id] || wl[r.idea.lens]) continue;
      wl[r.idea.lens] = 1; used[r.idea.id] = 1; wild.push(r);
    }
    for (i = 0; i < all.length && wild.length < 3; i++) { if (!used[all[i].idea.id]) { used[all[i].idea.id] = 1; wild.push(all[i]); } }
    return { p: p, top: top, wild: wild };
  }

  function reasonText(w, p) {
    var R = T('reasons'), key = { skill: 'skills', res: 'have', place: 'place', story: 'story', spark: 'spark', cust: 'cust' }[w[0]];
    if (w[0] === 'type') return fmt(R.type, { t: L(B.TYPES[w[1]]) });
    if (w[0] === 'budget' || w[0] === 'side') return R[w[0]];
    var qk = Q.filter(function (q) { return q.id === key; })[0].key;
    return fmt(R[w[0]], { x: w[1].map(function (v) { return shortLbl(qk, v); }).join(', ') });
  }
  function pickReasons(r, p) {
    var pri = ['type', 'skill', 'res', 'story', 'place', 'spark', 'cust', 'side', 'budget'], out = [];
    pri.forEach(function (k) { r.why.forEach(function (w) { if (w[0] === k && out.length < 3) out.push(reasonText(w, p)); }); });
    return out;
  }

  /* ---------- SVG mind map ---------- */
  var VB = { w: 900, h: 600, cx: 450, cy: 300 };
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function pt(ang, rx, ry) { var a = ang * Math.PI / 180; return [VB.cx + rx * Math.cos(a), VB.cy + ry * Math.sin(a)]; }
  function curve(x1, y1, x2, y2) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return 'M' + x1 + ',' + y1 + ' Q' + (mx + (VB.cx - mx) * 0.15) + ',' + (my + (VB.cy - my) * 0.15) + ' ' + x2 + ',' + y2;
  }
  function addText(g, x, y, txt, cls, anchor) {
    var t = el('text', { x: x, y: y, 'class': cls, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'middle' }, g);
    t.textContent = txt; return t;
  }
  function trunc(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* The quiz map: centre "You", seven branches, a leaf per answer */
  function quizMap(currentBranch, fresh) {
    var svg = el('svg', { viewBox: '0 0 ' + VB.w + ' ' + VB.h, 'class': 'dna-map', role: 'img', 'aria-label': T('building') });
    var n = B.BRANCHES.length, links = el('g', { 'class': 'links' }, svg), nodes = el('g', {}, svg);
    B.BRANCHES.forEach(function (br, bi) {
      var ang = -90 + bi * 360 / n, bp = pt(ang, 165, 125);
      var leaves = [];
      Q.forEach(function (q) {
        if (q.branch !== br.id) return;
        arr(state.ans[q.id]).forEach(function (v) { leaves.push({ q: q, v: v }); });
      });
      var active = br.id === currentBranch, has = leaves.length > 0;
      el('path', { d: curve(VB.cx, VB.cy, bp[0], bp[1]), 'class': 'lk' + (has ? ' on' : '') + (active ? ' act' : '') }, links);
      var lead = leaves.slice(0, 5), spread = lead.length > 1 ? Math.min(14, 44 / (lead.length - 1)) : 0;
      lead.forEach(function (lf, li) {
        var la = ang + (li - (lead.length - 1) / 2) * spread, lp = pt(la, 285, 228);
        var right = Math.cos(la * Math.PI / 180) >= 0;
        var isNew = fresh && fresh.indexOf(lf.q.id + ':' + lf.v) > -1;
        var g = el('g', { 'class': 'leaf' + (isNew ? ' pop' : '') }, nodes);
        el('path', { d: curve(bp[0], bp[1], lp[0], lp[1]), 'class': 'lk on thin' }, links);
        el('circle', { cx: lp[0], cy: lp[1], r: 5, 'class': 'dot' }, g);
        var o = optOf(lf.q.key, lf.v);
        addText(g, lp[0] + (right ? 10 : -10), lp[1], (o ? o.icon + ' ' : '') + trunc(lang() === 'si' ? o.ssi : o.sen, 18), 'lt', right ? 'start' : 'end');
      });
      var g = el('g', { 'class': 'br' + (has ? ' on' : '') + (active ? ' act' : '') }, nodes);
      el('circle', { cx: bp[0], cy: bp[1], r: 30 }, g);
      addText(g, bp[0], bp[1] - 1, br.icon, 'bi');
      addText(g, bp[0], bp[1] + 44, L(br), 'bt');
    });
    var c = el('g', { 'class': 'core' }, nodes);
    el('circle', { cx: VB.cx, cy: VB.cy, r: 48 }, c);
    var code = state.ans.p1 ? profile().code.join('') : '';
    addText(c, VB.cx, VB.cy - (code ? 9 : 0), T('you'), 'ct');
    if (code) addText(c, VB.cx, VB.cy + 16, code, 'cc');
    return svg;
  }

  /* The result map: DNA code in the middle, lenses around it, the 8 ideas as numbered leaves */
  function resultMap(res) {
    var svg = el('svg', { viewBox: '0 0 ' + VB.w + ' ' + VB.h, 'class': 'dna-map res', role: 'img', 'aria-label': T('mapTitle') });
    var links = el('g', {}, svg), nodes = el('g', {}, svg);
    var items = res.top.map(function (r, k) { return { r: r, n: k + 1, wild: false }; })
      .concat(res.wild.map(function (r, k) { return { r: r, n: k + 6, wild: true }; }));
    var lenses = [];
    items.forEach(function (it) { if (lenses.indexOf(it.r.idea.lens) < 0) lenses.push(it.r.idea.lens); });
    lenses.forEach(function (ln, li) {
      var ang = -90 + li * 360 / lenses.length, bp = pt(ang, 160, 120), col = B.LENSES[ln].c;
      var mine = items.filter(function (it) { return it.r.idea.lens === ln; });
      el('path', { d: curve(VB.cx, VB.cy, bp[0], bp[1]), 'class': 'lk on', stroke: col }, links);
      var spread = mine.length > 1 ? 16 : 0;
      mine.forEach(function (it, k) {
        var la = ang + (k - (mine.length - 1) / 2) * spread, lp = pt(la, 290, 232);
        var right = Math.cos(la * Math.PI / 180) >= 0;
        el('path', { d: curve(bp[0], bp[1], lp[0], lp[1]), 'class': 'lk on thin' + (it.wild ? ' dash' : ''), stroke: col }, links);
        var g = el('g', { 'class': 'idea' + (it.wild ? ' wild' : ''), tabindex: 0, 'data-n': it.n }, nodes);
        el('circle', { cx: lp[0], cy: lp[1], r: 15, fill: it.wild ? 'none' : col, stroke: col }, g);
        addText(g, lp[0], lp[1] + 1, String(it.n), 'in');
        addText(g, lp[0] + (right ? 22 : -22), lp[1], trunc(L(it.r.idea), 26), 'lt lbl-idea', right ? 'start' : 'end');
      });
      var g = el('g', { 'class': 'br on' }, nodes);
      el('circle', { cx: bp[0], cy: bp[1], r: 9, fill: col, stroke: col }, g);
      addText(g, bp[0], bp[1] + (Math.sin(ang * Math.PI / 180) < -0.3 ? -22 : 24), L(B.LENSES[ln]), 'bt small');
    });
    var c = el('g', { 'class': 'core' }, nodes);
    el('circle', { cx: VB.cx, cy: VB.cy, r: 54 }, c);
    addText(c, VB.cx, VB.cy - 10, res.p.code.join(''), 'cc big');
    addText(c, VB.cx, VB.cy + 18, L(B.TYPES[res.p.code[0]]), 'ct small');
    svg.addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('.idea'); if (!g) return;
      var card = document.getElementById('dna-idea-' + g.getAttribute('data-n'));
      if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.add('flash'); setTimeout(function () { card.classList.remove('flash'); }, 1200); }
    });
    return svg;
  }

  /* ---------- screens ---------- */
  function langToggle() {
    var l = lang();
    return '<div class="dna-lang" role="group" aria-label="Language">' +
      '<button type="button" data-setl="en" aria-pressed="' + (l === 'en') + '">English</button>' +
      '<button type="button" data-setl="si" aria-pressed="' + (l === 'si') + '">සිංහල</button></div>';
  }

  function renderIntro() {
    root.innerHTML =
      '<div class="dna-card dna-intro">' + langToggle() +
      '<p class="dna-kicker">' + esc(T('kicker')) + '</p>' +
      '<h1 class="dna-title">' + esc(T('title')) + '</h1>' +
      '<p class="dna-lead">' + esc(T('lead')) + '</p>' +
      '<div class="dna-map-wrap" id="dna-map"></div>' +
      '<button type="button" class="btn btn--yellow dna-go" data-act="start">' + esc(T('start')) + ' →</button>' +
      '<p class="dna-meta">' + esc(T('meta')) + ' · ' + B.IDEAS.length + (lang() === 'si' ? esc(T('bank')) : ' ' + esc(T('bank'))) + '</p>' +
      '<div class="dna-lenses">' + Object.keys(B.LENSES).map(function (k) {
        return '<span style="--c:' + B.LENSES[k].c + '">' + esc(L(B.LENSES[k])) + '</span>';
      }).join('') + '</div></div>';
    document.getElementById('dna-map').appendChild(quizMap(null));
  }

  function renderQuestion(fresh) {
    var q = Q[state.i], v = state.ans[q.id], sel = arr(v), many = q.type === 'many';
    var pct = Math.round(state.i / Q.length * 100), last = state.i === Q.length - 1;
    var br = B.BRANCHES.filter(function (b) { return b.id === q.branch; })[0];
    var hint = lang() === 'si' ? q.hint_si : q.hint_en;
    var pickTxt = many ? T('pickUpTo') + ' ' + q.max : T('pick');
    root.innerHTML =
      '<div class="dna-card dna-q">' + langToggle() +
      '<div class="dna-top"><span class="dna-branch">' + br.icon + ' ' + esc(L(br)) + '</span>' +
      '<span class="dna-count">' + esc(T('qOf')) + ' ' + (state.i + 1) + ' ' + esc(T('of')) + ' ' + Q.length + '</span></div>' +
      '<div class="dna-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="dna-split"><div class="dna-ask">' +
      '<h2 class="dna-qt">' + esc(L(q)) + '</h2>' +
      '<p class="dna-hint">' + esc(hint) + ' <b>' + esc(pickTxt) + '</b></p>' +
      '<div class="dna-opts' + (q.opts.length > 6 ? ' dense' : '') + '" role="' + (many ? 'group' : 'radiogroup') + '">' +
      q.opts.map(function (o, k) {
        var on = sel.indexOf(o.v) > -1;
        return '<button type="button" class="dna-opt' + (on ? ' on' : '') + '" role="' + (many ? 'checkbox' : 'radio') + '" aria-checked="' + on + '" data-k="' + k + '">' +
          '<span class="oi">' + o.icon + '</span><span class="ot">' + esc(L(o)) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="dna-nav">' +
      (state.i > 0 ? '<button type="button" class="dna-back" data-act="back">← ' + esc(T('back')) + '</button>' : '<span></span>') +
      (many ? '<button type="button" class="btn btn--yellow" data-act="next"' + (sel.length ? '' : ' disabled') + '>' + esc(last ? T('finish') : T('next')) + ' →</button>' : '') +
      '</div></div>' +
      '<div class="dna-map-wrap" id="dna-map"></div></div></div>';
    document.getElementById('dna-map').appendChild(quizMap(q.branch, fresh));
  }

  function chips(list) { return list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); }

  function fact(k, v) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>'; }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function money(lo, hi) {
    var rs = lang() === 'si' ? 'රු. ' : 'Rs. ';
    if (hi >= 1000) return rs + (lo / 100) + ' – ' + (hi / 100) + ' ' + T('lakhs');
    return rs + num(lo * 1000) + ' – ' + num(hi * 1000);
  }
  function optNames(qid, vals) {
    var q = Q.filter(function (x) { return x.id === qid; })[0], si = lang() === 'si';
    return vals.map(function (v) {
      var o = q.opts.filter(function (x) { return x.v === v; })[0];
      return o ? (si ? o.ssi : o.sen) : '';
    }).filter(Boolean).join(', ');
  }
  function ideaCard(r, n, p, wild) {
    var d = r.idea, ln = B.LENSES[d.lens], steps = B.STEPS[d.k] || B.STEPS.service, li = lang() === 'si' ? 1 : 0;
    return '<article class="dna-idea' + (wild ? ' wild' : '') + '" id="dna-idea-' + n + '" style="--c:' + ln.c + '">' +
      '<div class="ih"><span class="inum">' + n + '</span><div class="itl"><h3>' + esc(L(d)) + '</h3>' +
      '<span class="ilens">' + esc(T('found')) + ': ' + esc(L(ln)) + '</span></div>' +
      '<span class="ipct"><b>' + r.pct + '%</b>' + esc(T('match')) + '</span></div>' +
      '<div class="imeter"><i style="width:' + r.pct + '%"></i></div>' +
      '<p class="idesc">' + esc(li ? d.d_si : d.d_en) + '</p>' +
      '<dl class="ifacts">' +
      fact(T('costT'), money(d.lo, d.hi)) + fact(T('firstT'), L(B.FIRST[d.f])) +
      fact(T('kindT'), L(B.KIND[d.k])) + fact(T('skillsT'), optNames('skills', d.s) || T('noSkill')) +
      fact(T('whereT'), d.pl.indexOf('any') > -1 ? T('anywhere') : optNames('place', d.pl)) + '</dl>' +
      '<p class="isub">' + esc(T('why')) + '</p><ul class="iwhy">' + chips(pickReasons(r, p)) + '</ul>' +
      '<details' + (n === 1 ? ' open' : '') + '><summary>' + esc(T('firstSteps')) + '</summary><ol class="isteps">' +
      steps.map(function (s) { return '<li>' + esc(s[li]) + '</li>'; }).join('') + '</ol></details></article>';
  }

  function renderResult() {
    var res = state.result || (state.result = compute()), p = res.p, l = lang();
    var t1 = B.TYPES[p.code[0]], t2 = B.TYPES[p.code[1]];
    var name = L(t1) + ' × ' + L(t2);
    var top1 = res.top[0] ? L(res.top[0].idea) : '';
    var wa = 'https://wa.me/94707665511?text=' + encodeURIComponent(fmt(T('waText'), { code: p.code.join(''), name: name, idea: top1 }));
    root.innerHTML =
      '<div class="dna-card dna-res">' + langToggle() +
      '<section class="dna-hero">' +
      '<p class="dna-kicker">' + esc(T('dnaKicker')) + '</p>' +
      '<div class="dna-code" aria-label="' + esc(T('codeLabel')) + '">' + p.code.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
      '<h1 class="dna-title">' + t1.icon + ' ' + esc(name) + '</h1>' +
      '<p class="dna-lead">' + esc(fmt(L(B.MOTIVE.head), { name: L(t1) })) + '</p>' +
      '<div class="dna-prof">' +
      '<div><b>' + esc(T('strengths')) + '</b><p>' + esc(l === 'si' ? t1.s_si : t1.s_en) + '</p></div>' +
      '<div><b>' + esc(T('energy')) + '</b><p>' + esc(l === 'si' ? t1.e_si : t1.e_en) + '</p></div>' +
      '<div><b>' + esc(T('blind')) + '</b><p>' + esc(l === 'si' ? t1.b_si : t1.b_en) + '</p></div>' +
      '<div><b>' + esc(T('role')) + '</b><p>' + esc(l === 'si' ? t1.r_si : t1.r_en) + '</p></div>' +
      '</div>' +
      '<ul class="dna-motive"><li>' + esc(L(B.MOTIVE.cap[p.cap])) + '</li><li>' + esc(L(B.MOTIVE.risk[p.risk])) + '</li></ul>' +
      '</section>' +
      '<section><h2 class="dna-h2">' + esc(T('mapTitle')) + '</h2><p class="dna-sub">' + esc(T('mapLead')) + '</p>' +
      '<div class="dna-map-wrap res" id="dna-map"></div></section>' +
      '<section><h2 class="dna-h2">' + esc(T('ideasTitle')) + '</h2><p class="dna-sub">' + esc(T('ideasLead')) + '</p>' +
      '<div class="dna-ideas">' + res.top.map(function (r, k) { return ideaCard(r, k + 1, p, false); }).join('') + '</div>' +
      '<p class="dna-cap">✋ ' + esc(T('capNote')) + '</p></section>' +
      '<section><h2 class="dna-h2">🃏 ' + esc(T('wildTitle')) + '</h2><p class="dna-sub">' + esc(T('wildLead')) + '</p>' +
      '<div class="dna-ideas">' + res.wild.map(function (r, k) { return ideaCard(r, k + 6, p, true); }).join('') + '</div>' +
      '<p class="dna-costnote">' + esc(T('costNote')) + '</p></section>' +
      '<section class="dna-seven"><h2 class="dna-h2">🔥 ' + esc(T('sevenTitle')) + '</h2><ol>' +
      T('seven').map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ol>' +
      '<p class="dna-close">' + esc(L(B.MOTIVE.close)) + '</p></section>' +
      '<section class="dna-next"><h2 class="dna-h2">' + esc(T('nextTitle')) + '</h2><p>' + esc(T('nextLead')) + '</p>' +
      '<div class="dna-ctas"><a class="btn btn--yellow" href="/programs/business-therapy/">' + esc(T('ctaStart')) + '</a>' +
      '<a class="btn btn--ghost" href="/courses/punchi-wyawasayakaya/">' + esc(T('ctaFree')) + '</a>' +
      '<a class="btn btn--ghost dna-wa" href="' + wa + '" target="_blank" rel="noopener">' + esc(T('ctaWa')) + '</a></div></section>' +
      '<section class="dna-deeper"><h2 class="dna-h2">🤖 ' + esc(T('deeper')) + '</h2><p>' + esc(T('deeperLead')) + '</p>' +
      '<button type="button" class="btn btn--ghost" data-act="copy">' + esc(T('copy')) + '</button> <span class="dna-copied" aria-live="polite"></span></section>' +
      '<p class="dna-again"><button type="button" class="dna-back" data-act="restart">↺ ' + esc(T('restart')) + '</button></p>' +
      '</div>';
    document.getElementById('dna-map').appendChild(resultMap(res));
  }

  function render(fresh) {
    if (state.screen === 'intro') renderIntro();
    else if (state.screen === 'q') renderQuestion(fresh);
    else renderResult();
  }

  /* ---------- prompt with results ---------- */
  function promptText() {
    var res = state.result, p = res.p, l = lang(), P = window.BDNA_PROMPT || { en: '', si: '' };
    var list = function (key, vals) { return vals.map(function (v) { return longLbl(key, v); }).join('; '); };
    var head = l === 'si' ? '\n\n---\nමම Gurutharuva Business DNA guide එක කළා. මගේ ඉක්මන් ප්‍රතිඵල පහළින්. මේවා ආරම්භක සාක්ෂි විතරයි; ඔයාගේ ප්‍රශ්න අහන්න.\n'
      : '\n\n---\nI did the Gurutharuva Business DNA guide first. My quick results are below. Treat them as starting evidence only, and still ask your questions.\n';
    var lines = [
      'Holland code: ' + p.code.join('') + ' (' + L(B.TYPES[p.code[0]]) + ' × ' + L(B.TYPES[p.code[1]]) + ')',
      (l === 'si' ? 'කුසලතා: ' : 'Skills: ') + list('skills', p.skills),
      (l === 'si' ? 'මා ළඟ ඇති දේ: ' : 'What I have: ') + list('res', arr(state.ans.have)),
      (l === 'si' ? 'ස්ථානය: ' : 'Place: ') + list('place', p.place),
      (l === 'si' ? 'මගේ කතාව: ' : 'My story: ') + list('story', arr(state.ans.story)),
      (l === 'si' ? 'උනන්දුව: ' : 'Interests: ') + list('interests', p.interests),
      (l === 'si' ? 'මුදල: ' : 'Budget: ') + longLbl('cap', p.cap),
      (l === 'si' ? 'කාලය: ' : 'Time: ') + longLbl('time', p.time),
      (l === 'si' ? 'අවදානම: ' : 'Risk: ') + longLbl('risk', p.risk),
      (l === 'si' ? 'පාරිභෝගිකයෝ: ' : 'Customers: ') + list('cust', p.cust),
      (l === 'si' ? 'ගැලපුණු අදහස්: ' : 'Matched ideas: ') + res.top.concat(res.wild).map(function (r) { return L(r.idea); }).join('; ')
    ];
    return P[l] + head + lines.join('\n');
  }
  function copy(txt, done) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, fallback); } else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(ta);
    }
  }

  /* ---------- events ---------- */
  function goNext() {
    if (state.i < Q.length - 1) { state.i++; render(); }
    else { state.result = compute(); state.screen = 'res'; render(); }
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    var setl = b.getAttribute('data-setl');
    if (setl) { html.setAttribute('data-lang', setl); try { sessionStorage.setItem('gt-lang', setl); } catch (x) {} return; }
    var act = b.getAttribute('data-act');
    if (act === 'start') { state.screen = 'q'; state.i = 0; render(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (act === 'back') { if (state.i > 0) { state.i--; render(); } return; }
    if (act === 'next') { goNext(); return; }
    if (act === 'restart') { state = { screen: 'intro', i: 0, ans: {}, result: null }; render(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (act === 'copy') { copy(promptText(), function () { var s = root.querySelector('.dna-copied'); if (s) s.textContent = T('copied'); }); return; }
    if (b.classList.contains('dna-opt')) {
      var q = Q[state.i], o = q.opts[+b.getAttribute('data-k')];
      if (q.type === 'one') {
        if (state.lock) return;
        state.ans[q.id] = o.v; state.lock = true;
        render([q.id + ':' + o.v]);
        setTimeout(function () { state.lock = false; goNext(); }, 650);
      } else {
        var sel = arr(state.ans[q.id]).slice(), at = sel.indexOf(o.v);
        if (at > -1) sel.splice(at, 1);
        else {
          if (q.none && o.v === q.none) sel = [];
          else if (q.none) sel = sel.filter(function (x) { return x !== q.none; });
          if (sel.length >= q.max) sel.shift();
          sel.push(o.v);
        }
        state.ans[q.id] = sel;
        render(at > -1 ? null : [q.id + ':' + o.v]);
      }
    }
  });

  /* Re-render in the chosen language whenever the site toggle (or ours) changes it */
  new MutationObserver(function () { render(); }).observe(html, { attributes: true, attributeFilter: ['data-lang'] });
  render();
})();
