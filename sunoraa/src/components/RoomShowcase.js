export function RoomShowcase(config) {
  const rooms = [
    {
      id: "premium",
      label: "Premium Rooms",
      description:
        "Quietly proportioned rooms shaped in warm timber and soft linen, designed for restful nights above the valley.",
      details: "Timber accents · Calm lighting · Thoughtful interiors",
      image: config.assets.roomPremium.src,
      alt: config.assets.roomPremium.alt,
    },
    {
      id: "suites",
      label: "Suites",
      description:
        "Expansive living and sleeping quarters with room to linger over morning tea as mountain mist clears.",
      details: "Separate lounge · Mountain light · Thoughtful interiors",
      image: config.assets.roomSuite.src,
      alt: config.assets.roomSuite.alt,
    },
    {
      id: "mountain-view",
      label: "Mountain View Rooms",
      description:
        "Positioned facing the forested Barlowganj slopes, opening onto pine air and unhurried hill horizons.",
      details: "Mountain view · Private balcony · Thoughtful interiors",
      image: config.assets.roomMountainView.src,
      alt: config.assets.roomMountainView.alt,
    },
  ];

  const first = rooms[0];

  return `
    <section class="section section-stone rooms-section" id="rooms" aria-labelledby="rooms-heading" data-rooms='${JSON.stringify(rooms).replace(/'/g, "&#39;")}'>
      <div class="container">
        <div class="rooms-header" data-reveal>
          <p class="eyebrow">ACCOMMODATIONS</p>
          <h2 id="rooms-heading" class="masked-reveal" data-masked-reveal>Stay close to the view.</h2>
        </div>

        <div class="rooms-layout">
          <div class="rooms-visual">
            <figure class="room-featured-frame spatial-frame" data-reveal-mask data-spatial-stage data-spatial-tilt="2.0">
              <img id="roomFeaturedImg" data-spatial-shift="6" src="${first.image}" alt="${first.alt}" loading="lazy" />
            </figure>
          </div>

          <div class="rooms-panel">
            <div class="room-categories" role="tablist" aria-label="Room categories">
              ${rooms
                .map(
                  (r, i) => `
                <button
                  class="room-cat-btn ${i === 0 ? "is-active" : ""}"
                  type="button"
                  role="tab"
                  aria-selected="${i === 0 ? "true" : "false"}"
                  data-room-id="${r.id}"
                >
                  <span>${r.label}</span>
                  <span class="room-arrow" aria-hidden="true">&rarr;</span>
                </button>
              `
                )
                .join("")}
            </div>

            <div class="room-info" id="roomInfo">
              <p class="room-details" id="roomDetails">${first.details}</p>
              <p class="room-desc" id="roomDesc">${first.description}</p>
              <a class="editorial-link" href="#opening-list" id="roomEnquireLink">View room</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
