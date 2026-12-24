export function ExperienceSection(config) {
  const experiences = [
    {
      title: "Refined rooms",
      copy: "Warm wood, natural light, and serene spaces framed around the Mussoorie hillside.",
      image: config.assets.roomMountainView.src,
      alt: config.assets.roomMountainView.alt,
    },
    {
      title: "Mountain dining",
      copy: "Slow breakfasts in crisp hill air and lingering dinners beneath quiet evening skies.",
      image: config.assets.experienceDining.src,
      alt: config.assets.experienceDining.alt,
    },
    {
      title: "Wellness and stillness",
      copy: "Restorative rituals, botanical bath care, and space to breathe at your own pace.",
      image: config.assets.experienceWellness.src,
      alt: config.assets.experienceWellness.alt,
    },
    {
      title: "Mussoorie discoveries",
      copy: "Stepping out onto quiet deodar trails, misty viewpoints, and timeless hill walks.",
      image: config.assets.moodForest.src,
      alt: config.assets.moodForest.alt,
    },
  ];

  return `
    <section class="section section-stone-alt experience-section" id="experience" aria-labelledby="exp-heading">
      <div class="container">
        <div class="exp-split">
          <div class="exp-sticky" data-reveal>
            <p class="eyebrow">THE SUNORAA EXPERIENCE</p>
            <h2 id="exp-heading" class="masked-reveal" data-masked-reveal>Quietly shaped around slow days.</h2>
            <p class="exp-intro">
              Every detail at Sunoraa favours calm over spectacle—letting the pine air, natural textures, and pace of the hills lead the stay.
            </p>
          </div>

          <div class="exp-blocks">
            ${experiences
              .map(
                (item, idx) => `
              <article class="exp-block" data-reveal-mask>
                <figure class="exp-media">
                  <img src="${item.image}" alt="${item.alt}" loading="lazy" />
                </figure>
                <div class="exp-copy">
                  <span class="exp-num">0${idx + 1}</span>
                  <h3>${item.title}</h3>
                  <p>${item.copy}</p>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
