import { SITE_CONFIG, getWhatsAppUrl } from "./config.js";
import { Hero } from "./components/Hero.js";
import { IntroSection } from "./components/IntroSection.js";
import { ImmersiveProperty } from "./components/ImmersiveProperty.js";
import { MoodSelector } from "./components/MoodSelector.js";
import { RoomShowcase } from "./components/RoomShowcase.js";
import { ExperienceSection } from "./components/ExperienceSection.js";
import { LocationSection } from "./components/LocationSection.js";
import { OpeningForm } from "./components/OpeningForm.js";
import { Footer } from "./components/Footer.js";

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
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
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

// Header surface shift after hero
const header = document.getElementById("siteHeader");
const syncHeader = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.65);
};
window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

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

// 3. Layered Hero Parallax (Scroll + Subtle 8-14px Mouse Motion on Desktop)
if (!reducedMotion) {
  const heroStage = document.getElementById("heroStage");
  const heroContent = document.getElementById("heroContent");
  const heroMist = document.getElementById("heroMist");
  const layers = [...document.querySelectorAll(".hero-layer[data-depth]")];

  // Scroll choreography for hero transition into mist
  gsap.to(heroStage, {
    scale: 1.08,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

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

  gsap.to(heroMist, {
    opacity: 0.25,
    yPercent: -12,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Depth-based vertical parallax per mountain/pine layer
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1025px)", () => {
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0");
      gsap.to(layer, {
        yPercent: depth * 28,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Subtle smoothed mouse parallax (max ~12px on foreground)
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    const tickMouse = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0");
        const maxPx = 20 * depth; // foreground ~11.6px, far ridges ~1.6px
        layer.style.marginLeft = `${(-cx * maxPx).toFixed(2)}px`;
        layer.style.marginTop = `${(-cy * (maxPx * 0.6)).toFixed(2)}px`;
      });
      requestAnimationFrame(tickMouse);
    };
    if (!isTouch) tickMouse();
  });

  mm.add("(max-width: 1024px)", () => {
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0");
      gsap.to(layer, {
        yPercent: depth * 14,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  });

  // 4. Intro expanding rule & gentle scroll reveals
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

  // 5. Property image 15% vertical scroll parallax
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

  // 6. Topographic contour line animation on scroll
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

// 7. Interactive Mood Selector
const moodSection = document.getElementById("moods");
if (moodSection) {
  const moods = JSON.parse(moodSection.dataset.moods || "[]");
  const bgImg = document.getElementById("moodBgImg");
  const tintEl = document.getElementById("moodTint");
  const copyEl = document.getElementById("moodCopy");
  const tabs = moodSection.querySelectorAll(".mood-tab");

  const selectMood = (id) => {
    const mood = moods.find((m) => m.id === id);
    if (!mood) return;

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
}

// 8. Interactive Room Showcase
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

// 9. Opening List Form (honest client-side validation + WhatsApp handoff)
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

// 10. Footer Privacy note toggle
const privacyToggle = document.getElementById("privacyToggle");
const privacyNote = document.getElementById("privacy-note");
privacyToggle?.addEventListener("click", (e) => {
  e.preventDefault();
  if (!privacyNote) return;
  privacyNote.hidden = !privacyNote.hidden;
});
