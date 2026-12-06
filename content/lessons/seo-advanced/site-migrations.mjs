export default {
  title: "Site migrations without losing traffic",
  description:
    "How to plan and run an SEO-safe website migration: domain changes, redesigns, platform switches and HTTPS moves, with redirect mapping, pre-launch checks, launch-day steps and post-launch monitoring.",
  minutes: 15,
  body: /* html */ `
<p class="lead">A website migration is one of the riskiest moments in a company's online life. Redesigns, new platforms and domain changes regularly wipe out 30 to 70% of organic traffic when SEO is forgotten. An expert who can lead a safe migration is extremely valuable, and the process is learnable.</p>

<h2>Types of migration</h2>
<ul>
  <li><strong>Domain change:</strong> oldbrand.se → newbrand.com.</li>
  <li><strong>Platform change:</strong> WooCommerce → Shopify, an old CMS → a headless setup. URLs usually change.</li>
  <li><strong>Structure change:</strong> new URL patterns, merged or split categories.</li>
  <li><strong>Redesign:</strong> new templates, navigation and content, even if URLs stay.</li>
  <li><strong>Protocol or subdomain:</strong> HTTP → HTTPS, www → non-www.</li>
  <li><strong>Combinations</strong> (the riskiest): new domain, new platform and new design at once.</li>
</ul>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Change as few things at once as you can. If you must change domain, platform and design, try to split them into phases so you can see what caused any drop.</p>
</div>

<h2>Phase 1: Plan (weeks before launch)</h2>
<ol>
  <li><strong>Benchmark:</strong> export organic traffic, rankings, top landing pages, conversions and backlinks per URL. You need a "before" to compare with.</li>
  <li><strong>Crawl the old site fully</strong> and gather every URL from the crawl, XML sitemaps, analytics landing pages, Search Console and backlink tools. Pages with traffic or links that are missing from the crawl are common.</li>
  <li><strong>Build the redirect map:</strong> every old URL → the most relevant new URL, one-to-one, with permanent (301 or 308) redirects. Redirect to the closest equivalent, not everything to the home page (Google treats mass home-page redirects as soft 404s).</li>
  <li><strong>Protect what earns:</strong> keep the content, titles, headings and internal links of high-traffic pages, or improve them deliberately. Removing text from top pages during a redesign is a common cause of drops.</li>
  <li><strong>Agree timing:</strong> avoid peak season. Never launch right before Black Friday.</li>
</ol>

<h2>Phase 2: Test on staging</h2>
<ul class="check-list">
  <li>Staging is blocked from indexing (password or noindex), so it does not leak into Google.</li>
  <li>Crawl staging: status codes, titles, meta descriptions, headings, canonicals, hreflang, structured data and internal links all correct.</li>
  <li>Test the redirect map: every old URL returns one 301 hop to a 200 page. No chains, no loops.</li>
  <li>Page speed and Core Web Vitals on the new templates are at least as good as before.</li>
  <li>Analytics, tag manager, consent and conversion tracking work end to end.</li>
  <li>The "noindex" and robots.txt blocks from staging are on a checklist to remove at launch.</li>
</ul>

<h2>Phase 3: Launch day</h2>
<ol>
  <li>Remove staging blocks: <strong>check robots.txt and meta robots immediately</strong>. A leftover "Disallow: /" or sitewide noindex is the most famous migration disaster.</li>
  <li>Activate redirects and test a sample of top URLs live.</li>
  <li>Submit new XML sitemaps in Search Console. For a domain move, verify both domains and use the <strong>Change of address</strong> tool.</li>
  <li>Keep the old sitemap available for a while, so Google recrawls old URLs and discovers the redirects quickly.</li>
  <li>Update important external links you control: Google Business Profile, social profiles, ad final URLs, email templates.</li>
</ol>

<h2>Phase 4: Monitor (weeks to months)</h2>
<ul>
  <li>Daily for the first weeks: 404 errors, server errors and redirect issues in logs and Search Console.</li>
  <li>Weekly: organic traffic and conversions vs the benchmark, indexing of new URLs, rankings for key terms.</li>
  <li>Keep redirects in place for at least a year, ideally permanently.</li>
  <li>A temporary dip of a few weeks is normal. A drop that keeps growing after a month signals a real problem.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Migrations fail more often from organisation than technology: SEO is brought in a week before launch, the redirect map is "nice to have", or content is cut by the design team. Get SEO requirements into the project plan from the start.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A company launched its new website on Monday. By Thursday, organic traffic is down 80%. Search Console shows a spike in "Blocked by robots.txt" and old URLs return 404s. What do you do, in order?</p>
  <details><summary>Show an expert answer</summary>
  <p>This is an emergency with two known causes. First, fix robots.txt: the staging "Disallow: /" was likely carried over. Remove it and test with Search Console's robots.txt report. Second, implement the redirect map for old URLs, starting with the pages that had the most traffic and backlinks. Then resubmit sitemaps, request indexing of a few key pages, check meta robots tags for leftover noindex, and monitor daily. Tell stakeholders the cause and plan the same day. Traffic should recover over the following weeks if fixed quickly.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Change as little as possible at once, and avoid peak seasons.</li>
  <li>Benchmark, collect every old URL and build a one-to-one 301 redirect map.</li>
  <li>Test everything on a blocked staging site, including tracking.</li>
  <li>On launch, remove staging blocks, activate redirects, submit sitemaps and use Change of address for domain moves.</li>
  <li>Monitor closely for weeks and keep redirects for at least a year.</li>
</ul>
`,
  quiz: [
    {
      q: "What type of redirect should old URLs use in a permanent migration?",
      options: ["302 temporary", "301 or 308 permanent", "Meta refresh after 10 seconds", "JavaScript redirect only"],
      answer: 1,
      explain: "Permanent redirects pass signals and tell Google the move is permanent.",
    },
    {
      q: "Why is redirecting all old URLs to the home page a bad idea?",
      options: [
        "It is too slow",
        "Google may treat them as soft 404s, and users and link value lose the relevant page",
        "It is not possible",
        "It improves rankings too much",
      ],
      answer: 1,
      explain: "Redirect to the closest equivalent page, one-to-one.",
    },
    {
      q: "What is the most famous launch-day migration mistake?",
      options: [
        "Too many images",
        "Leaving the staging site's robots.txt Disallow or noindex in place",
        "Using HTTPS",
        "Submitting a sitemap",
      ],
      answer: 1,
      explain: "A leftover block can remove the whole site from search quickly.",
    },
    {
      q: "Which Search Console tool should you use when moving to a new domain?",
      options: ["Removals", "Change of address", "Disavow", "URL parameters"],
      answer: 1,
      explain: "The Change of address tool tells Google about a domain move.",
    },
    {
      q: "How long should redirects stay in place after a migration?",
      options: ["One week", "One month", "At least a year, ideally permanently", "Until traffic recovers"],
      answer: 2,
      explain: "Links and bookmarks point to old URLs for years.",
    },
  ],
};
