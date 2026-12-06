export default {
  title: "Project: write a measurement plan for a growing brand",
  description:
    "Portfolio project: write a professional measurement plan for a growing e-commerce brand, covering KPIs, tracking fixes, attribution, an incrementality test design and an MMM roadmap.",
  minutes: 25,
  project: true,
  body: /* html */ `
<p class="lead">Time to think like a head of growth. In this project you write a measurement plan for a realistic company. It is one of the strongest portfolio pieces you can show, because very few junior applicants can explain measurement at this level.</p>

<h2>The brief</h2>
<div class="card">
  <p><strong>Company:</strong> Nordvik Outdoor, a Swedish webshop selling outdoor clothing and gear. Founded 2019.</p>
  <ul>
    <li>Revenue: about 3 million kr a month. Average order value 1,100 kr. Gross margin 48% after shipping and fees.</li>
    <li>Marketing budget: 450,000 kr a month. Google Ads (search, Shopping, Performance Max) 200,000 kr. Meta 150,000 kr. TikTok 40,000 kr. Influencers 40,000 kr. Email tool 20,000 kr.</li>
    <li>Customers: 55% of orders from returning customers. Strong seasonality: autumn and pre-Christmas peaks.</li>
    <li>Tracking: GA4 and the Meta pixel installed via the Shopify apps. Basic consent mode. No enhanced conversions, no Conversions API, no server-side tagging.</li>
    <li>The problem: platforms together claim 1.6 times more sales than Shopify records. The CEO wants to know "which channels actually work" and whether to raise the budget to 600,000 kr for the autumn season.</li>
  </ul>
</div>

<h2>Your task</h2>
<p>Write a measurement plan of 3 to 5 pages (or slides) with these sections:</p>
<ol>
  <li><strong>Business goals and KPIs.</strong> Pick one north-star efficiency metric (for example MER or new-customer CAC) and 3 to 5 supporting KPIs. Calculate break-even ROAS from the margin.</li>
  <li><strong>Tracking fixes.</strong> List what to fix first and why: consent mode choice (explain basic vs advanced so the CEO and legal can decide), enhanced conversions, Meta Conversions API with deduplication, conversion values. Prioritise by impact and effort.</li>
  <li><strong>Attribution approach.</strong> Which attribution model and windows to use for daily work, and how you will explain the gap between platform numbers and Shopify.</li>
  <li><strong>One incrementality test design.</strong> Choose the channel to test first and justify it. Describe: the question, method (lift study or geo test), test and control groups, duration, primary metric, minimum effect you want to detect, and what you will do with each possible result.</li>
  <li><strong>MMM roadmap.</strong> When and how Nordvik could start with marketing mix modelling, what data to collect now, and which tool or partner.</li>
  <li><strong>The budget question.</strong> Your recommendation on raising spend to 600,000 kr, and how you will measure whether the extra 150,000 kr pays off (hint: marginal returns, and a holdout or geo split for the increase).</li>
  <li><strong>Reporting.</strong> Sketch a monthly report with the three layers: business results, channel contribution, operational metrics.</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Write for a CEO, not an analyst. Lead each section with the recommendation in one sentence, then the reasoning. Use the LTV and lift calculators in earlier lessons for your numbers, and state every assumption clearly.</p>
</div>

<h2>Checklist before you finish</h2>
<ul class="check-list">
  <li>Break-even ROAS is calculated correctly (1 ÷ 0.48 ≈ 2.1).</li>
  <li>Your tracking priorities are ranked, with a reason for each.</li>
  <li>The test design includes a pre-agreed decision for high, low and unclear results.</li>
  <li>You explain average versus marginal ROAS in the budget section.</li>
  <li>Every number has a source or a stated assumption.</li>
</ul>

<h2>Make it portfolio-ready</h2>
<p>Add a one-paragraph summary at the top ("The problem, my recommendation, expected impact"). Export as PDF and add it to your portfolio under "Strategy and analytics". In interviews, talk through the incrementality test design: it shows you understand the difference between correlation and causation, which many experienced marketers still miss.</p>
`,
  quiz: [
    {
      q: "Nordvik's gross margin is 48%. What is its approximate break-even ROAS?",
      options: ["0.48", "1.5", "2.1", "4.8"],
      answer: 2,
      explain: "Break-even ROAS = 1 ÷ margin = 1 ÷ 0.48 ≈ 2.08.",
    },
    {
      q: "Platforms claim 1.6 times more sales than Shopify. What is the best first explanation to give the CEO?",
      options: [
        "Shopify is missing orders",
        "Each platform counts sales touched by its own ads using its own windows, so the same sale is counted several times",
        "The agency is inflating numbers",
        "The numbers are random",
      ],
      answer: 1,
      explain: "Overlap between platform attribution is normal and expected.",
    },
    {
      q: "Which tracking fix most directly improves Meta's optimisation for Nordvik?",
      options: ["A new logo", "Adding the Conversions API with deduplication and advanced matching", "Changing the GA4 colour theme", "Switching off the pixel"],
      answer: 1,
      explain: "Server-side events with good match quality recover lost conversions and improve delivery.",
    },
    {
      q: "How should you measure whether raising the budget from 450,000 to 600,000 kr pays off?",
      options: [
        "Check whether platform ROAS stays the same",
        "Look at the marginal return of the extra spend, ideally with a geo split or holdout on the increase, against total sales",
        "Ask the platforms",
        "Count impressions",
      ],
      answer: 1,
      explain: "The question is what the extra 150,000 kr adds, which needs marginal and incremental measurement.",
    },
    {
      q: "Why is MER a good north-star efficiency metric for Nordvik?",
      options: [
        "It is the only metric in GA4",
        "It uses total revenue and total spend, so it cannot be inflated by attribution overlap",
        "It measures CTR",
        "It ignores returning customers",
      ],
      answer: 1,
      explain: "MER is anchored to real totals from the business, not to any platform's attribution rules.",
    },
  ],
};
