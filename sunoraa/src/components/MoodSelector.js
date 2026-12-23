export function MoodSelector(config) {
  const moods = [
    {
      id: "mist",
      label: "Morning Mist",
      copy: "Wake slowly to cloud-soft light moving through the valley.",
      image: config.assets.moodMist.src,
      alt: config.assets.moodMist.alt,
      tint: "rgba(34, 48, 60, 0.56)",
    },
    {
      id: "forest",
      label: "Forest Quiet",
      copy: "Step outside into pine air, birdsong, and long walks with no destination.",
      image: config.assets.moodForest.src,
      alt: config.assets.moodForest.alt,
      tint: "rgba(21, 38, 30, 0.58)",
    },
    {
      id: "light",
      label: "Mountain Light",
      copy: "Let the afternoon open into wide views, warm stone, and clear skies.",
      image: config.assets.moodLight.src,
      alt: config.assets.moodLight.alt,
      tint: "rgba(56, 48, 38, 0.48)",
    },
    {
      id: "evenings",
      label: "Slow Evenings",
      copy: "Return to firelight, thoughtful food, and conversations that last.",
      image: config.assets.experienceDining.src,
      alt: config.assets.experienceDining.alt,
      tint: "rgba(22, 25, 27, 0.60)",
    },
  ];

  const first = moods[0];

  return `
    <section class="section mood-section" id="moods" aria-labelledby="mood-heading" data-moods='${JSON.stringify(moods).replace(/'/g, "&#39;")}'>
      <div class="mood-backdrop">
        <img id="moodBgImg" src="${first.image}" alt="${first.alt}" loading="lazy" />
        <div class="mood-tint" id="moodTint" style="background: ${first.tint}"></div>
      </div>

      <div class="container mood-inner">
        <div class="mood-top">
          <p class="eyebrow eyebrow--light">CHOOSE YOUR MOOD</p>
          <h2 id="mood-heading">Four rhythms of the hills.</h2>
        </div>

        <div class="mood-tabs" role="tablist" aria-label="Select a mountain mood">
          ${moods
            .map(
              (m, i) => `
            <button
              class="mood-tab ${i === 0 ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${i === 0 ? "true" : "false"}"
              data-mood-id="${m.id}"
            >
              <span class="mood-num">0${i + 1}</span>
              <span class="mood-name">${m.label}</span>
            </button>
          `
            )
            .join("")}
        </div>

        <div class="mood-stage">
          <p class="mood-copy" id="moodCopy">${first.copy}</p>
        </div>
      </div>
    </section>
  `;
}
