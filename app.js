(() => {
  "use strict";

  /* 1. Sticky Header Separation */
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 32);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* 2. Mobile Navigation Drawer */
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (navToggle && mobileNav) {
    const closeMobileNav = () => {
      mobileNav.hidden = true;
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
    };

    navToggle.addEventListener("click", () => {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      navToggle.setAttribute("aria-expanded", String(willOpen));
      navToggle.setAttribute(
        "aria-label",
        willOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  /* 3. Necromancer Flagship Showcase Switcher */
  const necroTabs = Array.from(document.querySelectorAll(".necro-tab"));
  const necroImg = document.getElementById("necro-stage-img");
  const necroCaption = document.getElementById("necro-stage-caption");

  const activateNecroTab = (tab) => {
    necroTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (necroImg && tab.dataset.src) {
      necroImg.src = tab.dataset.src;
      necroImg.alt = tab.dataset.alt || "";
    }
    if (necroCaption && tab.dataset.caption) {
      necroCaption.textContent = tab.dataset.caption;
    }
  };

  necroTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateNecroTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = necroTabs[(idx + 1) % necroTabs.length];
        next.focus();
        activateNecroTab(next);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = necroTabs[(idx - 1 + necroTabs.length) % necroTabs.length];
        prev.focus();
        activateNecroTab(prev);
      }
    });
  });

  /* 4. Seven Classes Data & Accessible Tablist */
  const CLASS_DATA = {
    necromancer: {
      name: "Necromancer",
      meta: "Cloth armor · Will and Shards · Demonic pet summoner",
      summary:
        "Commands the permanent Ash-Fiend demon pet alongside timed Boneguard burst summons, draining life and unleashing ash and crimson devastation across the battlefield.",
      identity:
        "Cloth caster with bone staff, zero shields or swords, backed by permanent pet control.",
      companion:
        "Permanent Ash-Fiend demon pet plus timed Summon Boneguard guardian.",
      spells:
        "Blight (Lv 22), Soul Siphon (Lv 26), Grim Harvest (Lv 30), Crimson Cataclysm (Lv 35), Abyssal Reckoning (Lv 40 capstone)."
    },
    warrior: {
      name: "Warrior",
      meta: "Plate armor · Rage · Pure martial frontline",
      summary:
        "A disciplined steel frontline fighter building Rage through direct melee strikes, leaps, and shockwaves without magic casting poses.",
      identity:
        "Plate cuirasses, greatswords or one-handed weapon and heater shield, pure martial melee combat.",
      companion: "None. Relies on plate defense, leaps, and shockwave control.",
      spells:
        "Heroic Leap (Lv 22), Force Nova (Lv 26), Earthshaker (Lv 32), Spearfall Judgement (Lv 40 capstone)."
    },
    rogue: {
      name: "Rogue",
      meta: "Leather armor · Energy and Combo · Pure martial skirmisher",
      summary:
        "Strikes from shadow with twin daggers and rapid combo finishers, slipping past danger with Cloak of Shadows and Shadow Dance.",
      identity:
        "Hooded leather armor and twin daggers, pure martial melee agility with zero shields.",
      companion: "None. Relies on stealth, mobility, and high-tempo melee bursts.",
      spells:
        "Cloak of Shadows (Lv 24), Phantom Blades (Lv 30), Shadow Dance (Lv 35), Starburst Severance (Lv 40 capstone)."
    },
    ranger: {
      name: "Ranger",
      meta: "Leather armor · Focus · Ranged marksman and beast companion",
      summary:
        "Controls range with recurve bow volleys, frost traps, and disengagement while fighting beside a loyal Ash-Hound companion.",
      identity:
        "Leather armor and recurve bow, zero shields, pairing Focus management with kiting and traps.",
      companion:
        "Permanent Ash-Hound beast companion controlled through the Pet Unit Frame and 7-button Pet Bar.",
      spells:
        "Shock Bolt (Lv 24), Volley of Thorns (Lv 30), Bestial Wrath (Lv 35), Volt Lance (Lv 40 capstone)."
    },
    mage: {
      name: "Mage",
      meta: "Cloth armor · Will and Mana · Elemental arcanist",
      summary:
        "Channels fire, frost, storm, and time magic from range, opening with Emberbolt and Rimebolt before unlocking sweeping elemental rings and tempests.",
      identity:
        "Cloth robes and runed staff, zero shields or swords, built around cast-time discipline and crowd control.",
      companion: "None. Relies on Chrono Veil haste, slows, and high elemental burst.",
      spells:
        "Frost Breath (Lv 22), Inferno Ring (Lv 26), Storm Tether (Lv 30), Chrono Veil (Lv 35), Glacial Tempest (Lv 40 capstone)."
    },
    cleric: {
      name: "Cleric",
      meta: "Cloth armor · Will and Vitality · Healer-first protector",
      summary:
        "Built as a dedicated healer first, carrying 14 healing and protective spells alongside four offensive rites to sustain allies through dungeon encounters.",
      identity:
        "Cloth vestments and staff, zero shields, anchored by shields, restorative casts, and astral judgment.",
      companion: "None. Sustains self and allies with protective wards and healing rites.",
      spells:
        "Aether Shield (Lv 24), Sanguine Lance (Lv 28), Crimson Font (Lv 34), Astral Tarot Array (Lv 40 capstone)."
    },
    paladin: {
      name: "Paladin",
      meta: "Plate armor · Holy Power · Armored defender and light-bringer",
      summary:
        "Wields plate armor, kite shields, and Holy Power to hold ground, call down protective wards, and shatter darkness with solar judgment.",
      identity:
        "Plate armor with greatsword or sword and shield, blending frontline resilience with holy utility.",
      companion: "None. Stands firm through shields, wards, and holy self-sustainment.",
      spells:
        "Ward (Lv 24), Crescent Cleave (Lv 28), Sunfire Banner (Lv 34), Solar Judgement (Lv 40 capstone)."
    }
  };

  const classTabs = Array.from(document.querySelectorAll(".class-tab"));
  const classPanel = document.getElementById("class-panel");
  const elName = document.getElementById("class-name");
  const elMeta = document.getElementById("class-meta");
  const elSummary = document.getElementById("class-summary");
  const elIdentity = document.getElementById("class-identity");
  const elCompanion = document.getElementById("class-companion");
  const elSpells = document.getElementById("class-spells");

  const selectClass = (tab) => {
    const key = tab.dataset.class;
    const data = CLASS_DATA[key];
    if (!data) return;

    classTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (classPanel) classPanel.setAttribute("aria-labelledby", tab.id);
    if (elName) elName.textContent = data.name;
    if (elMeta) elMeta.textContent = data.meta;
    if (elSummary) elSummary.textContent = data.summary;
    if (elIdentity) elIdentity.textContent = data.identity;
    if (elCompanion) elCompanion.textContent = data.companion;
    if (elSpells) elSpells.textContent = data.spells;
  };

  classTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectClass(tab));
    tab.addEventListener("keydown", (event) => {
      let targetIdx = null;
      if (event.key === "ArrowRight") targetIdx = (idx + 1) % classTabs.length;
      else if (event.key === "ArrowLeft") targetIdx = (idx - 1 + classTabs.length) % classTabs.length;
      else if (event.key === "Home") targetIdx = 0;
      else if (event.key === "End") targetIdx = classTabs.length - 1;

      if (targetIdx !== null) {
        event.preventDefault();
        classTabs[targetIdx].focus();
        selectClass(classTabs[targetIdx]);
      }
    });
  });

  /* 5. Accessible Media Gallery Lightbox */
  const galleryTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCount = document.getElementById("lightbox-count");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const closeTargets = Array.from(document.querySelectorAll("[data-lightbox-close]"));

  let currentIndex = 0;
  let lastTrigger = null;

  const galleryItems = galleryTriggers.map((btn) => {
    const img = btn.querySelector("img");
    const fig = btn.closest("figure");
    const cap = fig ? fig.querySelector("figcaption") : null;
    return {
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: cap ? cap.textContent.trim() : ""
    };
  });

  const renderLightbox = (index) => {
    const total = galleryItems.length;
    currentIndex = (index + total) % total;
    const item = galleryItems[currentIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxCount) lightboxCount.textContent = `${currentIndex + 1} / ${total}`;
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    lastTrigger = trigger;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  galleryTriggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => openLightbox(idx, btn));
  });

  closeTargets.forEach((el) => el.addEventListener("click", closeLightbox));
  if (btnPrev) btnPrev.addEventListener("click", () => renderLightbox(currentIndex - 1));
  if (btnNext) btnNext.addEventListener("click", () => renderLightbox(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowLeft") renderLightbox(currentIndex - 1);
    else if (event.key === "ArrowRight") renderLightbox(currentIndex + 1);
  });
})();
