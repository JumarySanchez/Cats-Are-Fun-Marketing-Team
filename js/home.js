/* Small runtime so this page works as a normal website (no build step needed). */
class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(o){Object.assign(this.state,o);if(this.__update)this.__update()}}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { noteStatus: '', road: { d: 'M0 0', box: '0 0 10 10', style: 'width: 10px; height: 10px', w: 10, h: 10, o1: 0.9, o2: 0.93, o3: 0.96, sx: -999, sy: -999, ex: -999, ey: -999, stA: 'M0 0', stB: 'M0 0', bl: 'M0 0' }, menuOpen: false, marqPaused: false, vidPaused: false, playVid: -1, openWork: -1 };
    this.root = null; this.catA = null; this.catB = null; this.bees = [null, null, null]; this.tulipVid = null;
    this.workDefs = [{"title": "Holiday order email", "meta": "Sample template \u00b7 Email \u00b7 Canva", "desc": "A custom-order email for a small cookie studio: one big photo, three featured sets with prices and one clear button.", "img": "images/work-email.webp", "alt": "Holiday custom-order email for Little Wren Cookie Studio, with a bakery photo, three featured cookie sets and a three-step ordering guide", "hasVid": false}, {"title": "OOTD Denim Edition cover", "meta": "For Golden Led Boutique LLC \u00b7 Social \u00b7 Canva", "desc": "A magazine-style cover with a QR code that sends shoppers to the boutique\u2019s products. Made in Canva in about 30 minutes.", "img": "images/work-ootd.webp", "alt": "OOTD Denim Edition magazine-style cover for Golden Led Boutique, with a model in a denim jacket and a QR code", "hasVid": false}, {"title": "Mom Log Out reel", "meta": "Video \u00b7 Email marketing", "desc": "A 24-second reel that pairs a social video with an email twin, so one idea works in two places.", "img": "images/mom-log-out.jpg", "alt": "Illustrated girl with black and pink hair, with the caption Email your subscribers the drop", "hasVid": true}];
    this.vidDefs = [{"title": "How I made an OOTD magazine cover in Canva", "src": "images/ootd-full.mp4", "poster": "images/ootd-poster.jpg"}, {"title": "Your list is yours: three ways to start email marketing", "src": "images/email-full.mp4", "poster": "images/email-poster.jpg"}, {"title": "Mom Log Out: give your reel an email twin", "src": "images/mom-full.mp4", "poster": "images/mom-log-out.jpg"}];
  }
  renderVals() {
    var self = this, st = this.state;
    var v = this.vidDefs[st.playVid] || this.vidDefs[0], w = this.workDefs[st.openWork] || this.workDefs[0];
    var vals = {
      noteStatus: st.noteStatus,
      road: st.road,
      menuOpenAttr: st.menuOpen ? 'true' : 'false',
      toggleMenu: function () { self.setState({ menuOpen: !self.state.menuOpen }); },
      closeMenu: function () { if (self.state.menuOpen) self.setState({ menuOpen: false }); },
      menuKey: function (ev) { if (ev.key === 'Escape' && self.state.menuOpen) { self.setState({ menuOpen: false }); var b = self.root && self.root.querySelector('.m-folderbtn'); if (b) b.focus(); } },
      marqPaused: st.marqPaused ? 'true' : 'false',
      marqLabel: st.marqPaused ? 'Play the video reel' : 'Pause the video reel',
      marqIcon: st.marqPaused ? 'M8 5 L19 12 L8 19 Z' : 'M7 5 H10 V19 H7 Z M14 5 H17 V19 H14 Z',
      toggleMarq: function () { self.setState({ marqPaused: !self.state.marqPaused }); },
      vidLabel: st.vidPaused ? 'Play the tulip video' : 'Pause the tulip video',
      vidIcon: st.vidPaused ? '\u25B6' : '\u275A\u275A',
      toggleVid: function () { var p = !self.state.vidPaused; if (self.tulipVid) { try { if (p) self.tulipVid.pause(); else self.tulipVid.play(); } catch (e) {} } self.setState({ vidPaused: p }); },
      vid: { open: st.playVid >= 0, title: v.title, src: v.src, poster: v.poster },
      work: { open: st.openWork >= 0, title: w.title, meta: w.meta, desc: w.desc, img: w.img, alt: w.alt, hasVid: !!w.hasVid },
      closeVid: function () { self.setState({ playVid: -1 }); },
      closeWork: function () { self.setState({ openWork: -1 }); },
      stop: function (ev) { ev.stopPropagation(); },
      modalKey: function (ev) { if (ev.key === 'Escape') self.setState({ playVid: -1, openWork: -1 }); },
      setRoot: function (el) { self.root = el; },
      setCatA: function (el) { self.catA = el; },
      setCatB: function (el) { self.catB = el; },
      setTulipVid: function (el) { self.tulipVid = el; },
      sendNote: function (ev) {
        ev.preventDefault();
        var form = ev.target;
        if (self.sendingNote) return;
        self.sendingNote = true;
        var data = {};
        ['name', 'email', 'topic', 'message', 'website'].forEach(function (key) {
          data[key] = form.elements[key] ? form.elements[key].value : '';
        });
        self.setState({ noteStatus: 'Sending your note...' });
        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        })
          .then(function (response) {
            if (!response.ok) throw new Error('Send failed');
            return response.json();
          })
          .then(function (result) {
            if (!result.ok) throw new Error('Send failed');
            form.reset();
            self.setState({ noteStatus: 'Thanks! Your note is on its way. I’ll write back soon.' });
          })
          .catch(function () {
            self.setState({ noteStatus: 'Sorry, your note didn’t send. Please email support@solibee.studio instead.' });
          })
          .then(function () { self.sendingNote = false; });
      }
    };
    [0, 1, 2].forEach(function (i) {
      vals['setBee' + i] = function (el) { self.bees[i] = el; };
      vals['play' + i] = function () { self.setState({ playVid: i, openWork: -1 }); };
      vals['openWork' + i] = function () { self.setState({ openWork: i }); };
    });
    return vals;
  }
  componentDidMount() {
    var self = this;
    this._t = setTimeout(function () { self.initWorld(); }, 0);
  }
  componentWillUnmount() {
    clearTimeout(this._t);
    if (this._cleanup) this._cleanup();
  }
  initWorld() {
    var self = this, root = this.root;
    if (!root) return;
    var samples = [], cmy = [], roles = {}, total = 0, H = 0, lastKey = '';
    var A = { len: 0, x: 0, y: 0, dir: 1, idle: 0, pose: '' }, B = { len: 0, x: 0, y: 0, dir: -1, pose: '' };
    var met = false, metAt = 0, frame = 0, beeP = [{}, {}, {}];
    var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null, calm = !!(mq && mq.matches);
    var se = document.scrollingElement || document.documentElement, wheelT = null, lastSet = -1;

    function measure() {
      var rr = root.getBoundingClientRect();
      var els = root.querySelectorAll('.m-wp'), wps = [];
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        wps.push({ i: +els[i].getAttribute('data-i'), role: els[i].getAttribute('data-role') || '', x: r.left - rr.left, y: r.top - rr.top });
      }
      wps.sort(function (a, b) { return a.i - b.i; });
      if (wps.length < 2) return;
      H = root.offsetHeight;
      var W = rr.width;
      var key = W + 'x' + H + ':' + wps.map(function (p) { return Math.round(p.x) + ',' + Math.round(p.y); }).join(';');
      samples = []; cmy = []; roles = {}; total = 0;
      var d = 'M' + wps[0].x.toFixed(1) + ' ' + wps[0].y.toFixed(1);
      var px = wps[0].x, py = wps[0].y, my = -1e9;
      samples.push({ x: px, y: py, len: 0 }); cmy.push(py); roles[wps[0].role] = 0;
      for (var k = 0; k < wps.length - 1; k++) {
        var p0 = wps[Math.max(0, k - 1)], p1 = wps[k], p2 = wps[k + 1], p3 = wps[Math.min(wps.length - 1, k + 2)];
        var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6, c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
        d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
        for (var s = 1; s <= 30; s++) {
          var t = s / 30, u = 1 - t;
          var x = u * u * u * p1.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * p2.x;
          var y = u * u * u * p1.y + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * p2.y;
          total += Math.hypot(x - px, y - py); px = x; py = y;
          samples.push({ x: x, y: y, len: total });
          my = Math.max(my, y, cmy[cmy.length - 1]); cmy.push(my);
        }
        if (p2.role) roles[p2.role] = total;
      }
      if (key !== lastKey) {
        lastKey = key;
        var ft = root.querySelector('.m-night'), fTop = ft ? ft.offsetTop : H * 0.9, endW = wps[wps.length - 1];
        var o = function (y) { return Math.max(0, Math.min(1, y / H)).toFixed(4); };
        var hw = W < 900 ? 16 : 23, seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        var stA = '', stB = '', bl = '', endLenR = roles.end != null ? roles.end : total;
        var circ = function (x, y, r) { return 'M' + (x - r).toFixed(1) + ' ' + y.toFixed(1) + 'a' + r.toFixed(1) + ' ' + (r * 0.78).toFixed(1) + ' 0 1 0 ' + (2 * r).toFixed(1) + ' 0a' + r.toFixed(1) + ' ' + (r * 0.78).toFixed(1) + ' 0 1 0 ' + (-2 * r).toFixed(1) + ' 0'; };
        var tang = function (L) { var a = at(Math.max(0, L - 2)), b = at(Math.min(total, L + 2)), dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1; return { x: dx / m, y: dy / m }; };
        for (var L = 4; L < endLenR - 4; L += 14 + rnd() * 16) {
          var pc = at(L), tg = tang(L);
          for (var sd = -1; sd <= 1; sd += 2) {
            var nx = -tg.y * sd, ny = tg.x * sd;
            if (rnd() < 0.78) {
              var r = (W < 900 ? 2.6 : 3.4) + rnd() * (W < 900 ? 2.6 : 3.6), off = hw + r * 0.35 + rnd() * 2;
              var c = circ(pc.x + nx * off, pc.y + ny * off, r);
              if (rnd() < 0.55) stA += c; else stB += c;
            }
            if (rnd() < 0.6) {
              var bo = hw + 7 + rnd() * 6, bx = pc.x + nx * bo + tg.x * (rnd() * 8 - 4), by = pc.y + ny * bo + tg.y * (rnd() * 8 - 4), h = 7 + rnd() * 9, lean = (rnd() - 0.5) * 6;
              for (var q = -1; q <= 1; q++) {
                var qx = bx + tg.x * q * 3, qy = by + tg.y * q * 3, tx = qx + nx * h * 0.35 + lean + q * 2, ty = qy - h * (0.8 + 0.2 * Math.abs(ny));
                bl += 'M' + (qx - 1.6).toFixed(1) + ' ' + qy.toFixed(1) + 'Q' + ((qx + tx) / 2).toFixed(1) + ' ' + ((qy + ty) / 2 - 2).toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + 'Q' + ((qx + tx) / 2 + 1).toFixed(1) + ' ' + ((qy + ty) / 2).toFixed(1) + ' ' + (qx + 1.6).toFixed(1) + ' ' + qy.toFixed(1) + 'Z';
              }
            }
          }
        }
        var s0 = at(0), t0 = tang(3);
        for (var k = 0; k < 7; k++) {
          var ang = Math.atan2(-t0.y, -t0.x) + (k - 3) * 0.42, rr = (W < 900 ? 3.4 : 4.6) + rnd() * 2.2, ro = hw + rr * 0.3;
          var cc = circ(s0.x + Math.cos(ang) * ro, s0.y + Math.sin(ang) * ro, rr);
          if (k % 2) stA += cc; else stB += cc;
        }
        self.setState({ road: { d: d, box: '0 0 ' + Math.round(W) + ' ' + Math.round(H), style: 'width: ' + Math.round(W) + 'px; height: ' + Math.round(H) + 'px', w: Math.round(W), h: Math.round(H), o1: o(fTop - 320), o2: o(fTop + 160), o3: o(fTop + 480), stA: stA || 'M0 0', stB: stB || 'M0 0', bl: bl || 'M0 0', sx: wps[0].x.toFixed(1), sy: wps[0].y.toFixed(1), ex: endW.x.toFixed(1), ey: endW.y.toFixed(1) } });
      }
      if (!A.inited) { A.len = 0; B.len = roles.meet || 0; A.inited = true; }
    }
    function at(len) {
      if (!samples.length) return { x: 0, y: 0 };
      len = Math.max(0, Math.min(total, len));
      var lo = 0, hi = samples.length - 1;
      while (lo < hi) { var m = (lo + hi) >> 1; if (samples[m].len < len) lo = m + 1; else hi = m; }
      var b = samples[lo], a = samples[Math.max(0, lo - 1)], span = b.len - a.len || 1, f = (len - a.len) / span;
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
    }
    function lenAtY(y) {
      var lo = 0, hi = cmy.length - 1;
      if (y <= cmy[0]) return 0;
      while (lo < hi) { var m = (lo + hi) >> 1; if (cmy[m] < y) lo = m + 1; else hi = m; }
      return samples[lo].len;
    }
    function place(el, c, pose, dir, bub) {
      if (!el) return;
      el.style.transform = 'translate(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px)';
      if (el.getAttribute('data-pose') !== pose) el.setAttribute('data-pose', pose);
      var fl = el.firstChild; if (fl && fl.getAttribute('data-dir') !== String(dir)) fl.setAttribute('data-dir', String(dir));
      if ((el.getAttribute('data-bub') || '') !== bub) el.setAttribute('data-bub', bub);
    }
    function poseFor(cat, speed, atEnd, extra) {
      if (atEnd) return 'sleep';
      if (speed > 2.4) return 'run';
      if (speed > 0.35) return 'walk';
      return extra;
    }
    var lastNow = 0;
    function tick(now) {
      frame++;
      var dt = lastNow ? Math.max(0.5, Math.min(4, (now - lastNow) / 16.67)) : 1; lastNow = now;
      if (!samples.length) return;
      var vh = window.innerHeight || 800, rr = root.getBoundingClientRect(), scrolled = Math.max(0, -rr.top), maxS = Math.max(1, H - vh), p = Math.min(1, scrolled / maxS);
      // gentle wheel smoothing
      if (wheelT != null) {
        var cur = se.scrollTop;
        if (lastSet >= 0 && Math.abs(cur - lastSet) > 3) { wheelT = null; }
        else {
          var nx = cur + (wheelT - cur) * 0.11;
          if (Math.abs(wheelT - nx) < 0.6) { nx = wheelT; wheelT = null; }
          se.scrollTop = nx; lastSet = se.scrollTop;
        }
      }
      var startY = samples[0].y, endLen = roles.end != null ? roles.end : total, endPt = at(endLen);
      var startScreen = Math.min(startY, vh * 0.62), endScreen = endPt.y - maxS;
      if (H <= vh + 4) { endScreen = endPt.y; }
      var screenY = startScreen + (Math.max(startScreen, endScreen) - startScreen) * p;
      var target = Math.min(endLen, lenAtY(scrolled + screenY));
      var catScreen = A.y - scrolled;
      var off = catScreen < 40 || catScreen > vh - 40, cap = (off ? 30 : 6.5) * dt;
      var diff = target - A.len, step = calm ? diff : Math.max(-cap, Math.min(cap, diff * (off ? 0.18 : 0.06) * dt));
      if (Math.abs(diff) < 0.4) step = diff;
      var prev = at(A.len); A.len += step; var c = at(A.len);
      var dx = c.x - prev.x; if (Math.abs(dx) > 0.25) A.dir = dx > 0 ? 1 : -1;
      var speed = Math.abs(step) / dt;
      var atEnd = A.len >= endLen - 3;
      A.idle = speed < 0.35 ? A.idle + 1 : 0;
      var tulipLen = roles.tulips != null ? roles.tulips : total * 0.6, chase = A.len > tulipLen - 20 && !atEnd;
      var idlePose = A.len < 40 ? 'paw' : (Math.floor(A.idle / 170) % 2 ? 'paw' : 'wiggle');
      if (A.len > tulipLen - 20 && A.len < tulipLen + 900 && A.idle > 0) idlePose = Math.floor(A.idle / 120) % 2 ? 'pounce' : 'wiggle';
      A.pose = poseFor(A, speed, atEnd, idlePose);
      var bubA = atEnd ? 'zzz' : (A.len > tulipLen - 420 && A.len < tulipLen - 20 ? 'excl' : '');
      A.x = c.x; A.y = c.y;
      if (A.pose === 'sleep') A.dir = -1;
      place(self.catA, c, A.pose, A.dir, bubA);
      // second cat
      var meetLen = roles.meet || 0, bub = '';
      if (!met && A.len >= meetLen - 60) { met = true; metAt = frame; }
      if (met && A.len < meetLen - 400) { met = false; }
      var bc, bspeed = 0;
      if (!met) {
        B.len = meetLen; bc = at(B.len); B.dir = -1;
        B.pose = 'wiggle';
        if (A.len > meetLen - 520) bub = 'excl';
      } else {
        var bt = atEnd ? endLen : Math.max(meetLen - 400, A.len - 105);
        var bScreen = B.y - scrolled, boff = bScreen < 40 || bScreen > vh - 40, bcap = boff ? 34 * dt : cap * 1.2;
        var bd = bt - B.len, bstep = calm ? bd : Math.max(-bcap, Math.min(bcap, bd * (boff ? 0.2 : 0.07) * dt));
        if (Math.abs(bd) < 0.4) bstep = bd;
        var bp = at(B.len); B.len += bstep; bc = at(B.len); bspeed = Math.abs(bstep) / dt;
        var bdx = bc.x - bp.x; if (Math.abs(bdx) > 0.25) B.dir = bdx > 0 ? 1 : -1;
        var bEnd = atEnd && B.len >= endLen - 40;
        if (bEnd) { bc = { x: endPt.x - 118, y: endPt.y + 2 }; B.dir = 1; }
        B.pose = poseFor(B, bspeed, bEnd, A.pose === 'pounce' ? 'pounce' : 'wiggle');
        bub = frame - metAt < 150 ? 'heart' : (bEnd ? 'zzz' : '');
      }
      B.x = bc.x; B.y = bc.y;
      place(self.catB, bc, B.pose, B.dir, bub);
      // bees
      var t = (now || 0) / 1000, nightY = 0;
      var foot = root.querySelector('.m-night'); if (foot) nightY = foot.offsetTop + 60;
      for (var i = 0; i < 3; i++) {
        var el = self.bees[i]; if (!el) continue;
        var g;
        if (atEnd) {
          var ang = t * (0.7 + i * 0.18) + i * 2.1, rad = 90 + i * 34;
          g = { x: endPt.x + 30 + Math.cos(ang) * rad, y: endPt.y - 190 + Math.sin(ang) * rad * 0.55 };
        } else if (chase) {
          var bl = Math.min(endLen, A.len + 150 + i * 70), q = at(bl);
          g = { x: q.x + Math.sin(t * 3 + i) * 18, y: q.y - 70 - i * 14 + Math.cos(t * 4 + i * 2) * 12 };
        } else {
          var hq = at(tulipLen + 140 + i * 210);
          g = { x: hq.x + Math.sin(t * 1.3 + i * 2) * 60, y: hq.y - 110 - i * 30 + Math.sin(t * 2.1 + i) * 22 };
        }
        var bpS = beeP[i];
        if (bpS.x == null || calm) { bpS.x = g.x; bpS.y = g.y; }
        var kk = Math.min(1, 0.07 * dt); bpS.x += (g.x - bpS.x) * kk; bpS.y += (g.y - bpS.y) * kk;
        var dirB = g.x < bpS.x - 0.5 ? -1 : 1;
        el.style.transform = 'translate(' + bpS.x.toFixed(1) + 'px,' + bpS.y.toFixed(1) + 'px) scaleX(' + (dirB) + ')';
        var glow = nightY && bpS.y > nightY;
        if (glow !== el.classList.contains('glow')) el.classList.toggle('glow', glow);
      }
    }
    var raf = 0, alive = true;
    function loop(now) { if (!alive) return; tick(now); raf = requestAnimationFrame(loop); }
    function onWheel(e) {
      if (calm || e.ctrlKey || e.defaultPrevented) return;
      var maxScroll = se.scrollHeight - window.innerHeight;
      if (maxScroll < 8) return;
      var tg = e.target;
      if (tg && tg.closest && tg.closest('textarea,select,.m-modal')) return;
      var dy = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (Math.abs(e.deltaX) > Math.abs(dy)) return;
      e.preventDefault();
      if (wheelT == null) wheelT = se.scrollTop;
      wheelT = Math.max(0, Math.min(maxScroll, wheelT + dy * 0.8));
      lastSet = se.scrollTop;
    }
    measure();
    var ro = window.ResizeObserver ? new ResizeObserver(function () { measure(); }) : null;
    if (ro) ro.observe(root);
    var onResize = function () { measure(); };
    window.addEventListener('resize', onResize);
    window.addEventListener('wheel', onWheel, { passive: false });
    var onKey = function (e) { if (e.key === 'Escape' && (self.state.playVid >= 0 || self.state.openWork >= 0 || self.state.menuOpen)) self.setState({ playVid: -1, openWork: -1, menuOpen: false }); };
    window.addEventListener('keydown', onKey);
    var imgs = root.querySelectorAll('img'), onImg = function () { measure(); };
    for (var j = 0; j < imgs.length; j++) imgs[j].addEventListener('load', onImg);
    var onMq = function (e) { calm = e.matches; };
    if (mq && mq.addEventListener) mq.addEventListener('change', onMq);
    var late = setTimeout(measure, 800), late2 = setTimeout(measure, 2500);
    raf = requestAnimationFrame(loop);
    this._cleanup = function () {
      alive = false; cancelAnimationFrame(raf); clearTimeout(late); clearTimeout(late2);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      for (var j = 0; j < imgs.length; j++) imgs[j].removeEventListener('load', onImg);
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onMq);
    };
  }
}


