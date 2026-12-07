export default {
  title: "Structured data and entity SEO",
  description:
    "Structured data (schema.org, JSON-LD) for rich results in 2026, which rich result types Google still supports, Product and Organization markup, and how entity SEO helps search engines and AI understand your brand.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Search engines no longer just match words. They try to understand <em>things</em>: products, companies, people, places and how they relate. Structured data and entity SEO help them understand your site precisely, which can earn richer search results and clearer representation in AI answers.</p>

<h2>What structured data is</h2>
<p>Structured data is a standard way to label information on a page using the <strong>schema.org</strong> vocabulary. Google recommends the <strong>JSON-LD</strong> format: a block of code in the page that describes it. For a product:</p>
<pre><code>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Trail Runner GTX",
  "image": "https://shop.se/img/trail-runner.jpg",
  "brand": { "@type": "Brand", "name": "Nordvik" },
  "offers": {
    "@type": "Offer",
    "price": "1499.00",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "reviewCount": "212" }
}
&lt;/script&gt;</code></pre>
<p>Google may use this to show price, availability and review stars in results. The rules: the markup must describe content that is visible on the page, it must be accurate, and following Google's guidelines is required for eligibility. Structured data makes a page <em>eligible</em> for rich results. It does not guarantee them and it is not a direct ranking factor.</p>

<h2>Which rich results still matter in 2026</h2>
<p>Google has been simplifying results pages. In 2023 it limited FAQ rich results to well-known government and health sites and removed HowTo rich results. In 2025 it retired several more structured data features, including Course info, Claim review, Estimated salary, Learning video, Special announcement and Vehicle listing, and announced further removals later that year. Always check Google's <em>Search Gallery</em> for the current list before investing in markup.</p>
<p>Types that remain valuable for most businesses:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>Good for</th></tr></thead>
  <tbody>
    <tr><td><strong>Product</strong> (with offers, reviews, shipping and return details)</td><td>Webshops: price, stock and ratings in results and Shopping surfaces</td></tr>
    <tr><td><strong>Organization</strong> and <strong>LocalBusiness</strong></td><td>Logo, contact details, social profiles, knowledge panel signals</td></tr>
    <tr><td><strong>Article</strong></td><td>Publishers and blogs: headline, images, dates, author</td></tr>
    <tr><td><strong>BreadcrumbList</strong></td><td>Clear site hierarchy in results</td></tr>
    <tr><td><strong>Review snippet</strong>, <strong>Recipe</strong>, <strong>Event</strong>, <strong>JobPosting</strong>, <strong>VideoObject</strong></td><td>Specific industries and content types</td></tr>
  </tbody>
</table>
</div>
<p>For webshops, the <strong>Merchant Center</strong> product feed is just as important as on-page markup: Google uses both for free product listings and Shopping. Keep them consistent.</p>

<h2>Testing and monitoring</h2>
<ul>
  <li><strong>Rich Results Test:</strong> checks a single URL or code snippet for eligible rich results and errors.</li>
  <li><strong>Schema Markup Validator</strong> (validator.schema.org): checks any schema.org markup, not just Google features.</li>
  <li><strong>Search Console enhancement reports</strong> (for example Products, Breadcrumbs) show errors across the whole site over time.</li>
</ul>

<h2>Entity SEO: being a clearly understood "thing"</h2>
<p>An <strong>entity</strong> is a uniquely identifiable thing: your company, your founder, your product, your city. Google stores facts about entities in its <strong>Knowledge Graph</strong>. AI systems learn about entities from the whole web. Being a clear, consistent entity helps you show up correctly in knowledge panels, AI Overviews and chat answers.</p>
<p>How to strengthen your brand as an entity:</p>
<ol>
  <li><strong>One consistent name, description and logo</strong> everywhere: your site, social profiles, directories and press.</li>
  <li><strong>Organization markup</strong> on your home or about page, with <code>sameAs</code> links to your official profiles (LinkedIn, Instagram, Wikipedia or Wikidata if you qualify, industry directories).</li>
  <li><strong>A strong About page</strong> with founding facts, people, locations and what you are known for.</li>
  <li><strong>Author pages</strong> for writers, with credentials and links to their other work, to support experience and expertise (E-E-A-T).</li>
  <li><strong>Mentions on trusted third-party sites</strong>: press, industry associations, review platforms. Search and AI systems learn who you are from what others say about you.</li>
  <li><strong>Topical depth:</strong> cover your core topics thoroughly and link related pages, so you are associated with those topics.</li>
</ol>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Structured data helps machines read your pages. Entity SEO helps them understand who you are. Both rely on the same thing: consistent, accurate, verifiable information about your business across the web.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A client's developer added FAQ markup to every product page, hoping for more search space. Nothing appeared in results. Meanwhile, product pages have no Product markup, and the Merchant Center feed shows different prices than the website. What do you recommend?</p>
  <details><summary>Show an expert answer</summary>
  <p>FAQ rich results are now limited to well-known government and health sites, so the markup will not produce results for a shop (it is harmless but wasted effort). Prioritise Product markup with offers (price, currency, availability), shipping and return details and genuine review data, and fix the feed so prices and availability match the site exactly, since mismatches can cause disapprovals in Merchant Center. Validate with the Rich Results Test and monitor the Products report in Search Console.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Structured data (schema.org in JSON-LD) labels page content for machines and can make pages eligible for rich results.</li>
  <li>Google retired many rich result types in 2023 and 2025. Check the Search Gallery for current support.</li>
  <li>Product, Organization, LocalBusiness, Article and Breadcrumb markup remain valuable for most sites. Keep feeds and markup consistent.</li>
  <li>Entity SEO builds a clear, consistent identity across the web, which helps knowledge panels and AI answers.</li>
</ul>
`,
  quiz: [
    {
      q: "Which format does Google recommend for structured data?",
      options: ["Microdata only", "JSON-LD", "Plain text", "PDF"],
      answer: 1,
      explain: "Google recommends JSON-LD, though it supports other formats.",
    },
    {
      q: "Is structured data a direct ranking factor?",
      options: [
        "Yes, more markup means higher rankings",
        "No, it makes pages eligible for rich results and helps understanding, but does not directly raise rankings",
        "Only for news sites",
        "Only in AI Mode",
      ],
      answer: 1,
      explain: "It enables rich results and clarity, which can improve clicks, but it is not a ranking boost by itself.",
    },
    {
      q: "A webshop adds FAQ markup to product pages. Why does nothing appear in Google?",
      options: [
        "The markup must be in a PDF",
        "Since 2023, FAQ rich results are limited to well-known government and health sites",
        "FAQ markup needs a sitemap",
        "Google never supported FAQ markup",
      ],
      answer: 1,
      explain: "Google restricted FAQ rich results in 2023.",
    },
    {
      q: "What does the sameAs property in Organization markup do?",
      options: [
        "It redirects users",
        "It links your organization to its official profiles elsewhere, helping search engines connect your entity",
        "It hides duplicate pages",
        "It sets the canonical URL",
      ],
      answer: 1,
      explain: "sameAs connects your entity to other trusted references about it.",
    },
    {
      q: "Which tool checks a single URL for eligible Google rich results?",
      options: ["Rich Results Test", "Google Trends", "Keyword Planner", "Looker Studio"],
      answer: 0,
      explain: "The Rich Results Test shows which rich results a page is eligible for and any errors.",
    },
  ],
};
