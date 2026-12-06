export default {
  title: "International SEO and hreflang",
  description:
    "How to expand a website to new countries and languages without hurting SEO: ccTLDs vs subfolders vs subdomains, hreflang explained simply, x-default, localisation vs translation, and common mistakes.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Swedish companies often grow into Norway, Denmark, Finland, Germany and beyond. Done well, international SEO multiplies organic traffic. Done badly, the wrong country's pages rank, prices show in the wrong currency and duplicate content splits your authority.</p>

<h2>Step 1: choose a URL structure</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Structure</th><th>Example</th><th>Pros</th><th>Cons</th></tr></thead>
  <tbody>
    <tr><td><strong>Country domains (ccTLDs)</strong></td><td>shop.se, shop.no, shop.de</td><td>Strongest local signal, local trust</td><td>Each domain builds authority separately, more cost and admin</td></tr>
    <tr><td><strong>Subfolders</strong></td><td>shop.com/se/, shop.com/no/</td><td>All markets share one domain's authority, easiest to manage</td><td>Weaker local signal than a ccTLD</td></tr>
    <tr><td><strong>Subdomains</strong></td><td>se.shop.com, no.shop.com</td><td>Can host on separate servers</td><td>Authority sharing is less clear, rarely the best choice today</td></tr>
    <tr><td><strong>URL parameters</strong></td><td>shop.com?lang=no</td><td>–</td><td>Not recommended by Google</td></tr>
  </tbody>
</table>
</div>
<p>For most growing companies, <strong>subfolders on one strong domain</strong> are the best balance. Choose ccTLDs when local trust is crucial or the business runs as separate local companies.</p>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not automatically redirect visitors by IP address or browser language. Googlebot mostly crawls from the US, so automatic redirects can hide your other versions from Google entirely. Suggest the right version with a banner and let people choose.</p>
</div>

<h2>Step 2: hreflang, explained simply</h2>
<p><strong>hreflang</strong> tells search engines: "this page has equivalents in other languages or regions, here they are". It helps Google show the Norwegian page to Norwegian searchers instead of the Swedish one. It does not boost rankings, it swaps the right version in.</p>
<p>Example in the <code>&lt;head&gt;</code> of each version of a product page:</p>
<pre><code>&lt;link rel="alternate" hreflang="sv-se" href="https://shop.com/se/jacka-trail/" /&gt;
&lt;link rel="alternate" hreflang="nb-no" href="https://shop.com/no/jakke-trail/" /&gt;
&lt;link rel="alternate" hreflang="da-dk" href="https://shop.com/dk/jakke-trail/" /&gt;
&lt;link rel="alternate" hreflang="en" href="https://shop.com/en/trail-jacket/" /&gt;
&lt;link rel="alternate" hreflang="x-default" href="https://shop.com/en/trail-jacket/" /&gt;</code></pre>
<p>The rules that trip people up:</p>
<ol>
  <li><strong>Codes:</strong> language first (ISO 639-1, like <code>sv</code>, <code>nb</code>, <code>da</code>, <code>de</code>), optionally a region (ISO 3166-1, like <code>se</code>, <code>no</code>). Language-only is allowed, region-only is not. Norwegian Bokmål is <code>nb</code>, and the UK's region code is <code>gb</code>, not <code>uk</code>.</li>
  <li><strong>Return links:</strong> every page must list all versions, <em>including itself</em>, and each version must link back. Missing return links make Google ignore the pair.</li>
  <li><strong>x-default:</strong> the fallback for users who match none of the versions, often a language selector or the international English page.</li>
  <li><strong>Canonicals must agree:</strong> each version should be canonical to itself. If the Norwegian page canonicalises to the Swedish one, hreflang breaks.</li>
  <li><strong>Only indexable, 200-status URLs</strong> belong in hreflang sets.</li>
</ol>
<p>hreflang can also be placed in XML sitemaps (easier for large sites) or HTTP headers (for PDFs).</p>

<h2>Step 3: localise, do not just translate</h2>
<ul>
  <li><strong>Local keyword research:</strong> people in Norway and Sweden often use different words for the same thing, and search volumes differ. Machine translation of keywords misses this.</li>
  <li><strong>Currency, prices, shipping, returns, payment methods</strong> (Klarna, Vipps, MobilePay, Swish) and legal pages must be local.</li>
  <li><strong>Local proof:</strong> reviews from local customers, local press, local phone numbers.</li>
  <li><strong>Local links:</strong> authority from sites in each country helps that market's pages.</li>
  <li><strong>Same-language markets:</strong> Sweden and Swedish-speaking Finland, or Germany, Austria and Switzerland, can share content, but use hreflang with regions (for example <code>sv-se</code> and <code>sv-fi</code>) and localise prices and shipping.</li>
</ul>
<p>AI translation has made expansion cheap, but Google's guidance on scaled content applies: thin, unedited machine translations at scale can be judged low quality. Have native speakers review at least key pages and templates.</p>

<h2>Measuring international SEO</h2>
<ul>
  <li>In Search Console, filter the Performance report by country, or add each subfolder as its own property.</li>
  <li>Check which URL ranks in each country. If the Swedish page ranks in Norway, hreflang or localisation is not working.</li>
  <li>Use a crawler (Screaming Frog, Sitebulb) to validate hreflang return links and codes across the whole site.</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A Swedish company launched /no/ and /dk/ subfolders three months ago with machine-translated content. In Norway, the Swedish pages still rank for most queries. Their hreflang uses <code>hreflang="no"</code> and the Norwegian pages have canonical tags pointing to the Swedish pages "to avoid duplicate content". What is wrong?</p>
  <details><summary>Show an expert answer</summary>
  <p>Two technical errors and one strategic one. The canonical tags tell Google the Norwegian pages are duplicates of the Swedish ones, so Google indexes and shows the Swedish versions: each version must be self-canonical. The code <code>no</code> is accepted as Norwegian, but <code>nb-no</code> is more precise for Bokmål in Norway, and all return links and an x-default should be checked. Strategically, the content is unreviewed machine translation without local keyword research, prices or payment options, so it is weaker than the Swedish page. Fix the canonicals and hreflang first, then localise keywords, prices and key templates with native review.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Subfolders on one domain suit most companies. ccTLDs give the strongest local signal at higher cost.</li>
  <li>hreflang maps equivalent pages across languages and regions. It needs correct codes, return links, self-referencing, x-default and matching canonicals.</li>
  <li>Never force redirects by IP. Let users and Googlebot reach every version.</li>
  <li>Localise keywords, prices, payments and proof, and review machine translations.</li>
</ul>
`,
  quiz: [
    {
      q: "What does hreflang do?",
      options: [
        "Boosts rankings in every country",
        "Tells search engines which language or regional version of a page to show to which users",
        "Translates the page automatically",
        "Blocks duplicate content",
      ],
      answer: 1,
      explain: "hreflang helps Google swap in the right version for the searcher's language and region.",
    },
    {
      q: "Which hreflang value is valid?",
      options: ["hreflang=\"eu\" for Europe", "hreflang=\"sv-se\"", "hreflang=\"uk\" for the United Kingdom", "hreflang=\"sweden\""],
      answer: 1,
      explain: "Language first (sv), optional region (se). Region-only codes are invalid, and the UK is gb.",
    },
    {
      q: "Why should you avoid automatically redirecting visitors based on IP address?",
      options: [
        "It is illegal",
        "Googlebot mostly crawls from the US and may never see your other country versions",
        "It slows the server",
        "It breaks Google Ads",
      ],
      answer: 1,
      explain: "Forced redirects can hide versions from crawlers and annoy travellers.",
    },
    {
      q: "The Norwegian page has a canonical pointing to the Swedish page. What happens?",
      options: [
        "Nothing, hreflang overrides it",
        "Google treats the Norwegian page as a duplicate and tends to show the Swedish page instead",
        "Both pages rank equally",
        "The Swedish page is removed",
      ],
      answer: 1,
      explain: "Each language version must be canonical to itself for hreflang to work.",
    },
    {
      q: "What is x-default used for?",
      options: [
        "The most important market",
        "The fallback page for users who match none of the listed languages or regions",
        "Hiding a page",
        "The page with the most traffic",
      ],
      answer: 1,
      explain: "x-default is the catch-all version, often a language selector or international page.",
    },
    {
      q: "For most growing companies, which structure is usually the best balance?",
      options: ["URL parameters", "Subfolders on one domain", "A new domain for every product", "Subdomains for every page"],
      answer: 1,
      explain: "Subfolders share the main domain's authority and are easiest to manage.",
    },
  ],
};
