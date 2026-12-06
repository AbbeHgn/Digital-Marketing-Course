// Site-wide settings. Change the name, tagline or links here and rebuild.
export default {
  name: "Growth Path",
  tagline: "Learn digital marketing from zero to your first job.",
  description:
    "A free online course that takes you from complete beginner to expert digital marketer: SEO, Google Ads, analytics, CRO, content, social, media planning, programmatic, measurement, bidding, experimentation and strategy, with a final exam and certificate.",
  // Full public address of the site, without a trailing slash.
  // The deploy workflow fills this in automatically on GitHub Pages.
  url: process.env.SITE_URL || "http://localhost:8080",
  // Folder the site lives under, e.g. "/Digital-Marketing-Course". Empty for a custom domain.
  basePath: (process.env.BASE_PATH || "").replace(/\/$/, ""),
  year: new Date().getFullYear(),
  // Modules anyone can read in full. Lessons in every other module show a
  // preview, then ask for a newsletter signup (or an account) to keep reading.
  // The gate only switches on once Supabase is connected in assets/js/config.js,
  // because emails need somewhere to be stored.
  freeModules: ["foundations"],
  // Final exam and certificate. The exam is meant to be PAID. No payment provider is
  // connected yet, so this block is a placeholder that controls what visitors see:
  //   access: "early-access"  -> anyone with a free account can take the exam now, with a
  //                              notice that it will cost `price` once payments open.
  //   access: "locked"        -> shows the price and "payments open soon"; nobody can start.
  // When a provider is connected (see README, "Charging for the exam"), set paymentLive: true
  // and the exam will require a purchase instead of showing these notices.
  exam: {
    name: "Digital Marketing Professional Certificate",
    price: "490 kr",
    access: "early-access",
    paymentLive: false,
  },
};
