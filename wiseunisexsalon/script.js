import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const SALON_WHATSAPP = "917798928180";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ==========================================================================
   1. Three.js Liquid-Metal / Silk Iridescent Sculpture (Hero & Ambient)
   ========================================================================== */
function initWebGL() {
  const canvas = document.getElementById("webgl-canvas");
  if (!canvas) return null;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  const updateCameraForViewport = () => {
    const aspect = window.innerWidth / window.innerHeight;
    camera.aspect = aspect;
    // Pull camera back on portrait/mobile screens so the sculpture stays framed cleanly
    camera.position.z = aspect < 0.85 ? 8.2 : 5.4;
    camera.updateProjectionMatrix();
  };
  updateCameraForViewport();

  // Procedural studio reflection environment for clearcoat & liquid-metal sheen
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // Warm champagne-gold & cool silver-obsidian accent lights
  const keyLight = new THREE.DirectionalLight(0xf3dec0, 2.4);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xc5a880, 4.5, 18);
  rimLight.position.set(-4, -2, 3);
  scene.add(rimLight);

  // High-segment organic torus knot sculpted with custom vertex shader wave undulation
  const geometry = new THREE.TorusKnotGeometry(1.18, 0.34, 220, 48, 2, 3);
  const shaderUniforms = { uTime: { value: 0 }, uScroll: { value: 0 } };

  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#181614"),
    metalness: 0.92,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 1.0,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: [140, 520],
    sheen: 0.65,
    sheenColor: new THREE.Color("#c5a880"),
  });

  // Inject organic fluid vertex displacement directly into MeshPhysicalMaterial
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderUniforms.uTime;
    shader.uniforms.uScroll = shaderUniforms.uScroll;

    shader.vertexShader =
      `
      uniform float uTime;
      uniform float uScroll;
      ` +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        float waveA = sin(position.x * 2.2 + uTime * 1.1) * cos(position.y * 2.0 + uTime * 0.9);
        float waveB = sin(position.z * 2.8 - uTime * 0.8 + uScroll * 3.14);
        float disp = (waveA * 0.065) + (waveB * 0.045);
        transformed += normal * disp;
        `
      );
  };

  const sculpture = new THREE.Mesh(geometry, material);
  const positionSculpture = () => {
    const isDesktop = window.innerWidth > 900;
    sculpture.position.set(isDesktop ? 1.48 : 0.2, isDesktop ? 0.12 : 1.05, isDesktop ? 0 : -0.4);
    const s = isDesktop ? 0.9 : 0.86;
    sculpture.scale.setScalar(s);
  };
  positionSculpture();
  scene.add(sculpture);

  const mouse = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
  if (!isTouchDevice) {
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );
  }

  window.addEventListener("resize", () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateCameraForViewport();
    positionSculpture();
  });

  const clock = new THREE.Clock();
  const state = { scrollProgress: 0 };

  function renderFrame() {
    const elapsed = clock.getElapsedTime();
    if (!prefersReducedMotion) {
      shaderUniforms.uTime.value = elapsed;
    }
    shaderUniforms.uScroll.value = state.scrollProgress;

    mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
    mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

    // Gentle idle spin + mouse tilt + scroll morph
    sculpture.rotation.y = elapsed * 0.14 + mouse.currentX * 0.45 + state.scrollProgress * 2.2;
    sculpture.rotation.x = Math.sin(elapsed * 0.25) * 0.22 + mouse.currentY * 0.3 + state.scrollProgress * 0.8;
    const baseY = window.innerWidth > 900 ? 0.12 : 1.05;
    sculpture.position.y = baseY - state.scrollProgress * 0.85;

    renderer.render(scene, camera);
    requestAnimationFrame(renderFrame);
  }

  renderFrame();
  return state;
}

/* ==========================================================================
   2. Custom Magnetic Cursor & Magnetic Buttons
   ========================================================================== */
function initCursor() {
  if (isTouchDevice || prefersReducedMotion) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!dot || !ring) return;

  const pos = { mx: -100, my: -100, rx: -100, ry: -100 };

  window.addEventListener(
    "pointermove",
    (e) => {
      pos.mx = e.clientX;
      pos.my = e.clientY;
      dot.style.transform = `translate3d(${pos.mx}px, ${pos.my}px, 0)`;
    },
    { passive: true }
  );

  const tickRing = () => {
    pos.rx += (pos.mx - pos.rx) * 0.16;
    pos.ry += (pos.my - pos.ry) * 0.16;
    ring.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0)`;
    requestAnimationFrame(tickRing);
  };
  tickRing();

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("pointerenter", () => {
      ring.classList.add("is-expanded");
      if (label) label.textContent = el.dataset.cursor || "";
    });
    el.addEventListener("pointerleave", () => {
      ring.classList.remove("is-expanded");
      if (label) label.textContent = "";
    });
  });

  // Magnetic button pull
  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.28;
      const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.28;
      gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: "power3.out" });
    });
    btn.addEventListener("pointerleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
    });
  });
}

