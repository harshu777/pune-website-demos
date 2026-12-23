export function ImmersiveProperty(config) {
  const prop = config.assets.propertyArrival;
  return `
    <section class="section section-stone property-section" aria-label="Property arrival in Mussoorie">
      <div class="container">
        <figure class="property-frame" data-reveal-mask>
          <img
            src="${prop.src}"
            alt="${prop.alt}"
            width="1600"
            height="1066"
            class="property-parallax-img"
            loading="lazy"
          />
          <div class="property-scrim"></div>
          <figcaption class="property-caption">
            <span class="property-loc">${config.locationLabel}</span>
            <p class="property-title">A quieter way to arrive.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}
