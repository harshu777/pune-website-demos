import { getWhatsAppUrl } from "../config.js";

export function Footer(config) {
  const waHref = getWhatsAppUrl();
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <span class="footer-wordmark">${config.brandName}</span>
          <p class="footer-tagline">${config.tagline}</p>
        </div>

        <nav class="footer-links" aria-label="Footer links">
          <a href="${config.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="mailto:${config.email}">Email</a>
          <a href="#privacy-note" id="privacyToggle">Privacy</a>
        </nav>

        <p class="footer-copy">&copy; 2026 ${config.brandName}. ${config.locationLabel}.</p>
      </div>
      <div class="container footer-privacy" id="privacy-note" hidden>
        <p>${config.privacyNote}</p>
      </div>
    </footer>
  `;
}
