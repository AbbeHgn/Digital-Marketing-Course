export default {
  title: "Customer lifetime value, cohorts and CAC payback",
  description:
    "Customer lifetime value (LTV/CLV), customer acquisition cost (CAC), LTV:CAC ratio, payback period and cohort analysis, explained with examples and an interactive calculator.",
  minutes: 15,
  body: /* html */ `
<p class="lead">Beginners judge marketing by the first sale. Experts judge it by the whole customer relationship. A customer who costs 500 kr to win and buys once is a loss. The same customer who comes back five times is very profitable. This lesson gives you the numbers that connect marketing to the company's finances.</p>

<h2>The core vocabulary</h2>
<ul>
  <li><strong>CAC (customer acquisition cost):</strong> marketing (and often sales) cost to win one new customer. <em>Blended CAC</em> divides all acquisition spend by all new customers. <em>Paid CAC</em> uses only paid media and the customers it brought.</li>
  <li><strong>LTV or CLV (customer lifetime value):</strong> how much a customer is worth over the whole relationship. Experts calculate it on <strong>gross profit</strong> (revenue minus cost of goods, shipping and payment fees), not revenue.</li>
  <li><strong>LTV:CAC ratio:</strong> how many kronor of lifetime profit you get per krona spent acquiring. Around 3:1 is a widely used healthy benchmark, though the right level depends on the business.</li>
  <li><strong>CAC payback period:</strong> how many months of gross profit from a customer it takes to earn back their CAC. Shorter is safer, because cash comes back faster.</li>
</ul>

<h2>A simple LTV formula</h2>
<p>For a business with repeat purchases:</p>
<p><code>LTV = (average order value × gross margin × orders per year) ÷ (1 − yearly retention rate)</code></p>
<p>The part <code>1 ÷ (1 − retention)</code> is the expected customer lifetime in years. With 60% of customers staying each year, the average customer stays 1 ÷ 0.4 = 2.5 years. For subscriptions, the same idea uses monthly numbers: <code>LTV = monthly gross profit per customer ÷ monthly churn rate</code>.</p>
<div data-widget="ltv-calculator"></div>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Simple formulas assume retention stays steady forever. Real customers often drop off fast at first and then stabilise. For important decisions, use real cohort data (below) and cap LTV at a sensible horizon, such as 2 or 3 years. A model that says customers are worth 10 years of profit is usually too optimistic.</p>
</div>

<h2>Cohort analysis: the honest way to see retention</h2>
<p>A <strong>cohort</strong> is a group of customers who started in the same period, for example "everyone whose first order was in March". A cohort table tracks what each group does over the following months:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>First order</th><th>Customers</th><th>Month 1</th><th>Month 3</th><th>Month 6</th><th>Month 12</th></tr></thead>
  <tbody>
    <tr><td>January</td><td>1,000</td><td>100%</td><td>32%</td><td>24%</td><td>19%</td></tr>
    <tr><td>February</td><td>1,200</td><td>100%</td><td>30%</td><td>22%</td><td>–</td></tr>
    <tr><td>March (big discount campaign)</td><td>2,500</td><td>100%</td><td>14%</td><td>8%</td><td>–</td></tr>
    <tr><td>April</td><td>1,100</td><td>100%</td><td>33%</td><td>–</td><td>–</td></tr>
  </tbody>
</table>
</div>
<p class="muted small">Share of customers who placed another order by each month. Invented example.</p>
<p>The March campaign brought in many more customers, but they were bargain hunters who rarely returned. On a "new customers" dashboard, March looks like the best month. In the cohort table, it is the worst. This is why experts look at <strong>cohort LTV by acquisition channel and campaign</strong>, not just first-order CPA.</p>
<p>Where to build cohort tables: GA4 has a cohort exploration. For serious work, export data to <strong>BigQuery</strong> (GA4's export is free to set up, with usage costs on large volumes) or use your shop or CRM data in a spreadsheet or BI tool like Looker Studio.</p>

<h2>Using LTV to set acquisition targets</h2>
<p>Once you know LTV, you can set smarter targets than "break even on the first order":</p>
<ol>
  <li>Decide how much of LTV you are willing to spend on acquisition (for example a third, to keep a 3:1 ratio).</li>
  <li>Decide the maximum payback period the business's cash flow allows (for example 6 or 12 months).</li>
  <li>Your target CAC is the lower of those two limits.</li>
</ol>
<p>Example: LTV is 1,800 kr gross profit. A third is 600 kr. Monthly gross profit per customer is 90 kr, and the CFO wants payback within 6 months, which allows 540 kr. So the target CAC is 540 kr. If first-order gross profit is 250 kr, you can accept a loss of almost 300 kr on the first order and still meet the target. Competitors who insist on profit on the first order cannot bid that high, so you win more customers.</p>

<h2>Feeding LTV into the algorithms</h2>
<p>Advanced advertisers tell ad platforms which customers are worth more:</p>
<ul>
  <li><strong>New customer acquisition goals</strong> (Google Ads) let you bid higher for new customers than returning ones, or only target new customers, using customer lists or tags.</li>
  <li><strong>Value-based bidding</strong> with conversion values set to predicted LTV or profit, not just basket size.</li>
  <li><strong>Customer lists</strong> of your best customers as signals for lookalike-style audience expansion, and of existing customers to exclude from acquisition campaigns.</li>
</ul>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The company that can afford to pay the most to acquire a customer usually wins the market. You afford more when you know (and grow) lifetime value, not just first-order profit.</p>
</div>

<h2>Retention is marketing too</h2>
<p>Every percentage point of retention raises LTV, which raises what you can afford to pay for new customers. Email and SMS flows, loyalty programmes, great onboarding and customer service are all levers on LTV. A marketer who improves 12-month retention from 20% to 25% can unlock more growth than one who shaves 5% off CPA.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A coffee subscription has monthly gross profit of 120 kr per subscriber and 8% monthly churn. Paid social brings subscribers at a CAC of 900 kr. Influencer codes bring them at 1,300 kr, but influencer subscribers churn only 4% a month. Which channel is better?</p>
  <details><summary>Show an expert answer</summary>
  <p>Paid social: LTV = 120 ÷ 0.08 = 1,500 kr, LTV:CAC = 1.7, payback 7.5 months. Influencer: LTV = 120 ÷ 0.04 = 3,000 kr, LTV:CAC = 2.3, payback about 11 months. Influencer customers are more valuable even though they cost more to win, as long as the business can wait about 11 months for payback. Recommend shifting some budget to influencers, verifying the churn difference holds in larger cohorts, and capping LTV at a 24 or 36-month horizon to be safe.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>CAC is the cost to win a customer. LTV is their lifetime gross profit. Aim for a healthy LTV:CAC (around 3:1 is common) and a payback period your cash flow can handle.</li>
  <li>Cohort tables show which campaigns bring customers who stay. Discount-driven cohorts often churn fast.</li>
  <li>Set CAC targets from LTV and payback, not first-order profit alone.</li>
  <li>Feed customer value into bidding with new customer goals, value-based bidding and customer lists.</li>
</ul>
`,
  quiz: [
    {
      q: "Average order 500 kr, gross margin 40%, 2 orders a year, yearly retention 50%. What is the simple LTV?",
      options: ["400 kr", "800 kr", "1,000 kr", "2,000 kr"],
      answer: 1,
      explain: "Yearly gross profit = 500 × 0.4 × 2 = 400 kr. Lifetime = 1 ÷ (1 − 0.5) = 2 years. LTV = 800 kr.",
    },
    {
      q: "Why should LTV be calculated on gross profit rather than revenue?",
      options: [
        "Revenue is not tracked",
        "Because acquisition costs must be paid from profit, not from revenue that is already spent on products, shipping and fees",
        "Gross profit is always higher",
        "It is a legal requirement",
      ],
      answer: 1,
      explain: "Comparing CAC with revenue-based LTV makes customers look far more valuable than they are.",
    },
    {
      q: "A discount campaign brought twice as many new customers, but only 8% bought again within 6 months versus 24% normally. What does this tell you?",
      options: [
        "The campaign was a clear success",
        "The campaign attracted low-value bargain hunters, and its true value is lower than the new customer count suggests",
        "Retention does not matter",
        "Cohorts cannot be compared",
      ],
      answer: 1,
      explain: "Cohort analysis reveals quality, not just quantity, of the customers a campaign brings.",
    },
    {
      q: "Monthly gross profit per customer is 100 kr and CAC is 700 kr. What is the CAC payback period?",
      options: ["0.7 months", "7 months", "70 months", "1 month"],
      answer: 1,
      explain: "700 ÷ 100 = 7 months to earn back the acquisition cost.",
    },
    {
      q: "A subscription has 5% monthly churn and 150 kr monthly gross profit per subscriber. What is the simple LTV?",
      options: ["750 kr", "1,500 kr", "3,000 kr", "7,500 kr"],
      answer: 2,
      explain: "LTV = 150 ÷ 0.05 = 3,000 kr.",
    },
    {
      q: "How can you tell Google Ads that new customers matter more than returning ones?",
      options: [
        "You cannot",
        "Use the new customer acquisition goal, with customer lists or tags, to bid more for new customers",
        "Write it in the ad text",
        "Lower the budget",
      ],
      answer: 1,
      explain: "New customer acquisition goals let bidding value new customers higher or target only them.",
    },
  ],
};
