/* Nexora Creative Studio: page logic (cats, laser pointer, folders, form helper and more). */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    // cat eye centres and radii, in the logo's 2000px coordinates
    this.eyeDefs = [
      { cx: 1717, cy: 779.5, rx: 45, ry: 52.5 },
      { cx: 1880, cy: 759, rx: 45, ry: 52.5 },
      { cx: 1646.5, cy: 1206, rx: 47, ry: 52.5 },
      { cx: 1808.5, cy: 1185.5, rx: 47, ry: 52.5 }
    ];
    this.state = { look: this.eyeDefs.map(function () { return { ox: -12, oy: 6 }; }), picked: null, pops: 0, msg: 'Hmm, interesting choice.', shown: 24, typing: false, fading: false, spoken: '' };
    // the critic's rotating replies
    this.lines = [
      'Hmm, interesting choice.',
      'Oh, I like where this is going.',
      'Now we’re talking!',
      'Well, well, well...',
      'You’ve got good taste.',
      'Plot twist! I wasn’t expecting that.',
      'Curious choice. Tell me more.',
      'Okay, you’ve got my attention.',
      'A bold move. I respect it.',
      'The plot thickens...'
    ];
    this.lastLine = 0;
    this.timer = 0;
    this.catTimer = 0;
    this.state.cats = 'out';   // out | hide | peek
    this.state.tab = 'gems';
    this.state.work = -1;
    this.workDefs = [{"kind": "email", "title": "Email templates", "who": "For [CLIENT OR INDUSTRY]", "tags": "Email · Canva", "color": "#ff5c9e"}, {"kind": "brand", "title": "Brand kit", "who": "For [CLIENT OR INDUSTRY]", "tags": "Branding · Figma", "color": "#1462e3"}, {"kind": "social", "title": "Social media set", "who": "For [CLIENT OR INDUSTRY]", "tags": "Social · Canva", "color": "#ffb000"}];
    // cat animations (looping), sized so every cat is the same scale
    this.sprite = {
      run: { src: 'images/cat-run.webp', w: 144 }, wiggle: { src: 'images/cat-wiggle.webp', w: 108 }, pawswipe: { src: 'images/cat-paw-swipe.webp', w: 98 },
      swipeloop: { src: 'images/cat-swipe-loop.webp', w: 134 }, swipeseq: { src: 'images/cat-swipe-sequence.webp', w: 121 }, pounce: { src: 'images/cat-pounce.webp', w: 120 }, walk: { src: 'images/cat-walk.webp', w: 120 }, stretch: { src: 'images/cat-stretch.webp', w: 120 }, ritual: { src: 'images/cat-bedtime.webp', w: 172 }, sleepEnd: { src: 'images/cat-asleep.webp', w: 172 }
    , sleep: { src: 'images/cat-sleeping.webp', w: 130 } };
    // layered cats (body, wagging tail/arm, eyes that follow the cursor)
    this.rigs = {"peek": {"w": 624, "h": 430, "body": "images/cat-peek-body.webp", "parts": [{"src": "images/cat-peek-tail.webp", "ox": 23.08, "oy": 73.72, "anim": "nx-wagA 2.6s ease-in-out infinite"}], "eyes": [{"cx": 47.85, "cy": 73.63, "w": 17.79, "h": 25.58, "pd": 55.72, "pdx": 0.38, "pdy": -0.03}, {"cx": 70.05, "cy": 68.53, "w": 17.15, "h": 25.35, "pd": 57.64, "pdx": 0.37, "pdy": -0.05}]}, "climb": {"w": 443, "h": 624, "body": "images/cat-climb-body.webp", "parts": [{"src": "images/cat-climb-tail.webp", "ox": 35.44, "oy": 64.74, "anim": "nx-wagB 1.1s ease-in-out infinite"}], "eyes": [{"cx": 54.95, "cy": 25.98, "w": 15.58, "h": 11.22, "pd": 58.89, "pdx": 0.32, "pdy": -0.24}, {"cx": 71.43, "cy": 19.22, "w": 13.77, "h": 10.1, "pd": 59.25, "pdx": 0.3, "pdy": -0.27}]}, "sleep": {"w": 624, "h": 435, "body": "images/cat-sleeping.webp", "parts": [], "eyes": []}, "hang": {"w": 442, "h": 624, "body": "images/cat-hang-body.webp", "parts": [{"src": "images/cat-hang-tail.webp", "ox": 45.7, "oy": 73.08, "anim": "nx-wagB 1.6s ease-in-out infinite"}], "eyes": [{"cx": 37.97, "cy": 57.36, "w": 19.46, "h": 14.1, "pd": 57.19, "pdx": 0.34, "pdy": 0.08}, {"cx": 58.93, "cy": 60.38, "w": 19.23, "h": 13.62, "pd": 57.67, "pdx": 0.3, "pdy": 0.09}]}, "lounge": {"w": 624, "h": 426, "body": "images/cat-lounge-body.webp", "parts": [{"src": "images/cat-lounge-tail.webp", "ox": 19.23, "oy": 41.55, "anim": "nx-wagC 2.2s ease-in-out infinite"}], "eyes": [{"cx": 74.64, "cy": 39.22, "w": 11.7, "h": 17.14, "pd": 56.31, "pdx": 0.33, "pdy": -0.15}, {"cx": 88.54, "cy": 33.95, "w": 10.9, "h": 16.9, "pd": 57.7, "pdx": 0.34, "pdy": -0.2}]}, "wave": {"w": 500, "h": 624, "body": "images/cat-wave-body.webp", "parts": [{"src": "images/cat-wave-tail.webp", "ox": 28.8, "oy": 74.84, "anim": "nx-wagA 1.4s ease-in-out infinite"}, {"src": "images/cat-wave-arm.webp", "ox": 76.8, "oy": 43.91, "anim": "nx-armwave .9s ease-in-out infinite"}], "eyes": [{"cx": 50.3, "cy": 29.04, "w": 15.8, "h": 12.98, "pd": 57.06, "pdx": 0.32, "pdy": -0.23}, {"cx": 68.12, "cy": 22.75, "w": 14.4, "h": 12.34, "pd": 59.41, "pdx": 0.28, "pdy": -0.21}]}};
    this.state.catLook = {};
    this.state.shoo = {};   // cats you clicked away (they come back next time the section scrolls in)
    this.lzShooed = [false, false];
    this.onCatEyes = this.onCatEyes.bind(this);
    // section scenes: each plays when its section scrolls into view
    this.state.scenes = { about: 'off', work: 'off', watch: 'off', footer: 'off' };
    this.sceneTimers = {};
    // laser pointer on the corkboard
    this.lzCatDefs = [
      { src: 'images/laser-cat-1.webp', w: 170, ratio: 437 / 522, lag: 0.065, eyes: [{ l: 38.31, t: 46.22, w: 17.24, h: 24.03 }, { l: 69.54, t: 41.53, w: 17.24, h: 24.03 }] },
      { src: 'images/laser-cat-2.webp', w: 150, ratio: 446 / 430, lag: 0.05, eyes: [{ l: 27.79, t: 43.61, w: 21.86, h: 23.54 }, { l: 65.47, t: 39.01, w: 21.86, h: 23.54 }] }
    ];
    this.state.lz = { held: false, elapsed: 0, angle: 0, pin: { x: 0, y: 0 }, dot: { x: 0, y: 0 }, cats: [{ x: -120, mode: 'gone', dir: 1 }, { x: 2000, mode: 'gone', dir: -1 }], on: [false, false] };
    this.lzLen = 116; this.lzRaf = 0; this.lzT0 = 0; this.lzNext = 0; this.lzDart = { x: 0, y: 0 }; this.lzHand = { x: 0, t: 0 };
    this.lzTick = this.lzTick.bind(this);
    this.lzRelease = this.lzRelease.bind(this);
    this.lzMove = this.lzMove.bind(this);
    // scroll companion: the cats leave the logo and pop up from a new edge in each section
    this.state.heroAway = false; this.state.compPose = 'right'; this.state.compIn = false;
    this.state.compLook = [0, 1, 2, 3].map(function () { return { ox: 0, oy: 0 }; });
    this.compPoseFor = { about: 'right', watch: 'top', help: 'bottom', contact: 'left' };
    this.compTimer = 0; this.compBusy = false;
    this.onCatScroll = this.onCatScroll.bind(this);
    this.state.marqPaused = false;
    this.state.topic = ''; this.state.note = ''; this.state.noteAuto = true;
    this.state.slideKey = 0; this.state.progKey = 0; this.state.carPaused = false;
    this.carTimer = 0;
    this.state.noteStatus = 'I’ll only use your details to reply to you.';
    // video library: topics and planned episodes
    this.tabDefs = [
      { id: 'gems', label: 'Canva hidden gems' },
      { id: 'now', label: 'What’s working now' },
      { id: 'apps', label: 'Affordable apps & AI' }
    ];
    this.topicLook = {
      gems: { name: 'Canva hidden gems', bg: '#ff5c9e', ink: '#0b0b0b' },
      now: { name: 'What’s working now', bg: '#f7b52a', ink: '#0b0b0b' },
      apps: { name: 'Affordable apps & AI', bg: '#fefeec', ink: '#17359e' }
    };
    this.episodeDefs = [
      { topic: 'gems', short: 'Fonts', title: 'Hidden gems in Canva fonts' },
      { topic: 'gems', short: 'OOTD Canva', title: 'OOTD Canva Reel', src: 'videos/ootd-canva-reel.mp4' },
      { topic: 'gems', short: 'Email template', title: 'Design an email template in Canva' },
      { topic: 'now', short: 'Inbox Era', title: 'Inbox Era Expressions', src: 'videos/inbox-era-expressions.mp4' },
      { topic: 'now', short: 'Button up top', title: 'Link your button right away' },
      { topic: 'now', short: 'Midcentury', title: 'Email Marketing: Midcentury', src: 'videos/email-marketing-midcentury.mp4' },
      { topic: 'now', short: 'Safe forms', title: 'Collecting documents? Use a trusted form like Jotform, not a DIY AI upload page' },
      { topic: 'apps', short: 'Budget apps', title: 'Affordable marketing apps that are worth it' },
      { topic: 'apps', short: 'AI animation', title: 'Using AI for animations' },
      { topic: 'apps', short: 'AI organizing', title: 'Using AI to get organized' }
    ];
    // what the studio offers
    this.optionDefs = [
      { id: 'canva', label: 'Canva templates & designs', desc: 'Templates built for your business that you can reuse', note: 'Hi! I\u2019d love help with Canva templates and designs for my business. Here\u2019s what I have in mind: ' },
      { id: 'email', label: 'Email marketing', desc: 'Email templates, subject lines and layouts that get opened', note: 'Hi! I\u2019m interested in email marketing: templates, subject lines and layouts. Here\u2019s where I\u2019m at: ' },
      { id: 'ai', label: 'AI for your business', desc: 'Prompt engineering that gives your work some structure', note: 'Hi! I\u2019d like to learn how to use AI for my business. Here\u2019s what I\u2019m hoping to organize: ' },
      { id: 'brand', label: 'Branding from your logo', desc: 'Turn the logo you have into a full look', note: 'Hi! I have a logo and I\u2019d love a full brand look built from it. A bit about my business: ' },
      { id: 'logo', label: 'Logo design', desc: 'A new logo, made in Canva or Figma', note: 'Hi! I\u2019m looking for a new logo. A bit about my business: ' },
      { id: 'prompts', label: 'Free AI prompt list', desc: 'Copy-ready prompts with examples. Free, really.', note: 'Hi! I\u2019d love a copy of your free AI prompt list. My business is: ' }
    ];
    this.box = null;
    this.frame = 0;
    this.onMove = this.onMove.bind(this);
  }
  componentDidMount() {
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointermove', this.lzMove);
    window.addEventListener('pointerdown', this.lzMove);
    window.addEventListener('pointermove', this.onCatEyes);
    window.addEventListener('pointerup', this.lzRelease);
    window.addEventListener('pointercancel', this.lzRelease);
    window.addEventListener('blur', this.lzRelease);
    window.addEventListener('scroll', this.onCatScroll, true);
    setTimeout(this.onCatScroll, 300);
  }
  carCalm() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  carRestart() {
    var self = this;
    clearInterval(this.carTimer);
    if (this.carCalm()) return;
    this.carTimer = setInterval(function () { if (!self.state.carPaused) self.carStep(1, true); }, 6000);
  }
  carGo(id, auto) {
    this.setState({ tab: id, slideKey: this.state.slideKey + 1, progKey: this.state.progKey + 1 });
    if (!auto) this.carRestart();
  }
  carStep(d, auto) {
    var ids = this.tabDefs.map(function (t) { return t.id; });
    var i = ids.indexOf(this.state.tab);
    this.carGo(ids[(i + d + ids.length) % ids.length], auto);
  }
  onCatEyes(e) {
    var x = e.clientX, y = e.clientY, self = this;
    if (this.eyeFrame) return;
    this.eyeFrame = requestAnimationFrame(function () {
      self.eyeFrame = 0;
      var els = document.querySelectorAll('[data-cat]'), next = {}, changed = false, old = self.state.catLook || {};
      Array.prototype.forEach.call(els, function (el) {
        var name = el.getAttribute('data-cat'), rig = self.rigs[el.getAttribute('data-rig')], r = el.getBoundingClientRect();
        if (!rig || !r.width || !rig.eyes.length) return;
        var ex = 0, ey = 0; rig.eyes.forEach(function (q) { ex += q.cx; ey += q.cy; });
        ex = r.left + ex / rig.eyes.length / 100 * r.width; ey = r.top + ey / rig.eyes.length / 100 * r.height;
        var dx = x - ex, dy = y - ey, dist = Math.hypot(dx, dy) || 1, k = Math.min(1, dist / 160);
        var v = { x: dx / dist * k, y: dy / dist * k }, o = old[name];
        next[name] = v;
        if (!o || Math.abs(o.x - v.x) > 0.03 || Math.abs(o.y - v.y) > 0.03) changed = true;
      });
      if (changed) self.setState({ catLook: next });
    });
  }
  // style values for one layered cat. look: {x, y} in -1..1 (null = its drawn gaze); o.blink, o.still
  rigVals(name, look, o) {
    var rig = this.rigs[name]; o = o || {};
    return {
      body: rig.body,
      parts: rig.parts.map(function (q) {
        return { src: q.src, style: 'position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; transform-origin: ' + q.ox + '% ' + q.oy + '%; ' + (o.still ? '' : 'animation: ' + q.anim) };
      }),
      eyes: rig.eyes.map(function (q, i) {
        var ew = q.w / 100 * rig.w, eh = q.h / 100 * rig.h, pp = q.pd / 100 * ew;
        var mx = ((ew - pp) / 2 / ew - 0.03) * 100, my = ((eh - pp) / 2 / eh - 0.03) * 100;
        var lx = look ? look.x : Math.max(-1, Math.min(1, q.pdx * 2)), ly = look ? look.y : Math.max(-1, Math.min(1, q.pdy * 2));
        return {
          style: 'position: absolute; left: ' + (q.cx - q.w / 2).toFixed(2) + '%; top: ' + (q.cy - q.h / 2).toFixed(2) + '%; width: ' + q.w + '%; height: ' + q.h + '%; border-radius: 50%; background: #fff; overflow: hidden; ' + (o.blink ? 'animation: nx-blink 5.2s ease-in-out infinite; animation-delay: ' + (i * 0.03) + 's' : ''),
          pupil: 'position: absolute; left: ' + (50 + lx * mx).toFixed(2) + '%; top: ' + (50 + ly * my).toFixed(2) + '%; width: ' + q.pd + '%; height: ' + (pp / eh * 100).toFixed(2) + '%; border-radius: 50%; background: #0b0b0b; transform: translate(-50%, -50%); transition: left .12s ease-out, top .12s ease-out'
        };
      })
    };
  }
  onCatScroll() {
    var vh = window.innerHeight, self = this;
    var about = document.getElementById('about');
    var away = !!about && about.getBoundingClientRect().top < vh * 0.5;
    if (away !== this.state.heroAway) this.setState({ heroAway: away });
    var els = document.querySelectorAll('.nx-scene'), next = Object.assign({}, this.state.scenes), changed = false;
    Array.prototype.forEach.call(els, function (el) {
      var id = el.getAttribute('data-scene'), r = el.getBoundingClientRect();
      var inView = r.top < vh * 0.8 && r.bottom > vh * 0.15;
      if (inView && next[id] === 'off') {
        next[id] = 'enter'; changed = true;
        clearTimeout(self.sceneTimers[id]);
        self.sceneTimers[id] = setTimeout(function () {
          var sc = Object.assign({}, self.state.scenes);
          if (sc[id] !== 'enter') return;
          if (id === 'watch') {
            // circle around a couple of times before curling up
            self.ritualPlays = (self.ritualPlays || 0) + 1;   // restart the one-shot animation each visit
            sc[id] = 'turn'; self.setState({ scenes: sc });
            self.sceneTimers[id] = setTimeout(function () { var s2 = Object.assign({}, self.state.scenes); if (s2[id] === 'turn') { s2[id] = 'act'; self.setState({ scenes: s2 }); } }, 2000);
          } else { sc[id] = 'act'; self.setState({ scenes: sc }); }
        }, id === 'about' ? 700 : id === 'watch' ? 3700 : 1500);
      } else if (!inView && next[id] !== 'off') {
        next[id] = 'off'; changed = true; clearTimeout(self.sceneTimers[id]);
        var gone = { about: ['about'], work: ['folder'], watch: ['watch'], footer: ['footer'] }[id] || [];
        if (gone.some(function (n) { return self.state.shoo[n]; })) { var sh = Object.assign({}, self.state.shoo); gone.forEach(function (n) { delete sh[n]; }); self.setState({ shoo: sh }); }
      }
    });
    if (changed) this.setState({ scenes: next });
  }

  switchComp() {
    var self = this, pose = this.wantPose;
    clearTimeout(this.compTimer);
    if (this.state.compIn) {
      // slide out of the old edge first, then come in at the new one
      this.setState({ compIn: false });
      this.compTimer = setTimeout(function () { self.enterComp(); }, 420);
    } else {
      this.compTimer = setTimeout(function () { self.enterComp(); }, pose === 'none' ? 0 : 250);
    }
  }
  enterComp() {
    var pose = this.wantPose;
    if (pose === 'none') return;
    this.setState({ compPose: pose, compIn: false });
    var self = this;
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (self.wantPose === pose) self.setState({ compIn: true }); }); });
  }
  compBoop() {
    var self = this, pose = this.state.compPose;
    if (!this.state.compIn) return;
    clearTimeout(this.compTimer);
    this.setState({ compIn: false });
    this.compTimer = setTimeout(function () { if (self.wantPose === pose) self.setState({ compIn: true }); }, 1900);
  }
  lzPinPos() {
    var el = this.lzPinEl || document.querySelector('.lz-sway');
    if (!el) return { x: window.innerWidth / 2, y: 100 };
    var r = el.getBoundingClientRect();
    return { x: r.left + 9, y: r.top };
  }
  lzStart() {
    this.lzShooed = [false, false];
    if (this.state.lz.held) return;
    var pin = this.lzPinPos(), W = window.innerWidth, floor = window.innerHeight - 108;
    this.lzT0 = performance.now(); this.lzNext = 0;
    var lz = Object.assign({}, this.state.lz, { held: true, touch: !!this.lzTouch, elapsed: 0, pin: pin, dot: { x: pin.x, y: floor },
      cats: [{ x: pin.x - 60, y: 1, mode: 'gone', dir: 1 }, { x: pin.x + 60, y: 1, mode: 'gone', dir: -1 }] });
    this.setState({ lz: lz });
    if (!this.lzRaf) this.lzRaf = requestAnimationFrame(this.lzTick);
  }
  lzRelease(force) {
    if (!this.state.lz.held) return;
    // on touch screens the game keeps going after you lift your finger, so you can steer with it
    if (this.state.lz.touch && force !== true) return;
    this.setState({ lz: Object.assign({}, this.state.lz, { held: false, on: [false, false] }) });
  }
  lzMove(e) {
    if (this.state.lz.held && (e.type === 'pointerdown' || Math.abs(e.clientX - this.lzHand.x) > 2)) this.lzHand = { x: e.clientX, t: performance.now() };
  }
  lzTick(now) {
    var self = this, s = this.state.lz, e = now - this.lzT0, W = window.innerWidth, H = window.innerHeight, floor = H - 108;
    var cats = s.cats.map(function (c) { return { x: c.x, y: c.y == null ? 1 : c.y, mode: c.mode, dir: c.dir || 1, until: c.until || 0 }; });
    var dot = { x: s.dot.x, y: s.dot.y }, on = [false, false], handMoving = now - this.lzHand.t < (s.touch ? 900 : 350);
    if (s.held) {
      // the dot follows your hand if you move it, otherwise it darts around on its own (at paw height)
      if (handMoving) { this.lzDart = { x: Math.max(60, Math.min(W - 60, this.lzHand.x)), y: floor }; this.lzNext = now + 500; }
      else if (now >= this.lzNext) {
        this.lzDart = { x: Math.max(80, Math.min(W - 80, dot.x + (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 300))), y: floor - 15 + Math.random() * 30 };
        this.lzNext = now + 550 + Math.random() * 650;
      }
      var ease = handMoving ? 0.4 : 0.22;
      dot.x += (this.lzDart.x - dot.x) * ease + (Math.random() - 0.5) * 2;
      dot.y += (this.lzDart.y - dot.y) * ease + (Math.random() - 0.5) * 2;
      on = [e > 150 && e < 5800, e > 3000 && e < 5800];
    }
    // cats pop up from the bottom of the screen, chase the dot closely, swipe at it, then sink back down
    cats.forEach(function (c, i) {
      var side = i === 0 ? -1 : 1;            // cat 1 stays on the dot's left, cat 2 on its right
      var tx = dot.x + side * 42, gap = tx - c.x;
      if (on[i] && !self.lzShooed[i]) {
        if (c.mode === 'gone' || !c.mode || c.mode === 'sink') {
          if (c.mode !== 'sink') c.x = dot.x + side * 70;
          c.mode = 'rise'; c.dir = -side;
        }
        if (c.mode === 'rise') {
          c.y = Math.max(0, c.y - 0.09);
          c.x += Math.max(-22, Math.min(22, gap * 0.18));
          c.dir = dot.x < c.x ? -1 : 1;
          if (c.y <= 0) c.mode = 'run';
          return;
        }
        if (c.mode === 'wiggle' || c.mode === 'attack') {
          // the dot got away: drop everything and chase it right now
          if (Math.abs(gap) > 70) c.mode = 'run';
          else if (now > c.until) {
            if (c.mode === 'wiggle') { c.mode = 'attack'; c.until = now + 500; }
            else c.mode = 'run';
          }
          c.dir = dot.x < c.x ? -1 : 1;
        }
        if (c.mode === 'run') {
          var step = gap * 0.24;
          if (Math.abs(step) < 3 && Math.abs(gap) > 3) step = gap < 0 ? -3 : 3;
          step = Math.max(-28, Math.min(28, step));
          c.x += step;
          c.dir = Math.abs(gap) > 10 ? (gap < 0 ? -1 : 1) : (dot.x < c.x ? -1 : 1);
          if (Math.abs(tx - c.x) < 16 && !handMoving) { c.mode = i === 0 ? 'wiggle' : 'attack'; c.until = now + (i === 0 ? 350 : 500); c.dir = dot.x < c.x ? -1 : 1; }
          else if (Math.abs(tx - c.x) < 16) { c.mode = 'attack'; c.until = now + 500; c.dir = dot.x < c.x ? -1 : 1; }
        }
      } else if (c.mode && c.mode !== 'gone') {
        c.mode = 'sink'; c.y = Math.min(1, c.y + 0.07);
        if (c.y >= 1) c.mode = 'gone';
      }
    });
    var pin = this.lzPinPos();
    var ang = Math.atan2(dot.x - pin.x, dot.y - pin.y) * 180 / Math.PI;
    ang = Math.max(-40, Math.min(40, ang));
    var held = s.held && !(s.touch && e > 6300);   // a tapped (touch) game ends by itself once the cats have left
    this.setState({ lz: { held: held, touch: held && s.touch, elapsed: e, angle: held ? ang : 0, pin: pin, dot: dot, cats: cats, on: on } });
    var busy = held || cats.some(function (c) { return c.mode && c.mode !== 'gone'; });
    this.lzRaf = busy ? requestAnimationFrame(this.lzTick) : 0;
  }
  respond() {
    var self = this, n = this.lines.length;
    var i = Math.floor(Math.random() * (n - 1));
    if (i >= this.lastLine) i += 1;                 // never the same line twice in a row
    this.lastLine = i;
    var msg = this.lines[i];
    var wasTyping = this.state.typing;
    clearTimeout(this.timer);
    var calm = false;
    try { calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (calm) { this.setState({ msg: msg, shown: msg.length, typing: false, fading: false, spoken: msg }); return; }
    var type = function (k) {
      self.setState({ msg: msg, shown: k, typing: k < msg.length, fading: false, spoken: k >= msg.length ? msg : self.state.spoken });
      if (k >= msg.length) { self.timer = setTimeout(function () { self.setState({ typing: false }); }, 650); return; }
      var ch = msg.charAt(k - 1), wait = 34 + Math.random() * 38;
      if (ch === '.' || ch === '!' || ch === '?') wait += msg.charAt(k) === '.' ? 110 : 260;
      else if (ch === ',') wait += 170;
      else if (ch === ' ') wait += 12;
      self.timer = setTimeout(function () { type(k + 1); }, wait);
    };
    if (wasTyping) { type(0); return; }               // interrupted: start the new line right away
    this.setState({ fading: true });
    this.timer = setTimeout(function () { type(0); }, 190);
  }
  hideCats() {
    var self = this;
    if (this.state.cats !== 'out') return;           // already ducking
    clearTimeout(this.catTimer);
    this.setState({ cats: 'hide' });
    this.catTimer = setTimeout(function () {
      self.setState({ cats: 'peek' });                // one cat sneaks a look
      self.catTimer = setTimeout(function () { self.setState({ cats: 'out' }); }, 1100);
    }, 2300);
  }
  muteOtherVideos(activeVideo) {
    Array.prototype.forEach.call(document.querySelectorAll('.nx-marq video'), function (video) {
      if (video === activeVideo) return;
      video.dataset.soundPinned = 'false';
      video.muted = true;
    });
  }
  componentWillUnmount() {
    window.removeEventListener('pointermove', this.onCatEyes);
    if (this.eyeFrame) cancelAnimationFrame(this.eyeFrame);
    window.removeEventListener('pointermove', this.lzMove);
    window.removeEventListener('pointerdown', this.lzMove);
    window.removeEventListener('pointerup', this.lzRelease);
    window.removeEventListener('pointercancel', this.lzRelease);
    window.removeEventListener('blur', this.lzRelease);
    if (this.lzRaf) cancelAnimationFrame(this.lzRaf);
    window.removeEventListener('scroll', this.onCatScroll, true);
    clearTimeout(this.compTimer);
    clearInterval(this.carTimer);
    clearTimeout(this.timer);
    clearTimeout(this.catTimer);
    window.removeEventListener('pointermove', this.onMove);
    if (this.frame) cancelAnimationFrame(this.frame);
  }
  onMove(e) {
    var x = e.clientX, y = e.clientY, self = this;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(function () {
      self.frame = 0;
      if (!self.box) return;
      var r = self.box.getBoundingClientRect();
      if (!r.width) return;
      var look = self.eyeDefs.map(function (d) {
        var ex = r.left + d.cx / 2000 * r.width, ey = r.top + d.cy / 2000 * r.height;
        var dx = x - ex, dy = y - ey, dist = Math.hypot(dx, dy) || 1;
        var k = Math.min(1, dist / (r.width * 0.25));
        return { ox: dx / dist * 17 * k, oy: dy / dist * 17 * k };
      });
      var compEls = document.querySelectorAll('.nx-compeye'), pose = self.state.compPose;
      var compLook = self.state.compLook.map(function (old, i) {
        var el = compEls[i];
        if (!el || !self.state.compIn) return old;
        var b = el.getBoundingClientRect(), ex = b.left + b.width / 2, ey = b.top + b.height / 2;
        var dx = x - ex, dy = y - ey, lx = dx, ly = dy;
        if (pose === 'right') { lx = -dx; }
        else if (pose === 'top') { lx = dy; ly = -dx; }
        else if (pose === 'bottom') { lx = -dy; ly = dx; }
        var dist = Math.hypot(lx, ly) || 1, k = Math.min(1, dist / 120);
        return { ox: lx / dist * 17 * k, oy: ly / dist * 17 * k };
      });
      self.setState({ look: look, compLook: compLook });
    });
  }
  renderVals() {
    var self = this;
    var eyes = this.eyeDefs.map(function (d, i) {
      var l = self.state.look[i];
      return {
        box: 'position: absolute; left: ' + ((d.cx - d.rx) / 20) + '%; top: ' + ((d.cy - d.ry) / 20) + '%; width: ' + (d.rx / 10) + '%; height: ' + (d.ry / 10) + '%; border-radius: 50%; background: #fff; overflow: hidden',
        pupil: 'position: absolute; left: 13%; top: 13%; width: 74%; height: 74%; border-radius: 50%; background: #000; transition: transform 120ms ease-out; transform: translate(' + l.ox.toFixed(1) + '%, ' + l.oy.toFixed(1) + '%)'
      };
    });
    // sparkles on the pink circle, in the logo's 2000px coordinates: x, y, size
    var starDefs = [[1472,392,36],[1475,459,98],[1434,433,19],[398,437,22],[1519,463,18],[420,471,15],[364,488,13],[1463,515,18],[377,551,67],[1513,531,20],[426,546,12],[1493,561,35],[330,579,12],[372,626,21],[1532,637,23],[1558,668,17],[1505,691,13],[1525,752,73],[1573,742,12],[1482,786,13],[1530,827,23]];
    var stars = starDefs.map(function (d, i) {
      var s = d[2] < 25 ? d[2] * 1.5 : d[2] * 1.1;
      var dur = (1.6 + (i * 0.37) % 1.4).toFixed(2);
      var delay = (-((i * 0.83) % 2.6)).toFixed(2);
      return {
        box: 'position: absolute; pointer-events: none; left: ' + ((d[0] - s / 2) / 20) + '%; top: ' + ((d[1] - s / 2) / 20) + '%; width: ' + (s / 20) + '%; aspect-ratio: 1 / 1',
        anim: 'position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; animation: nx-twinkle ' + dur + 's ease-in-out ' + delay + 's infinite',
        glint: 'position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; opacity: 0; animation: nx-glint ' + dur + 's ease-out ' + delay + 's infinite'
      };
    });
    var picked = this.state.picked;
    var cardLook = [
      { rot: -2, pin: '#1f3fa8', paper: '#ffffff', rule: 'rgba(31, 63, 168, .55)' },
      { rot: 1.5, pin: '#ff4f9a', paper: '#ffffff', rule: 'rgba(255, 79, 154, .55)' },
      { rot: -1, pin: '#ff8a1f', paper: '#fffaf2', rule: 'rgba(255, 138, 31, .5)' },
      { rot: 2, pin: '#ff4f9a', paper: '#ffffff', rule: 'rgba(255, 79, 154, .55)' },
      { rot: -1.5, pin: '#ffc14d', paper: '#fffbee', rule: 'rgba(240, 170, 40, .55)' },
      { rot: 1, pin: '#1f3fa8', paper: '#f3f6ff', rule: 'rgba(31, 63, 168, .55)' }
    ];
    var options = this.optionDefs.map(function (o, i) {
      var on = o.id === picked, look = cardLook[i % cardLook.length];
      return {
        label: o.label, desc: o.desc, pressed: on ? 'true' : 'false',
        pick: function () {
          var upd = { picked: o.id, pops: self.state.pops + 1, topic: o.label };
          if (self.state.noteAuto || !self.state.note.trim()) { upd.note = o.note; upd.noteAuto = true; }   // never overwrite what they typed
          self.setState(upd); self.respond();
        },
        pin: 'position: absolute; left: 50%; top: 9px; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, rgba(255, 255, 255, .85) 0 2px, ' + look.pin + ' 3px); box-shadow: 3px 4px 4px rgba(0, 0, 0, .3)',
        style: 'position: relative; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 0; height: 132px; overflow: hidden; padding: 28px 14px 12px; text-align: left; border: 0; border-radius: 2px; cursor: pointer; font-family: Inter, system-ui, sans-serif; color: #0b0b0b; background-color: ' + look.paper + '; background-image: linear-gradient(to bottom, transparent 28px, ' + look.rule + ' 28px, ' + look.rule + ' 29.5px, transparent 29.5px), repeating-linear-gradient(to bottom, transparent 0 20px, rgba(70, 110, 190, .16) 20px 21px); background-position: 0 0, 0 30px; background-size: 100% 100%, 100% 100%; transform: rotate(' + (on ? 0 : look.rot) + 'deg)' + (on ? ' scale(1.04)' : '') + '; box-shadow: ' + (on ? '0 0 0 3px #ff5c9e, 6px 9px 0 rgba(40, 20, 0, .35)' : '3px 5px 0 rgba(40, 20, 0, .3)')
      };
    });
    var st = this.state;
    var pop = this.state.pops === 0 ? 'none' : (this.state.pops % 2 ? 'nx-popA' : 'nx-popB') + ' .65s ease-out';
    return {
      eyes: eyes, stars: stars, setBox: function (el) { self.box = el; },
      options: options,
      typed: st.msg.slice(0, st.shown),
      rest: st.msg.slice(st.shown),
      spoken: st.spoken,
      caret: 'display: ' + (st.typing ? 'inline-block' : 'none') + '; width: .09em; height: .95em; margin: 0 .03em 0 .05em; vertical-align: -0.1em; background: #111; animation: nx-caret .85s steps(1) infinite',
      bubbleText: 'position: absolute; left: 50.8%; top: 46.4%; width: 60%; margin: 0; transform: translate(-50%, -50%) rotate(21deg); text-align: center; overflow-wrap: break-word; font-family: \'Open Sans\', Inter, sans-serif; font-weight: 800; font-size: 7.5cqw; line-height: 1.12; text-transform: uppercase; color: #111; transition: opacity .18s ease, filter .18s ease; opacity: ' + (st.fading ? 0 : 1) + '; filter: blur(' + (st.fading ? '2px' : '0') + ')',
      popStyle: 'position: absolute; inset: 0; transform-origin: 50.8% 46.4%; animation: ' + pop,
      hideCats: function () { self.hideCats(); },
      openWork0: function () { self.setState({ work: 0 }); },
      openWork1: function () { self.setState({ work: 1 }); },
      openWork2: function () { self.setState({ work: 2 }); },
      closeWork: function () { self.setState({ work: -1 }); },
      workOpen: st.work >= 0,
      work: (function () { var w = self.workDefs[st.work] || self.workDefs[0]; return { title: w.title, who: w.who, tags: w.tags, color: w.color, email: w.kind === 'email', brand: w.kind === 'brand', social: w.kind === 'social' }; })(),
      shooCat: function (ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation(); if (ev && ev.preventDefault) ev.preventDefault();
        var el = ev && ev.currentTarget, n = el && el.getAttribute('data-shoo');
        if (!n) return;
        if (n === 'lz0' || n === 'lz1') { self.lzShooed[n === 'lz0' ? 0 : 1] = true; return; }
        var sh = Object.assign({}, self.state.shoo);
        if (n === 'watch' || n === 'footer') {
          // wake up and scurry off the right side of the screen
          if (sh[n]) return;
          sh[n] = 'flee'; self.setState({ shoo: sh });
          setTimeout(function () { if (self.state.shoo[n] === 'flee') { var s2 = Object.assign({}, self.state.shoo); s2[n] = 'gone'; self.setState({ shoo: s2 }); } }, 1400);
          return;
        }
        sh[n] = true; self.setState({ shoo: sh });
      },
      scAbout: (function () { var m = st.shoo.about ? 'off' : st.scenes.about;
        return { r: self.rigVals('peek', st.catLook.about),
          box: 'position: absolute; z-index: 0; left: calc(75% + 5px - 84px); bottom: calc(100% - 7px); width: 168px; line-height: 0; transform: translateY(' + (m === 'off' ? '105%' : '0') + '); transition: transform ' + (m === 'off' ? '.3s ease-in' : '.6s cubic-bezier(.34, 1.4, .64, 1)') }; })(),
      scHang: (function () { var m = st.scenes.work;
        return { folder: (function () { var up = m === 'act' && !st.shoo.folder; return { r: self.rigVals('peek', st.catLook.folder), box: 'position: absolute; left: 31%; bottom: calc(84% - 6px); width: 40%; line-height: 0; cursor: pointer; transform: translateY(' + (up ? '0' : '100%') + '); transition: transform ' + (up ? '.6s cubic-bezier(.34, 1.4, .64, 1)' : '.25s ease-in') }; })() }; })(),
      scWatch: (function () { var fl = st.shoo.watch, m = fl === 'gone' ? 'off' : fl === 'flee' ? 'flee' : st.scenes.watch, nap = m === 'act', sp = nap ? self.sprite.sleep : m === 'flee' ? self.sprite.run : self.sprite.walk;
        return { src: sp.src, img: 'display: block; width: 100%; height: auto; transform-origin: 50% 100%; ' + (nap ? 'animation: nx-settle .8s ease-out, nx-breathe 3.4s ease-in-out .8s infinite' : m === 'flee' ? 'animation: nx-startle .3s ease-out' : m === 'turn' ? 'animation: nx-circle 2s ease-in-out forwards' : 'animation: nx-walkbob .52s ease-in-out infinite'),
          zzz: 'position: absolute; right: -16px; bottom: 74%; font: 800 22px/1 Fredoka, system-ui, sans-serif; color: #fefeec; text-shadow: 2px 2px 0 #ff5c9e; letter-spacing: 2px; pointer-events: none; ' + (nap ? 'animation: nx-zzz 3.4s ease-in-out 1.2s infinite; opacity: 0' : 'display: none'),
          box: 'position: absolute; z-index: 2; bottom: calc(100% - ' + (nap ? 6 : 3) + 'px); left: ' + (m === 'off' ? '-6%' : m === 'flee' ? 'calc(100% + 60vw)' : 'calc(100% - 175px)') + '; width: ' + sp.w + 'px; line-height: 0; opacity: ' + (m === 'off' ? 0 : 1) + '; ' + (fl === 'gone' ? 'display: none; ' : '') + 'transition: ' + (m === 'off' ? 'none' : m === 'flee' ? 'left 1s cubic-bezier(.5, 0, .9, .6) .25s' : 'left 3.6s linear, opacity .3s ease') }; })(),
      scFoot: (function () { var fl = st.shoo.footer, m = fl === 'gone' ? 'off' : fl === 'flee' ? 'flee' : st.scenes.footer, sp = self.sprite.run, run = m === 'enter' || m === 'flee';
        return { src: sp.src, img: 'display: block; width: 100%; height: auto; transform-origin: 50% 100%; ' + (m === 'flee' ? 'animation: nx-startle .3s ease-out' : ''), r: self.rigVals('lounge', st.catLook.footer, { blink: true }),
          box: 'position: absolute; z-index: 2; bottom: calc(100% - 4px); left: ' + (m === 'off' ? '-14%' : m === 'flee' ? 'calc(100% + 60vw)' : 'calc(62% + 10px)') + '; width: ' + sp.w + 'px; line-height: 0; opacity: ' + (run ? 1 : 0) + '; ' + (fl === 'gone' ? 'display: none; ' : '') + 'transition: ' + (m === 'enter' ? 'left 1.4s linear, opacity .2s ease' : m === 'flee' ? 'left 1s cubic-bezier(.5, 0, .9, .6) .25s' : 'none'),
          lounge: 'position: absolute; z-index: 2; top: 0; left: calc(62% - 30px); width: 220px; line-height: 0; transform: translateY(-59%); ' + (m === 'act' ? 'animation: nx-flop .7s ease-out' : 'display: none') }; })(),
      setLzPin: function (el) { self.lzPinEl = el; },
      lzPress: function (ev) { if (ev && ev.preventDefault) ev.preventDefault();
        var touch = !!(ev && ev.pointerType && ev.pointerType !== 'mouse');
        if (touch && self.state.lz.held && self.state.lz.touch) { self.lzRelease(true); return; }
        self.lzHand = { x: ev ? ev.clientX : 0, t: 0 }; self.lzTouch = touch; self.lzStart(); },
      lzKeyDown: function (ev) { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); self.lzTouch = false; self.lzStart(); } },
      lzKeyUp: function (ev) { if (ev.key === ' ' || ev.key === 'Enter') self.lzRelease(); },
      lzSway: 'position: absolute; right: -17px; top: 29px; z-index: 2; width: 18px; height: 140px; transform-origin: 9px 0; ' + (st.lz.held ? 'animation: none' : 'animation: lz-sway 3.2s ease-in-out infinite'),
      lzLayer: 'position: fixed; inset: 0; z-index: 60; overflow: hidden; ' + (st.lz.held && st.lz.touch ? 'pointer-events: auto; touch-action: none' : 'pointer-events: none'),
      lzRing: 'position: absolute; left: 3px; top: -6px; width: 32px; height: 118px; border-radius: 16px; pointer-events: none; ' + (st.lz.held ? 'display: none' : 'animation: lz-pulse 2.2s ease-out infinite'),
      lzTilt: 'position: absolute; inset: 0; transform-origin: 9px 0; transform: rotate(' + (-st.lz.angle).toFixed(2) + 'deg)',
      lzButton: 'position: absolute; left: 15px; top: 22px; width: 8px; height: 11px; border-radius: 3px; border: 1.5px solid #0b0b0b; background: ' + (st.lz.held ? '#ff2b3a; box-shadow: 0 0 8px 2px rgba(255, 43, 58, .8)' : '#b3202b'),
      lzSvg: 'position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; ' + (st.lz.held ? '' : 'display: none'),
      lzBeam: (function () { var r = st.lz.angle * Math.PI / 180, p = st.lz.pin; return { x1: (p.x + Math.sin(r) * self.lzLen).toFixed(1), y1: (p.y + Math.cos(r) * self.lzLen).toFixed(1), x2: st.lz.dot.x.toFixed(1), y2: st.lz.dot.y.toFixed(1) }; })(),
      lzDot: 'position: absolute; left: ' + (st.lz.dot.x - 8).toFixed(1) + 'px; top: ' + (st.lz.dot.y - 8).toFixed(1) + 'px; width: 16px; height: 16px; border-radius: 50%; background: #ff2b3a; animation: lz-glow .5s ease-in-out infinite; ' + (st.lz.held ? '' : 'display: none'),
      lzCaption: !st.lz.held ? '' : st.lz.elapsed < 3000 ? 'A cat is chasing the laser dot.' : st.lz.elapsed < 5800 ? 'A second cat joined in.' : 'The cats are tired and wandered off.',
      lzCats: st.lz.cats.map(function (c, i) {
        var mode = c.mode || 'gone', H = window.innerHeight;
        // layered poses: peek over the screen edge while rising/sinking, paws up when attacking
        var rigName = (mode === 'rise' || mode === 'sink') ? 'peek' : mode === 'attack' ? (i === 0 ? 'climb' : 'wave') : null;
        var gif = self.sprite[mode === 'wiggle' ? 'wiggle' : 'run'];
        var w = rigName === 'peek' ? 160 : rigName ? 116 : gif.w, flip = c.dir < 0;
        var look = null;
        if (rigName) {
          var rg = self.rigs[rigName], h = w * rg.h / rg.w, ey = H - h * (1 - rg.eyes[0].cy / 100);
          var dx = st.lz.dot.x - c.x, dy = st.lz.dot.y - ey, dd = Math.hypot(dx, dy) || 1, k = Math.min(1, dd / 120);
          look = { x: (flip ? -dx : dx) / dd * k, y: dy / dd * k };
        }
        return {
          id: 'lz' + i,
          src: gif.src,
          r: self.rigVals(rigName || 'climb', look),
          style: 'position: absolute; bottom: 0; left: ' + (c.x - w / 2).toFixed(1) + 'px; width: ' + w + 'px; line-height: 0; pointer-events: auto; cursor: pointer; transform: translateY(' + ((c.y == null ? 0 : c.y) * 110).toFixed(1) + '%) scaleX(' + (flip ? -1 : 1) + '); ' + (mode === 'gone' ? 'display: none' : ''),
          img: 'display: ' + (rigName ? 'none' : 'block') + '; width: 100%; height: auto',
          rig: 'position: relative; ' + (rigName ? '' : 'display: none; ') + (mode === 'attack' ? 'animation: nx-hop .5s ease-in-out infinite' : '')
        };
      }),
      toggleMarq: function () { self.setState({ marqPaused: !self.state.marqPaused }); },
      videoSoundEnter: function (ev) {
        var video = ev.currentTarget;
        self.muteOtherVideos(video);
        if (video.dataset.soundPinned !== 'true') video.muted = false;
      },
      videoSoundLeave: function (ev) {
        var video = ev.currentTarget;
        if (video.dataset.soundPinned !== 'true') video.muted = true;
      },
      videoSoundClick: function (ev) {
        var video = ev.currentTarget, soundPinned = video.dataset.soundPinned === 'true';
        self.muteOtherVideos(video);
        video.dataset.soundPinned = soundPinned ? 'false' : 'true';
        video.muted = soundPinned;
      },
      marqLabel: st.marqPaused ? 'Play the video reel' : 'Pause the video reel',
      marqIcon: st.marqPaused ? 'M7 4 L20 12 L7 20 Z' : 'M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z',
      trackStyle: 'display: flex; width: max-content; animation: nx-marquee ' + (self.episodeDefs.length * 9) + 's linear infinite; animation-play-state: ' + (st.marqPaused ? 'paused' : 'running'),
      marqItems: (function () {
        var shapes = {
          gems: ['#ffd84d', '#17359e', '#fefeec'],
          now: ['#ff5c9e', '#17359e', '#fefeec'],
          apps: ['#ff5c9e', '#f7b52a', '#17359e']
        };
        var one = self.episodeDefs.map(function (e, i) {
          var look = self.topicLook[e.topic], c = shapes[e.topic], d = (i % 5) * -1.3;
          return {
            title: e.title, short: e.short, meta: look.name, src: e.src || '', hasVideo: !!e.src, noVideo: !e.src,
            tile: 'position: relative; aspect-ratio: 1 / 1; border-radius: 22px; overflow: hidden; background: ' + look.bg,
            s1: 'position: absolute; left: ' + (10 + (i % 3) * 14) + '%; top: ' + (12 + (i % 2) * 10) + '%; width: 22%; aspect-ratio: 1 / 1; border-radius: 50%; background: ' + c[0] + '; animation: nx-floaty 6s ease-in-out ' + d + 's infinite',
            s2: 'position: absolute; right: ' + (10 + (i % 4) * 7) + '%; top: ' + (14 + (i % 3) * 9) + '%; width: 16%; aspect-ratio: 1 / 1; background: ' + c[1] + '; clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%); animation: nx-floaty 7.5s ease-in-out ' + (d - 2) + 's infinite reverse',
            s3: 'position: absolute; right: ' + (18 + (i % 3) * 12) + '%; bottom: ' + (34 + (i % 2) * 8) + '%; width: 12%; aspect-ratio: 1 / 1; border-radius: 30%; background: ' + c[2] + '; border: 2px solid #0b0b0b; animation: nx-floaty 5s ease-in-out ' + (d - 1) + 's infinite',
            word: 'position: absolute; left: 8%; right: 8%; bottom: 9%; transform-origin: left bottom; font-family: \'Open Sans\', Inter, sans-serif; font-weight: 800; font-size: clamp(30px, 3.4vw, 48px); line-height: .95; letter-spacing: -0.02em; text-transform: uppercase; color: ' + look.ink + '; animation: nx-drifty 5s ease-in-out ' + d + 's infinite',
            eq: 'position: absolute; right: 16px; bottom: 18px; height: 22px; color: ' + look.ink + '; pointer-events: none'
          };
        });
        return one.map(function (o) { return Object.assign({}, o, { hide: 'false', controls: true }); })
          .concat(one.map(function (o) { return Object.assign({}, o, { hide: 'true', controls: false }); }));   // second copy makes the loop seamless
      })(),
      hlLines: ['You bring', 'the idea.', 'I’ll bring', 'the sparkle.'].reduce(function (acc, line) {
        var chars = line.split('').map(function (ch) {
          var n = acc.count; if (ch !== ' ') acc.count += 1;
          return { ch: ch, cls: 'nx-ch nx-c' + (n % 5), style: '' };
        });
        acc.lines.push({ chars: chars });
        return acc;
      }, { lines: [], count: 0 }).lines,
      noteStatus: st.noteStatus,
      topic: st.topic,
      note: st.note,
      topicOptions: this.optionDefs.map(function (o) { return { value: o.label }; }).concat([{ value: 'Something else' }]),
      setTopic: function (e) { self.setState({ topic: e.target.value }); },
      setNote: function (e) { self.setState({ note: e.target.value, noteAuto: false }); },
      readyText: (function () { var o = self.optionDefs.filter(function (x) { return x.id === st.picked; })[0]; return o ? 'Your note about \u201c' + o.label + '\u201d is started in the form. Just finish it off.' : 'Pick a card. Our resident critic has opinions, and I\u2019ll start your note for you.'; })(),
      sendNote: function (e) { if (e && e.preventDefault) e.preventDefault(); self.setState({ noteStatus: 'Thanks for writing! This form gets connected before launch. Until then, email me at nexora@nexoraglobal.studio.' }); },
      tabs: this.tabDefs.map(function (t) {
        var on = st.tab === t.id, calm = self.carCalm();
        return { label: t.label, pressed: on ? 'true' : 'false', pick: function () { self.carGo(t.id); },
          style: 'position: relative; overflow: hidden; min-height: 44px; padding: 8px 18px; border-radius: 999px; border: 2px solid #fefeec; cursor: pointer; font-family: Inter, system-ui, sans-serif; font-size: 15px; font-weight: 500; ' + (on ? 'background: #fefeec; color: #17359e' : 'background: transparent; color: #fefeec'),
          bar: (on && !calm) ? 'position: absolute; left: 0; bottom: 0; height: 4px; width: 0; background: #ff5c9e; animation: ' + (st.progKey % 2 ? 'nx-progA' : 'nx-progB') + ' 6s linear forwards; animation-play-state: ' + (st.carPaused ? 'paused' : 'running') : 'display: none' };
      }),
      carPrev: function () { self.carStep(-1); },
      carNext: function () { self.carStep(1); },
      carPause: function () { if (!self.state.carPaused) self.setState({ carPaused: true }); },
      carResume: function () { self.setState({ carPaused: false, progKey: self.state.progKey + 1 }); self.carRestart(); },
      carCount: (this.tabDefs.map(function (t) { return t.id; }).indexOf(st.tab) + 1) + ' / ' + this.tabDefs.length,
      carLabel: 'Videos: ' + self.topicLook[st.tab].name,
      slideStyle: 'display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px 20px; animation: ' + (st.slideKey % 2 ? 'nx-slideA' : 'nx-slideB') + ' .5s cubic-bezier(.2, .8, .2, 1) both',
      episodes: (function () {
        var list = self.episodeDefs.filter(function (e) { return e.topic === st.tab; }).map(function (e) {
          var look = self.topicLook[e.topic];
          return { real: true, ghost: false, title: e.title, short: e.short, meta: look.name,
            thumb: 'position: relative; aspect-ratio: 16 / 9; border: 2px solid #0b0b0b; border-radius: 14px; box-shadow: 4px 4px 0 #0b0b0b; overflow: hidden; background: ' + look.bg,
            thumbText: 'position: absolute; left: 12px; bottom: 10px; right: 12px; font-family: \'Open Sans\', Inter, sans-serif; font-weight: 800; font-size: clamp(17px, 1.8vw, 22px); line-height: 1.05; text-transform: uppercase; letter-spacing: -0.01em; color: ' + look.ink };
        });
        while (list.length % 4) list.push({ real: false, ghost: true, title: '', short: '', meta: '', thumb: '', thumbText: '' });
        return list;
      })(),
      catsStyle: 'position: absolute; inset: 0; will-change: transform; ' + ((st.cats === 'hide' || (st.heroAway && st.cats === 'out')) ? 'transform: translateX(-21%); transition: transform .42s cubic-bezier(.55, 0, .8, .2)' : st.cats === 'peek' ? 'transform: translateX(-7%); transition: transform .6s ease-out' : 'transform: translateX(0); transition: transform .55s cubic-bezier(.34, 1.56, .64, 1)'),
      borderStyle: 'position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; ' + (st.cats === 'hide' ? 'opacity: 1; transition: opacity .2s ease .25s' : 'opacity: 0; transition: opacity .15s ease'),
      catBtnStyle: 'position: absolute; left: 78%; top: 26%; width: 21%; height: 55%; padding: 0; background: transparent; border: 0; border-radius: 40%; ' + ((st.cats === 'out' && !st.heroAway) ? 'cursor: pointer' : 'cursor: default; pointer-events: none')
    };
  }
}

NexoraMount(Component, document.getElementById('nx-template').textContent, document.getElementById('app'));
