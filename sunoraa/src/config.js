/**
 * Central configuration for Sunoraa — Luxury Hotel & Spa, Mussoorie.
 * Replace any contact detail, social handle, or placeholder asset path here.
 */
export const SITE_CONFIG = {
  brandName: "Sunoraa",
  tagline: "Luxury Hotel & Spa · Mussoorie",
  locationLabel: "Mussoorie · Uttarakhand",
  address: "Shyam Kutir, JP Bend, Barlowganj, Mussoorie, Uttarakhand 248179",

  // Single configurable WhatsApp & contact source (never hardcoded inside components)
  whatsappNumber: "919205333269",
  whatsappDisplay: "+91 92053 33269",
  whatsappPrefill: "Hello Sunoraa Mussoorie, I would like to join the early-access opening list.",
  email: "reservations@sunoraa.com",
  instagramUrl: "https://www.instagram.com/",
  instagramHandle: "@sunoraamussoorie",
  privacyNote:
    "Early-access enquiry details are used solely to share Sunoraa Mussoorie opening updates and pre-opening invitations.",

  // Asset registry: real Sunoraa photography from Google Places + editorial Mussoorie mood stand-ins
  assets: {
    // Real property exterior & interiors (sourced from Sunoraa's Google listing)
    propertyArrival: {
      src: "assets/images/property-arrival.jpg",
      alt: "Sunoraa Luxury Hotel and Spa nestled in pine-covered Mussoorie hills at dusk",
      source: "real-property",
    },
    roomPremium: {
      src: "assets/images/room-premium.jpg",
      alt: "Warm timber-accented Premium Room interior with writing desk and soft lighting",
      source: "real-property",
    },
    roomSuite: {
      src: "assets/images/room-suite.jpg",
      alt: "Spacious Sunoraa Suite with separate lounge seating and warm wood panelling",
      source: "real-property",
    },
    roomMountainView: {
      src: "assets/images/room-mountain-view.jpg",
      alt: "Mountain View Room opening to a private balcony and lush Mussoorie pine trees",
      source: "real-property",
    },
    experienceDining: {
      src: "assets/images/experience-dining.jpg",
      alt: "Sunoraa outdoor mountain terrace dining under evening hillside lights",
      source: "real-property",
    },
    experienceWellness: {
      src: "assets/images/experience-wellness.jpg",
      alt: "Sunoraa stone-relief vanity with bespoke botanical bath and spa preparations",
      source: "real-property",
    },
    // Editorial Mussoorie landscape visuals (replace with seasonal property photography if desired)
    moodMist: {
      src: "assets/images/mood-mist.jpg",
      alt: "Dawn mist drifting slowly across blue-green Himalayan ridges in Mussoorie",
      source: "editorial-placeholder",
    },
    moodForest: {
      src: "assets/images/mood-forest.jpg",
      alt: "Quiet damp stone footpath winding through tall Himalayan deodar pines in fog",
      source: "editorial-placeholder",
    },
    moodLight: {
      src: "assets/images/mood-light.jpg",
      alt: "Afternoon sunlight over a warm stone terrace looking out to Mussoorie mountain ridges",
      source: "editorial-placeholder",
    },
  },
};

export function getWhatsAppUrl(customMessage) {
  const text = customMessage || SITE_CONFIG.whatsappPrefill;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
