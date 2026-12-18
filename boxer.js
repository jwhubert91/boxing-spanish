/* Animated SVG boxer: poses are joint coordinates, moves are sequences of poses. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  // Orthodox stance facing right. L = lead (left) side, R = rear (right) side.
  const B = {
    head: [108, 50], neck: [104, 68],
    sL: [116, 82], sR: [92, 84], hL: [110, 150], hR: [92, 150],
    eL: [130, 108], fL: [138, 74], eR: [100, 112], fR: [118, 68],
    kL: [126, 192], tL: [134, 238], kR: [84, 194], tR: [64, 238]
  };
  const K = Object.keys(B);
  const UP = ['head', 'neck', 'sL', 'sR', 'hL', 'hR', 'eL', 'eR', 'fL', 'fR'];
  const clone = p => { const o = {}; K.forEach(k => (o[k] = p[k].slice())); return o; };
  const dip = (n, o, dx) => {
    const p = {};
    UP.forEach(k => (p[k] = [B[k][0] + (dx || 0), B[k][1] + n]));
    p.kL = [B.kL[0] + n * 0.45, B.kL[1] + n * 0.25];
    p.kR = [B.kR[0] + n * 0.35, B.kR[1] + n * 0.25];
    return Object.assign(p, o);
  };
  const sh = (dx, o) => { const p = {}; K.forEach(k => (p[k] = [B[k][0] + dx, B[k][1]])); return Object.assign(p, o); };

  const crossBody = { sR: [114, 80], sL: [104, 84], fL: [122, 70], eL: [114, 104], head: [113, 51], neck: [108, 68], hR: [100, 150], kR: [96, 196], tR: [70, 237] };
  const blockP = { fL: [128, 50], fR: [114, 48], eL: [128, 92], eR: [106, 94], head: [106, 54] };
  const pivotP = { tR: [86, 230], kR: [98, 190], sR: [98, 82], hR: [98, 150], fR: [122, 68] };
  const back = { p: {}, d: 230, e: 'io' };

  const MOVES = {
    idle: [],
    bend: [{ p: dip(13), d: 280, e: 'io' }, { p: dip(13), d: 380 }, { p: {}, d: 280, e: 'io' }],
    jab: [{ p: { fL: [186, 76], eL: [154, 80], sL: [123, 80], head: [111, 50] }, d: 105, hit: 'fL' }, { p: {}, d: 200, e: 'io' }],
    cross: [{ p: Object.assign({}, crossBody, { fR: [188, 74], eR: [152, 78] }), d: 135, hit: 'fR' }, back],
    lhook: [
      { p: { sL: [121, 82], eL: [138, 98], fL: [142, 78] }, d: 80 },
      { p: { eL: [144, 78], fL: [186, 72], sL: [112, 82], sR: [98, 84], head: [106, 50], hL: [106, 150] }, d: 115, hit: 'fL', arc: 1 },
      back
    ],
    rhook: [
      { p: { eR: [108, 100], fR: [122, 72] }, d: 80 },
      { p: Object.assign({}, crossBody, { eR: [148, 78], fR: [188, 72] }), d: 125, hit: 'fR', arc: 1 },
      back
    ],
    lupper: [
      { p: dip(10, { fL: [132, 114], eL: [122, 124] }), d: 120 },
      { p: { fL: [152, 54], eL: [138, 92], sL: [120, 78], head: [109, 47] }, d: 110, hit: 'fL' },
      back
    ],
    rupper: [
      { p: dip(10, { fR: [118, 116], eR: [100, 124] }), d: 120 },
      { p: Object.assign({}, crossBody, { fR: [156, 52], eR: [138, 90] }), d: 120, hit: 'fR' },
      back
    ],
    bjab: [{ p: dip(16, { fL: [186, 118], eL: [154, 112] }), d: 140, hit: 'fL' }, back],
    bhook: [
      { p: dip(14, { eL: [134, 124], fL: [140, 106] }), d: 110 },
      { p: dip(14, { eL: [146, 120], fL: [186, 116], sL: [112, 96], head: [106, 64] }), d: 115, hit: 'fL', arc: 1 },
      back
    ],
    over: [
      { p: { eR: [108, 76], fR: [122, 48], sR: [98, 82] }, d: 100 },
      { p: Object.assign({}, crossBody, { eR: [150, 62], fR: [186, 80], head: [116, 56] }), d: 130, hit: 'fR', arc: 1 },
      back
    ],
    block: [{ p: blockP, d: 120 }, { p: blockP, d: 280 }, { p: {}, d: 200, e: 'io' }],
    parry: [{ p: { fR: [140, 82], eR: [114, 102] }, d: 95 }, { p: {}, d: 190, e: 'io' }],
    slip: [
      { p: { head: [124, 60], neck: [115, 75], sL: [125, 90], sR: [101, 87], fL: [146, 84], fR: [130, 78], eL: [135, 115], eR: [107, 115], kL: [130, 194] }, d: 130 },
      { p: {}, d: 230, e: 'io' }
    ],
    roll: [{ p: dip(22, {}, 9), d: 160 }, { p: dip(24, {}, -5), d: 150, e: 'io' }, { p: {}, d: 210, e: 'io' }],
    fwd: [{ p: { tL: [150, 238], kL: [139, 193] }, d: 130 }, { p: sh(16), d: 130 }, { p: sh(16), d: 110 }, { p: {}, d: 300, e: 'io' }],
    back: [{ p: { tR: [48, 238], kR: [72, 195] }, d: 130 }, { p: sh(-16), d: 130 }, { p: sh(-16), d: 110 }, { p: {}, d: 300, e: 'io' }],
    pivot: [{ p: pivotP, d: 190, e: 'io' }, { p: pivotP, d: 160 }, { p: {}, d: 250, e: 'io' }]
  };

  const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

  class Boxer {
    constructor(el, opt) {
      opt = opt || {};
      this.el = el;
      this.pose = clone(B);
      this.q = Promise.resolve();
      this.pending = 0;
      el.innerHTML =
        `<svg class="bx" viewBox="0 0 260 256" aria-hidden="true">
          <line class="floor" x1="6" y1="247" x2="254" y2="247"/>
          ${opt.bag === false ? '' : `<g class="bag"><line x1="216" y1="0" x2="216" y2="34"/><rect x="198" y="34" width="36" height="122" rx="13"/><rect class="band" x="198" y="56" width="36" height="7"/></g>`}
          <ellipse class="shadow" cx="100" cy="248" rx="54" ry="5"/>
          <g class="fig">
            <polyline class="limb rear" data-p="legR"/><line class="foot rear" data-p="footR"/>
            <polyline class="limb rear" data-p="armR"/><circle class="glove rear" data-p="gR" r="10.5"/>
            <polygon class="torso" data-p="torso"/><line class="trunks" data-p="trunks"/>
            <line class="limb" data-p="nk"/><circle class="head" data-p="hd" r="14"/><line class="band" data-p="hb"/>
            <polyline class="limb" data-p="legL"/><line class="foot" data-p="footL"/>
            <polyline class="limb" data-p="armL"/><circle class="glove" data-p="gL" r="10.5"/>
          </g>
          <g class="fx"></g>
        </svg>`;
      this.svg = el.firstElementChild;
      this.n = {};
      this.svg.querySelectorAll('[data-p]').forEach(x => (this.n[x.dataset.p] = x));
      this.fxl = this.svg.querySelector('.fx');
      this.bag = this.svg.querySelector('.bag');
      this.shadow = this.svg.querySelector('.shadow');
      this.draw();
    }

    draw() {
      const p = this.pose, n = this.n;
      const line = (e, a, b) => { e.setAttribute('x1', a[0]); e.setAttribute('y1', a[1]); e.setAttribute('x2', b[0]); e.setAttribute('y2', b[1]); };
      const dot = (e, a) => { e.setAttribute('cx', a[0]); e.setAttribute('cy', a[1]); };
      n.legR.setAttribute('points', pts([p.hR, p.kR, p.tR]));
      n.legL.setAttribute('points', pts([p.hL, p.kL, p.tL]));
      line(n.footR, p.tR, [p.tR[0] + 13, p.tR[1] + 2]);
      line(n.footL, p.tL, [p.tL[0] + 14, p.tL[1] + 2]);
      n.armR.setAttribute('points', pts([p.sR, p.eR, p.fR]));
      n.armL.setAttribute('points', pts([p.sL, p.eL, p.fL]));
      dot(n.gR, p.fR); dot(n.gL, p.fL);
      n.torso.setAttribute('points', pts([p.sR, p.sL, p.hL, p.hR]));
      line(n.trunks, [p.hR[0], p.hR[1] + 3], [p.hL[0], p.hL[1] + 3]);
      line(n.nk, p.neck, [(p.sL[0] + p.sR[0]) / 2, (p.sL[1] + p.sR[1]) / 2]);
      dot(n.hd, p.head);
      line(n.hb, [p.head[0] - 12, p.head[1] - 7], [p.head[0] + 12, p.head[1] - 7]);
      this.shadow.setAttribute('cx', (p.tL[0] + p.tR[0]) / 2 + 4);
    }

    play(id) {
      const frames = MOVES[id];
      if (!frames || !frames.length || this.pending > 7) return this.q;
      this.pending++;
      this.q = this.q.then(() => this.run(frames)).then(() => { this.pending--; });
      return this.q;
    }

    async run(frames) {
      for (const f of frames) {
        const from = f.hit ? this.pose[f.hit].slice() : null;
        await this.tween(Object.assign(clone(B), f.p), f.d, f.e);
        if (f.hit) this.hit(this.pose[f.hit], from, f.arc);
      }
    }

    tween(to, d, e) {
      return new Promise(res => {
        const from = clone(this.pose), t0 = performance.now();
        const tick = now => {
          if (!this.el.isConnected) return res();
          const t = Math.min(1, (now - t0) / d);
          const k = e === 'io' ? (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) : 1 - Math.pow(1 - t, 3);
          for (const key of K) {
            this.pose[key][0] = from[key][0] + (to[key][0] - from[key][0]) * k;
            this.pose[key][1] = from[key][1] + (to[key][1] - from[key][1]) * k;
          }
          this.draw();
          t < 1 ? requestAnimationFrame(tick) : res();
        };
        requestAnimationFrame(tick);
      });
    }

    hit(at, from, arc) {
      const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const a in attrs) e.setAttribute(a, attrs[a]); this.fxl.appendChild(e); setTimeout(() => e.remove(), 420); return e; };
      const cx = at[0] + 11, cy = at[1];
      const star = [];
      for (let i = 0; i < 16; i++) { const r = i % 2 ? 7 : 17, a = (i / 16) * Math.PI * 2; star.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
      mk('polygon', { class: 'burst', points: pts(star) });
      if (arc) mk('path', { class: 'trail', d: `M${from[0]},${from[1]} Q${(from[0] + at[0]) / 2},${Math.min(from[1], at[1]) - 26} ${at[0]},${at[1]}` });
      else mk('path', { class: 'trail', d: `M${from[0]},${from[1]} L${at[0]},${at[1]}` });
      if (this.bag && at[0] > 178) {
        this.bag.classList.remove('swing'); void this.bag.getBoundingClientRect(); this.bag.classList.add('swing');
      }
      if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) { try { navigator.vibrate(8); } catch (e) { /* not allowed yet */ } }
    }
  }

  window.Boxer = Boxer;
})();
