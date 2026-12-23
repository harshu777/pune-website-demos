(() => {
  const SALON_PHONE = "917798928180";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
      );
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // GPU-accelerated Parallax Engine (requestAnimationFrame + translate3d)
  if (!reducedMotion) {
    const heroEls = [...document.querySelectorAll("[data-parallax]")];
    const imgEls = [...document.querySelectorAll("[data-parallax-img]")];
    const horizEls = [...document.querySelectorAll("[data-parallax-x]")];
    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth > 768;

      // 1. Hero depth layers
      for (const el of heroEls) {
        const speed = parseFloat(el.dataset.parallax || "0");
        const factor = isDesktop ? speed : speed * 0.4;
        const offset = Math.max(-140, Math.min(180, scrollY * factor));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }

      // 2. Inner-frame image glide for transformation panels
      for (const img of imgEls) {
        const frame = img.parentElement;
        if (!frame) continue;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) continue;
        const progress = (rect.top + rect.height * 0.5) / vh; // ~0 at top, ~1 at bottom
        const shiftPct = (progress - 0.5) * -10; // -5% to +5% around -6% base
        img.style.transform = `translate3d(0, ${(-6 + shiftPct).toFixed(2)}%, 0)`;
      }

      // 3. Counter-drift horizontal review tracks
      if (isDesktop) {
        for (const track of horizEls) {
          const rect = track.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > vh + 100) continue;
          const maxShift = parseFloat(track.dataset.parallaxX || "0");
          const centerNorm = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const x = Math.max(-72, Math.min(72, centerNorm * maxShift));
          track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
        }
      } else {
        for (const track of horizEls) {
          track.style.transform = "none";
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateParallax();
  }

  // Service category filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll("#serviceCards .menu-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg?.removeAttribute("src");
    lastTrigger?.focus();
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((tile) => {
    tile.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lastTrigger = tile;
      lightboxImg.src = tile.dataset.lightboxSrc || "";
      lightboxImg.alt = tile.dataset.lightboxAlt || "";
      lightboxCaption.textContent = tile.dataset.lightboxAlt || "";
      lightbox.hidden = false;
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  // WhatsApp Appointment Request Builder
  const bookingForm = document.getElementById("bookingForm");
  const feedback = document.getElementById("bookingFeedback");
  const visitDateInput = document.getElementById("visitDate");

  if (visitDateInput) {
    const today = new Date().toISOString().split("T")[0];
    visitDateInput.min = today;
    visitDateInput.value = today;
  }

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("clientName");
    const serviceEl = document.getElementById("serviceSelect");
    const stylistEl = document.getElementById("stylistSelect");
    const dateEl = document.getElementById("visitDate");
    const timeEl = document.getElementById("timeSlot");

    const name = nameEl?.value.trim() || "";
    if (!name) {
      nameEl?.setAttribute("aria-invalid", "true");
      if (feedback) feedback.textContent = "Please enter your name before opening WhatsApp.";
      nameEl?.focus();
      return;
    }

    nameEl?.removeAttribute("aria-invalid");
    const service = serviceEl?.value || "Salon Appointment";
    const stylist = stylistEl?.value || "First Available Stylist";
    const dateStr = dateEl?.value || "earliest available day";
    const slot = timeEl?.value || "any available time";

    const msg =
      `Hi Wise Unisex Salon (Kothrud), my name is ${name}. ` +
      `I would like to book ${service} (${stylist}) on ${dateStr} during ${slot}.`;

    const waUrl = `https://api.whatsapp.com/send?phone=${SALON_PHONE}&text=${encodeURIComponent(msg)}`;
    if (feedback) feedback.textContent = "Opening pre-filled WhatsApp booking message…";
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
})();