/* ==========================================================================
   3. GSAP, ScrollTrigger, Preloader & Lenis Smooth Scroll Choreography
   ========================================================================== */
function initMotionAndScroll(webglState) {
  gsap.registerPlugin(ScrollTrigger);

  // Initialize Lenis inertial smooth scrolling and sync with GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on("scroll", (e) => {
    ScrollTrigger.update();
    if (webglState) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      webglState.scrollProgress = Math.min(1, e.scroll / maxScroll);
    }
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor navigation via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      const target = id && id.length > 1 ? document.querySelector(id) : null;
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
      }
    });
  });

  // Preloader 0% -> 100% split reveal + Hero masked text sequence
  const preloader = document.getElementById("preloader");
  const counterEl = document.getElementById("preloaderCount");
  const heroLines = document.querySelectorAll(".hero-title .line-inner");
  const heroBottomEls = document.querySelectorAll(".hero-kicker-row, .hero-sub, .hero-actions");

  const runHeroEntrance = () => {
    gsap.fromTo(
      heroLines,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.11, ease: "power4.out" }
    );
    gsap.fromTo(
      heroBottomEls,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, delay: 0.35, ease: "power3.out" }
    );
  };

  if (prefersReducedMotion || !preloader) {
    preloader?.remove();
    document.body.classList.remove("is-loading");
  } else {
    const progress = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.remove();
        document.body.classList.remove("is-loading");
        runHeroEntrance();
      },
    });

    tl.to(progress, {
      val: 100,
      duration: 1.15,
      ease: "power2.inOut",
      onUpdate: () => {
        if (counterEl) {
          counterEl.textContent = String(Math.round(progress.val)).padStart(2, "0") + "%";
        }
      },
    })
      .to(".preloader-content", { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" })
      .to(".preloader-panel--top", { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "split")
      .to(".preloader-panel--bottom", { yPercent: 100, duration: 0.75, ease: "power4.inOut" }, "split");
  }

  if (prefersReducedMotion) return lenis;

  // Philosophy multi-speed parallax frames & scale-down reveal
  document.querySelectorAll("[data-parallax-speed]").forEach((frame) => {
    const speed = parseFloat(frame.dataset.parallaxSpeed || "0");
    const img = frame.querySelector("img");

    gsap.to(frame, {
      yPercent: speed,
      ease: "none",
      scrollTrigger: {
        trigger: "#philosophy",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.14 },
        {
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        }
      );
    }
  });

  // Pinned Horizontal Scroll Lookbook (Desktop) / Natural Swipe (Mobile)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 769px)", () => {
    const pinEl = document.getElementById("lookbookPin");
    const track = document.getElementById("lookbookTrack");
    if (!pinEl || !track) return;

    const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

    const horizontalTween = gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: pinEl,
        pin: true,
        scrub: 1,
        end: () => "+=" + getScrollDistance(),
        invalidateOnRefresh: true,
      },
    });

    // Subtle horizontal parallax shift inside each lookbook frame
    track.querySelectorAll(".look-frame img").forEach((img) => {
      gsap.to(img, {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: img.closest(".look-card"),
          containerAnimation: horizontalTween,
          start: "left right",
          end: "right left",
          scrub: true,
        },
      });
    });
  });

  return lenis;
}

/* ==========================================================================
   4. Interactive Services Hover Preview, Mobile Nav & Slide-Over Booking Drawer
   ========================================================================== */
