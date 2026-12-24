import { SITE_CONFIG, getWhatsAppUrl } from "./config.js";
import { MountainWorld } from "./world/MountainWorld.js";
import { initSpatialStages } from "./world/SpatialUI.js";
import { Hero } from "./components/Hero.js";
import { IntroSection } from "./components/IntroSection.js";
import { ImmersiveProperty } from "./components/ImmersiveProperty.js";
import { MoodSelector } from "./components/MoodSelector.js";
import { RoomShowcase } from "./components/RoomShowcase.js";
import { ExperienceSection } from "./components/ExperienceSection.js";
import { LocationSection } from "./components/LocationSection.js";
import { OpeningForm } from "./components/OpeningForm.js";
import { Footer } from "./components/Footer.js";

document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

// 1. Render modular sections from central config
const mainEl = document.getElementById("main");
const footerMount = document.getElementById("footerMount");

if (mainEl) {
  mainEl.innerHTML = [
    Hero(SITE_CONFIG),
    IntroSection(),
    ImmersiveProperty(SITE_CONFIG),
    MoodSelector(SITE_CONFIG),
    RoomShowcase(SITE_CONFIG),
    ExperienceSection(SITE_CONFIG),
    LocationSection(SITE_CONFIG),
    OpeningForm(SITE_CONFIG),
  ].join("");
}

if (footerMount) {
  footerMount.innerHTML = Footer(SITE_CONFIG);
}

// 2. Smooth inertial scrolling (Lenis + GSAP ScrollTrigger)
gsap.registerPlugin(ScrollTrigger);

let lenis = null;
if (!reducedMotion && typeof Lenis !== "undefined") {
  lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.92,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Anchor links scroll smoothly
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    if (!id || id === "#" || id === "#privacy-note") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    }
  });
});

// Header surface shift & top scroll-thread progress
const header = document.getElementById("siteHeader");
const scrollThread = document.getElementById("scrollThread");
const syncHeaderAndThread = () => {
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.65);
  }
  if (scrollThread) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    scrollThread.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
};
window.addEventListener("scroll", syncHeaderAndThread, { passive: true });
syncHeaderAndThread();

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const mobileNavDrawer = document.getElementById("mobileNavDrawer");
if (navToggle && mobileNavDrawer) {
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    mobileNavDrawer.hidden = open;
  });
  mobileNavDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileNavDrawer.hidden = true;
    });
  });
}

// 3. Quiet Mist Opening Veil
function initMistVeil() {
  const veil = document.getElementById("mistVeil");
  const bar = document.getElementById("mistVeilBar");
  if (!veil) return Promise.resolve();

  if (reducedMotion) {
    veil.remove();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        veil.remove();
        resolve();
      },
    });
    tl.to(bar, { scaleX: 1, duration: 0.35 })
      .to(veil, { opacity: 0, yPercent: -4, duration: 0.48, ease: "power2.out" }, "+=0.05");
  });
}

// 4. Masked Staggered Word Reveal Helper (accessible aria-label preserved)
function escapeHTML(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function splitMaskedReveal(element) {
  if (element.dataset.maskedRevealReady === "true") return;
  const text = element.textContent.trim();
  element.setAttribute("aria-label", text);
  element.innerHTML = text
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      return `<span class="word-mask" aria-hidden="true"><span class="word">${escapeHTML(part)}</span></span>`;
    })
    .join("");
  element.dataset.maskedRevealReady = "true";
  element.classList.add("is-split");
}

function initMaskedReveals() {
  if (reducedMotion) return;

  document.querySelectorAll("[data-masked-reveal]").forEach((element) => {
    splitMaskedReveal(element);
    const words = element.querySelectorAll(".word");
    const isHero = Boolean(element.closest("#hero"));

    if (isHero) {
      gsap.fromTo(
        words,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.035,
        }
      );
      return;
    }

    gsap.set(words, { yPercent: 105 });
    const revealWords = () => {
      if (element.dataset.revealed === "true") return;
      element.dataset.revealed = "true";
      gsap.to(words, {
        yPercent: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.03,
        overwrite: true,
      });
    };

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      revealWords();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)) {
          revealWords();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(element);
  });
}

// 5. Real-Time Three.js 3D Mountain & Mist World + Fallback Parallax
const heroStage = document.getElementById("heroStage");
const heroContent = document.getElementById("heroContent");

const world = new MountainWorld(heroStage, {
  reducedMotion,
  isTouch,
  farPhotoSrc: SITE_CONFIG.assets.moodMist.src,
  nearPhotoSrc: SITE_CONFIG.assets.moodForest.src,
});

if (world.available && heroStage) {
  heroStage.classList.add("has-webgl");
}

