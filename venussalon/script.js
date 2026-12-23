(() => {
  // Single source of truth for contact details (update SALON_PHONE if owner uses a different number)
  const SALON_PHONE = "918830244274";
  const SALON_DISPLAY = "+91 88302 44274";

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

  // Service category filters
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll("#servicesGrid .service-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      serviceCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.removeAttribute("src");
    if (lastTrigger) lastTrigger.focus();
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

  // Interactive WhatsApp Appointment Request Builder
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
    const dateEl = document.getElementById("visitDate");
    const timeEl = document.getElementById("timeSlot");

    const name = nameEl?.value.trim() || "";
    if (!name) {
      nameEl?.setAttribute("aria-invalid", "true");
      if (feedback) {
        feedback.textContent = "Please enter your name before opening WhatsApp.";
      }
      nameEl?.focus();
      return;
    }

    nameEl?.removeAttribute("aria-invalid");
    const service = serviceEl?.value || "Salon Appointment";
    const dateStr = dateEl?.value || "earliest available day";
    const slot = timeEl?.value || "any available time";

    const message =
      `Hello Venus Hair & Beauty Salon (Bhugaon), my name is ${name}. ` +
      `I would like to book ${service} on ${dateStr} during ${slot}.`;

    const waUrl = `https://api.whatsapp.com/send?phone=${SALON_PHONE}&text=${encodeURIComponent(message)}`;
    if (feedback) {
      feedback.textContent = `Opening WhatsApp message for ${SALON_DISPLAY}…`;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
})();
