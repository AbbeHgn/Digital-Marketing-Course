export default {
  title: "Indexing control, crawl budget and log files",
  description:
    "Expert indexing control: canonical tags, duplicate content, faceted navigation, parameters, crawl budget for large sites, the Page indexing report and log file analysis explained simply.",
  minutes: 16,
  body: /* html */ `
<p class="lead">On a 20-page website, indexing mostly takes care of itself. On a webshop with 50,000 products and filters for size, colour and price, it can become the single biggest SEO problem. Experts control which URLs Google spends time on and which version of each page it shows.</p>

<h2>Duplicate content and canonicalisation</h2>
<p>The same content often lives at many URLs:</p>
<ul>
  <li><code>https://shop.se/jackets</code> and <code>https://shop.se/jackets?sort=price</code></li>
  <li><code>http://</code> and <code>https://</code>, <code>www</code> and non-www, with and without trailing slash</li>
  <li>A product reachable through several category paths</li>
  <li>Tracking parameters like <code>?utm_source=newsletter</code></li>
</ul>
<p>Google groups duplicates and chooses one <strong>canonical</strong> URL to show. You influence the choice with signals:</p>
<ul>
  <li><strong>Redirects</strong> (301 or 308): the strongest signal, for duplicates that should not exist (http to https, old URLs).</li>
  <li><strong>rel="canonical"</strong> tag: <code>&lt;link rel="canonical" href="https://shop.se/jackets"&gt;</code> on every variant. A strong hint, not a command.</li>
  <li><strong>Internal links and sitemaps</strong> that consistently use the preferred URL.</li>
</ul>
<p>If your signals conflict (canonical says A, internal links point to B, sitemap lists C), Google may choose its own canonical. URL Inspection shows "User-declared canonical" and "Google-selected canonical". When they differ, investigate.</p>

<h2>Faceted navigation: the crawl trap</h2>
<p>Filters multiply URLs fast. A category with 10 colours, 8 sizes, 5 brands and 4 sort orders can create tens of thousands of combinations, most with almost identical products. Expert approach:</p>
<ol>
  <li><strong>Decide which filter pages deserve to rank:</strong> combinations people actually search for, like "black rain jacket women" or "Fjällräven backpacks". Give these clean, static URLs, unique titles and some unique text, and link to them.</li>
  <li><strong>Keep the rest out of the way:</strong> canonicalise them to the main category, and/or prevent crawling of low-value parameter combinations (for example with robots.txt rules for sort and multi-select filters) once they are not indexed.</li>
  <li><strong>Do not create crawlable links</strong> for every combination. Use form controls or JavaScript for low-value filters.</li>
</ol>
<p>Google's own documentation on faceted navigation recommends blocking crawling of filter URLs you do not need indexed, or using URL fragments for them.</p>

<h2>Crawl budget: does it matter for you?</h2>
<p>Crawl budget is how many URLs Google can and wants to crawl on your site in a given time. Google says it mainly matters for <strong>large sites</strong> (roughly a million+ pages) or medium sites (10,000+ pages) whose content changes very often, and for sites with many URLs Google discovers but has not crawled. For a typical small business site, it is not a concern.</p>
<p>What wastes crawl budget:</p>
<ul>
  <li>Faceted and parameter URLs, session IDs, calendars that go on forever</li>
  <li>Long redirect chains and many broken links (404s)</li>
  <li>Soft 404s and thin, duplicate pages</li>
  <li>A slow server: Google crawls less when responses are slow or errors appear</li>
</ul>

<h2>The Page indexing report</h2>
<p>In Search Console, <em>Indexing → Pages</em> lists why URLs are not indexed. The most important reasons to understand:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Status</th><th>What it usually means</th></tr></thead>
  <tbody>
    <tr><td>Discovered – currently not indexed</td><td>Google knows the URL but has not crawled it yet. On big sites, often a crawl budget or quality-prioritisation issue.</td></tr>
    <tr><td>Crawled – currently not indexed</td><td>Google crawled it but chose not to index it. Often thin, duplicate or low-value content.</td></tr>
    <tr><td>Duplicate without user-selected canonical</td><td>Google found duplicates and you gave no canonical.</td></tr>
    <tr><td>Duplicate, Google chose different canonical than user</td><td>Your canonical signals are weak or conflicting.</td></tr>
    <tr><td>Alternate page with proper canonical tag</td><td>Fine: a variant correctly points to its canonical.</td></tr>
    <tr><td>Excluded by 'noindex' tag / Blocked by robots.txt</td><td>Check these are intentional.</td></tr>
  </tbody>
</table>
</div>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Not every URL should be indexed. The goal is that every <em>valuable</em> page is indexed and every low-value URL is kept out of the way. A growing "Crawled – currently not indexed" list is often a content-quality signal, not a technical one.</p>
</div>

<h2>Log file analysis</h2>
<p>Your web server records every request in <strong>log files</strong>, including Googlebot's visits. Analysing them shows what Google actually crawls, not what you hope it crawls:</p>
<ul>
  <li>Which sections get the most and least Googlebot attention</li>
  <li>How much crawling is wasted on parameters, redirects and errors</li>
  <li>How quickly new pages are discovered after publishing</li>
  <li>Important pages Googlebot rarely or never visits ("orphan" pages with no internal links are common)</li>
</ul>
<p>Tools: Screaming Frog Log File Analyser, Botify, Oncrawl, or a spreadsheet for small sites. Always verify Googlebot by reverse DNS lookup or Google's published IP ranges, because fake bots pretend to be Googlebot. Search Console's <em>Crawl stats</em> report is a simpler, free starting point.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A webshop has 8,000 products, but Search Console shows 310,000 known URLs, with 240,000 "Discovered – currently not indexed". Logs show 70% of Googlebot requests go to URLs with <code>?color=</code>, <code>?size=</code> and <code>?sort=</code>. New products take three weeks to appear in Google. What do you do?</p>
  <details><summary>Show an expert answer</summary>
  <p>Faceted navigation is eating the crawl budget, so new products wait in the queue. Plan: (1) identify the few filter combinations with real search demand and give them clean, indexable URLs; (2) make other filter links non-crawlable and canonicalise remaining variants to the category; (3) once those are out of the index, block crawling of sort and multi-filter parameters in robots.txt; (4) make sure XML sitemaps list only canonical, indexable product and category URLs with accurate lastmod dates; (5) link new products from category pages and the home page. Track the share of Googlebot hits on valuable URLs and time-to-index for new products.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Use redirects, canonical tags, internal links and sitemaps consistently to tell Google your preferred URLs.</li>
  <li>Control faceted navigation: index valuable combinations, keep the rest from being crawled and indexed.</li>
  <li>Crawl budget matters for large or fast-changing sites. Waste comes from parameters, redirects, errors and slow servers.</li>
  <li>Use the Page indexing report and log files to see what Google actually does.</li>
</ul>
`,
  quiz: [
    {
      q: "Which is the strongest signal for consolidating duplicate URLs that should not exist?",
      options: ["A rel=canonical tag", "A 301 redirect", "An XML sitemap", "A meta description"],
      answer: 1,
      explain: "Redirects are the strongest canonicalisation signal. Canonical tags are strong hints.",
    },
    {
      q: "What does 'Crawled – currently not indexed' most often indicate?",
      options: [
        "The page is blocked by robots.txt",
        "Google crawled the page but judged it not valuable enough to index, often thin or duplicate content",
        "The server is down",
        "The page has a noindex tag",
      ],
      answer: 1,
      explain: "It is frequently a quality or duplication signal rather than a technical block.",
    },
    {
      q: "For which kind of site does Google say crawl budget is mainly a concern?",
      options: [
        "A 10-page local business site",
        "Very large or fast-changing sites with many URLs",
        "Every site equally",
        "Only news sites",
      ],
      answer: 1,
      explain: "Most small sites never need to worry about crawl budget.",
    },
    {
      q: "What can log file analysis show that Search Console usually cannot?",
      options: [
        "Keyword rankings",
        "Exactly which URLs Googlebot requested, how often, and with which status codes",
        "Competitor traffic",
        "Ad spend",
      ],
      answer: 1,
      explain: "Logs record every real request, letting you see where crawling is spent or wasted.",
    },
    {
      q: "A filter combination like 'black rain jacket women' has real search demand. What should you do with it?",
      options: [
        "Block it in robots.txt",
        "Give it a clean, indexable URL with a unique title and some unique content, and link to it",
        "Canonicalise it to the home page",
        "Delete it",
      ],
      answer: 1,
      explain: "Filter pages that match real searches can become valuable landing pages.",
    },
    {
      q: "URL Inspection shows the user-declared canonical differs from the Google-selected canonical. What does this suggest?",
      options: [
        "Everything is fine",
        "Your canonical signals are weak or conflicting, for example internal links or sitemaps point elsewhere",
        "The page is penalised",
        "Google ignores all canonicals",
      ],
      answer: 1,
      explain: "Align all signals (links, sitemaps, redirects, canonicals) on the preferred URL.",
    },
  ],
};
