export default {
  title: "Core Web Vitals and page experience in depth",
  description:
    "Core Web Vitals in 2026 explained: LCP, INP and CLS thresholds, field vs lab data, the 75th percentile, how to diagnose and fix each metric, and how much page speed really affects rankings and conversions.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Speed is one of the few SEO factors that also directly earns money: faster pages convert better. Core Web Vitals are Google's way of measuring real users' experience of loading, responsiveness and visual stability. This lesson shows you how to read and improve them like a technical SEO.</p>

<h2>The three metrics</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Metric</th><th>Measures</th><th>Good</th><th>Poor</th></tr></thead>
  <tbody>
    <tr><td><strong>LCP</strong> (Largest Contentful Paint)</td><td>Loading: when the largest image or text block in view appears</td><td>≤ 2.5 s</td><td>&gt; 4 s</td></tr>
    <tr><td><strong>INP</strong> (Interaction to Next Paint)</td><td>Responsiveness: how quickly the page reacts to clicks, taps and typing, across the whole visit</td><td>≤ 200 ms</td><td>&gt; 500 ms</td></tr>
    <tr><td><strong>CLS</strong> (Cumulative Layout Shift)</td><td>Visual stability: how much content unexpectedly jumps around</td><td>≤ 0.1</td><td>&gt; 0.25</td></tr>
  </tbody>
</table>
</div>
<p>INP replaced the older FID (First Input Delay) metric in March 2024. A page "passes" when <strong>75% of real visits</strong> (the 75th percentile) meet the "good" threshold for all three, measured separately for mobile and desktop.</p>
<div data-widget="cwv-grader"></div>

<h2>Field data versus lab data</h2>
<ul>
  <li><strong>Field data</strong> (real user data) comes from the Chrome User Experience Report (CrUX): real Chrome users over the last 28 days. This is what Google uses for page experience. You see it in Search Console's <em>Core Web Vitals</em> report and at the top of PageSpeed Insights.</li>
  <li><strong>Lab data</strong> comes from a simulated test (Lighthouse) on one device and connection. Useful for debugging and before launch, but it is not what real users experience. A Lighthouse score of 95 does not guarantee passing field data, and vice versa.</li>
</ul>
<p>Small sites may not have enough traffic for page-level field data. Then Google groups similar URLs or uses origin-level data.</p>

<h2>Diagnosing and fixing each metric</h2>
<h3>LCP: slow loading</h3>
<p>LCP has four parts. Find which one is slow in PageSpeed Insights or Chrome DevTools:</p>
<ol>
  <li><strong>Server response time (TTFB):</strong> slow hosting, no caching, heavy database work. Fix with caching, a CDN, better hosting.</li>
  <li><strong>Resource load delay:</strong> the browser discovers the hero image late, for example because it is lazy-loaded or set in CSS or JavaScript. Fix: never lazy-load the LCP image, add <code>fetchpriority="high"</code>, preload it.</li>
  <li><strong>Resource load time:</strong> the image is too big. Fix: modern formats (WebP, AVIF), correct sizes with <code>srcset</code>, compression.</li>
  <li><strong>Render delay:</strong> render-blocking CSS and JavaScript, web fonts, A/B testing scripts that hide the page. Fix: inline critical CSS, defer non-critical scripts.</li>
</ol>
<h3>INP: sluggish interactions</h3>
<ul>
  <li>Long JavaScript tasks block the main thread, so taps feel ignored. Break them up and do less work per interaction.</li>
  <li>Third-party scripts (chat widgets, heatmaps, multiple ad and analytics tags, consent tools) are frequent causes. Audit and remove or delay them. Server-side tagging (Module 12) can also help.</li>
  <li>Huge pages with thousands of DOM elements make every update slow.</li>
</ul>
<h3>CLS: jumping layouts</h3>
<ul>
  <li>Images and videos without width and height attributes.</li>
  <li>Ads, embeds and banners (including cookie banners) inserted without reserved space.</li>
  <li>Web fonts swapping and changing text size. Use <code>font-display</code> wisely and matching fallback fonts.</li>
</ul>

<h2>How much does it matter?</h2>
<p>Be honest with clients: page experience is a ranking factor, but a modest one. Google has said repeatedly that great, relevant content can rank well even with average page experience, and that passing Core Web Vitals will not make weak content rank. The stronger argument is <strong>conversion</strong>: many large-scale studies show faster pages lower bounce rates and raise conversion rates, especially on mobile. Frame speed projects in revenue terms.</p>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Prioritise speed work on templates that carry the most traffic and revenue (product, category, landing pages), fix the metric that fails, and measure the business impact. A one-second improvement on the checkout path often beats any ranking gain.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>Search Console shows 80% of mobile product pages as "Poor" for INP (around 650 ms), while LCP and CLS are good. The site loads Google Tag Manager with 38 tags, two chat widgets, a heatmap tool and a reviews widget. What do you recommend?</p>
  <details><summary>Show an expert answer</summary>
  <p>INP problems usually come from heavy JavaScript on the main thread, and third-party scripts are the likely cause here. Run a performance trace on a mid-range phone to confirm which scripts create long tasks. Then: remove the duplicate chat widget, delay non-essential tags until after interaction or idle time, remove unused tags in GTM, consider server-side tagging for analytics and ad pixels, and load the reviews widget only when scrolled into view. Re-measure in the field over the next 28 days, and report conversion rate on mobile product pages before and after.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Core Web Vitals: LCP (≤ 2.5 s), INP (≤ 200 ms), CLS (≤ 0.1), judged at the 75th percentile of real visits.</li>
  <li>Field data (CrUX, Search Console) is what counts. Lab data (Lighthouse) is for debugging.</li>
  <li>Fix LCP by server speed, early discovery and smaller images. Fix INP by cutting JavaScript work, especially third parties. Fix CLS by reserving space.</li>
  <li>Page experience is a modest ranking factor but a strong conversion factor. Sell it in revenue terms.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the 'good' threshold for INP?",
      options: ["≤ 100 ms", "≤ 200 ms", "≤ 2.5 s", "≤ 0.1"],
      answer: 1,
      explain: "INP is good at or below 200 milliseconds.",
    },
    {
      q: "Which metric did INP replace in March 2024?",
      options: ["LCP", "CLS", "FID (First Input Delay)", "TTFB"],
      answer: 2,
      explain: "INP replaced FID as the responsiveness Core Web Vital.",
    },
    {
      q: "Which data does Google use to judge page experience?",
      options: [
        "Your Lighthouse score",
        "Field data from real Chrome users (CrUX) at the 75th percentile",
        "Your developer's laptop test",
        "Server logs",
      ],
      answer: 1,
      explain: "Real-user data from CrUX is used. Lab tests are for debugging.",
    },
    {
      q: "The hero image on product pages is lazy-loaded and LCP is 4.2 s. What is a quick fix?",
      options: [
        "Lazy-load more images",
        "Stop lazy-loading the hero image and give it high fetch priority",
        "Add more fonts",
        "Increase CLS",
      ],
      answer: 1,
      explain: "Lazy-loading the LCP element delays its discovery and loading.",
    },
    {
      q: "Images without width and height attributes most likely hurt which metric?",
      options: ["INP", "CLS", "TTFB", "None"],
      answer: 1,
      explain: "Without reserved space, content shifts when images load.",
    },
    {
      q: "How should you describe the ranking impact of Core Web Vitals to a client?",
      options: [
        "It is the most important ranking factor",
        "It is a real but modest ranking factor. The bigger win is usually higher conversion rates",
        "It has no effect on anything",
        "It only matters for desktop",
      ],
      answer: 1,
      explain: "Relevance and content quality matter more for rankings. Speed strongly affects conversions.",
    },
  ],
};
