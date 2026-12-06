export default {
  title: "Crawling, rendering and JavaScript SEO",
  description:
    "How Googlebot discovers, crawls and renders pages, why JavaScript sites can lose rankings, server-side rendering vs client-side rendering, robots.txt and how to check what Google really sees.",
  minutes: 15,
  body: /* html */ `
<p class="lead">In Module 2 you learned that search engines crawl, index and rank. At expert level you need to know what happens between those steps, because that is where large sites, online shops and modern JavaScript websites quietly lose thousands of visitors.</p>

<h2>The pipeline in more detail</h2>
<ol>
  <li><strong>Discovery:</strong> Google finds URLs through links, XML sitemaps and previously known URLs.</li>
  <li><strong>Crawl queue and scheduling:</strong> URLs wait to be crawled. Google decides how often to crawl each site and URL based on its importance, how often it changes, and how fast the server responds.</li>
  <li><strong>Crawling:</strong> Googlebot (mostly the smartphone crawler, since Google uses mobile-first indexing) downloads the HTML. It first checks <code>robots.txt</code> to see whether it is allowed.</li>
  <li><strong>Rendering:</strong> Google runs the page's JavaScript in an up-to-date version of Chromium, like a real browser, to see content that JavaScript adds.</li>
  <li><strong>Indexing:</strong> Google analyses the rendered content, picks a canonical version among duplicates and decides whether to store it in the index.</li>
  <li><strong>Serving and ranking</strong> when someone searches.</li>
</ol>

<h2>robots.txt versus noindex</h2>
<p>This is one of the most common expert-interview questions, because many people mix them up:</p>
<ul>
  <li><code>robots.txt</code> <strong>Disallow</strong> stops crawling. It does <em>not</em> reliably stop indexing: if other sites link to a blocked URL, Google can still list it (without a description).</li>
  <li><code>&lt;meta name="robots" content="noindex"&gt;</code> (or the <code>X-Robots-Tag</code> HTTP header) stops indexing. But Google must be able to <strong>crawl</strong> the page to see the noindex.</li>
</ul>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Blocking a page in robots.txt <em>and</em> adding noindex is a classic mistake: Google cannot crawl the page, so it never sees the noindex. To remove a page from the index, allow crawling and use noindex (or remove the page and return a 404 or 410).</p>
</div>

<h2>How JavaScript affects SEO</h2>
<p>Many modern sites are built with frameworks like React, Vue or Angular. There are three main ways to deliver them:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Approach</th><th>What the crawler gets first</th><th>SEO risk</th></tr></thead>
  <tbody>
    <tr><td><strong>Client-side rendering (CSR)</strong></td><td>An almost empty HTML shell. Content appears only after JavaScript runs.</td><td>Highest. Rendering can fail or be delayed, links may not be found, other search engines and many AI crawlers may not run JavaScript at all.</td></tr>
    <tr><td><strong>Server-side rendering (SSR)</strong></td><td>Full HTML with content, then JavaScript adds interactivity.</td><td>Low. Content and links are in the HTML.</td></tr>
    <tr><td><strong>Static generation (SSG)</strong></td><td>Pre-built HTML files.</td><td>Lowest. Fast and fully crawlable.</td></tr>
  </tbody>
</table>
</div>
<p>Frameworks such as Next.js, Nuxt and Astro make SSR or static generation straightforward. For SEO-critical pages (category pages, product pages, articles), insist on content and links being present in the initial HTML.</p>

<h3>Common JavaScript SEO problems</h3>
<ul>
  <li><strong>Links that are not real links:</strong> Google follows <code>&lt;a href="..."&gt;</code>. It does not click buttons or follow links created only by <code>onclick</code> handlers.</li>
  <li><strong>Content behind interactions:</strong> text that loads only after a click, scroll or tab change may not be seen.</li>
  <li><strong>Infinite scroll without paginated URLs:</strong> products beyond the first batch are never discovered. Provide real paginated URLs too.</li>
  <li><strong>Soft 404s:</strong> a JavaScript app shows "Product not found" but the server returns status 200. Google may index lots of empty pages.</li>
  <li><strong>Metadata set by JavaScript</strong> that changes titles or canonicals after load, sending mixed signals.</li>
  <li><strong>Blocked resources:</strong> robots.txt blocking the JavaScript or CSS files the page needs to render.</li>
</ul>

<h2>How to see what Google sees</h2>
<ul>
  <li><strong>URL Inspection</strong> in Google Search Console: shows whether a URL is indexed, the Google-selected canonical, and lets you run a live test with the rendered HTML and a screenshot.</li>
  <li><strong>View source vs inspect element:</strong> "View page source" shows the raw HTML the server sent. The browser's element inspector shows the rendered DOM. If important text is only in the second, you depend on rendering.</li>
  <li><strong>Crawlers</strong> such as Screaming Frog or Sitebulb can crawl with JavaScript rendering on and off, so you can compare the two.</li>
  <li><strong>Rich Results Test</strong> also shows rendered HTML for a single URL.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Treat rendering as a bonus, not a requirement. The safest site is one where the important content, links, titles and canonicals are all in the HTML the server sends. That also helps AI crawlers, many of which do not execute JavaScript.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A fashion webshop rebuilt its site as a React single-page app. Six weeks later, organic traffic to category pages is down 50%. URL Inspection shows the category pages are indexed, but the rendered HTML only contains the first 24 products and no links to page 2. What happened, and what do you recommend?</p>
  <details><summary>Show an expert answer</summary>
  <p>The new site uses infinite scroll or a "load more" button without crawlable paginated URLs, so Google only sees the first 24 products per category. Deeper products lose internal links and drop out of the index, and category pages look thinner. Recommend: server-side rendering for category and product pages, real paginated URLs (?page=2) linked with normal anchor tags, product links as proper href links, and an updated XML sitemap with all product URLs. Then monitor indexed pages and impressions in Search Console.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>The pipeline: discovery, crawl scheduling, crawling, rendering, indexing, ranking.</li>
  <li>robots.txt controls crawling, noindex controls indexing. Do not combine them on the same URL.</li>
  <li>Client-side rendering is risky. Prefer server-side rendering or static generation for important pages.</li>
  <li>Use real links, crawlable pagination and correct status codes.</li>
  <li>Check what Google sees with URL Inspection and rendering-aware crawlers.</li>
</ul>
`,
  quiz: [
    {
      q: "You want a page removed from Google's index. What is the correct approach?",
      options: [
        "Block it in robots.txt",
        "Allow crawling and add a noindex meta tag (or remove the page with a 404/410)",
        "Block it in robots.txt and add noindex",
        "Delete it from the sitemap only",
      ],
      answer: 1,
      explain: "Google must crawl the page to see noindex. robots.txt only blocks crawling.",
    },
    {
      q: "Which rendering approach carries the highest SEO risk?",
      options: ["Static site generation", "Server-side rendering", "Client-side rendering only", "Plain HTML"],
      answer: 2,
      explain: "With client-side rendering, the initial HTML is almost empty and depends on JavaScript running.",
    },
    {
      q: "Which of these can Google reliably follow as a link?",
      options: [
        "A button with an onclick handler",
        "An <a> element with an href attribute",
        "A div that changes the URL when clicked",
        "Text that says 'click here'",
      ],
      answer: 1,
      explain: "Google follows anchor elements with href attributes.",
    },
    {
      q: "A missing product shows 'not found' but the server returns status 200. What is this called?",
      options: ["A redirect", "A soft 404", "A canonical", "A hreflang error"],
      answer: 1,
      explain: "It looks like an error page but tells search engines the page is fine.",
    },
    {
      q: "Which Search Console tool shows the rendered HTML and the Google-selected canonical for one URL?",
      options: ["Performance report", "URL Inspection", "Links report", "Removals"],
      answer: 1,
      explain: "URL Inspection shows index status, canonical and a live rendered test.",
    },
    {
      q: "Why does server-side HTML also matter for AI search and chat assistants?",
      options: [
        "It does not matter",
        "Many AI crawlers do not run JavaScript, so content only added by JavaScript may be invisible to them",
        "AI crawlers prefer images",
        "AI crawlers only read sitemaps",
      ],
      answer: 1,
      explain: "Content in the initial HTML is accessible to the widest range of crawlers.",
    },
  ],
};
