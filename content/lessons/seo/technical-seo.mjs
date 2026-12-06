export default {
  title: "Technical SEO basics: speed, mobile, sitemaps and Core Web Vitals",
  description:
    "Technical SEO explained for beginners: robots.txt, XML sitemaps, indexing, redirects, HTTPS, mobile-first indexing and Core Web Vitals (LCP, INP, CLS) with free tools to check them.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Technical SEO makes sure search engines can find, read and store your pages without problems. You do not need to be a developer. You need to know what to check, which free tools to use and how to explain a problem to the person who can fix it.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Technical SEO rarely makes a page rank by itself, but technical problems can stop a great page from ranking at all. Think of it as the plumbing: invisible when it works, a disaster when it breaks.</p>
</div>

<h2>Can Google crawl it? robots.txt</h2>
<p><strong>robots.txt</strong> is a small text file at <code>yoursite.com/robots.txt</code> that tells crawlers which parts of the site they may visit. A typical one allows everything and points to the sitemap. The classic disaster: a developer blocks the whole site while building it (<code>Disallow: /</code>) and forgets to remove it at launch. Always check robots.txt on a new site.</p>

<h2>Can Google find it? XML sitemaps</h2>
<p>An <strong>XML sitemap</strong> lists the pages you want indexed. Most platforms (WordPress with an SEO plugin, Shopify, Wix, Squarespace) create one automatically, often at <code>/sitemap.xml</code>. Submit it in Google Search Console under <em>Sitemaps</em> so Google knows where to look.</p>

<h2>Is it indexed? noindex and canonicals</h2>
<ul>
  <li>A <strong>noindex</strong> tag tells Google "do not show this page in results". Useful for thank-you pages or internal search results, harmful if it lands on an important page by mistake.</li>
  <li>A <strong>canonical tag</strong> tells Google which version of a page is the main one when similar versions exist (for example a product reachable through three category URLs). It prevents duplicate content problems.</li>
</ul>
<p>Use the <strong>URL Inspection</strong> tool in Search Console to see whether any page is indexed and, if not, why.</p>

<h2>Redirects and broken links</h2>
<p>When a page moves, use a <strong>301 redirect</strong> (a permanent redirect) from the old URL to the new one. It sends visitors and most of the old page's ranking power to the new address. Without it, visitors and Google hit a <strong>404 error</strong> (page not found) and the page's value is lost. After a website redesign, missing redirects are the number one reason traffic crashes.</p>

<h2>HTTPS</h2>
<p>Your site should load over <strong>HTTPS</strong> (the padlock in the browser). It encrypts data, browsers warn visitors on sites without it, and it is a light ranking signal. Most hosts give free certificates.</p>

<h2>Mobile-first</h2>
<p>Google uses the <strong>mobile version</strong> of your site for indexing and ranking. If content or links are missing on mobile, Google may not see them at all. Check your site on a real phone: is the text readable without zooming, are buttons easy to tap, does anything break?</p>

<h2>Speed and Core Web Vitals</h2>
<p><strong>Core Web Vitals</strong> are three measurements Google uses to judge real users' experience of a page:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Metric</th><th>What it measures</th><th>Good score</th></tr></thead>
  <tbody>
    <tr><td><strong>LCP</strong> (Largest Contentful Paint)</td><td>Loading: how fast the main content appears</td><td>2.5 seconds or less</td></tr>
    <tr><td><strong>INP</strong> (Interaction to Next Paint)</td><td>Responsiveness: how fast the page reacts when you tap or click</td><td>200 milliseconds or less</td></tr>
    <tr><td><strong>CLS</strong> (Cumulative Layout Shift)</td><td>Visual stability: does the page jump around while loading?</td><td>0.1 or less</td></tr>
  </tbody>
</table>
</div>
<p>Check them for free with <strong>PageSpeed Insights</strong> (pagespeed.web.dev) or the <em>Core Web Vitals</em> report in Search Console. The most common fixes are simple: compress big images, remove unused plugins and scripts, use good hosting and reserve space for images and ads so the layout does not jump.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not obsess over a perfect 100 speed score. Core Web Vitals are a tie-breaker between pages of similar quality. A fast page with weak content still loses. Fix the big problems, then go back to content.</p>
</div>

<h2>Site structure</h2>
<p>A clear structure helps people and crawlers: important pages should be reachable in about three clicks from the homepage, categories should make sense, and breadcrumbs (Home › Bikes › E-bikes) show where you are. Orphan pages, with no internal links pointing to them, are hard for Google to find.</p>

<h2>Free tools for a technical check</h2>
<ul>
  <li><strong>Google Search Console:</strong> indexing, sitemaps, Core Web Vitals, HTTPS and manual penalties.</li>
  <li><strong>PageSpeed Insights:</strong> speed and Core Web Vitals for any URL.</li>
  <li><strong>Screaming Frog SEO Spider:</strong> crawls up to 500 URLs free and lists broken links, redirects, missing titles and duplicate content.</li>
  <li><strong>Ahrefs Webmaster Tools or Semrush Site Audit:</strong> automated audits with explanations in plain language.</li>
  <li><strong>Bing Webmaster Tools:</strong> the same for Bing, which also feeds some AI assistants.</li>
</ul>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Open PageSpeed Insights and test the homepage of a local business you like. Write down its LCP, INP and CLS on mobile and the top two suggested fixes. You will use this in the module project.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>robots.txt controls crawling; sitemaps help discovery; noindex and canonicals control indexing.</li>
  <li>Use 301 redirects when URLs change, and fix 404s on important pages.</li>
  <li>Google ranks the mobile version, so the mobile site must be complete.</li>
  <li>Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Check them with PageSpeed Insights.</li>
</ul>
`,
  quiz: [
    {
      q: "A new website gets no Google traffic at all. robots.txt contains \"Disallow: /\". What does that mean?",
      options: [
        "The site is blocking all crawlers from the whole site",
        "The site is fully open to crawlers",
        "The sitemap is missing",
        "The site is not using HTTPS",
      ],
      answer: 0,
      explain: "\"Disallow: /\" blocks crawling of everything, a common launch mistake.",
    },
    {
      q: "A page has moved to a new URL. What should you set up?",
      options: ["A noindex tag", "A 301 redirect from the old URL to the new one", "A 404 page", "A new sitemap only"],
      answer: 1,
      explain: "A 301 redirect sends visitors and ranking value to the new address.",
    },
    {
      q: "Which Core Web Vital measures how quickly a page reacts to a tap or click?",
      options: ["LCP", "CLS", "INP", "CTR"],
      answer: 2,
      explain: "INP (Interaction to Next Paint) measures responsiveness. Good is 200 ms or less.",
    },
    {
      q: "What is a good LCP score?",
      options: ["10 seconds or less", "2.5 seconds or less", "0.1 or less", "200 milliseconds or less"],
      answer: 1,
      explain: "LCP should be 2.5 seconds or less for most visits.",
    },
    {
      q: "Which version of your site does Google mainly use to rank pages?",
      options: ["The desktop version", "The mobile version", "The print version", "The version in your sitemap only"],
      answer: 1,
      explain: "Google uses mobile-first indexing.",
    },
  ],
};
