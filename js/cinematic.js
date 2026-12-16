/* ============================================================
   Landing-page scenes — the spotlit hero, the opening card, the
   section hand-offs, the shop gallery and the nav's tone. One rAF-throttled scroll
   handler drives all of them; each only writes CSS variables or
   classes, and the CSS decides what they do.

   Per frame it reads every measurement first and writes afterwards, and
   writes only what changed: interleaving the two forces layout several
   times a frame, which is what makes scrolling stutter on phones.
   ============================================================ */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  const nav = document.getElementById('nav');
  const hero = document.querySelector('.spot-hero');
  const expand = document.querySelector('.expand');
  const walkthrough = document.getElementById('experience');
  const shop = document.querySelector('.shop-scroll');
  const showcase = shop.querySelector('.app-showcase');
  const messages = document.getElementById('messages');
  const chat = messages && messages.querySelector('.messaging');
  /* Native scroll animation support for the hero phone. */
  const timeline = CSS.supports('animation-timeline: scroll()');
  const nativeOpening = timeline && typeof CSS.registerProperty === 'function';
  const progress = document.querySelector('.reading-progress');
  const main = document.getElementById('top');
  const curtains = [...document.querySelectorAll('[data-curtain]')];
  /* in page order: where sections overlap, the earlier one is on top */
  const layers = [...main.children, document.querySelector('.foot')]
    .filter((el) => el.matches('section, footer'));
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (t) => t * t * (3 - 2 * t);
  const NAV_LINE = 36;    // the nav's vertical centre
  let frame = 0;
  let restScan = () => {};   // set by the hero's scan cycle below

  /* Write only what changed. A custom property set on an ancestor restyles
     every descendant, so re-writing an identical value each frame is real
     work; so is toggling a class to the state it already has. */
  const wrote = new WeakMap();
  function put(el, prop, value) {
    if (!el) return;
    let m = wrote.get(el);
    if (!m) wrote.set(el, (m = {}));
    if (m[prop] === value) return;
    m[prop] = value;
    if (value === null || value === '') {
      if (prop.startsWith('--')) el.style.removeProperty(prop); else el.style[prop] = '';
    } else if (prop.startsWith('--')) el.style.setProperty(prop, value);
    else el.style[prop] = value;
  }
  const flags = new WeakMap();
  function setFlag(el, name, on) {
    let m = flags.get(el);
    if (!m) flags.set(el, (m = {}));
    if (m[name] === on) return;
    m[name] = on;
    el.classList.toggle(name, on);
  }

  let geometry;
  function invalidateGeometry() {
    geometry = null;
    queue();
  }
  function measureGeometry() {
    const sy = scrollY;
    const bounds = new Map(layers.map((layer) => {
      const rect = layer.getBoundingClientRect();
      return [layer, { top: rect.top + sy, bottom: rect.bottom + sy, height: rect.height }];
    }));
    const lead = (el) => Math.max(0, -parseFloat(getComputedStyle(el).marginTop) || 0);
    const shopLead = lead(shop);
    const mobile = innerWidth <= 960;
    const vh = mobile ? cardStage.offsetHeight : innerHeight;
    const cardLead = lead(expand);
    const cardBox = bounds.get(expand);
    const cardStart = cardBox.top + cardLead;
    const cardHold = Math.max(1, cardBox.height - vh - cardLead);
    return {
      bounds,
      vh,
      openFrom: cardStart - (mobile ? vh * 0.2 : 0),
      openTo: cardStart + cardHold * (mobile ? 0.65 : 0.8),
      useNativeOpening: mobile && nativeOpening,
      shopLead,
      shopDistance: Math.max(1, bounds.get(shop).height - showcase.offsetHeight - shopLead),
      docHeight: document.documentElement.scrollHeight,
      seams: curtains.map((section) => ({ section, end: section.offsetTop + section.offsetHeight })),
    };
  }
  const geometryObserver = new ResizeObserver(invalidateGeometry);
  [main, ...layers, showcase].forEach((el) => geometryObserver.observe(el));

  /* On mobile the background starts opening under the hero's curtain.
     Safari can move the sticky stage before it dispatches a scroll event,
     so keep the opening on the browser's scroll timeline where supported. */
  function opening(sy, bottom, { vh, openFrom, openTo, useNativeOpening }, still) {
    const native = !still && useNativeOpening;
    const x = still ? 1 : clamp((sy - openFrom) / Math.max(1, openTo - openFrom));
    setFlag(expand, 'has-native-open', native);
    put(expand, '--open-from', native ? `${openFrom}px` : null);
    put(expand, '--open-to', native ? `${openTo}px` : null);
    put(expand, '--tour-open', still || native ? null : ease(x).toFixed(4));
    put(walkthrough, '--lift', still ? null : ease(clamp(1 - bottom / vh)).toFixed(4));
    return x;
  }

  function update() {
    frame = 0;
    const sy = scrollY;
    const still = reduced.matches;
    if (!geometry) geometry = measureGeometry();
    const { bounds, vh, shopLead, shopDistance, docHeight, seams } = geometry;

    // Only the sticky elements need a fresh screen position as we scroll.
    const heroBox = bounds.get(hero);
    const heroR = { top: heroBox.top - sy, bottom: heroBox.bottom - sy };
    const boxTop = cut && !cut.native && heroR.bottom > 0
      ? pin.getBoundingClientRect().top
      : heroR.top;
    const expandBox = bounds.get(expand);
    const cardBottom = expandBox.bottom - sy;
    const shopBox = bounds.get(shop);
    const shopBottom = shopBox.bottom - sy;
    const shopPosition = !still && shopBox.top < sy + vh && shopBottom > 0
      ? clamp((sy - shopBox.top - shopLead) / shopDistance) * (devices.length - 1)
      : null;
    const chatR = !still && chat && shopBottom > 0 && shopBottom < vh
      ? chat.getBoundingClientRect()
      : null;

    /* ── write ── */
    /* The messages section plays in once the shop curtain above it has
       lifted most of the way (see the CSS); covered again, it resets so
       it plays the next time you arrive. Between the two lines it keeps
       whatever it was, so it never flickers at the edge. */
    if (messages && chat) {
      setFlag(messages, 'is-armed', !still);
      if (still || shopBottom <= 0 || (chatR && shopBottom < chatR.top + chatR.height * 0.3)) {
        setFlag(messages, 'is-in', true);
      } else if (!chatR || shopBottom > chatR.bottom) {
        setFlag(messages, 'is-in', false);
      }
    }
    travel(heroR, boxTop, heroBox.height, vh);
    const x = opening(sy, cardBottom, geometry, still);
    /* the card's price glyphs stay unrendered while the hero still covers
       the whole screen (see the CSS); a quarter screen early, so they are
       there before the hero's edge comes up */
    if (expand) setFlag(expand, 'is-uncovered', !heroR || still || heroR.bottom < vh * 1.25);

    /* light-on-dark chrome while a dark section is under the bar — the
       opening card counts as light once it has nearly filled the screen */
    let dark = false;
    for (const [layer, box] of bounds) {
      if (box.top <= sy + NAV_LINE && box.bottom > sy + NAV_LINE) {
        dark = layer.hasAttribute('data-dark') && (layer !== expand || x < 0.85);
        break;
      }
    }
    setFlag(nav, 'is-dark', dark);

    if (still) {
      for (const a of curtains) setFlag(a, 'is-lifting', false);
      return;
    }

    /* Curtains: while a section's bottom edge crosses the screen it lifts
       away with the scan line lit on that edge. The section beneath is
       held by the browser (sticky, see the CSS), not from here. */
    for (const { section, end } of seams) {
      const edge = end - sy;
      setFlag(section, 'is-lifting', edge > 0 && edge < vh);
    }
    put(progress, 'transform', `scaleX(${clamp(sy / Math.max(1, docHeight - vh)).toFixed(4)})`);
    if (shopPosition !== null) followGallery(shopPosition);
  }
  function queue() { if (!frame) frame = requestAnimationFrame(update); }

  /* reduced motion drops the curtains: nothing held, nothing lifting */
  function settle() {
    if (reduced.matches) {
      for (const a of curtains) setFlag(a, 'is-lifting', false);
    }
    invalidateGeometry();
  }

  addEventListener('scroll', queue, { passive:true });
  const widthWatch = () => { let known = innerWidth; return () => { const w = innerWidth; if (w === known) return false; known = w; return true; }; };
  const widthChanged = widthWatch();
  addEventListener('resize', () => {
    // The mobile stage uses svh, which is stable as the browser toolbar moves.
    if (widthChanged() || innerWidth > 960) invalidateGeometry();
  }, { passive:true });
  addEventListener('crashpricer:lang', invalidateGeometry);
  reduced.addEventListener('change', settle);
  queue();

  /* The spotlights come up as their section arrives, not on page load. */
  const lights = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-lit');
      lights.unobserve(e.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.spotlight').forEach((el) => lights.observe(el.closest('section') || el));

  /* A section held under a lifting curtain reports its held position, so
     a native jump to it lands in the wrong place. In-page links jump to
     where each section sits in the flow instead. */
  function flowTop(target) {
    let y = main.getBoundingClientRect().top + scrollY;
    if (target === main) return y;
    for (const el of main.children) {
      const c = getComputedStyle(el);
      y += parseFloat(c.marginTop) || 0;
      if (el === target) return y;
      y += el.offsetHeight + (parseFloat(c.marginBottom) || 0);
    }
    return null;
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || reduced.matches || event.defaultPrevented) return;
    const id = link.getAttribute('href').slice(1);
    const target = id && document.getElementById(id);
    if (!target || (target !== main && target.parentElement !== main)) return;
    const top = flowTop(target);
    if (top === null) return;
    event.preventDefault();
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    scrollTo({ top: Math.max(0, top - pad - margin), behavior: 'smooth' });
    history.pushState(null, '', `#${id}`);
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* Looping decoration holds still while it is off screen. */
  const pause = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('is-paused', !e.isIntersecting);
  });
  [hero, expand].forEach((el) => el && pause.observe(el));

  /* The lit phone scans: the photos wipe into the estimate behind the
     scan line and back, a few times, then it rests on the estimate. It
     holds while off screen or in a hidden tab; under reduced motion it
     simply shows the estimate. */
  if (hero) {
    const HOLD = 3000, WIPE = 1200, WIPES = 5;   // odd, so it ends on the price
    let wipes = 0, timer = 0, visible = false;
    const schedule = () => {
      if (!timer && visible && !document.hidden && !reduced.matches && wipes < WIPES) {
        timer = setTimeout(wipe, wipes ? HOLD + WIPE : HOLD);
      }
    };
    const wipe = () => {
      timer = 0;
      if (!visible || document.hidden || reduced.matches) return;
      hero.dataset.state = hero.dataset.state === 'scan' ? 'price' : 'scan';
      hero.classList.add('is-wiping');
      setTimeout(() => hero.classList.remove('is-wiping'), WIPE);
      wipes++;
      schedule();
    };
    const rest = () => {
      clearTimeout(timer); timer = 0; wipes = WIPES;
      if (hero.dataset.state === 'price') return;
      hero.dataset.state = 'price';
      // Still a scan pass, not a jump cut: the line rides the wipe down.
      hero.classList.add('is-wiping');
      setTimeout(() => hero.classList.remove('is-wiping'), WIPE);
    };
    restScan = () => { if (hero.dataset.state !== 'price' || wipes < WIPES) rest(); };
    /* The clock runs off the lit phone itself, not the section. On a phone
       the hero copy fills the first screen and the device starts below the
       fold; timed off the section, the first wipe landed before anyone had
       seen the photos screen. Wait until most of the phone is on screen. */
    const litPhone = hero.querySelector('.rig__main') || hero;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && e.intersectionRatio >= 0.69;
      if (!visible) { clearTimeout(timer); timer = 0; }
      schedule();
    }, { threshold: [0, 0.7] }).observe(litPhone);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', () => (reduced.matches ? rest() : schedule()));
    if (reduced.matches) rest();
  }

  /* The match cut. As the page starts to scroll, the side phones fold in
     (everywhere) and, where the hero is pinned, the lit phone
     glides to exactly where the opening card's phone waits below — same
     centre, same width — so the scan line that lifts the hero passes from
     one phone straight into the other. Mobile pins the bottom of its
     taller hero with native sticky positioning before the glide starts.
     Measured from layout, never from the moving rig. */
  const travelling = matchMedia('(prefers-reduced-motion: no-preference)');
  const rig = hero && hero.querySelector('.rig');
  const fan = hero && hero.querySelector('.rig__fan');
  const pin = hero && hero.querySelector('.spot-hero__pin');
  const heroPhone = hero && hero.querySelector('.rig__main');
  const cardStage = document.querySelector('.expand__stage');
  const cardPhone = document.querySelector('.expand__main .capture-device');
  let cut = null;

  function measureCut() {
    cut = null;
    setFlag(hero, 'has-native-cut', false);
    if (!rig || !cardPhone || !travelling.matches) return;
    const pinned = getComputedStyle(pin).position === 'sticky';
    if (!pinned) { queue(); return; }
    put(hero, '--hero-pin-height', `${pin.offsetHeight}px`);
    const held = rig.style.transform;
    rig.style.transform = 'none';
    const r = rig.getBoundingClientRect();
    const top = (pinned ? pin : hero).getBoundingClientRect().top;
    const cx = r.left + fan.offsetLeft + fan.offsetWidth / 2;
    const cy = r.top - top + fan.offsetTop + fan.offsetHeight / 2;
    rig.style.transformOrigin = `${(cx - r.left).toFixed(1)}px ${(cy - (r.top - top)).toFixed(1)}px`;
    rig.style.transform = held;     // put() already knows this value
    /* the card's phone, from layout: offsets summed up to the stage, which
       is held at the top of the screen when the cut happens */
    let cardY = cardPhone.offsetHeight / 2;
    for (let el = cardPhone; el && el !== cardStage; el = el.offsetParent) cardY += el.offsetTop;
    const vh = innerWidth <= 960 ? cardStage.offsetHeight : innerHeight;
    cut = {
      pinned,
      height: pin.offsetHeight,
      cx, cy,                                   // the phone's centre, in its frame
      tx: cardStage.offsetWidth / 2, ty: cardY, // where the card's phone will be
      k: cardPhone.offsetWidth / heroPhone.offsetWidth,
      // A short desktop window can be smaller than the pin's minimum height.
      native: timeline && (innerWidth <= 960 || pin.offsetHeight === vh),
      mobile: innerWidth <= 960,
    };
    if (cut.native) {
      /* Measure once; CSS handles the moving phone on the scroll timeline,
         including the compensation while its parent lifts away. */
      const top = hero.getBoundingClientRect().top + scrollY;
      const pinTop = Math.min(0, vh - cut.height);
      put(rig, 'transform', null);
      put(hero, '--hero-from', `${top + Math.max(0, cut.height - vh)}px`);
      put(hero, '--hero-held', `${top + hero.offsetHeight - vh}px`);
      put(hero, '--hero-to', `${top + hero.offsetHeight}px`);
      put(hero, '--hero-cut-x', `${cut.tx - cut.cx}px`);
      put(hero, '--hero-cut-y', `${cut.ty - pinTop - cut.cy}px`);
      put(hero, '--hero-cut-scale', String(cut.k));
      put(hero, '--hero-lift-distance', `${vh}px`);
      setFlag(hero, 'has-native-cut', true);
    }
    queue();
  }

  function travel(heroR, boxTop, heroH, vh) {
    if (!hero) return;
    // An unpinned hero scrolls with the page. Keep the fan open so it is
    // still visible when the phones enter a short WebView viewport.
    if (!travelling.matches || !cut) {
      put(rig, 'transform', null);
      put(hero, '--hp', null);
      setFlag(hero, 'is-travelling', false);
      setFlag(hero, 'is-cleared', false);
      return;
    }
    /* A tall mobile hero scrolls normally until its bottom is visible;
       only then does the pinned hold drive the glide. */
    const pinH = cut.height;
    const hold = Math.max(heroH - pinH, vh * 0.3);
    const hp = clamp((-heroR.top - Math.max(0, pinH - vh)) / hold);
    const moving = hp > 0.005;
    // Native mobile animates the surround together with the phone.
    const nativeSurround = cut.native && cut.mobile;
    put(hero, '--hp', nativeSurround ? null : hp.toFixed(4));
    setFlag(hero, 'is-travelling', moving && !nativeSurround);
    if (moving) {
      // Do not replay the side phones' entrance when returning to the top.
      if (!nativeSurround) setFlag(hero, 'has-travelled', true);
      restScan();
    }
    setFlag(hero, 'is-cleared', hp > 0.56);     // copy fully faded: out of reach too
    if (cut.native) return;                    // the browser handles counter-scroll
    const e = ease(hp);
    const y = boxTop + cut.cy;                  // where the phone is now, untouched
    put(rig, 'transform', moving
      ? `translate3d(${((cut.tx - cut.cx) * e).toFixed(1)}px, ${((cut.ty - y) * e).toFixed(1)}px, 0) scale(${(1 + (cut.k - 1) * e).toFixed(4)})`
      : null);
  }

  if (hero) {
    measureCut();
    const cutWidthChanged = widthWatch();
    addEventListener('resize', () => { if (cutWidthChanged()) measureCut(); }, { passive:true });
    travelling.addEventListener('change', measureCut);
    addEventListener('load', measureCut);
    if (document.fonts) document.fonts.ready.then(measureCut);
    const cutResize = new ResizeObserver(measureCut);
    cutResize.observe(hero.querySelector('.spot-hero__inner'));
    cutResize.observe(pin);
  }

  /* The hero rig turns a few degrees toward the pointer — the
     interactive-3D half of the Spline reference, kept shallow. */
  if (hero) {
    let tilt = 0, tx = 0, ty = 0;
    const apply = () => {
      tilt = 0;
      hero.style.setProperty('--tx', tx.toFixed(3));
      hero.style.setProperty('--ty', ty.toFixed(3));
    };
    hero.addEventListener('pointermove', (event) => {
      if (reduced.matches || !finePointer.matches) return;
      const rect = hero.getBoundingClientRect();
      tx = (event.clientX - rect.left) / rect.width * 2 - 1;
      ty = (event.clientY - rect.top) / rect.height * 2 - 1;
      if (!tilt) tilt = requestAnimationFrame(apply);
    }, { passive:true });
    hero.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!tilt) tilt = requestAnimationFrame(apply);
    });
  }

  const buttons = [...document.querySelectorAll('[data-showcase]')];
  const devices = [...document.querySelectorAll('[data-device]')];
  const galleryCount = devices.length;
  const caption = document.querySelector('.showcase-caption');
  const captions = [
    'Set your service area to see nearby repair requests.',
    'Review the offers you’ve sent, including prices and repair dates.',
    'Check drop-off and pickup dates or message the customer from the booking.'
  ];
  let active = -1;
  let placed = 0;
  let scrollChapter = 0;
  let manuallySelected = false;
  let galleryFrame = 0;
  const mobileGallery = matchMedia('(max-width: 599px)');

  /* the tabs and the caption follow whichever phone is nearest the front */
  function setActive(index) {
    if (index === active) return;
    active = index;
    buttons.forEach((button, i) => {
      button.classList.toggle('is-active', i === index);
      button.setAttribute('aria-pressed', String(i === index));
    });
    devices.forEach((device, i) => device.setAttribute('aria-hidden', String(i !== index)));
    caption.textContent = window.snapT ? window.snapT(captions[index]) : captions[index];
  }

  function galleryOffset(index, position) {
    const half = galleryCount / 2;
    return (index - position + galleryCount + half) % galleryCount - half;
  }

  /* Give crossing phones enough room on narrow screens that the stacking
     change happens in the gap between them. The far phone wraps at zero opacity. */
  function placeGallery(position, selected) {
    placed = (position + galleryCount) % galleryCount;
    const index = Math.round(placed) % galleryCount;
    const fraction = placed % 1;
    const mobile = mobileGallery.matches;
    const passing = mobile ? 4 * fraction * (1 - fraction) : 0;
    const spread = mobile ? 145 + 80 * passing ** 2 : 280;
    devices.forEach((device, i) => {
      const d = galleryOffset(i, placed);
      const near = Math.min(1, Math.abs(d));
      const fade = clamp((1.5 - Math.abs(d)) * 2);
      put(device, 'transform', `translateX(${(d * spread).toFixed(1)}px) translateY(${(near * 60).toFixed(1)}px) rotate(${(d * (12 - 4 * passing)).toFixed(2)}deg) scale(${(1 - near * 0.16).toFixed(4)})`);
      put(device, 'opacity', ((1 - near * 0.5) * fade).toFixed(3));
      put(device, 'zIndex', i === index ? '3' : '1');
    });
    setActive(selected ?? index);
  }

  function followGallery(position) {
    const chapter = Math.round(position);
    // A tap stays selected until scrolling reaches another chapter.
    if (chapter !== scrollChapter) {
      scrollChapter = chapter;
      manuallySelected = false;
      cancelAnimationFrame(galleryFrame);
      galleryFrame = 0;
    }
    if (!manuallySelected && position !== placed) placeGallery(position);
  }

  function selectGallery(index) {
    manuallySelected = true;
    cancelAnimationFrame(galleryFrame);
    galleryFrame = 0;
    const from = placed;
    const distance = galleryOffset(index, from);
    if (reduced.matches || Math.abs(distance) < 0.001) {
      placeGallery(index);
      return;
    }
    setActive(index);
    const start = performance.now();
    const duration = 300;
    function animate(time) {
      const progress = clamp((time - start) / duration);
      placeGallery(from + distance * ease(progress), index);
      galleryFrame = progress < 1 ? requestAnimationFrame(animate) : 0;
    }
    galleryFrame = requestAnimationFrame(animate);
  }
  buttons.forEach((button, index) => button.addEventListener('click', () => selectGallery(index)));
  mobileGallery.addEventListener('change', () => placeGallery(placed, active));
  reduced.addEventListener('change', () => {
    if (reduced.matches && galleryFrame) selectGallery(active);
  });
  addEventListener('crashpricer:lang', () => { const i = active; active = -1; setActive(i); });
  placeGallery(0);

  /* Decode the screenshots ahead of time, one at a time while the page is
     idle, so a phone that scrolls into view for the first time does not
     hold the scroll up while its image is decoded. */
  addEventListener('load', () => {
    const pending = [...document.querySelectorAll('img[src*="assets/app/web/"]:not([loading="lazy"])')];
    const done = new Set();
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 120));
    const next = () => {
      const img = pending.shift();
      if (!img) return;
      const src = img.currentSrc || img.src;
      if (done.has(src) || !img.decode) { idle(next); return; }
      done.add(src);
      img.decode().catch(() => {}).then(() => idle(next));
    };
    idle(next);
  });
})();
