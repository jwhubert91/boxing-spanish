(function () {
  'use strict';
  const { TERMS, PAD, UNITS } = window.DATA;
  const Boxer = window.Boxer;

  const LESSONS = [];
  UNITS.forEach((u, ui) => u.lessons.forEach(l => { l.unit = u; l.ui = ui; l.i = LESSONS.length; LESSONS.push(l); }));
  const BY = {};
  LESSONS.forEach(l => (BY[l.id] = l));

  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app'), tabs = $('#tabs');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[(Math.random() * a.length) | 0];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const DAY = 864e5;
  const VERSION = 3; // shown in settings so a stale cached copy is easy to spot
  const IV = [0, 1, 3, 7, 16, 35]; // days until a word returns, by box

  const I = {
    spk: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>'
  };

  /* ---------- saved state ---------- */
  const KEY = 'boxeo.v1';
  const fresh = () => ({ done: {}, cur: null, exam: null, srs: {}, set: { voice: true, pace: 1 }, view: 'home' });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } };

  /* ---------- speech ---------- */
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const canSpeak = () => !!synth && S.set.voice;
  const sp = { voice: null, last: '', keep: null, timer: 0, unlocked: false, warned: false, on: null };
  // novelty and low-quality system voices that some phones list under Spanish
  const BAD = /Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox/i;
  function pickVoice() {
    if (!synth) return;
    const es = (synth.getVoices() || []).filter(v => /^es/i.test(v.lang));
    const score = v => (/es[-_]MX/i.test(v.lang) ? 8 : /es[-_](US|419)/i.test(v.lang) ? 6 : /es[-_]ES/i.test(v.lang) ? 4 : 2) + (BAD.test(v.name) ? -10 : 0) + (/Paulina|Google|M[oó]nica|Sabina|Juan|Jorge/i.test(v.name) ? 1 : 0);
    sp.voice = es.sort((x, y) => score(y) - score(x))[0] || null;
  }
  if (synth) { pickVoice(); if ('onvoiceschanged' in synth) synth.onvoiceschanged = pickVoice; }
  const status = t => { sp.last = t; if (sp.on) sp.on(); };

  // iPhone and iPad mute browser speech whenever the silent switch is on, because a page's sound
  // counts as "ambient". Asking for a playback audio session, and holding it open with a silent
  // clip started from the tap, makes speech behave like music or video, which the switch does not mute.
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const hush = { el: null, state: IOS ? 'idle' : 'not needed' };
  function playbackSession() {
    if (!IOS) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iOS */ }
    try {
      if (!hush.el) {
        const rate = 8000, secs = 8, n = rate * secs, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
        const str = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
        str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); str(36, 'data'); v.setUint32(40, n, true);
        new Uint8Array(buf, 44).fill(128); // 8-bit silence
        const a = new Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
        a.setAttribute('playsinline', ''); a.preload = 'auto';
        hush.el = a;
      }
      hush.el.currentTime = 0;
      const pr = hush.el.play();
      hush.state = 'playing';
      if (pr && pr.catch) pr.catch(e => { hush.state = 'blocked — ' + e.name; if (sp.on) sp.on(); });
    } catch (e) { hush.state = 'failed — ' + e.message; }
  }
  const voiceInfo = () => {
    if (!synth) return `v${VERSION} · This browser cannot speak.`;
    const n = (synth.getVoices() || []).filter(v => /^es/i.test(v.lang)).length;
    return `v${VERSION} · ${sp.voice ? `${sp.voice.name} (${sp.voice.lang})` : 'no Spanish voice, using the device default'} · ${n} Spanish voices · session: ${navigator.audioSession ? navigator.audioSession.type : 'n/a'} · silent clip: ${hush.state} · last: ${sp.last || 'nothing yet'}`;
  };
  // Phones only allow speech after a tap, so nothing is spoken before the first one.
  ['click', 'touchend', 'keydown'].forEach(ev => window.addEventListener(ev, () => { sp.unlocked = true; }, true));
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.className = 'on';
    clearTimeout(toast.t); toast.t = setTimeout(() => (t.className = ''), 6000);
  }
  function say(text, el) {
    if (!canSpeak() || !sp.unlocked) return;
    const clean = String(text).replace(/<[^>]+>|[«»…]/g, '').trim();
    if (!clean) return;
    if (!el) el = [...document.querySelectorAll('[data-say]')].find(x => x.dataset.say === text) || null;
    clearTimeout(sp.timer);
    playbackSession(); // must happen inside the tap, before speaking
    const go = plain => {
      try {
        if (!sp.voice) pickVoice();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = sp.voice ? sp.voice.lang : 'es-MX';
        if (sp.voice && !plain) u.voice = sp.voice;
        u.rate = 0.9;
        let started = false;
        const off = () => { if (el) el.classList.remove('speaking'); };
        u.onstart = () => { started = true; status('speaking'); if (el && el.isConnected) el.classList.add('speaking'); };
        u.onend = () => { started = true; off(); if (sp.keep === u) status('played'); };
        u.onerror = e => { started = true; off(); if (sp.keep === u && e.error !== 'interrupted' && e.error !== 'canceled') status('error — ' + (e.error || 'unknown')); };
        sp.keep = u; // Safari drops an utterance that gets garbage-collected mid-speech
        if (synth.paused) synth.resume();
        synth.speak(u);
        setTimeout(() => {
          if (sp.keep !== u || started) return;
          // Some listed voices are silent on iOS, and its queue can stall: clear it and try once more with the language alone.
          if (!plain) { synth.cancel(); sp.timer = setTimeout(() => go(true), 90); return; }
          status('no response from the speech engine');
          if (!sp.warned) { sp.warned = true; toast('No sound? Check the volume, then open the gear icon and tap Probar.'); }
        }, 2500);
      } catch (e) { status('error — ' + e.message); }
    };
    // Calling cancel() and speak() back to back silently drops the new utterance on Safari and Android Chrome.
    if (synth.speaking || synth.pending) { synth.cancel(); sp.timer = setTimeout(() => go(), 90); } else go();
  }

  /* ---------- helpers ---------- */
  const lessonTerms = l => {
    const out = new Set();
    l.steps.forEach(s => {
      if (s.term) [].concat(s.term).forEach(x => out.add(x));
      if (s.t === 'tq') out.add(s.id);
      if (s.t === 'match') s.ids.forEach(x => out.add(x));
    });
    return [...out];
  };
  const unlocked = l => l.i === 0 || !!S.done[LESSONS[l.i - 1].id];
  const dueTerms = () => Object.keys(S.srs).filter(k => TERMS[k] && S.srs[k].d <= Date.now());
  const termCard = id => {
    const t = TERMS[id];
    return `<button class="term" data-act="say" data-say="${esc(t.es)}"><span class="spk">${I.spk}</span><span class="es">${t.es}</span>${t.pr ? `<span class="pr">${t.pr}</span>` : ''}<span class="en">${t.en}</span>${t.note ? `<span class="note">${t.note}</span>` : ''}</button>`;
  };
  function mountBoxer(el, anim, opt) {
    const b = new Boxer(el, opt);
    const list = [].concat(anim || []).filter(a => a !== 'idle');
    const go = () => list.forEach(a => b.play(a));
    if (list.length) { setTimeout(go, 500); el.onclick = go; }
    return b;
  }

  /* ---------- router ---------- */
  let view = 'home', doneInfo = null;
  function show(v) {
    stopSombra();
    view = v;
    S.view = v === 'done' ? 'home' : v;
    save();
    render();
  }
  function render() {
    document.body.dataset.view = view;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === view));
    ({ home: vHome, lesson: vLesson, done: vDone, review: vReview, sombra: vSombra, glos: vGlos })[view]();
    window.scrollTo(0, 0);
  }

  /* ---------- home ---------- */
  function vHome() {
    const nDone = LESSONS.filter(l => S.done[l.id]).length;
    const next = LESSONS.find(l => !S.done[l.id]);
    const c = S.cur;
    let cta;
    if (c) {
      const title = c.id === 'review' ? 'Repaso' : c.id === 'exam' ? 'Examen final' : BY[c.id].es;
      cta = `<p class="kicker">In progress · step ${Math.min(c.pos + 1, c.q.length)} of ${c.q.length}</p><h2>${title}</h2><button class="btn" data-act="resume">Continuar</button>`;
    } else if (next) {
      cta = `<p class="kicker">Lección ${next.i + 1} de ${LESSONS.length}</p><h2>${next.es}</h2><p class="sub">${next.en}</p><button class="btn" data-act="start" data-id="${next.id}">${nDone ? 'Siguiente' : 'Empezar'}</button>`;
    } else if (!(S.exam && S.exam.passed)) {
      cta = `<p class="kicker">Todas las lecciones</p><h2>Examen final</h2><p class="sub">${S.exam ? `Best so far: ${S.exam.best}%` : 'Thirty questions, untimed'}</p><button class="btn" data-act="exam">${S.exam ? 'Repetir' : 'Empezar'}</button>`;
    } else {
      cta = `<p class="kicker">Curso completo</p><h2>¡Campeón!</h2><p class="sub">Keep it sharp with Repaso and Sombra.</p><button class="btn" data-act="tab" data-v="review">Repaso</button>`;
    }
    app.innerHTML = `<div class="view home">
      <header class="top"><div class="brand"><b>Boxeo</b><span>boxing fundamentals · en español</span></div><button class="icon" data-act="settings" aria-label="Settings">${I.gear}</button></header>
      <section class="hero"><div class="ringbox" id="heroBx" aria-label="Tap to throw a punch"></div><div class="heroTxt">${cta}</div></section>
      <div class="overall"><div class="prog"><i style="width:${(nDone / LESSONS.length) * 100}%"></i></div><span>${nDone}/${LESSONS.length} lecciones</span></div>
      ${UNITS.map((u, ui) => `<section class="unit"><h3><em>${String(ui + 1).padStart(2, '0')}</em>${u.es}<small>${u.en}</small></h3>
        ${u.lessons.map(l => {
          const d = S.done[l.id], open = unlocked(l), cur = next && next.id === l.id;
          return `<button class="lesson ${d ? 'isdone' : ''} ${cur ? 'iscur' : ''}" ${open ? `data-act="start" data-id="${l.id}"` : 'disabled'}>
            <span class="badge">${d ? I.check : open ? I.play : I.lock}</span>
            <span class="lt"><b>${l.es}</b><small>${l.en}</small></span>
            ${d ? `<span class="acc">${d.acc}%</span>` : ''}</button>`;
        }).join('')}</section>`).join('')}
      <section class="unit"><h3><em>${String(UNITS.length + 1).padStart(2, '0')}</em>El examen<small>Final exam</small></h3>
        <button class="lesson ${S.exam && S.exam.passed ? 'isdone' : ''} ${!next && !(S.exam && S.exam.passed) ? 'iscur' : ''}" ${next ? 'disabled' : 'data-act="exam"'}>
          <span class="badge">${S.exam && S.exam.passed ? I.check : next ? I.lock : I.star}</span>
          <span class="lt"><b>Examen final</b><small>${next ? `Unlocks after all ${LESSONS.length} lessons` : '30 questions · untimed · 80% to pass'}</small></span>
          ${S.exam ? `<span class="acc">${S.exam.best}%</span>` : ''}</button></section>
      <p class="foot">Progress is saved on this device after every step.</p>
    </div>`;
    const hb = new Boxer($('#heroBx'));
    $('#heroBx').onclick = () => hb.play(pick(['jab', 'cross', 'lhook', 'rupper', 'slip', 'bjab']));
    setTimeout(() => { hb.play('jab'); hb.play('cross'); }, 600);
  }

  /* ---------- lesson runner ---------- */
  function startLesson(id) {
    if (S.cur && S.cur.id === id) return show('lesson');
    S.cur = { id, q: BY[id].steps.map((_, i) => i), pos: 0, g: 0, miss: 0, re: {} };
    show('lesson');
  }
  function startReview() {
    let ids = dueTerms();
    if (!ids.length) ids = Object.keys(S.srs).filter(k => TERMS[k]);
    if (!ids.length) return;
    ids = shuffle(ids).slice(0, 12);
    const dirs = ['es2en', 'en2es', 'listen'];
    S.cur = { id: 'review', q: ids.map((id, i) => ({ t: 'tq', id, dir: dirs[i % 3] })), pos: 0, g: 0, miss: 0, re: {} };
    show('lesson');
  }
  const WATCH = [['jab', 'El jab'], ['cross', 'El recto'], ['lhook', 'El gancho'], ['lupper', 'El upper'], ['over', 'El volado'], ['bjab', 'El jab al cuerpo'], ['block', 'El bloqueo'], ['parry', 'El desvío'], ['slip', 'El esquive'], ['roll', 'La cintura']];
  function startExam() {
    if (LESSONS.some(l => !S.done[l.id])) return;
    if (S.cur && S.cur.id === 'exam') return show('lesson');
    const q = [], dirs = ['es2en', 'en2es', 'listen'];
    for (let u = 1; u <= 7; u++) shuffle(Object.keys(TERMS).filter(k => TERMS[k].u === u)).slice(0, 2).forEach(id => q.push({ t: 'tq', id, dir: dirs[q.length % 3] }));
    shuffle(WATCH).slice(0, 4).forEach(w => q.push({ t: 'mcq', q: 'Watch. ¿Qué es?', anim: w[0], o: [w[1]].concat(shuffle(WATCH.filter(x => x !== w)).slice(0, 3).map(x => x[1])), a: 0, x: '' }));
    const combos = [], lines = [], seen = new Set();
    LESSONS.forEach(l => l.steps.forEach(s => {
      if (s.t === 'combo' && s.seq.length >= 3 && !seen.has(s.call)) { seen.add(s.call); combos.push({ t: 'combo', call: s.call, seq: s.seq, x: s.x, pad: l.pad }); }
      if (s.t === 'mcq' && !s.anim && s.q.includes('«')) lines.push({ t: 'mcq', q: s.q, o: s.o, a: s.a, x: s.x });
    }));
    q.push(...shuffle(combos).slice(0, 8), ...shuffle(lines).slice(0, 4));
    const intro = { t: 'teach', h: 'El examen final', b: `${q.length} questions drawn from the whole course: vocabulary, listening, naming what you see, coach calls, and corner talk. It is untimed. Each question is asked once, with no second try. <b>80%</b> passes, and you can retake it whenever you like — the questions change every time.` };
    S.cur = { id: 'exam', q: [intro].concat(shuffle(q)), pos: 0, g: 0, miss: 0, re: {}, missed: [] };
    show('lesson');
  }
  let peek = null; // index of an earlier step being looked at again, or null when at the current step
  const stepAt = i => { const c = S.cur, it = c.q[i]; return typeof it === 'number' ? BY[c.id].steps[it] : it; };
  const curStep = () => stepAt(S.cur.pos);

  function vLesson() {
    const c = S.cur;
    peek = null;
    if (!c || (c.id !== 'review' && c.id !== 'exam' && !BY[c.id])) { S.cur = null; return show('home'); }
    if (c.graded) { // closed after answering but before tapping Continuar
      c.pos++; c.graded = false;
      if (c.pos >= c.q.length) return finish();
      save();
    }
    app.innerHTML = `<div class="view lessonv">
      <header class="lbar"><button class="icon" data-act="back" id="bk" aria-label="Previous step">${I.back}</button><div class="prog"><i id="pg"></i></div><button class="icon" data-act="quit" aria-label="Close lesson">${I.x}</button></header>
      <main id="stage"></main><footer id="foot"></footer><div id="sheet"></div></div>`;
    step();
  }

  function step(dir) {
    const c = S.cur, i = peek == null ? c.pos : peek, s = stepAt(i), stage = $('#stage');
    $('#pg').style.width = (c.pos / c.q.length) * 100 + '%';
    $('#bk').disabled = i === 0;
    const sh = $('#sheet'); sh.className = ''; sh.innerHTML = '';
    $('#foot').innerHTML = '';
    stage.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'step s-' + s.t + (dir < 0 ? ' rev' : '');
    stage.appendChild(el);
    if (peek == null) ({ teach: sTeach, mcq: sMcq, tq: sTq, match: sMatch, combo: sCombo })[s.t](el, s);
    else sPeek(el, s);
    stage.scrollTop = 0;
  }

  function next() {
    const c = S.cur;
    if (!c) return;
    if (peek != null) { // walking forward again through steps already seen
      peek++;
      if (peek < c.pos) return step();
      peek = null;
      if (!c.graded) return step();
    }
    c.pos++; c.graded = false;
    if (c.pos >= c.q.length) return finish();
    save();
    step();
  }

  function back() {
    const c = S.cur;
    if (!c) return;
    const i = peek == null ? c.pos : peek;
    if (i <= 0) return;
    peek = i - 1;
    step(-1);
  }

  // An earlier step shown again, read-only: nothing here is graded.
  function sPeek(el, s) {
    const bar = '<p class="peekbar">Repasando · looking back</p>';
    $('#foot').innerHTML = '<button class="btn" data-act="next">Continuar</button>';
    if (s.t === 'teach') { sTeach(el, s); el.insertAdjacentHTML('afterbegin', bar); return; }
    let h = bar;
    if (s.t === 'tq') h += termCard(s.id);
    else if (s.t === 'match') h += s.ids.map(termCard).join('');
    else if (s.t === 'mcq') h += `${s.anim ? '<div class="ringbox" id="bx"></div><p class="hint">Tap the boxer to replay</p>' : ''}<h2 class="q">${s.q}</h2><div class="opts"><div class="opt ok">${s.o[s.a]}</div></div>${s.x ? `<div class="body after">${s.x}</div>` : ''}`;
    else h += `<p class="kicker">El entrenador dice · The coach calls</p><button class="call" data-act="say" data-say="${esc(s.call)}">«${s.call}»<span class="spk">${I.spk}</span></button>
      <div class="ringbox sm" id="bx"></div><p class="hint">Tap the boxer to replay</p><div class="slots">${s.seq.map(m => `<i class="on">${PAD[m].n || PAD[m].es}</i>`).join('')}</div>
      <p class="sub center">${s.x || s.seq.map(k => PAD[k].en).join(' → ')}</p>`;
    el.innerHTML = h;
    if (s.t === 'combo') mountBoxer($('#bx', el), s.seq);
    else if (s.anim) mountBoxer($('#bx', el), s.anim);
  }

  const YES = ['¡Eso!', '¡Bien!', '¡Exacto!', '¡Así se hace!', '¡Buen golpe!'];
  const NO = ['Casi.', 'Todavía no.', 'Por poco.'];
  function grade(ok, x) {
    const c = S.cur, item = c.q[c.pos], key = JSON.stringify(item), s = curStep();
    c.g++;
    const exam = c.id === 'exam';
    if (!ok) {
      c.miss++;
      if (exam) {
        const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
        c.missed.push(s.t === 'tq' ? `${TERMS[s.id].es} — ${TERMS[s.id].en}` : s.t === 'combo' ? `«${s.call}»` : plain(s.anim ? s.o[s.a] : `${s.q} → ${s.o[s.a]}`));
      } else if ((c.re[key] || 0) < 2) { c.re[key] = (c.re[key] || 0) + 1; c.q.push(item); }
    }
    if (c.id === 'review' && s.t === 'tq') {
      const r = S.srs[s.id] || { b: 0 };
      r.b = ok ? Math.min(5, r.b + 1) : 1;
      r.d = Date.now() + IV[r.b] * DAY;
      S.srs[s.id] = r;
    }
    c.graded = true;
    save();
    const sh = $('#sheet');
    sh.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><div class="fbh"><b>${pick(ok ? YES : NO)}</b>${ok || exam ? '' : '<span>This one comes back at the end. No rush.</span>'}</div>${x ? `<p>${x}</p>` : ''}<button class="btn" data-act="next">Continuar</button></div>`;
    requestAnimationFrame(() => (sh.className = 'up'));
  }

  function finish() {
    const c = S.cur;
    const acc = c.g ? Math.round(((c.g - c.miss) / c.g) * 100) : 100;
    let nw = 0;
    if (c.id === 'exam') {
      const pass = acc >= 80, prev = S.exam;
      S.exam = { best: Math.max(acc, prev ? prev.best : 0), passed: pass || !!(prev && prev.passed), t: Date.now() };
      doneInfo = { id: 'exam', acc, pass, right: c.g - c.miss, n: c.g, missed: c.missed };
      S.cur = null;
      return show('done');
    }
    if (c.id !== 'review') {
      lessonTerms(BY[c.id]).forEach(id => { if (!S.srs[id]) { S.srs[id] = { b: 1, d: Date.now() + DAY }; nw++; } });
      const prev = S.done[c.id];
      S.done[c.id] = { acc: Math.max(acc, prev ? prev.acc : 0), t: Date.now() };
    }
    doneInfo = { id: c.id, acc, nw, n: c.g };
    S.cur = null;
    show('done');
  }

  /* ---------- step types ---------- */
  function sTeach(el, s) {
    const terms = s.term ? [].concat(s.term) : [];
    el.innerHTML = `${s.anim ? `<div class="ringbox" id="bx"></div>${s.anim === 'idle' ? '' : '<p class="hint">Tap the boxer to replay</p>'}` : ''}
      <h2>${s.h}</h2><div class="body">${s.b}</div>${terms.map(termCard).join('')}`;
    if (s.anim) mountBoxer($('#bx', el), s.anim);
    if (terms.length) say(TERMS[terms[0]].es);
    $('#foot').innerHTML = '<button class="btn" data-act="next">Continuar</button>';
  }

  function sMcq(el, s) {
    const opts = shuffle(s.o.map((t, i) => ({ t, ok: i === s.a })));
    const quoted = !s.head && s.q.match(/«([^»]+)»/);
    el.innerHTML = `${s.anim ? '<div class="ringbox" id="bx"></div><p class="hint">Tap the boxer to replay</p>' : ''}${s.head || ''}
      ${s.q ? `<h2 class="q">${s.q}</h2>` : ''}
      ${quoted ? `<button class="mini" data-act="say" data-say="${esc(quoted[1])}">${I.spk} Escuchar</button>` : ''}
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${o.t}</button>`).join('')}</div>`;
    if (s.anim) mountBoxer($('#bx', el), s.anim);
    if (s.say) say(s.say); else if (quoted) say(quoted[1]);
    const box = $('.opts', el);
    box.onclick = e => {
      const b = e.target.closest('.opt');
      if (!b || box.dataset.done) return;
      box.dataset.done = 1;
      const o = opts[b.dataset.i];
      b.classList.add(o.ok ? 'ok' : 'no');
      if (!o.ok) box.children[opts.findIndex(x => x.ok)].classList.add('ok');
      grade(o.ok, s.x);
    };
  }

  function sTq(el, s) {
    const t = TERMS[s.id];
    let dir = s.dir;
    if (dir === 'listen' && !canSpeak()) dir = 'es2en';
    const f = dir === 'en2es' ? 'es' : 'en';
    const others = Object.keys(TERMS).filter(k => k !== s.id);
    const pool = shuffle(others.filter(k => TERMS[k].u === t.u)).concat(shuffle(others.filter(k => TERMS[k].u !== t.u)));
    const seen = new Set([t[f]]), ds = [];
    for (const k of pool) { const v = TERMS[k][f]; if (!seen.has(v)) { seen.add(v); ds.push(v); } if (ds.length === 3) break; }
    const spec = { o: [t[f], ...ds], a: 0, q: '', x: `<b>${t.es}</b> — ${t.en}${t.note ? `<br>${t.note}` : ''}` };
    if (dir === 'es2en') {
      spec.head = `<p class="kicker">¿Qué significa? · What does it mean?</p><button class="bigterm" data-act="say" data-say="${esc(t.es)}">${t.es}<span class="spk">${I.spk}</span></button>`;
      spec.say = t.es;
    } else if (dir === 'en2es') {
      spec.head = `<p class="kicker">¿Cómo se dice? · How do you say it?</p><div class="bigterm en">${t.en}</div>`;
    } else {
      spec.head = `<p class="kicker">Escucha · Listen</p><button class="listen" data-act="say" data-say="${esc(t.es)}" aria-label="Play again">${I.spk}</button><button class="mini" data-act="reveal" data-txt="${esc(t.es)}">Show the text</button>`;
      spec.say = t.es;
    }
    sMcq(el, spec);
  }

  function sMatch(el, s) {
    const L = shuffle(s.ids), R = shuffle(s.ids);
    el.innerHTML = `<p class="kicker">Empareja · Match the pairs</p><div class="pairs">
      <div class="col">${L.map(id => `<button class="mt" data-s="l" data-id="${id}">${TERMS[id].es}</button>`).join('')}</div>
      <div class="col">${R.map(id => `<button class="mt" data-s="r" data-id="${id}">${TERMS[id].en}</button>`).join('')}</div></div>`;
    let sel = null, left = s.ids.length;
    el.onclick = e => {
      const b = e.target.closest('.mt');
      if (!b || b.disabled) return;
      if (b.dataset.s === 'l') say(TERMS[b.dataset.id].es);
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      const pair = [sel, b];
      sel = null;
      if (pair[0].dataset.id === pair[1].dataset.id) {
        pair.forEach(x => { x.classList.remove('sel'); x.classList.add('paired'); x.disabled = true; });
        if (!--left) grade(true, '');
      } else {
        pair.forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 420); });
      }
    };
  }

  function sCombo(el, s) {
    const L = BY[S.cur.id];
    const pad = s.pad || (L && L.pad) || ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper'];
    el.innerHTML = `<p class="kicker">El entrenador dice · The coach calls</p>
      <button class="call" data-act="say" data-say="${esc(s.call)}">«${s.call}»<span class="spk">${I.spk}</span></button>
      <div class="ringbox sm" id="bx"></div>
      <div class="slots">${s.seq.map(() => '<i></i>').join('')}</div>
      <div class="pad">${pad.map(m => `<button data-m="${m}">${PAD[m].n ? `<b>${PAD[m].n}</b>` : ''}<span>${PAD[m].es}</span></button>`).join('')}</div>`;
    const bx = new Boxer($('#bx', el));
    say(s.call);
    let i = 0, miss = 0, here = 0;
    const slots = el.querySelectorAll('.slots i'), padEl = $('.pad', el);
    padEl.onclick = e => {
      const b = e.target.closest('button');
      if (!b || i >= s.seq.length) return;
      const m = b.dataset.m;
      bx.play(m);
      if (m === s.seq[i]) {
        slots[i].textContent = PAD[m].n || PAD[m].es;
        slots[i].classList.add('on');
        padEl.querySelectorAll('.nudge').forEach(x => x.classList.remove('nudge'));
        i++; here = 0;
        if (i === s.seq.length) setTimeout(() => { if (el.isConnected) grade(!miss, s.x || s.seq.map(k => PAD[k].en).join(' → ')); }, 500);
      } else {
        miss++; here++;
        const sl = $('.slots', el);
        sl.classList.add('shake'); setTimeout(() => sl.classList.remove('shake'), 420);
        if (here >= 2) { const hint = padEl.querySelector(`[data-m="${s.seq[i]}"]`); if (hint) hint.classList.add('nudge'); }
      }
    };
  }

  /* ---------- lesson complete ---------- */
  const confetti = () => {
    const colors = ['#e5392c', '#f2b632', '#f4ead8'];
    return Array.from({ length: 30 }, (_, i) => `<i style="--x:${(Math.random() * 100).toFixed(1)}%;--r:${(Math.random() * 720 - 360) | 0}deg;--d:${(Math.random() * 0.5).toFixed(2)}s;--t:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--c:${colors[i % 3]}"></i>`).join('');
  };
  function vExamDone(d) {
    app.innerHTML = `<div class="view donev">${d.pass ? `<div class="confetti">${confetti()}</div>` : ''}
      <div class="ringbox" id="bx"></div>
      <h1>${d.pass ? '¡Aprobado!' : 'Todavía no'}</h1>
      <p class="sub">${d.pass ? 'Final exam passed' : 'Final exam · 80% passes. Retake it whenever you like; the questions change.'}</p>
      <div class="stats"><div><b>${d.acc}%</b><span>resultado</span></div><div><b>${d.right}/${d.n}</b><span>correctas</span></div></div>
      ${d.missed.length ? `<div class="missed"><p class="kicker">Para repasar · worth another look</p><ul>${d.missed.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
      <button class="btn ${d.pass ? 'ghost' : ''}" data-act="exam">Repetir el examen</button>
      <button class="btn ${d.pass ? '' : 'ghost'}" data-act="tab" data-v="home">Inicio</button></div>`;
    mountBoxer($('#bx'), d.pass ? ['jab', 'cross', 'lhook', 'roll', 'lhook', 'cross'] : ['block']);
    say(d.pass ? '¡Aprobado!' : 'Otra vez');
  }
  function vDone() {
    const d = doneInfo;
    if (!d) return show('home');
    if (d.id === 'exam') return vExamDone(d);
    const rev = d.id === 'review';
    const next = LESSONS.find(l => !S.done[l.id]);
    app.innerHTML = `<div class="view donev"><div class="confetti">${confetti()}</div>
      <div class="ringbox" id="bx"></div>
      <h1>${rev ? '¡Repasado!' : '¡Campana!'}</h1>
      <p class="sub">${rev ? 'Review complete' : `${BY[d.id].es} · lesson complete`}</p>
      <div class="stats"><div><b>${d.acc}%</b><span>precisión</span></div><div><b>${rev ? d.n : d.nw}</b><span>${rev ? 'respuestas' : 'palabras nuevas'}</span></div></div>
      ${next ? `<button class="btn" data-act="start" data-id="${next.id}">Siguiente: ${next.es}</button>` : ''}
      <button class="btn ghost" data-act="tab" data-v="home">Inicio</button></div>`;
    mountBoxer($('#bx'), ['jab', 'cross', 'lhook', 'cross']);
    say(rev ? '¡Muy bien!' : '¡Campana!');
  }

  /* ---------- review ---------- */
  function vReview() {
    const all = Object.keys(S.srs).filter(k => TERMS[k]);
    const due = dueTerms().length;
    const fresh = all.filter(k => S.srs[k].b <= 1).length, solid = all.filter(k => S.srs[k].b >= 4).length;
    const mid = all.length - fresh - solid;
    const pct = n => (all.length ? (n / all.length) * 100 : 0);
    app.innerHTML = `<div class="view reviewv">
      <header class="top"><div class="brand"><b>Repaso</b><span>review · words return just before you’d forget them</span></div></header>
      ${all.length ? `<div class="bigstat"><b>${due}</b><span>${due === 1 ? 'word is' : 'words are'} due today</span></div>
        <button class="btn" data-act="review">${due ? 'Repasar ahora' : 'Práctica libre'}</button>
        <p class="sub center">${due ? 'Up to twelve at a time. Untimed.' : 'Nothing is due. You can still practise a random dozen.'}</p>
        <div class="boxes"><div class="stack"><i class="b1" style="width:${pct(fresh)}%"></i><i class="b2" style="width:${pct(mid)}%"></i><i class="b3" style="width:${pct(solid)}%"></i></div>
        <ul><li><i class="b1"></i>${fresh} nuevas <small>new</small></li><li><i class="b2"></i>${mid} en camino <small>settling</small></li><li><i class="b3"></i>${solid} dominadas <small>solid</small></li></ul></div>`
        : `<div class="empty"><p>Nothing to review yet.</p><p class="sub">Finish your first lesson and its words will show up here tomorrow.</p><button class="btn" data-act="tab" data-v="home">Ir al camino</button></div>`}
    </div>`;
  }

  /* ---------- shadowboxing ---------- */
  let sb = null;
  const PACE = [8500, 6000, 4000];
  const comboPool = () => {
    const seen = new Set(), out = [];
    LESSONS.forEach(l => { if (S.done[l.id]) l.steps.forEach(s => { if (s.t === 'combo' && s.seq.length > 1 && !seen.has(s.call)) { seen.add(s.call); out.push(s); } }); });
    return out;
  };
  const clock = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
  function vSombra() {
    const pool = comboPool();
    app.innerHTML = `<div class="view sombrav">
      <header class="top"><div class="brand"><b>Sombra</b><span>shadowboxing · the coach calls, you throw</span></div></header>
      ${pool.length ? `<div class="clock" id="clk">3:00</div>
        <div class="ringbox big" id="bx"></div>
        <div class="callout" id="co">Stand up. Guardia.</div><div class="callen" id="ce">${pool.length} calls unlocked from your lessons</div>
        <div class="seg" id="pace">${['Lento', 'Medio', 'Rápido'].map((p, i) => `<button data-act="pace" data-i="${i}" class="${(S.set.pace || 0) === i ? 'on' : ''}">${p}</button>`).join('')}</div>
        <button class="btn" data-act="sombra" id="sbBtn">Suena la campana</button>`
        : `<div class="empty"><p>No calls yet.</p><p class="sub">Finish «El jab» and the coach will start calling combinations here for you to throw for real.</p><button class="btn" data-act="tab" data-v="home">Ir al camino</button></div>`}
    </div>`;
    if (pool.length) sbBoxer = new Boxer($('#bx'));
  }
  let sbBoxer = null;
  function startSombra() {
    const pool = comboPool();
    if (!pool.length) return;
    sb = { left: 180, pool, last: null };
    $('#sbBtn').textContent = 'Parar'; $('#sbBtn').classList.add('ghost');
    say('¡Campana!');
    sb.iv = setInterval(() => {
      sb.left--;
      const c = $('#clk'); if (c) c.textContent = clock(Math.max(0, sb.left));
      if (sb.left <= 0) { stopSombra(); say('¡Tiempo!'); const co = $('#co'); if (co) { co.textContent = '¡Tiempo!'; $('#ce').textContent = 'Round over. Un minuto de descanso.'; } }
    }, 1000);
    sb.to = setTimeout(callNext, 1500);
  }
  function callNext() {
    if (!sb) return;
    let c; do { c = pick(sb.pool); } while (sb.pool.length > 1 && c === sb.last);
    sb.last = c;
    const co = $('#co');
    co.textContent = '«' + c.call + '»';
    co.classList.remove('pop'); void co.offsetWidth; co.classList.add('pop');
    $('#ce').textContent = c.seq.map(k => PAD[k].en).join(' → ');
    say(c.call);
    sb.an = setTimeout(() => c.seq.forEach(m => sbBoxer.play(m)), 900);
    sb.to = setTimeout(callNext, PACE[S.set.pace || 0] + c.seq.length * 350);
  }
  function stopSombra() {
    if (!sb) return;
    clearInterval(sb.iv); clearTimeout(sb.to); clearTimeout(sb.an);
    sb = null;
    if (synth) synth.cancel();
    const b = $('#sbBtn'); if (b) { b.textContent = 'Suena la campana'; b.classList.remove('ghost'); }
    const c = $('#clk'); if (c) c.textContent = '3:00';
  }

  /* ---------- glossary ---------- */
  function vGlos() {
    app.innerHTML = `<div class="view glosv">
      <header class="top"><div class="brand"><b>Glosario</b><span>every word in the course · tap to hear it</span></div></header>
      <input id="gq" type="search" placeholder="Buscar · search" autocomplete="off" autocapitalize="off" aria-label="Search the glossary"><div id="gl"></div></div>`;
    const draw = () => {
      const q = norm($('#gq').value.trim());
      $('#gl').innerHTML = UNITS.map((u, i) => {
        const ids = Object.keys(TERMS).filter(k => TERMS[k].u === i + 1 && (!q || norm(TERMS[k].es + ' ' + TERMS[k].en).includes(q)));
        return ids.length ? `<h3>${u.es}<small>${u.en}</small></h3>` + ids.map(termCard).join('') : '';
      }).join('') || '<p class="sub center">Nada. No matches.</p>';
    };
    $('#gq').oninput = draw;
    draw();
  }

  /* ---------- settings ---------- */
  function settings() {
    const o = document.createElement('div');
    o.className = 'overlay';
    o.innerHTML = `<div class="modal" role="dialog" aria-label="Settings"><h2>Ajustes</h2>
      <label class="row"><span>Spanish voice<small>Reads words and coach calls aloud</small></span><input type="checkbox" id="vz" ${S.set.voice ? 'checked' : ''}></label>
      <div class="row"><span>Voice check<small id="vinfo"></small><small>If Probar is silent, send me this line.</small></span><button class="mini" id="vtest">${I.spk} Probar</button></div>
      <div class="row"><span>Install<small>iPhone: Share → Add to Home Screen. Android: menu → Install app. Works offline afterwards.</small></span></div>
      <button class="btn ghost danger" id="rst">Reset all progress</button>
      <button class="btn" id="cls">Listo</button></div>`;
    document.body.appendChild(o);
    const close = () => { sp.on = null; o.remove(); };
    sp.on = () => { const v = $('#vinfo', o); if (v) v.textContent = voiceInfo(); };
    sp.on();
    $('#vtest', o).onclick = e => { pickVoice(); sp.on(); if (!S.set.voice) return toast('The Spanish voice is switched off above.'); say('Hola, campeón. Manos arriba.', e.currentTarget); };
    o.onclick = e => { if (e.target === o) close(); };
    $('#cls', o).onclick = close;
    $('#vz', o).onchange = e => { S.set.voice = e.target.checked; save(); if (S.set.voice) say('Hola'); };
    $('#rst', o).onclick = () => {
      if (!confirm('Erase all lesson progress and review history on this device?')) return;
      const set = S.set; S = fresh(); S.set = set; save(); close(); show('home');
    };
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'say') say(b.dataset.say, b);
    else if (a === 'next') next();
    else if (a === 'back') back();
    else if (a === 'exam') startExam();
    else if (a === 'start') startLesson(b.dataset.id);
    else if (a === 'resume') show('lesson');
    else if (a === 'quit') show('home');
    else if (a === 'tab') show(b.dataset.v);
    else if (a === 'review') startReview();
    else if (a === 'settings') settings();
    else if (a === 'reveal') { b.textContent = b.dataset.txt; b.classList.add('shown'); }
    else if (a === 'sombra') (sb ? stopSombra() : startSombra());
    else if (a === 'pace') { S.set.pace = +b.dataset.i; save(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); stopSombra(); } });
  window.addEventListener('pagehide', save);

  /* ---------- boot ---------- */
  view = S.view || 'home';
  if (view === 'lesson' && !S.cur) view = 'home';
  if (!{ home: 1, lesson: 1, review: 1, sombra: 1, glos: 1 }[view]) view = 'home';
  render();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    // When a new version takes over, reload once so the page is not running old code against new files.
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !window.__reloaded) { window.__reloaded = true; location.reload(); } });
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
