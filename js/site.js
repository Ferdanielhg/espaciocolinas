/* Espacio Colinas · Cerro y sol
   One clock (gsap.ticker), one driver (the sun's day), data-attribute reveals.
   See DESIGN.md. */
(function () {
  'use strict';

  window.__colinas = true;
  var html = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var gsap = window.gsap;
  var ok = !!(gsap && window.ScrollTrigger && window.SplitText);
  var EASE = { out: 'expo.out', inOut: 'expo.inOut', soft: 'power3.out' };

  /* ---------------- Time in Ciudad Juárez ---------------- */
  var HOURS = { 0: [660, 1020] }; // Sunday 11:00 to 17:00
  for (var d = 1; d <= 6; d++) HOURS[d] = [600, 1140]; // 10:00 to 19:00
  var DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function juarezNow() {
    // ?hora=17:30 (and optionally &dia=0..6) previews another time of day.
    var q = /[?&]hora=(\d{1,2}):?(\d{2})?/.exec(location.search);
    if (q) {
      var dq = /[?&]dia=(\d)/.exec(location.search);
      return { day: dq ? +dq[1] : 3, min: (+q[1]) * 60 + (+(q[2] || 0)) };
    }
    var zones = ['America/Ciudad_Juarez', 'America/Denver'];
    for (var i = 0; i < zones.length; i++) {
      try {
        var parts = new Intl.DateTimeFormat('en-US', {
          timeZone: zones[i], weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).formatToParts(new Date());
        var o = {};
        parts.forEach(function (p) { o[p.type] = p.value; });
        return { day: DAYS[o.weekday], min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
      } catch (e) { /* zone not known to this browser, try the next */ }
    }
    var n = new Date();
    return { day: n.getDay(), min: n.getHours() * 60 + n.getMinutes() };
  }
  function hhmm(m) { return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }

  var statusEl = document.querySelector('[data-status]');
  var nextEl = document.querySelector('[data-status-next]');
  var sunState = { f: 0.5, rise: 0, p: 0 };

  function updateTime() {
    var now = juarezNow();
    var h = HOURS[now.day];
    var tomorrow = HOURS[(now.day + 1) % 7];
    var hero, foot;
    if (now.min >= h[0] && now.min < h[1]) {
      hero = 'Abierto ahora. Cerramos a las ' + hhmm(h[1]) + '.';
      foot = 'Hoy atendemos hasta las ' + hhmm(h[1]) + '.';
      sunState.f = (now.min - h[0]) / (h[1] - h[0]);
    } else if (now.min < h[0]) {
      hero = 'Cerrado ahora. Abrimos hoy a las ' + hhmm(h[0]) + '.';
      foot = 'Hoy abrimos a las ' + hhmm(h[0]) + '.';
      sunState.f = 0; // dawn: low on the left
    } else {
      hero = 'Cerrado ahora. Abrimos mañana a las ' + hhmm(tomorrow[0]) + '.';
      foot = 'Ya descansamos. Mañana abrimos a las ' + hhmm(tomorrow[0]) + '.';
      sunState.f = 1; // dusk: low on the right
    }
    // Keep the sun clear of the hills at the edges of the day: the first frame always shows it.
    sunState.f = 0.1 + 0.8 * Math.min(1, Math.max(0, sunState.f));
    if (statusEl && statusEl.textContent !== hero) statusEl.textContent = hero;
    if (nextEl && nextEl.textContent !== foot) nextEl.textContent = foot;
    document.querySelectorAll('.hours [data-days]').forEach(function (li) {
      var on = li.getAttribute('data-days').split(',').indexOf(String(now.day)) > -1;
      li.toggleAttribute('data-today', on);
    });
  }
  updateTime();
  setInterval(updateTime, 60000);

  /* ---------------- Without GSAP: everything stays visible ---------------- */
  if (!ok) { html.classList.remove('motion'); return; }

  var ST = window.ScrollTrigger;
  gsap.registerPlugin(ST, window.SplitText);
  gsap.defaults({ ease: EASE.out });

  /* ---------------- Smooth scroll on the one clock ---------------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, anchors: true });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  var skip = document.querySelector('.skip-link');
  var main = document.getElementById('main');
  if (skip && main) skip.addEventListener('click', function () {
    setTimeout(function () { main.focus({ preventScroll: true }); }, 0);
  });

  /* ---------------- Frame: header steps aside, phone bar ---------------- */
  ST.create({
    start: 0, end: 'max',
    onUpdate: function (self) {
      var away = self.direction === 1 && self.scroll() > window.innerHeight * 0.6;
      if (away && document.activeElement && document.activeElement.closest('.site-header')) away = false;
      html.classList.toggle('frame-away', away);
    }
  });

  var bar = document.querySelector('[data-bookbar]');
  var barLink = bar && bar.querySelector('a');
  var heroCta = document.getElementById('hero-cta');
  var finale = document.querySelector('.finale');
  var pastHero = false, inFinale = false;
  function syncBar() {
    if (!bar) return;
    var on = pastHero && !inFinale;
    bar.classList.toggle('is-on', on);
    barLink.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (on) barLink.removeAttribute('tabindex'); else barLink.setAttribute('tabindex', '-1');
  }
  if (bar && heroCta && finale) {
    ST.create({ trigger: heroCta, start: 'bottom top', end: 'max', onToggle: function (s) { pastHero = s.isActive; syncBar(); } });
    ST.create({ trigger: finale, start: 'top 90%', end: 'max', onToggle: function (s) { inFinale = s.isActive; syncBar(); } });
  }

  if (reduce) {
    html.classList.remove('motion');
    return; // native scroll, no reveals, no scrub. The static page is complete.
  }

  /* ---------------- Reveals ---------------- */

  function revealVars(el, extra) {
    var delay = parseFloat(el.getAttribute('data-delay') || '0');
    var v = { delay: delay };
    v.scrollTrigger = { trigger: el, start: 'top 85%', once: true };
    return Object.assign(v, extra);
  }

  function whenFonts(fn) {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fn); else fn();
  }

  whenFonts(function () {
    document.querySelectorAll('[data-split]').forEach(function (el) {
      window.SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: function (self) {
          gsap.set(el, { visibility: 'visible' });
          return gsap.from(self.lines, revealVars(el, {
            yPercent: 110, rotate: 2, transformOrigin: '0% 100%', duration: 1.2, stagger: 0.08
          }));
        }
      });
    });

    var poster = document.querySelector('[data-words]');
    if (poster) {
      var words = window.SplitText.create(poster, { type: 'words', wordsClass: 'w' });
      gsap.fromTo(words.words, { opacity: 0.18 }, {
        opacity: 1, ease: 'none', stagger: 0.3,
        scrollTrigger: { trigger: poster, start: 'top 80%', end: 'bottom 50%', scrub: true }
      });
    }
  });

  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    var type = el.getAttribute('data-reveal');
    gsap.set(el, { visibility: 'visible' });
    if (type === 'clip') {
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' },
        revealVars(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE.inOut }));
    } else if (type === 'fade') {
      gsap.from(el, revealVars(el, { autoAlpha: 0, duration: 1 }));
    } else {
      gsap.from(el, revealVars(el, { y: 40, autoAlpha: 0, duration: 1.1 }));
    }
  });

  document.querySelectorAll('[data-parallax]').forEach(function (el) {
    var a = parseFloat(el.getAttribute('data-parallax')) * 100;
    gsap.fromTo(el, { yPercent: -a }, {
      yPercent: a, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ---------------- Sky: the page ground follows the day ---------------- */
  var SKY = { dia: '#F1E7D8', tarde: '#E3A46E', noche: '#1C1613' };
  html.classList.add('sky-on');
  document.querySelectorAll('main [data-sky]').forEach(function (sec) {
    ST.create({
      trigger: sec, start: 'top 65%', end: 'bottom 65%',
      onToggle: function (s) {
        if (s.isActive) gsap.to(html, { '--sky': SKY[sec.getAttribute('data-sky')], duration: 0.9, ease: EASE.inOut, overwrite: 'auto' });
      }
    });
  });

  /* ---------------- The driver: the sun's day over the hills ---------------- */
  var hero = document.querySelector('.hero');
  var stage = hero && hero.querySelector('.hero__stage');
  var sun = hero && hero.querySelector('[data-sun]');
  var rays = sun && sun.querySelector('.sun__rays');
  var land = hero && hero.querySelector('[data-land]');
  var far = land && land.querySelector('[data-ridge="far"]');
  var mid = land && land.querySelector('[data-ridge="mid"]');
  var near = land && land.querySelector('.ridge--near');
  var photo = hero && hero.querySelector('.hero__photo');
  var photoImg = photo && photo.querySelector('img');
  var skyDay = hero && hero.querySelector('.sky__day');
  var skyGold = hero && hero.querySelector('.sky__gold');
  var skyDusk = hero && hero.querySelector('.sky__dusk');
  var glow = hero && hero.querySelector('[data-glow]');
  var glowDay = glow && glow.querySelector('.glow__day');
  var glowGold = glow && glow.querySelector('.glow__gold');
  function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  if (stage && sun && land && far && mid) {
    var geo = {};
    var measure = function () {
      geo.W = stage.clientWidth;
      geo.H = stage.clientHeight;
      geo.landTop = land.offsetTop;
      var fr = far.getBoundingClientRect();
      geo.farH = fr.height;
      geo.farTop = land.offsetHeight - (parseFloat(getComputedStyle(far).bottom) || 0) - fr.height; // relative to land top
      var sr = sun.getBoundingClientRect();
      geo.sw = sr.width; geo.sh = sr.height;
      geo.horizon0 = geo.landTop + geo.farTop + geo.farH * 0.45; // the far ridge's mean line
      geo.arc = Math.max(60, Math.min((geo.horizon0 - 72) * 0.8, geo.W * 0.3));
      geo.drift = Math.min(14, geo.W * 0.016);
    };
    measure();
    ST.addEventListener('refreshInit', measure);

    var set = {
      sunX: gsap.quickSetter(sun, 'x', 'px'), sunY: gsap.quickSetter(sun, 'y', 'px'),
      rays: gsap.quickSetter(rays, 'rotation', 'deg'),
      photoY: gsap.quickSetter(photoImg, 'y', 'px'),
      farY: gsap.quickSetter(far, 'y', 'px'), midY: gsap.quickSetter(mid, 'y', 'px'),
      farX: gsap.quickSetter(far, 'x', 'px'), midX: gsap.quickSetter(mid, 'x', 'px'),
      nearX: near ? gsap.quickSetter(near, 'x', 'px') : function () {},
      photoS: photoImg ? gsap.quickSetter(photoImg, 'scale') : function () {},
      glowX: glow ? gsap.quickSetter(glow, 'x', 'px') : function () {},
      glowY: glow ? gsap.quickSetter(glow, 'y', 'px') : function () {}
    };
    var lastE = null;
    // The sky follows the sun's height: blue overhead, gold near the hills, dusk once it is behind them.
    var paintSky = function (e) {
      if (lastE !== null && Math.abs(e - lastE) < 0.002) return;
      lastE = e;
      var day = smooth(0.42, 0.85, e);
      var gold = smooth(-0.08, 0.22, e) * (1 - smooth(0.45, 0.8, e));
      var dusk = 1 - smooth(-0.3, 0.18, e);
      if (skyDay) { skyDay.style.opacity = (0.12 + 0.58 * day).toFixed(3); skyGold.style.opacity = gold.toFixed(3); skyDusk.style.opacity = dusk.toFixed(3); }
      if (glowDay) {
        glowDay.style.opacity = (0.35 + 0.65 * day).toFixed(3);
        glowGold.style.opacity = (gold * (1 - 0.6 * dusk)).toFixed(3);
        glowGold.style.scale = (1 + 0.35 * (1 - Math.max(0, e))).toFixed(3);
      }
    };

    var pointer = { x: 0, tx: 0 };
    if (canHover) {
      window.addEventListener('pointermove', function (e) {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      }, { passive: true });
    }

    var render = function (time) {
      var p = sunState.p;
      // Idle input: the pointer on desktop, a slow breath on touch.
      if (!canHover) pointer.tx = Math.sin(time * 0.35) * 0.6;
      pointer.x += (pointer.tx - pointer.x) * 0.04;

      // Scroll: the photo (the sky) lags, the far hills lag less, the ground scrolls with the page.
      var lag = geo.H * 0.42 * p;
      var farY = lag * 0.5, midY = lag * 0.22;
      set.photoY(lag); set.photoS(1 + 0.08 * p);
      set.farY(farY); set.midY(midY);
      set.farX(pointer.x * geo.drift * 0.45);
      set.midX(pointer.x * geo.drift * 0.7);
      set.nearX(pointer.x * geo.drift);

      // The sun: the real time of day, set by the scroll behind the far hill.
      var f = sunState.f + (1.16 - sunState.f) * Math.min(1, p * 1.6);
      var horizon = geo.horizon0 + farY;
      var x = geo.W * (0.1 + 0.8 * f) - geo.sw / 2;
      var y = horizon - Math.sin(f * Math.PI) * geo.arc - geo.sh / 2 + sunState.rise * geo.arc * 1.2 + lag;
      set.sunX(x); set.sunY(y);
      set.glowX(x); set.glowY(y);
      paintSky(Math.sin(f * Math.PI));
      set.rays((time * 2) % 360); // one turn every three minutes
    };

    var running = false;
    var tick = function (time) { render(time); };
    var run = function (on) {
      if (on === running) return;
      running = on;
      if (on) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    };

    ST.create({
      trigger: hero, start: 'top top', end: 'bottom top',
      invalidateOnRefresh: true,
      onUpdate: function (s) { sunState.p = s.progress; },
      onRefresh: function (s) { sunState.p = s.progress; }
    });
    ST.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: function (s) { run(s.isActive); } });
    document.addEventListener('visibilitychange', function () { run(!document.hidden && ST.isInViewport(hero)); });
    run(true);

    // Intro (the type and hills rise in CSS): the sun comes up from behind the hills.
    sunState.rise = 1;
    render(gsap.ticker.time);
    sun.classList.add('is-live');
    if (glow) glow.classList.add('is-live');
    gsap.to(sunState, { rise: 0, duration: 2, ease: EASE.out, delay: 0.1 });
  }

  /* ---------------- Footer: the sun sets behind the night ridge ---------------- */
  var sunset = document.querySelector('[data-sunset]');
  if (sunset) {
    gsap.fromTo(sunset, { yPercent: -45 }, {
      yPercent: 30, ease: 'none',
      scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'top 15%', scrub: true }
    });
  }

  window.addEventListener('load', function () { ST.refresh(); });
})();
