export default {
  title: "Budgeting and forecasting results",
  description:
    "How to set a marketing budget and forecast campaign results: budgeting methods, working backwards from goals, scenario planning, flighting and phasing, diminishing returns and budget pacing.",
  minutes: 12,
  body: /* html */ `
<p class="lead">"How much should we spend?" is one of the hardest questions in marketing. There is no perfect answer, but there are good methods. This lesson shows how planners set budgets, forecast results and decide when to spend.</p>

<h2>Common budgeting methods</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Method</th><th>How it works</th><th>Strength</th><th>Weakness</th></tr></thead>
  <tbody>
    <tr><td><strong>Percentage of revenue</strong></td><td>Spend a fixed share of (expected) revenue</td><td>Simple, affordable</td><td>Cuts spend when growth is needed most</td></tr>
    <tr><td><strong>Objective and task</strong></td><td>Calculate what it costs to reach the goal</td><td>Linked to results</td><td>Needs good assumptions</td></tr>
    <tr><td><strong>Competitive parity / share of voice</strong></td><td>Spend relative to competitors</td><td>Keeps you visible</td><td>Competitors may be wrong</td></tr>
    <tr><td><strong>Affordable</strong></td><td>Spend what is left over</td><td>No financial risk</td><td>Not linked to goals at all</td></tr>
    <tr><td><strong>Test and scale</strong></td><td>Start small, increase where returns are good</td><td>Data-driven, common in digital</td><td>Can miss long-term brand effects</td></tr>
  </tbody>
</table>
</div>
<p>In practice, most companies combine methods: a budget range from revenue or competitors, refined with objective-and-task maths and adjusted with test results.</p>

<h2>Share of voice</h2>
<p><strong>Share of voice (SOV)</strong> is your brand's share of all advertising in the category. Research on advertising effectiveness has found that brands whose share of voice is higher than their share of market (called "excess share of voice") tend to grow their market share over time, while brands below it tend to shrink. It is a useful sanity check for brand budgets.</p>

<h2>Working backwards: the forecast</h2>
<p>You did this in earlier projects. A media forecast chains assumptions per channel:</p>
<p><strong>Budget → impressions (via CPM) → clicks (via CTR) → conversions (via conversion rate) → revenue (via order value)</strong></p>
<p>Example for a 100,000 kr social campaign: CPM 80 kr → 1,250,000 impressions; CTR 0.9% → 11,250 clicks; conversion rate 2.5% → about 281 sales; average order 650 kr → about 183,000 kr revenue; ROAS ≈ 1.8.</p>

<div data-widget="metrics-calculator"></div>

<h2>Scenario planning</h2>
<p>Because assumptions are uncertain, give a <strong>range</strong>, not a single number:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Scenario</th><th>CTR</th><th>Conv. rate</th><th>Sales</th><th>CPA</th></tr></thead>
  <tbody>
    <tr><td>Conservative</td><td>0.7%</td><td>2.0%</td><td>175</td><td>571 kr</td></tr>
    <tr><td>Expected</td><td>0.9%</td><td>2.5%</td><td>281</td><td>356 kr</td></tr>
    <tr><td>Optimistic</td><td>1.1%</td><td>3.0%</td><td>413</td><td>242 kr</td></tr>
  </tbody>
</table>
</div>
<p>Base assumptions on your own past data first, then platform planning tools (Google's Performance Planner and Reach Planner, Meta's Reach and Frequency planning), then industry benchmarks.</p>

<div class="callout key">
  <p class="callout-title">Key idea: diminishing returns</p>
  <p>Doubling a budget rarely doubles results. The first kronor reach the most interested people cheaply; later kronor reach less interested people at higher cost. Every channel has a point where extra spend brings less and less. Good planners spread budget to where the <strong>next</strong> kronor works hardest.</p>
</div>

<h2>Flighting and phasing: when to spend</h2>
<ul>
  <li><strong>Continuous:</strong> steady spend all year. Good for products bought all year round and for brand memory.</li>
  <li><strong>Flighting (burst):</strong> spend in periods with breaks in between. Concentrates impact for launches or seasonal products.</li>
  <li><strong>Pulsing:</strong> a low continuous base plus bursts at key moments. A common compromise.</li>
</ul>
<p>Also plan around seasonality: demand peaks (like Christmas or summer for travel), competitor activity and media price peaks (CPMs rise in Q4).</p>

<h2>Pacing during the campaign</h2>
<p><strong>Pacing</strong> means checking that spend is on track: by mid-flight, about half the budget should be spent (if the plan is even). Underspending wastes the opportunity; overspending runs out of money early. Check pacing weekly and shift money from weak to strong channels using your testing reserve.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Forecasts are not promises. Always label assumptions, present ranges and update the forecast after the first one to two weeks of real data. Clients trust planners who are honest about uncertainty.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Combine budgeting methods: revenue share, objective-and-task, share of voice and test-and-scale.</li>
  <li>Forecast with a chain of assumptions and present conservative, expected and optimistic scenarios.</li>
  <li>Expect diminishing returns as spend increases.</li>
  <li>Choose continuous, flighting or pulsing schedules and track pacing weekly.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the objective-and-task budgeting method?",
      options: [
        "Spending whatever is left over",
        "Calculating what it costs to reach the goal",
        "Copying competitors' budgets",
        "Spending 1% of revenue",
      ],
      answer: 1,
      explain: "It links the budget directly to the objective.",
    },
    {
      q: "What does diminishing returns mean in media?",
      options: [
        "Results always double when budget doubles",
        "Each extra kronor tends to bring less result than the one before",
        "Ads stop working after one day",
        "Prices fall over time",
      ],
      answer: 1,
      explain: "Later spend reaches less interested people at higher cost.",
    },
    {
      q: "What is pulsing?",
      options: [
        "Spending only once a year",
        "A low continuous base with bursts at key moments",
        "Spending the whole budget on day one",
        "A type of video ad",
      ],
      answer: 1,
      explain: "Pulsing combines continuity with concentrated bursts.",
    },
    {
      q: "Why present conservative, expected and optimistic scenarios?",
      options: [
        "To confuse the client",
        "Because assumptions are uncertain, so a range is more honest",
        "Because platforms require three plans",
        "To triple the budget",
      ],
      answer: 1,
      explain: "Ranges reflect uncertainty and build trust.",
    },
    {
      q: "Halfway through an evenly planned campaign, only 20% of the budget is spent. What is the problem?",
      options: ["Overspending", "Underpacing", "Too much frequency", "Nothing"],
      answer: 1,
      explain: "The campaign is behind its spend plan and missing opportunities.",
    },
  ],
};
