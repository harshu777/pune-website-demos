export function Hero(config) {
  return `
    <section class="hero" id="hero" aria-labelledby="hero-heading">
      <!-- Real-Time 3D Mountain & Mist World + Progressive DOM Fallback -->
      <div class="hero-stage" id="heroStage" aria-hidden="true">
        <div class="hero-fallback-layers">
          <div class="hero-layer layer-sky" data-depth="0.02"></div>
          <div class="hero-layer layer-ridge-far" data-depth="0.08">
            <img src="${config.assets.moodMist.src}" alt="" />
          </div>
          <div class="hero-layer layer-mist" id="heroMist" data-depth="0.28">
            <div class="mist-band mist-band--a"></div>
            <div class="mist-band mist-band--b"></div>
          </div>
          <div class="hero-layer layer-pines" data-depth="0.42">
            <img src="${config.assets.moodForest.src}" alt="" />
          </div>
        </div>

        <div class="hero-readability-scrim"></div>
      </div>

      <!-- Lower-Left Editorial Content -->
      <div class="container hero-content" id="heroContent">
        <p class="hero-label">${config.tagline}</p>
        <h1 id="hero-heading" class="masked-reveal" data-masked-reveal>Come away to the quiet.</h1>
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
