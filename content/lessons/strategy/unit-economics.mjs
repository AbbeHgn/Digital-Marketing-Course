export default {
  title: "Unit economics: margins, CAC, LTV and payback",
  description:
    "How marketing connects to the profit and loss statement: contribution margin per order, fixed vs variable costs, CAC and LTV in the P&L, MER, and the unit economics a CFO expects a marketing leader to know.",
  minutes: 14,
  body: /* html */ `
<p class="lead">To lead marketing, you have to speak the language of the CFO. Unit economics means looking at the profit of one unit (one order, one customer, one subscription) and asking whether marketing can grow the business profitably. You have met parts of this in Modules 12 and 13. This lesson puts it together into the view leaders use.</p>

<h2>From one order to the whole company</h2>
<p>A simplified profit and loss (P&L) for an online shop:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Line</th><th>Monthly (kr)</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Revenue (ex VAT, after returns)</td><td>2,000,000</td><td></td></tr>
    <tr><td>− Cost of goods sold</td><td>−800,000</td><td>Variable</td></tr>
    <tr><td>− Shipping, payment, packaging</td><td>−200,000</td><td>Variable</td></tr>
    <tr><td><strong>= Contribution before marketing</strong></td><td><strong>1,000,000</strong></td><td>50% contribution margin</td></tr>
    <tr><td>− Marketing (ads, agencies, tools)</td><td>−400,000</td><td>MER = 2,000,000 ÷ 400,000 = 5.0</td></tr>
    <tr><td><strong>= Contribution after marketing</strong></td><td><strong>600,000</strong></td><td></td></tr>
    <tr><td>− Fixed costs (salaries, rent, software)</td><td>−450,000</td><td>Do not change with each order</td></tr>
    <tr><td><strong>= Operating profit (EBIT)</strong></td><td><strong>150,000</strong></td><td>7.5% operating margin</td></tr>
  </tbody>
</table>
</div>
<p>Notice how marketing sits between contribution and fixed costs. A marketing leader's job is to maximise <strong>contribution after marketing</strong> over time, which is what pays the fixed costs and creates profit.</p>

<h2>Try it: what one order really earns</h2>
<div data-widget="unit-economics"></div>

<h2>The key unit metrics</h2>
<ul>
  <li><strong>Contribution margin per order:</strong> the starting point for any acquisition target.</li>
  <li><strong>CAC</strong> (blended and paid), split into new vs returning customers.</li>
  <li><strong>LTV</strong> on contribution, over a realistic horizon (Module 12).</li>
  <li><strong>LTV:CAC</strong> and <strong>CAC payback</strong> in months.</li>
  <li><strong>MER</strong> (total revenue ÷ total marketing) and <strong>aMER</strong> or new-customer MER (new-customer revenue ÷ marketing).</li>
  <li><strong>Contribution after marketing</strong> as the bottom-line marketing result.</li>
</ul>
<p>For subscriptions and SaaS, add <strong>monthly recurring revenue (MRR)</strong>, <strong>churn</strong>, <strong>net revenue retention</strong> (how revenue from existing customers grows or shrinks with upgrades and churn) and the payback period on CAC.</p>

<h2>Fixed vs variable, and why scale matters</h2>
<p>Fixed costs do not grow with each order. As revenue grows, they become a smaller share, so profit can grow faster than revenue. That is why a company may accept low or even negative contribution after marketing for a while to grow: if growth is real and customers stay, fixed costs get covered later. But it is a bet, and it needs cash. Always show leadership both the growth case and the cash it requires.</p>

<h2>Levers marketing can pull</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Lever</th><th>Marketing's influence</th></tr></thead>
  <tbody>
    <tr><td>Conversion rate</td><td>CRO, landing pages, offers (Module 15)</td></tr>
    <tr><td>Average order value</td><td>Bundles, thresholds, cross-sells</td></tr>
    <tr><td>Gross margin mix</td><td>Promote high-margin products, profit-based bidding (Module 13)</td></tr>
    <tr><td>Discount rate</td><td>Fewer blanket discounts, more value-adds</td></tr>
    <tr><td>Return rate</td><td>Better product information, size guides, honest images</td></tr>
    <tr><td>Retention and frequency</td><td>Email, loyalty, content, service</td></tr>
    <tr><td>CAC</td><td>Channel mix, creative, brand strength, marginal returns</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>When a CFO asks "is marketing working?", answer with contribution after marketing, new-customer CAC and payback, and how they are trending. Platform ROAS is not an answer at that level.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>The marketing team celebrates: revenue up 25% year on year. The CFO is unhappy: operating profit is down. Discounts rose from 8% to 19% of revenue, and marketing spend rose 60%. Explain what happened in unit economics terms.</p>
  <details><summary>Show an expert answer</summary>
  <p>Revenue grew, but each order earned less: heavier discounting cut contribution margin per order, and marketing spend grew much faster than revenue, so MER fell (spend +60% vs revenue +25%). Contribution after marketing likely fell even though revenue rose, so less was left to cover fixed costs. Going forward: report contribution after marketing and new-customer CAC monthly, set discount guardrails, shift spend toward channels and products with better marginal returns, and test value-adds (free shipping thresholds, bundles) instead of blanket discounts.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Marketing sits between contribution and fixed costs in the P&L.</li>
  <li>Track contribution per order, CAC, LTV, payback, MER and contribution after marketing.</li>
  <li>Fixed costs make scale valuable, but growth at a loss needs cash and real retention.</li>
  <li>Marketing influences conversion, order value, margin mix, discounts, returns, retention and CAC.</li>
</ul>
`,
  quiz: [
    {
      q: "Revenue is 3,000,000 kr and total marketing spend is 600,000 kr. What is the MER?",
      options: ["0.2", "2.0", "5.0", "6.0"],
      answer: 2,
      explain: "MER = 3,000,000 ÷ 600,000 = 5.0.",
    },
    {
      q: "Which line in the P&L best shows whether marketing created profit?",
      options: ["Revenue", "Contribution after marketing", "Fixed costs", "Number of clicks"],
      answer: 1,
      explain: "It shows what is left to cover fixed costs after variable costs and marketing.",
    },
    {
      q: "Revenue rose 25%, but marketing spend rose 60% and discounts doubled. What likely happened to profit?",
      options: ["It rose faster than revenue", "It likely fell, because contribution per order and MER both dropped", "It stayed exactly the same", "It doubled"],
      answer: 1,
      explain: "Lower margins and less efficient spend can shrink profit even as revenue grows.",
    },
    {
      q: "Why can profit grow faster than revenue as a company scales?",
      options: [
        "Variable costs disappear",
        "Fixed costs stay roughly the same, so they become a smaller share of revenue",
        "Taxes fall",
        "Marketing becomes free",
      ],
      answer: 1,
      explain: "This operating leverage is why growth can be worth investing in.",
    },
    {
      q: "Which is a marketing lever on return rate?",
      options: ["Higher bids", "Better product information, size guides and honest images", "More retargeting", "Longer URLs"],
      answer: 1,
      explain: "Clear expectations reduce returns, which raises contribution per order.",
    },
  ],
};
