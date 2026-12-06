export default {
  title: "Growth models: funnels, loops and retention",
  description:
    "How companies model growth: funnel math, growth loops (viral, content, paid, sales), retention curves and the 'leaky bucket', North Star metrics and where marketing fits in product-led and sales-led growth.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Funnels describe how one customer moves from stranger to buyer. Growth models describe how a whole business compounds over time. Understanding loops and retention helps you see where marketing creates the most leverage, and when it is pouring water into a leaky bucket.</p>

<h2>Funnel math</h2>
<p>A simple funnel turns growth into multiplication:</p>
<p><code>Customers = visitors × visit-to-lead rate × lead-to-customer rate</code></p>
<p>Example: 100,000 visitors × 3% to trial × 20% trial to paid = 600 customers. Improving each step by 10% gives 100,000 × 3.3% × 22% = 726 customers, a 21% increase. Improvements multiply, which is why work on several steps at once is powerful.</p>

<h2>Growth loops</h2>
<p>A loop is a system where the output of one cycle becomes the input of the next. Loops compound. Funnels do not.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Loop</th><th>How it works</th><th>Examples</th></tr></thead>
  <tbody>
    <tr><td><strong>Viral / referral</strong></td><td>Users invite or expose new users</td><td>Referral codes, shared documents, "sent with" signatures</td></tr>
    <tr><td><strong>Content / SEO</strong></td><td>Users or the company create content that ranks and attracts new users</td><td>Reviews, marketplaces, community Q&A, templates</td></tr>
    <tr><td><strong>Paid</strong></td><td>Revenue from customers funds more ads that bring more customers</td><td>Profitable paid acquisition with short payback</td></tr>
    <tr><td><strong>Sales</strong></td><td>Revenue funds salespeople who close more revenue</td><td>B2B software, enterprise services</td></tr>
  </tbody>
</table>
</div>
<p>The paid loop shows why <strong>CAC payback</strong> matters so much: the faster a customer pays back their CAC, the faster the money can be reinvested. A 3-month payback can cycle four times a year. A 12-month payback cycles once.</p>
<p>A viral loop is often described with the <strong>K-factor</strong> = invites per user × conversion rate of invites. With K = 0.3, every 10 customers bring 3 more through referrals, which then bring about 1 more, and so on. K above 1 means self-sustaining growth, which is rare and usually temporary.</p>

<h2>Retention: the base of all growth</h2>
<p>A <strong>retention curve</strong> shows the share of a cohort still active (or buying) over time. Three shapes:</p>
<ul>
  <li><strong>Declining to zero:</strong> customers eventually all leave. Acquisition must constantly replace them: a leaky bucket.</li>
  <li><strong>Flattening:</strong> after early drop-off, a stable share stays. This is a sign of product-market fit.</li>
  <li><strong>Smiling:</strong> the curve rises again later as users return or expand usage. Rare and very valuable.</li>
</ul>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>If the retention curve does not flatten, scaling acquisition mostly buys short-lived customers. Fix retention (product, onboarding, service, lifecycle marketing) before pouring more money into the top of the funnel.</p>
</div>

<h2>North Star metric</h2>
<p>Many growth teams pick a <strong>North Star metric</strong>: one number that best captures the value customers get, and that predicts long-term revenue. Examples: weekly active listeners (a music app), nights booked (a travel marketplace), active customers who ordered in the last 90 days (a webshop). Supporting "input metrics" (new customers, activation rate, repeat rate) break it into levers different teams can own.</p>

<h2>Product-led, marketing-led and sales-led growth</h2>
<ul>
  <li><strong>Marketing-led:</strong> marketing drives demand and conversion directly (most e-commerce and consumer brands).</li>
  <li><strong>Sales-led:</strong> marketing generates leads and pipeline, salespeople close (enterprise B2B). Marketing is measured on pipeline and revenue, not just leads.</li>
  <li><strong>Product-led:</strong> users try the product for free and the product itself drives upgrades and sharing (many SaaS tools). Marketing focuses on activation, education and loops.</li>
</ul>
<p>Most companies mix these. Know which one dominates, because it changes your KPIs, your channel mix and who you work with.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A meal-kit company doubled its ad budget and doubled new customers, but active subscribers barely grew. 65% of new subscribers cancel within the first month. What should the growth plan focus on?</p>
  <details><summary>Show an expert answer</summary>
  <p>This is a leaky bucket: acquisition is filling a container that drains almost as fast. Doubling ads again would waste money. Focus on retention: research why people cancel (exit surveys, interviews), improve onboarding and the first boxes (recipe choice, delivery reliability), use lifecycle emails and SMS around the first two deliveries, test pause instead of cancel, and look at which acquisition offers bring the worst cohorts (deep first-box discounts often attract people who never intended to stay). Measure month-3 retention by acquisition channel and offer, and only scale channels whose cohorts flatten.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Funnel improvements multiply across steps.</li>
  <li>Growth loops compound: viral, content, paid and sales loops. Short payback speeds up the paid loop.</li>
  <li>Retention curves show whether growth will last. Fix the leaky bucket before scaling acquisition.</li>
  <li>A North Star metric and input metrics align teams.</li>
  <li>Know whether your business is mainly marketing-, sales- or product-led.</li>
</ul>
`,
  quiz: [
    {
      q: "100,000 visitors, 2% sign up, 25% of signups buy. How many customers?",
      options: ["500", "2,000", "250", "5,000"],
      answer: 0,
      explain: "100,000 × 0.02 × 0.25 = 500.",
    },
    {
      q: "What is a key difference between a funnel and a growth loop?",
      options: [
        "Loops are only for social media",
        "In a loop, the output of one cycle feeds the next, so growth compounds",
        "Funnels compound and loops do not",
        "There is no difference",
      ],
      answer: 1,
      explain: "Loops reinvest their output, like referrals bringing more referrers.",
    },
    {
      q: "What does a retention curve that flattens after early drop-off suggest?",
      options: [
        "The product is failing",
        "A stable group of customers stays, a sign of product-market fit",
        "Tracking is broken",
        "Ads are too expensive",
      ],
      answer: 1,
      explain: "Flattening curves mean a lasting customer base you can build on.",
    },
    {
      q: "Why does a shorter CAC payback speed up the paid growth loop?",
      options: [
        "Ads get cheaper",
        "Money spent on acquisition comes back sooner and can be reinvested more times per year",
        "It increases CTR",
        "It reduces taxes",
      ],
      answer: 1,
      explain: "Faster payback means more cycles of reinvestment with the same cash.",
    },
    {
      q: "A business doubles acquisition but active customers barely grow. What is the likely problem?",
      options: ["Too little ad spend", "Poor retention: a leaky bucket", "Too much SEO", "Too high prices on ads"],
      answer: 1,
      explain: "If customers leave as fast as they arrive, acquisition cannot build the base.",
    },
  ],
};