if (!reducedMotion) {
  // Deterministic scroll conductor driving the 3D camera journey
  ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
    onUpdate: (self) => {
      if (world.available) {
        world.setScrollProgress(self.progress);
      }
    },
  });

  if (!world.available) {
    // Fallback layered CSS/DOM parallax if WebGL context is disabled
    const heroMist = document.getElementById("heroMist");
    const layers = [...document.querySelectorAll(".hero-layer[data-depth]")];
    gsap.to(heroStage, {
      scale: 1.08,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
    });
    if (heroMist) {
      gsap.to(heroMist, {
        opacity: 0.25,
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
    }
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0");
      gsap.to(layer, {
        yPercent: depth * 22,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
    });
  }

  gsap.to(heroContent, {
    y: -56,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "75% top",
      scrub: true,
    },
  });

  // 6. Intro expanding rule & gentle scroll reveals
  document.querySelectorAll("[data-reveal-rule]").forEach((rule) => {
    gsap.fromTo(
      rule,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: { trigger: rule, start: "top 88%", once: true },
      }
    );
  });

  document.querySelectorAll("[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      }
    );
  });

  document.querySelectorAll("[data-reveal-mask]").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.3 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      }
    );
  });

  // 7. Property image 15% vertical scroll parallax
  document.querySelectorAll(".property-parallax-img").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -10 },
      {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: img.closest(".property-frame"),
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  // 8. Topographic contour line animation on scroll
  document.querySelectorAll(".contour-line").forEach((path) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len * 0.45}`;
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#topoMap",
        start: "top 85%",
        end: "bottom 40%",
        scrub: true,
      },
    });
  });
}

// 9. Initialize 2.5D spatial tilt stages & choreographed intro sequence
initSpatialStages({ reducedMotion, isTouch });
initMistVeil().then(() => {
  initMaskedReveals();
  ScrollTrigger.refresh();
});

// 10. Interactive Mood Selector (desktop hover/click + mobile touch swipe)
const moodSection = document.getElementById("moods");
if (moodSection) {
  const moods = JSON.parse(moodSection.dataset.moods || "[]");
  const bgImg = document.getElementById("moodBgImg");
  const tintEl = document.getElementById("moodTint");
  const copyEl = document.getElementById("moodCopy");
  const tabs = [...moodSection.querySelectorAll(".mood-tab")];
  let activeIndex = 0;

  const selectMood = (id) => {
    const idx = moods.findIndex((m) => m.id === id);
    if (idx === -1) return;
    activeIndex = idx;
    const mood = moods[idx];

    tabs.forEach((t) => {
      const active = t.dataset.moodId === id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (bgImg && bgImg.getAttribute("src") !== mood.image) {
      bgImg.classList.add("is-swapping");
      copyEl?.classList.add("is-swapping");
      setTimeout(() => {
        bgImg.src = mood.image;
        bgImg.alt = mood.alt;
        if (tintEl) tintEl.style.background = mood.tint;
        if (copyEl) copyEl.textContent = mood.copy;
        bgImg.classList.remove("is-swapping");
        copyEl?.classList.remove("is-swapping");
      }, 180);
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => selectMood(tab.dataset.moodId));
    if (!isTouch) {
      tab.addEventListener("mouseenter", () => selectMood(tab.dataset.moodId));
    }
  });

  // Swipe support across the mood stage
  let touchStartX = 0;
  moodSection.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
    },
    { passive: true }
  );
  moodSection.addEventListener(
    "touchend",
    (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(dx) < 48 || !moods.length) return;
      const nextIdx = dx < 0 ? (activeIndex + 1) % moods.length : (activeIndex - 1 + moods.length) % moods.length;
      selectMood(moods[nextIdx].id);
    },
    { passive: true }
  );
}

// 11. Interactive Room Showcase
const roomsSection = document.getElementById("rooms");
if (roomsSection) {
  const rooms = JSON.parse(roomsSection.dataset.rooms || "[]");
  const roomImg = document.getElementById("roomFeaturedImg");
  const roomDetails = document.getElementById("roomDetails");
  const roomDesc = document.getElementById("roomDesc");
  const roomButtons = roomsSection.querySelectorAll(".room-cat-btn");

  roomButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = rooms.find((r) => r.id === btn.dataset.roomId);
      if (!room) return;

      roomButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (roomImg && roomImg.getAttribute("src") !== room.image) {
        roomImg.classList.add("is-swapping");
        setTimeout(() => {
          roomImg.src = room.image;
          roomImg.alt = room.alt;
          if (roomDetails) roomDetails.textContent = room.details;
          if (roomDesc) roomDesc.textContent = room.description;
          roomImg.classList.remove("is-swapping");
        }, 160);
      }
    });
  });
}

// 12. Opening List Form (client-side validation + configurable WhatsApp handoff)
const openingForm = document.getElementById("openingForm");
const openingStatus = document.getElementById("openingStatus");
openingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameEl = document.getElementById("guestName");
  const emailEl = document.getElementById("guestEmail");
  const phoneEl = document.getElementById("guestPhone");

  const name = nameEl?.value.trim() || "";
  const email = emailEl?.value.trim() || "";
  const phone = phoneEl?.value.trim() || "";

  let invalid = null;
  [
    [nameEl, Boolean(name)],
    [emailEl, Boolean(email && email.includes("@"))],
    [phoneEl, Boolean(phone)],
  ].forEach(([el, ok]) => {
    if (!el) return;
    el.setAttribute("aria-invalid", String(!ok));
    if (!ok && !invalid) invalid = el;
  });

  if (invalid) {
    if (openingStatus) {
      openingStatus.textContent = "Please complete your name, email address, and phone or WhatsApp number.";
    }
    invalid.focus();
    return;
  }

  const msg = `Hello Sunoraa Mussoorie, please add me to the early-access opening list. Name: ${name}, Email: ${email}, Phone: ${phone}.`;
  if (openingStatus) {
    openingStatus.innerHTML = `Enquiry details prepared for <strong>${name}</strong> (this static preview is not wired to a backend yet). <a href="${getWhatsAppUrl(msg)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Send directly on WhatsApp &rarr;</a>`;
  }
});

// 13. Footer Privacy note toggle
const privacyToggle = document.getElementById("privacyToggle");
const privacyNote = document.getElementById("privacy-note");
privacyToggle?.addEventListener("click", (e) => {
  e.preventDefault();
  if (!privacyNote) return;
  privacyNote.hidden = !privacyNote.hidden;
});
