import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/cinzel-decorative/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './styles.css';

import { ZONES, NECRO_VIEWS, CLASSES, ROADMAP, GALLERY, DEV_UPDATES } from './data.js';
import { initEmbers } from './embers.js';

document.documentElement.classList.add('js-ready');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
   Header scroll separation & mobile navigation drawer
   -------------------------------------------------------------------------- */
const header = document.getElementById('site-header');
const navToggle = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('mobile-nav');

function updateHeaderScroll() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 36);
}
updateHeaderScroll();
window.addEventListener('scroll', updateHeaderScroll, { passive: true });

function setMobileNavOpen(open) {
  if (!navToggle || !mobileNav) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  mobileNav.hidden = !open;
}

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setMobileNavOpen(!isOpen);
  });

  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMobileNavOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setMobileNavOpen(false);
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   Hero embers & subtle scroll parallax
   -------------------------------------------------------------------------- */
initEmbers(document.getElementById('hero-embers'));

const heroArt = document.querySelector('.hero-art');
if (heroArt && !reducedMotion) {
  let ticking = false;
  function updateParallax() {
    ticking = false;
    if (window.innerWidth < 768) {
      heroArt.style.transform = 'scale(1.02)';
      return;
    }
    const y = Math.min(window.scrollY, 900);
    const offset = y * 0.14;
    heroArt.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.05)`;
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
  updateParallax();
}

/* --------------------------------------------------------------------------
   Smooth scroll reveals
   -------------------------------------------------------------------------- */
const revealEls = document.querySelectorAll('[data-reveal]');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -12px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
   Interactive 7-Zone Vaelor Map Explorer
   -------------------------------------------------------------------------- */
const mapWrap = document.getElementById('atlas-map-wrap');
const zoneList = document.getElementById('zone-list');
const zoneMeta = document.getElementById('zone-detail-meta');
const zoneTitle = document.getElementById('zone-detail-title');
const zoneSummary = document.getElementById('zone-detail-summary');
const zoneLandmarks = document.getElementById('zone-detail-landmarks');

function renderAtlas() {
  if (!mapWrap || !zoneList) return;

  ZONES.forEach((zone, index) => {
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'atlas-pin' + (index === 0 ? ' is-active' : '');
    pin.style.left = `${zone.x}%`;
    pin.style.top = `${zone.y}%`;
    pin.dataset.zoneId = zone.id;
    pin.setAttribute('aria-label', `${zone.name} (${zone.levels})`);
    pin.innerHTML = '<span class="atlas-pin-core" aria-hidden="true"></span>';
    pin.addEventListener('click', () => selectZone(zone.id));
    mapWrap.appendChild(pin);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zone-btn' + (index === 0 ? ' is-active' : '');
    btn.dataset.zoneId = zone.id;
    btn.setAttribute('aria-pressed', String(index === 0));
    btn.innerHTML = `
      <span class="zone-btn-name">${zone.name}</span>
      <span class="zone-btn-lvl">${zone.levels}</span>
    `;
    btn.addEventListener('click', () => selectZone(zone.id));
    zoneList.appendChild(btn);
  });

  selectZone(ZONES[0].id);
}

function selectZone(id) {
  const zone = ZONES.find((z) => z.id === id);
  if (!zone) return;

  document.querySelectorAll('.atlas-pin').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.zoneId === id);
  });
  document.querySelectorAll('.zone-btn').forEach((el) => {
    const active = el.dataset.zoneId === id;
    el.classList.toggle('is-active', active);
    el.setAttribute('aria-pressed', String(active));
  });

  if (zoneMeta) zoneMeta.textContent = `${zone.levels} · ${zone.tag}`;
  if (zoneTitle) zoneTitle.textContent = zone.name;
  if (zoneSummary) zoneSummary.textContent = zone.summary;
  if (zoneLandmarks) zoneLandmarks.textContent = `Key landmarks: ${zone.landmarks}`;
}

renderAtlas();

/* --------------------------------------------------------------------------
   Necromancer Showcase Switcher (ARIA Tablist)
   -------------------------------------------------------------------------- */
const necroTabsEl = document.getElementById('necro-tabs');
const necroImgBox = document.getElementById('necro-img-box');
const necroImg = document.getElementById('necro-stage-img');
const necroCaption = document.getElementById('necro-stage-caption');

function setNecroView(index) {
  const view = NECRO_VIEWS[index];
  if (!view || !necroImg || !necroCaption) return;

  necroImg.style.opacity = '0.35';
  window.setTimeout(() => {
    necroImg.src = view.src;
    necroImg.alt = view.alt;
    necroCaption.textContent = view.caption;
    if (necroImgBox) {
      necroImgBox.classList.toggle('is-contain', view.id === 'boneguard');
    }
    necroImg.style.opacity = '1';
  }, reducedMotion ? 0 : 90);

  if (necroTabsEl) {
    necroTabsEl.querySelectorAll('[role="tab"]').forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
  }
}

if (necroTabsEl) {
  NECRO_VIEWS.forEach((view, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = 'necro-tab' + (i === 0 ? ' is-active' : '');
    btn.setAttribute('aria-selected', String(i === 0));
    btn.tabIndex = i === 0 ? 0 : -1;
    btn.textContent = view.label;
    btn.addEventListener('click', () => setNecroView(i));
    necroTabsEl.appendChild(btn);
  });

  necroTabsEl.addEventListener('keydown', (event) => {
    const tabs = Array.from(necroTabsEl.querySelectorAll('[role="tab"]'));
    const cur = tabs.indexOf(document.activeElement);
    if (cur < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (cur + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
    if (next >= 0) {
      event.preventDefault();
      tabs[next].focus();
      setNecroView(next);
    }
  });
}

/* --------------------------------------------------------------------------
   Seven Playable Classes Browser (ARIA Tablist)
   -------------------------------------------------------------------------- */
const classTabsEl = document.getElementById('class-tabs');
const classPanel = document.getElementById('class-panel');
const className = document.getElementById('class-name');
const classStatus = document.getElementById('class-status');
const classMeta = document.getElementById('class-meta');
const classSummary = document.getElementById('class-summary');
const classIdentity = document.getElementById('class-identity');
const classCompanion = document.getElementById('class-companion');
const classSpells = document.getElementById('class-spells');

function selectClass(index) {
  const cls = CLASSES[index];
  if (!cls) return;

  if (className) className.textContent = cls.name;
  if (classStatus) classStatus.textContent = cls.status;
  if (classMeta) classMeta.textContent = cls.meta;
  if (classSummary) classSummary.textContent = cls.summary;
  if (classIdentity) classIdentity.textContent = cls.identity;
  if (classCompanion) classCompanion.textContent = cls.companion;
  if (classSpells) classSpells.textContent = cls.spells;
  if (classPanel) classPanel.setAttribute('aria-labelledby', `tab-${cls.id}`);

  if (classTabsEl) {
    classTabsEl.querySelectorAll('[role="tab"]').forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
  }
}

if (classTabsEl) {
  CLASSES.forEach((cls, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.id = `tab-${cls.id}`;
    btn.className = 'class-tab' + (i === 0 ? ' is-active' : '');
    btn.setAttribute('aria-selected', String(i === 0));
    btn.setAttribute('aria-controls', 'class-panel');
    btn.tabIndex = i === 0 ? 0 : -1;
    btn.textContent = cls.name;
    btn.addEventListener('click', () => selectClass(i));
    classTabsEl.appendChild(btn);
  });

  classTabsEl.addEventListener('keydown', (event) => {
    const tabs = Array.from(classTabsEl.querySelectorAll('[role="tab"]'));
    const cur = tabs.indexOf(document.activeElement);
    if (cur < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (cur + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next >= 0) {
      event.preventDefault();
      tabs[next].focus();
      selectClass(next);
    }
  });
}

/* --------------------------------------------------------------------------
   Render Roadmap, Gallery & Dev Updates from data.js
   -------------------------------------------------------------------------- */
const roadmapList = document.getElementById('roadmap-list');
if (roadmapList) {
  roadmapList.innerHTML = ROADMAP.map(
    (entry) => `
      <li class="roadmap-item${entry.active ? ' is-active' : ''}">
        <div class="roadmap-head">
          <h3>${entry.phase}: ${entry.title}</h3>
          <span class="roadmap-status">${entry.status}</span>
        </div>
        <ul class="roadmap-bullets">
          ${entry.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </li>
    `
  ).join('');
}

const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) {
  galleryGrid.innerHTML = GALLERY.map(
    (item, idx) => `
      <figure class="gallery-item${item.wide ? ' is-wide' : ''}">
        <button
          class="gallery-trigger"
          type="button"
          data-gallery-index="${idx}"
          aria-label="Open screenshot: ${item.title}"
        >
          <img
            src="${item.thumb}"
            srcset="${item.thumb} ${item.thumbW || 720}w, ${item.src} ${item.srcW || 1440}w"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, ${item.wide ? '66vw' : '33vw'}"
            alt="${item.alt}"
            loading="lazy"
            decoding="async"
          >
        </button>
        <figcaption>${item.title}</figcaption>
      </figure>
    `
  ).join('');
}

const updatesList = document.getElementById('updates-list');
if (updatesList) {
  updatesList.innerHTML = DEV_UPDATES.map(
    (entry) => `
      <li class="update-row">
        <span class="update-label">${entry.label}</span>
        <div class="update-body">
          <h3>${entry.title}</h3>
          <p>${entry.body}</p>
        </div>
      </li>
    `
  ).join('');
}

/* --------------------------------------------------------------------------
   Accessible Media Lightbox
   -------------------------------------------------------------------------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCount = document.getElementById('lightbox-count');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let activeGalleryIndex = 0;
let lastTrigger = null;

function showLightboxSlide(index) {
  const safe = (index + GALLERY.length) % GALLERY.length;
  activeGalleryIndex = safe;
  const item = GALLERY[safe];
  if (lightboxImg) {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
  }
  if (lightboxCaption) {
    lightboxCaption.textContent = `${item.title} — ${item.caption}`;
  }
  if (lightboxCount) {
    lightboxCount.textContent = `${safe + 1} / ${GALLERY.length}`;
  }
}

function openLightbox(index, trigger) {
  if (!lightbox) return;
  lastTrigger = trigger || document.activeElement;
  showLightboxSlide(index);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = lightbox.querySelector('.lightbox-close');
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
  }
}

if (galleryGrid) {
  galleryGrid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-gallery-index]');
    if (!trigger) return;
    openLightbox(Number(trigger.dataset.galleryIndex), trigger);
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target.closest('[data-lightbox-close]')) {
      closeLightbox();
    }
  });
}

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', () => showLightboxSlide(activeGalleryIndex - 1));
}
if (lightboxNext) {
  lightboxNext.addEventListener('click', () => showLightboxSlide(activeGalleryIndex + 1));
}

document.addEventListener('keydown', (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showLightboxSlide(activeGalleryIndex - 1);
  if (event.key === 'ArrowRight') showLightboxSlide(activeGalleryIndex + 1);
});
