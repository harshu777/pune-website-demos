export function Hero(config) {
  return `
    <section class="hero" id="hero" aria-labelledby="hero-heading">
      <!-- 7-Layer Mountain & Mist Depth Stage -->
      <div class="hero-stage" id="heroStage" aria-hidden="true">
        <!-- Layer 1: Atmospheric Dawn Sky Gradient -->
        <div class="hero-layer layer-sky" data-depth="0.02"></div>

        <!-- Layer 2: Distant Photographic Himalayan Ridges -->
        <div class="hero-layer layer-ridge-far" data-depth="0.08">
          <img src="${config.assets.moodMist.src}" alt="" />
        </div>

        <!-- Layer 3: Middle Pine-Green Organic Mountain Range -->
        <svg class="hero-layer layer-ridge-mid" data-depth="0.18" viewBox="0 0 1440 460" preserveAspectRatio="none">
          <path d="M0 245 C140 195 255 225 410 175 C575 120 715 205 900 150 C1085 95 1260 165 1440 120 L1440 460 L0 460 Z" fill="url(#ridgeMidGrad)" />
          <defs>
            <linearGradient id="ridgeMidGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1e3129" stop-opacity="0.92" />
              <stop offset="100%" stop-color="#12211b" />
            </linearGradient>
          </defs>
        </svg>

        <!-- Layer 4: Drifting Mist Veil (ambient slow motion + scroll parting) -->
        <div class="hero-layer layer-mist" id="heroMist" data-depth="0.28">
          <div class="mist-band mist-band--a"></div>
          <div class="mist-band mist-band--b"></div>
        </div>

        <!-- Layer 5: Foreground Deodar Pine Canopy Depth Layer -->
        <div class="hero-layer layer-pines" data-depth="0.42">
          <img src="${config.assets.moodForest.src}" alt="" />
        </div>

        <!-- Layer 6: Softly Blurred Foreground Pine Boughs (50mm lens foreground depth) -->
        <div class="hero-layer layer-branches" data-depth="0.58">
          <span class="bough bough--left"></span>
          <span class="bough bough--right"></span>
        </div>

        <!-- Layer 7: Subtle Floating Atmospheric Mist Motes -->
        <div class="hero-layer layer-particles" data-depth="0.5">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>

        <div class="hero-readability-scrim"></div>
      </div>

      <!-- Lower-Left Editorial Content -->
      <div class="container hero-content" id="heroContent">
        <p class="hero-label">${config.tagline}</p>
        <h1 id="hero-heading">Come away to the quiet.</h1>
        <p class="hero-sub">
          Sunoraa is a slow-living escape in the hills, shaped by mountain air, warm interiors, and unhurried days.
        </p>

        <div class="hero-actions">
          <a class="btn btn-stone" href="#opening-list">Join the opening list</a>
          <a class="link-explore" href="#introduction">Explore Sunoraa &darr;</a>
        </div>
      </div>

      <!-- Right-Side Vertical Scroll Indicator -->
      <div class="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span class="scroll-hairline"></span>
      </div>
    </section>
  `;
}
