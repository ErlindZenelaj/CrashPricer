/* ============================================================
   The scroll experience

   One device, five real app screens. Scroll position becomes a
   single normalised value; everything else — which screen is
   live, how the device is turned, which interface fragments
   float, which chapter copy is on — is derived from it.

   Screen 0 is the app's home, shown while the hero copy is up.
   Screens 1-4 are the journey: photos, estimate, offers, booked.
   ============================================================ */
(() => {
  'use strict';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small   = matchMedia('(max-width: 860px)');

  const experience = document.getElementById('experience');
  const stage      = document.getElementById('stage');
  const hero       = document.getElementById('hero');
  const phone      = document.getElementById('phone');
  const rail       = document.getElementById('rail');
  const orbs       = [...document.querySelectorAll('#orbs .orb')];
  const stepList   = document.getElementById('steps');
  const steps      = stepList ? [...stepList.querySelectorAll('.step')] : [];
  const railItems  = [...document.querySelectorAll('#rail li')];
  const screens    = [...document.querySelectorAll('#screens .scr')];

  if (!experience || !phone) return;

  const STORY    = 4;      // chapters that carry copy (screens 1-4)
  const HERO_OUT = 0.10;   // progress at which the hero copy has left
  const SETTLED  = HERO_OUT * 1.6;   // progress at which the device is in place

  /* When the home screen hands over to the first chapter. On desktop the
     device is on screen from the start, so it goes as the hero copy goes.
     On a phone the device rises from below the copy and only arrives at
     SETTLED; switching earlier swapped the home screen out mid-rise, before
     anyone had seen it. There it holds until the device is up, plus a beat
     (the section is made taller to match: cinematic.css). */
  let homeEnd = HERO_OUT;

  /* Device attitude per screen, anchored at each screen's midpoint in the
     scroll and interpolated between — always moving, never spinning. */
  const ANCHOR = [];       // p position of each screen's midpoint
  function layout() {
    homeEnd = small.matches ? 0.22 : HERO_OUT;
    ANCHOR[0] = homeEnd / 2;
    for (let i = 1; i <= STORY; i++) {
      ANCHOR[i] = homeEnd + ((i - 0.5) / STORY) * (1 - homeEnd);
    }
  }
  layout();

  const ROT_Y = [-16, -9,  -2,  9, -6];
  const ROT_X = [  7,  5,   3, -2,  4];
  const ROT_Z = [1.8,  1, -1.2, 2, -1.3];

  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp  = (a, b, t) => a + (b - a) * t;
  const ease  = (t) => t * t * (3 - 2 * t);              // smoothstep

  /* Piecewise value of a per-screen track at scroll position p. */
  function track(values, p) {
    if (p <= ANCHOR[0]) return values[0];
    const last = values.length - 1;
    if (p >= ANCHOR[last]) return values[last];
    let i = 0;
    while (i < last && p > ANCHOR[i + 1]) i++;
    const t = (p - ANCHOR[i]) / (ANCHOR[i + 1] - ANCHOR[i]);
    return lerp(values[i], values[i + 1], ease(clamp(t)));
  }

  /* ---------- state ---------- */
  const target = { mx: 0, my: 0 };
  const cur    = { mx: 0, my: 0 };
  let chapter = -1;
  let running = false;
  let inView = false;

  /* The section slides in underneath the card above it
     (a negative top margin) and is uncovered as that card lifts away.
     The story starts once it is fully uncovered. */
  let start = 0;
  let span = 0;
  function measureStory() {
    const lead = Math.max(0, -parseFloat(getComputedStyle(experience).marginTop) || 0);
    start = experience.getBoundingClientRect().top + scrollY + lead;
    span = experience.offsetHeight - stage.offsetHeight - lead;
    kick();
  }

  function onPointer(e) {
    if (small.matches) return;
    target.mx = (e.clientX / innerWidth) * 2 - 1;
    target.my = (e.clientY / innerHeight) * 2 - 1;
    kick();
  }

  /* Chapter 0 is the hero; 1-4 are the story. */
  function chapterAt(p) {
    if (p < homeEnd) return 0;
    const storyP = (p - homeEnd) / (1 - homeEnd);
    return 1 + clamp(Math.floor(storyP * STORY), 0, STORY - 1);
  }

  function setChapter(next) {
    if (next === chapter) return;
    chapter = next;

    screens.forEach((s, i) => s.classList.toggle('is-on', i === next));
    orbs.forEach((o) => o.classList.toggle('is-on', Number(o.dataset.ch) === next));
    steps.forEach((s) => s.classList.toggle('is-on', Number(s.dataset.ch) === next));
    railItems.forEach((r) => r.classList.toggle('is-on', Number(r.dataset.ch) === next));

    stepList?.classList.toggle('is-live', next > 0);
    rail.classList.toggle('is-live', next > 0);
    hero.style.pointerEvents = next > 0 ? 'none' : '';
    hero.setAttribute('aria-hidden', next > 0 ? 'true' : 'false');
  }

  /* ---------- frame ---------- */
  let lastOut = -1;
  function frame() {
    if (!inView) { running = false; return; }
    const p = span > 0 ? clamp((scrollY - start) / span) : 0;
    cur.mx = lerp(cur.mx, target.mx, 0.06);
    cur.my = lerp(cur.my, target.my, 0.06);

    const isSmall = small.matches;

    /* hero copy leaves */
    const out = ease(clamp(p / HERO_OUT));
    if (out !== lastOut) {
      lastOut = out;
      hero.style.opacity = String(1 - out);
      hero.style.transform = `translate3d(0, ${-46 * out}px, 0) scale(${1 - 0.045 * out})`;
    }

    setChapter(chapterAt(p));

    /* device attitude */
    const damp = isSmall ? 0.45 : 1;
    const ry = track(ROT_Y, p) * damp + cur.mx * (isSmall ? 0 : 5.5);
    const rx = track(ROT_X, p) * damp - cur.my * (isSmall ? 0 : 3.5);
    const rz = track(ROT_Z, p) * damp;

    /* the device settles into place while the hero leaves */
    const settle = ease(clamp(p / SETTLED));
    const scale  = isSmall ? lerp(0.86, 1, settle) : lerp(0.9, 1, settle);
    const shiftY = isSmall
      ? lerp(29, -10, settle)                    // sits below the hero copy, then rises
      : lerp(4, 0, settle);
    const floatY = Math.sin(p * Math.PI * 4) * (isSmall ? 0.4 : 1.1);

    phone.style.transform =
      `translate3d(0, ${shiftY + floatY}vh, 0) ` +
      `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`;

    /* fragments drift against the cursor; deeper cards move further */
    if (!isSmall) {
      for (const o of orbs) {
        if (!o.classList.contains('is-on')) continue;
        const d = (parseFloat(o.style.getPropertyValue('--z')) || 60) / 120;
        o.style.setProperty('--px', `${cur.mx * -16 * d}px`);
        o.style.setProperty('--py', `${cur.my * -11 * d}px`);
      }
    }

    /* keep going only while something is still easing toward its target;
       a scroll or a pointer move starts it again (see kick) */
    const moving = Math.abs(cur.mx - target.mx) > 0.0005
      || Math.abs(cur.my - target.my) > 0.0005;
    if (moving) {
      requestAnimationFrame(frame);
    } else {
      running = false;
    }
  }

  function kick() {
    if (running || !inView) return;
    running = true;
    requestAnimationFrame(frame);
  }

  /* ---------- reduced motion: a static, readable stack ---------- */
  if (reduced.matches) {
    screens[0].classList.add('is-on');
    steps.forEach((s) => s.classList.add('is-on'));
    return;
  }

  new IntersectionObserver(
    ([e]) => { inView = e.isIntersecting; if (inView) kick(); },
    { rootMargin: '10% 0px' }
  ).observe(experience);

  addEventListener('scroll', kick, { passive: true });
  const storyObserver = new ResizeObserver(measureStory);
  [stage, experience, document.getElementById('hero-top'), document.getElementById('tour')]
    .forEach((el) => storyObserver.observe(el));
  addEventListener('crashpricer:lang', measureStory);
  small.addEventListener('change', () => { layout(); kick(); });
  stage.addEventListener('pointermove', onPointer, { passive: true });
  stage.addEventListener('pointerleave', () => { target.mx = 0; target.my = 0; kick(); }, { passive: true });

  measureStory();
})();
