export function IntroSection() {
  return `
    <section class="section section-stone intro-section" id="introduction" aria-labelledby="intro-heading">
      <div class="container">
        <div class="intro-rule" data-reveal-rule></div>

        <div class="intro-grid">
          <div class="intro-left" data-reveal>
            <p class="eyebrow">SUNORAA, MUSSOORIE</p>
            <h2 id="intro-heading" class="masked-reveal" data-masked-reveal>Where the mountains slow everything down.</h2>
          </div>

          <div class="intro-right" data-reveal>
            <p class="intro-copy">
              Designed for slow living and refined comfort, Sunoraa brings together quiet rooms,
              mountain views, thoughtful dining, and the simple luxury of having nowhere else to be.
            </p>
            <a class="editorial-link" href="#experience">Discover the experience</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
