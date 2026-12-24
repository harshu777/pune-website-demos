export function LocationSection(config) {
  return `
    <section class="section section-pine location-section" id="location" aria-labelledby="loc-heading">
      <div class="container location-grid">
        <div class="location-copy" data-reveal>
          <p class="eyebrow eyebrow--light">LOCATION · BARLOWGANJ</p>
          <h2 id="loc-heading" class="masked-reveal" data-masked-reveal>Not far from the world. Far enough from it.</h2>
          <p class="location-lead">
            Set in Mussoorie, Sunoraa places you close to mountain walks, forest air, and the character of the hills.
          </p>
          <p class="location-address">${config.address}</p>
        </div>

        <div class="location-map-wrap">
          <!-- Minimal Topographic Contour Map of Mussoorie (Artistic Location Illustration) -->
          <div class="topo-stage" data-spatial-stage data-spatial-tilt="3.5">
          <svg
            class="topo-map"
            id="topoMap"
            viewBox="0 0 640 460"
            role="img"
            aria-label="Artistic topographic contour illustration of Sunoraa in Mussoorie"
          >
            <rect width="640" height="460" rx="12" fill="#13231d" stroke="rgba(244, 241, 234, 0.14)" />

            <!-- Topographic Contour Lines animated gently on scroll + spatial depth -->
            <g class="topo-contours" data-spatial-shift="6" fill="none" stroke="rgba(197, 208, 211, 0.22)" stroke-width="1.2">
              <path class="contour-line" d="M-20 390 C90 320 180 350 280 280 C380 210 470 235 660 140" />
              <path class="contour-line" d="M-20 330 C110 265 200 295 305 225 C410 155 505 180 660 95" />
              <path class="contour-line" d="M-20 270 C130 210 230 245 335 170 C435 100 530 130 660 55" />
              <path class="contour-line" d="M40 465 C150 395 255 415 355 340 C455 265 555 290 660 220" />
              <path class="contour-line" d="M135 465 C225 415 320 425 410 365 C500 305 585 325 660 275" />
              <ellipse class="contour-ring" cx="315" cy="215" rx="140" ry="88" stroke="rgba(158, 130, 94, 0.35)" />
              <ellipse class="contour-ring" cx="315" cy="215" rx="88" ry="52" stroke="rgba(158, 130, 94, 0.45)" />
            </g>

            <!-- Quiet Trail Dashed Path -->
            <path
              data-spatial-shift="10"
              d="M150 340 Q235 280 315 215 T490 120"
              fill="none"
              stroke="rgba(159, 180, 199, 0.42)"
              stroke-width="1.4"
              stroke-dasharray="4 6"
            />

            <!-- Labels -->
            <g class="topo-markers" data-spatial-shift="14">
              <circle cx="315" cy="215" r="7" fill="#9E825E" />
              <circle cx="315" cy="215" r="14" fill="none" stroke="#9E825E" stroke-opacity="0.55" />
              <text x="334" y="220" fill="#F7F5F0" font-family="Cormorant Garamond, serif" font-size="22" font-weight="500">Sunoraa</text>

              <circle cx="170" cy="318" r="3.5" fill="#9FB4C7" />
              <text x="118" y="344" fill="#CBD3D6" font-family="Plus Jakarta Sans, sans-serif" font-size="12" letter-spacing="1.2">FOREST WALKS</text>

              <circle cx="485" cy="122" r="3.5" fill="#9FB4C7" />
              <text x="418" y="106" fill="#CBD3D6" font-family="Plus Jakarta Sans, sans-serif" font-size="12" letter-spacing="1.2">MOUNTAIN VIEWS</text>

              <text x="44" y="54" fill="#9FB4C7" font-family="Plus Jakarta Sans, sans-serif" font-size="12" letter-spacing="2.4">MUSSOORIE</text>
            </g>
          </svg>
          </div>
          <p class="map-caption">Artistic location illustration · Barlowganj, Mussoorie hills</p>
        </div>
      </div>
    </section>
  `;
}
