export default {
  title: "Project: choose channels and a budget split for a product launch",
  description:
    "Plan a paid media mix for a product launch: pick channels by funnel stage, split the budget, estimate results with CPM, CTR and conversion rates, and present a portfolio-ready channel plan.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">You know the channels, the buying models, the targeting options and what makes creative work. Now it is time to decide where the money goes. In this project you will plan the paid media for a product launch, the way agencies do in their first meeting with a client.</p>

<h2>Step 1: The brief</h2>
<p>Use this example or choose your own product:</p>
<div class="persona">
  <p class="persona-name">Launch brief: "Morgonro" oat-based iced coffee</p>
  <p>A new ready-to-drink iced coffee sold in its own webshop (subscription boxes) and in selected Swedish grocery stores. Target audience: 20 to 40-year-olds in big cities who care about sustainability. Budget: 300,000 kr over 8 weeks. Goals: 1) awareness in Stockholm, Gothenburg and Malmö, 2) 2,000 webshop subscriptions, 3) support store sales.</p>
</div>

<h2>Step 2: Map the funnel</h2>
<p>For each funnel stage, decide what job paid media must do and which channels fit:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Stage</th><th>Job</th><th>Channel ideas</th><th>KPI</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Make target audience know the brand exists</td><td>TikTok, Instagram Reels, YouTube Shorts, digital out-of-home near stores</td><td>Reach, CPM, video views</td></tr>
    <tr><td>Consideration</td><td>Make them interested and curious</td><td>Meta video and carousel, creator Spark Ads, Pinterest</td><td>Thumb-stop rate, CTR, site visits</td></tr>
    <tr><td>Conversion</td><td>Get subscriptions</td><td>Meta Sales campaign, Google Search (brand + "oat iced coffee"), retargeting</td><td>CPA, subscriptions</td></tr>
    <tr><td>In-store</td><td>Drive grocery sales</td><td>Grocery retail media, location-targeted social</td><td>Store sales lift</td></tr>
  </tbody>
</table>
</div>

<h2>Step 3: Split the budget</h2>
<p>There is no perfect formula, but use these principles:</p>
<ul>
  <li><strong>New brands need awareness</strong>: nobody searches for a product they have never heard of, so search alone will be small at launch.</li>
  <li><strong>Each channel needs enough budget to work.</strong> Ten channels with 30,000 kr each is usually worse than four channels done properly.</li>
  <li><strong>Keep 10 to 15% for testing</strong> and moving money to what works.</li>
  <li><strong>Phase it:</strong> heavier awareness in weeks 1 to 3, shift towards conversion and retargeting later.</li>
</ul>

<div class="table-wrap">
<table>
  <thead><tr><th>Channel</th><th>Budget</th><th>Share</th><th>Main job</th></tr></thead>
  <tbody>
    <tr><td>TikTok (incl. creator Spark Ads)</td><td>75,000 kr</td><td>25%</td><td>Awareness, consideration</td></tr>
    <tr><td>Meta (Instagram, Facebook)</td><td>105,000 kr</td><td>35%</td><td>Consideration, conversion, retargeting</td></tr>
    <tr><td>Google Search and YouTube</td><td>45,000 kr</td><td>15%</td><td>Capture searches, Shorts reach</td></tr>
    <tr><td>Grocery retail media</td><td>45,000 kr</td><td>15%</td><td>In-store sales</td></tr>
    <tr><td>Testing reserve</td><td>30,000 kr</td><td>10%</td><td>Scale winners</td></tr>
  </tbody>
</table>
</div>

<h2>Step 4: Estimate results</h2>
<p>Use realistic assumptions and the formulas you know. Example for the Meta conversion budget of 70,000 kr: CPM 70 kr gives 1,000,000 impressions. With a 1% CTR that is 10,000 clicks. With a 3% conversion rate, 300 subscriptions at about 233 kr each.</p>

<div data-widget="metrics-calculator"></div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Your estimates will reveal problems early. If the maths says 2,000 subscriptions would cost 450,000 kr, you must tell the client now: either raise the budget, lower the goal, improve the conversion rate (offer, landing page) or extend the timeline. That honesty is what clients pay for.</p>
</div>

<h2>Step 5: Creative and measurement plan</h2>
<ul>
  <li>List three creative concepts (for example "the morning rush", "taste test with strangers", "sustainability in numbers") and which channel each is made for.</li>
  <li>Define tracking: pixels and Conversions API, UTMs on every link, a GA4 key event for subscriptions, and a way to measure store sales (retail media reports or a geo test comparing cities).</li>
  <li>Define the review rhythm: weekly optimisation, a mid-campaign budget shift, and a final report.</li>
</ul>

<h2>🛠️ Portfolio project: a paid media channel plan</h2>
<div class="project-box">
  <p><strong>Your task:</strong> create a paid media plan for a product launch (the Morgonro brief or a real product you choose).</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>A short summary of the brief: product, audience, goals and budget.</li>
    <li>A funnel map with channels, jobs and KPIs per stage.</li>
    <li>A budget split table with reasons, plus a week-by-week phasing.</li>
    <li>Result estimates with your assumptions (CPM, CTR, conversion rate) and a note on whether the goals are realistic.</li>
    <li>Three creative concepts with formats, and the targeting for each channel.</li>
    <li>A measurement plan: tracking, KPIs, review rhythm and one test you will run.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> present it as an 8 to 10 slide deck. Add mock-ups of one or two ads made in Canva. Employers love to see both the numbers and the creative thinking.</p>
</div>

<h2>Module complete</h2>
<p>Great job! You now understand the whole digital ad landscape, how ads are priced, how social, display, video and retail media work, how to target and how to make creative that performs. Next up: conversion rate optimization, where you will learn to turn more of those expensive visitors into customers.</p>
`,
  quiz: [
    {
      q: "Why should a brand-new product not rely only on search ads at launch?",
      options: [
        "Search ads are illegal for new products",
        "Few people search for a product they have never heard of",
        "Search ads only work on TV",
        "Search ads are always too cheap",
      ],
      answer: 1,
      explain: "New brands need awareness channels to create demand first.",
    },
    {
      q: "What is wrong with splitting 300,000 kr evenly across ten channels?",
      options: [
        "Nothing",
        "Each channel may get too little budget to work and learn",
        "It is too simple to report",
        "Platforms forbid it",
      ],
      answer: 1,
      explain: "Fewer channels done properly usually beat many underfunded ones.",
    },
    {
      q: "Your estimate shows the goal needs much more budget than the client has. What should you do?",
      options: [
        "Hide it and hope",
        "Tell the client now and suggest options: more budget, lower goal, better conversion rate or longer time",
        "Change the formulas",
        "Cancel the project silently",
      ],
      answer: 1,
      explain: "Early honesty builds trust and leads to a realistic plan.",
    },
    {
      q: "Why keep 10 to 15% of the budget as a testing reserve?",
      options: [
        "To pay the agency",
        "To scale winning channels or creative during the campaign",
        "Because platforms require it",
        "To spend at the end of the year",
      ],
      answer: 1,
      explain: "A reserve lets you move money to what works.",
    },
  ],
};
