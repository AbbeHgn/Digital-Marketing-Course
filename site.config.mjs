// Site-wide settings. Change the name, tagline or links here and rebuild.
export default {
  name: "Growth Path",
  tagline: "Learn digital marketing from zero to your first job.",
  description:
    "A free, beginner-friendly course that teaches you how to become a digital marketer: SEO, Google Ads, analytics, CRO, content, social, media planning and programmatic advertising.",
  // Full public address of the site, without a trailing slash.
  // The deploy workflow fills this in automatically on GitHub Pages.
  url: process.env.SITE_URL || "http://localhost:8080",
  // Folder the site lives under, e.g. "/Digital-Marketing-Course". Empty for a custom domain.
  basePath: (process.env.BASE_PATH || "").replace(/\/$/, ""),
  year: new Date().getFullYear(),
};