(function(){
  var C=new Component({}),V={},binds=[],texts=[],ifs=[];
  var CASE={viewbox:'viewBox'};
  function get(p){return p.split('.').reduce(function(o,k){return o==null?o:o[k]},V)}
  function fill(t){return t.replace(/\{\{ ([\w.]+) \}\}/g,function(m,p){var v=get(p);return v==null?'':String(v)})}
  var app=document.getElementById('app');
  V=C.renderVals();
  app.innerHTML=document.getElementById('tpl').innerHTML;
  app.querySelectorAll('*').forEach(function(el){
    Array.prototype.slice.call(el.attributes).forEach(function(a){
      if(a.name.indexOf('data-bind-')===0){var n=a.name.slice(10);binds.push([el,CASE[n]||n,a.value]);}
      else if(a.name.indexOf('data-on-')===0){var ev=a.name.slice(8),fn=a.value;el.addEventListener(ev,function(e){var f=V[fn];if(f)f(e)});}
    });
    if(el.hasAttribute('data-if'))ifs.push([el,el.getAttribute('data-if')]);
  });
  var w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){if(n.nodeValue.indexOf('{{')>=0)texts.push([n,n.nodeValue]);}
  function update(){
    V=C.renderVals();
    binds.forEach(function(b){var v=fill(b[2]);if(b[0].getAttribute(b[1])!==v)b[0].setAttribute(b[1],v)});
    texts.forEach(function(t){var v=fill(t[1]);if(t[0].nodeValue!==v)t[0].nodeValue=v});
    ifs.forEach(function(f){var on=!!get(f[1]);f[0].style.display=on?'contents':'none';f[0].querySelectorAll('video').forEach(function(vd){if(!on){try{vd.pause()}catch(e){}}else{try{vd.play()}catch(e){}}})});
  }
  C.__update=function(){if(!C.__q){C.__q=true;requestAnimationFrame(function(){C.__q=false;update()})}};
  update();
  app.querySelectorAll('[data-ref]').forEach(function(el){var f=V[el.getAttribute('data-ref')];if(f)f(el)});
  C.componentDidMount();
})();
