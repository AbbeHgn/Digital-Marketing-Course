import site from "../site.config.mjs";

export const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Prefix an internal path with the base path (needed on GitHub Pages project sites).
export const u = (p = "/") => `${site.basePath}${p}`;

export function page({ title, description, path, body, bodyClass = "", jsonLd = null }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`;
  const desc = description || site.description;
  const canonical = `${site.url}${site.basePath}${path}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#0e0f13">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${u("/assets/favicon.svg")}" type="image/svg+xml">
<link rel="stylesheet" href="${u("/assets/css/style.css")}">
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
<script>window.GP_BASE=${JSON.stringify(site.basePath)};</script>
<script type="module" src="${u("/assets/js/app.js")}"></script>
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Skip to content</a>
${header()}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;
}

function header() {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="${u("/")}"><span class="logo-mark" aria-hidden="true">◆</span> ${esc(site.name)}</a>
    <nav class="main-nav" aria-label="Main">
      <a href="${u("/course/")}">Course</a>
      <a href="${u("/exam/")}">Certificate</a>
      <a href="${u("/cheat-sheets/")}">Cheat sheets</a>
      <a href="${u("/career/")}">Career path</a>
    </nav>
    <div class="header-actions">
      <span class="xp-badge" data-xp-badge title="Your experience points">⚡ <span data-xp>0</span> XP</span>
      <a class="btn btn-small btn-ghost" href="${u("/account/")}" data-account-link>Sign in</a>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="logo" href="${u("/")}"><span class="logo-mark" aria-hidden="true">◆</span> ${esc(site.name)}</a>
        <p class="muted">${esc(site.tagline)} Free lessons, quizzes and portfolio projects from beginner to expert.</p>
      </div>
      <div>
        <p class="footer-title">Learn</p>
        <a href="${u("/course/")}">Full course</a>
        <a href="${u("/course/foundations/")}">Start with Module 1</a>
        <a href="${u("/exam/")}">Final exam &amp; certificate</a>
        <a href="${u("/cheat-sheets/")}">Cheat sheets</a>
        <a href="${u("/glossary/")}">Glossary</a>
        <a href="${u("/career/")}">Career path</a>
      </div>
      <div>
        <p class="footer-title">Site</p>
        <a href="${u("/tools/")}">Recommended tools</a>
        <a href="${u("/certificate/")}">Verify a certificate</a>
        <a href="${u("/about/")}">About</a>
        <a href="${u("/privacy/")}">Privacy</a>
      </div>
      <div>
        <p class="footer-title">Get new lessons by email</p>
        ${newsletterForm("footer", true)}
      </div>
    </div>
    <p class="muted small">© ${site.year} ${esc(site.name)}. Some links on this site may be affiliate links. We only recommend tools we would use ourselves.</p>
  </div>
</footer>`;
}

export function newsletterForm(source, compact = false) {
  return `<form class="newsletter-form${compact ? " compact" : ""}" data-newsletter data-source="${esc(source)}">
  <label class="sr-only" for="nl-${esc(source)}">Email address</label>
  <input id="nl-${esc(source)}" type="email" name="email" placeholder="you@example.com" required autocomplete="email">
  <button class="btn btn-primary" type="submit">Subscribe</button>
  <p class="form-note small muted" data-note>No spam. Unsubscribe any time.</p>
</form>`;
}