function initInteractions(lenis) {
  // Service row floating preview image following cursor
  const previewBox = document.getElementById("serviceFloatPreview");
  const previewImg = document.getElementById("serviceFloatImg");
  const rows = document.querySelectorAll(".service-row");

  if (!isTouchDevice && previewBox && previewImg) {
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let visible = false;

    const updatePreviewPos = () => {
      if (visible) {
        px += (tx - px) * 0.16;
        py += (ty - py) * 0.16;
        previewBox.style.transform = `translate3d(${px + 24}px, ${py - 150}px, 0) scale(1)`;
      }
      requestAnimationFrame(updatePreviewPos);
    };
    updatePreviewPos();

    rows.forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        const src = row.dataset.preview;
        if (src) previewImg.src = src;
        tx = e.clientX;
        ty = e.clientY;
        px = tx;
        py = ty;
        visible = true;
        previewBox.classList.add("is-visible");
      });

      row.addEventListener("pointermove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
      });

      row.addEventListener("pointerleave", () => {
        visible = false;
        previewBox.classList.remove("is-visible");
      });
    });
  }

  // Mobile Menu Toggle
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", () => {
      const open = navBurger.getAttribute("aria-expanded") === "true";
      navBurger.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navBurger.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Slide-Over Booking Drawer
  const drawer = document.getElementById("bookingDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");
  const form = document.getElementById("drawerForm");
  const confirmation = document.getElementById("drawerConfirmation");
  const confSummary = document.getElementById("confSummary");
  const confWaBtn = document.getElementById("confWhatsappBtn");
  const confResetBtn = document.getElementById("confResetBtn");
  const errorEl = document.getElementById("drawerError");
  const serviceSelect = document.getElementById("dService");
  const dateInput = document.getElementById("dDate");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  let lastFocus = null;

  const openDrawer = (preselectedService) => {
    if (!drawer || !backdrop) return;
    lastFocus = document.activeElement;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    backdrop.hidden = false;
    drawer.hidden = false;
    lenis?.stop();

    if (!prefersReducedMotion) {
      gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(drawer, { xPercent: 100 }, { xPercent: 0, duration: 0.48, ease: "power3.out" });
    }
    closeBtn?.focus();
  };

  const closeDrawer = () => {
    if (!drawer || !backdrop || drawer.hidden) return;
    const finalize = () => {
      drawer.hidden = true;
      backdrop.hidden = true;
      lenis?.start();
      lastFocus?.focus();
    };

    if (prefersReducedMotion) {
      finalize();
    } else {
      gsap.to(backdrop, { opacity: 0, duration: 0.25 });
      gsap.to(drawer, { xPercent: 100, duration: 0.35, ease: "power3.in", onComplete: finalize });
    }
  };

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => openDrawer());
  });

  rows.forEach((row) => {
    row.addEventListener("click", () => {
      openDrawer(row.dataset.service);
    });
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDrawer(row.dataset.service);
      }
    });
  });

  closeBtn?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("dName");
    const phoneEl = document.getElementById("dPhone");
    const stylistEl = document.getElementById("dStylist");
    const timeEl = document.getElementById("dTime");

    const name = nameEl?.value.trim() || "";
    const phone = phoneEl?.value.trim() || "";
    if (!name || !phone) {
      if (!name) nameEl?.setAttribute("aria-invalid", "true");
      if (!phone) phoneEl?.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = "Please enter your name and mobile number to reserve a chair.";
      (!name ? nameEl : phoneEl)?.focus();
      return;
    }

    nameEl?.removeAttribute("aria-invalid");
    phoneEl?.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";

    const service = serviceSelect?.value || "Precision Cut";
    const stylist = stylistEl?.value || "First Available Artist";
    const dateVal = dateInput?.value || "Today";
    const timeVal = timeEl?.value || "11:30 AM";
    const refId = "WS-" + Math.floor(1000 + Math.random() * 9000);

    if (confSummary) {
      confSummary.innerHTML = `
        <div><strong>Reference:</strong> ${refId}</div>
        <div><strong>Guest:</strong> ${name} (${phone})</div>
        <div><strong>Discipline:</strong> ${service}</div>
        <div><strong>Artist:</strong> ${stylist}</div>
        <div><strong>Time:</strong> ${dateVal} at ${timeVal}</div>
      `;
    }

    if (confWaBtn) {
      const waText = `Hi Wise Salon (Kothrud), reservation request ${refId}: ${name} (${phone}) for ${service} with ${stylist} on ${dateVal} at ${timeVal}.`;
      confWaBtn.href = `https://api.whatsapp.com/send?phone=${SALON_WHATSAPP}&text=${encodeURIComponent(waText)}`;
    }

    form.hidden = true;
    if (confirmation) confirmation.hidden = false;
  });

  confResetBtn?.addEventListener("click", () => {
    if (confirmation) confirmation.hidden = true;
    if (form) form.hidden = false;
  });
}

/* Boot */
const webglState = initWebGL();
initCursor();
const lenisInstance = initMotionAndScroll(webglState);
initInteractions(lenisInstance);
