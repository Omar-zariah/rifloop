/* RIFLOOP / Optical Signal Chapter Rail, Pointer Parallax & Brief Completion */
(() => {
  'use strict';
  if (document.documentElement.dataset.rlMotion) return;
  document.documentElement.dataset.rlMotion = 'true';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = n => Math.max(0, Math.min(1, n));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  const chapters = [
    ['top', 'Home'],
    ['about', 'About'],
    ['expertise', 'Services'],
    ['installationFilm', 'Deployment'],
    ['method', 'How we build'],
    ['network', 'Who we connect'],
    ['tech', 'Our technology'],
    ['projects', 'Projects'],
    ['coverage', 'Our coverage'],
    ['contact', "Let's connect"]
  ];

  const entries = chapters
    .map(([id, label]) => ({ el: document.getElementById(id), id, label }))
    .filter(c => c.el);

  if (!entries.length) return;

  const rail = document.createElement('nav');
  rail.className = 'rl-chapter-rail';
  rail.setAttribute('aria-label', 'Explore website chapters');
  entries.forEach((c, i) => {
    const a = document.createElement('a');
    a.href = '#' + c.id;
    a.setAttribute('aria-label', c.label);
    a.textContent = String(i + 1).padStart(2, '0');
    const span = document.createElement('span');
    span.textContent = c.label;
    span.setAttribute('aria-hidden', 'true');
    a.append(span);
    rail.append(a);
    c.link = a;
  });
  document.body.append(rail);

  let scheduled = false;
  function update() {
    scheduled = false;
    const vh = innerHeight;
    const y = scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    let active = entries[0];
    entries.forEach(c => {
      const r = c.el.getBoundingClientRect();
      if (r.top <= vh * 0.36) active = c;
    });
    entries.forEach(c => {
      if (c === active) c.link.setAttribute('aria-current', 'location');
      else c.link.removeAttribute('aria-current');
    });
    rail.style.setProperty('--rl-page', `${100 * clamp(y / max)}%`);

    const hero = $('#heroArt');
    if (hero) {
      hero.style.setProperty('--rl-hero-scale', motion.matches ? 1 : 1 + 0.03 * clamp(y / vh));
    }
  }

  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  update();

  // Desktop-only subtle perspective parallax on Hero Blueprint City
  const heroArt = $('#heroArt');
  const heroZone = $('#top');
  if (heroArt && heroZone) {
    heroZone.addEventListener('pointermove', e => {
      if (motion.matches || e.pointerType === 'touch') return;
      const r = heroZone.getBoundingClientRect();
      heroArt.style.setProperty('--rl-x', `${(clamp((e.clientX - r.left) / Math.max(1, r.width)) - 0.5) * 16}px`);
      heroArt.style.setProperty('--rl-y', `${(clamp((e.clientY - r.top) / Math.max(1, r.height)) - 0.5) * 10}px`);
    });
    heroZone.addEventListener('pointerleave', () => {
      heroArt.style.setProperty('--rl-x', '0px');
      heroArt.style.setProperty('--rl-y', '0px');
    });
  }

  // Live Project Brief Completion Meter & Circuit Signal in #contact
  const form = $('#enquiryForm');
  if (form) {
    const fields = $$('input, select, textarea', form).filter(el => el.required && !el.disabled);
    if (fields.length) {
      const meter = document.createElement('div');
      meter.className = 'rl-brief-meter';
      const label = document.createElement('span');
      const progress = document.createElement('progress');
      progress.max = fields.length;
      progress.setAttribute('aria-label', 'Required project brief fields completed');
      meter.append(label, progress);
      form.prepend(meter);

      const circuitPath = $('#contactCircuitProgress');
      const circuitLen = circuitPath ? circuitPath.getTotalLength() : 0;
      if (circuitPath) {
        circuitPath.style.strokeDasharray = String(circuitLen);
        circuitPath.style.strokeDashoffset = String(circuitLen);
      }

      const refresh = () => {
        const validCount = fields.filter(el => String(el.value).trim() && el.validity.valid).length;
        progress.value = validCount;
        const pct = validCount / fields.length;
        label.textContent = `OPTICAL CIRCUIT / ${validCount} OF ${fields.length} REQUIRED FIELDS READY`;
        if (circuitPath) {
          circuitPath.style.strokeDashoffset = String(circuitLen * (1 - pct));
        }
        const statusDot = $('#contactCircuitStatus');
        if (statusDot) {
          statusDot.textContent = validCount === fields.length ? 'CIRCUIT READY ●' : `LINKING · ${Math.round(pct * 100)}%`;
        }
      };

      form.addEventListener('input', refresh);
      form.addEventListener('change', refresh);
      form.addEventListener('reset', () => requestAnimationFrame(refresh));
      document.addEventListener('rifloop:region-selected', () => requestAnimationFrame(refresh));
      refresh();
    }
  }
})();
