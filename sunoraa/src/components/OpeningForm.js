import { getWhatsAppUrl } from "../config.js";

export function OpeningForm(config) {
  const waHref = getWhatsAppUrl();
  return `
    <section class="section section-stone opening-section" id="opening-list" aria-labelledby="opening-heading">
      <div class="container opening-inner">
        <div class="opening-copy" data-reveal>
          <p class="eyebrow">EARLY ACCESS</p>
          <h2 id="opening-heading" class="masked-reveal" data-masked-reveal>Be among the first to arrive.</h2>
          <p class="opening-lead">
            Join the opening list for first access to Sunoraa updates, previews, and early booking opportunities.
          </p>

          <p class="opening-wa-note">
            Prefer WhatsApp?
            <a href="${waHref}" target="_blank" rel="noopener noreferrer">Start a conversation.</a>
          </p>
        </div>

        <form class="opening-form" id="openingForm" novalidate data-reveal>
          <div class="form-field">
            <label for="guestName">Name</label>
            <input id="guestName" name="name" type="text" autocomplete="name" placeholder="Your full name" required />
          </div>

          <div class="form-field">
            <label for="guestEmail">Email</label>
            <input id="guestEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required />
          </div>

          <div class="form-field">
            <label for="guestPhone">Phone or WhatsApp number</label>
            <input id="guestPhone" name="phone" type="tel" autocomplete="tel" placeholder="${config.whatsappDisplay}" required />
          </div>

          <button class="btn btn-pine btn-full" type="submit">Join the opening list</button>
          <p class="form-status" id="openingStatus" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `;
}
