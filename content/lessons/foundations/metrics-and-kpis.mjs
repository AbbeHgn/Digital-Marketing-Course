export default {
  title: "Goals, KPIs and the numbers that matter",
  description:
    "Learn the core digital marketing metrics (impressions, CTR, CPC, conversion rate, CPA, ROAS, CAC and LTV), how to calculate them and how to pick the KPIs that matter.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Digital marketing runs on numbers. The good news: you only need a handful of simple formulas, and none of them need more than a calculator. This lesson gives you the vocabulary you will hear in every meeting.</p>

<h2>Metrics vs KPIs</h2>
<p>A <strong>metric</strong> is anything you can count: clicks, views, likes, sales. A <strong>KPI</strong> (key performance indicator) is one of the few metrics you have chosen as the main sign of success for a goal. A campaign can have fifty metrics but should have only one to three KPIs.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Always start with the business goal, then choose the KPI. "Get more likes" is rarely a business goal. "Get 200 new paying customers this quarter" is.</p>
</div>

<h2>The journey in numbers</h2>
<p>Follow one ad from first view to sale. Each step has its own metric:</p>

<div class="table-wrap">
<table>
  <thead><tr><th>Metric</th><th>What it means</th><th>Formula</th></tr></thead>
  <tbody>
    <tr><td><strong>Impressions</strong></td><td>How many times your ad or post was shown</td><td>Counted by the platform</td></tr>
    <tr><td><strong>Reach</strong></td><td>How many different people saw it</td><td>Counted by the platform</td></tr>
    <tr><td><strong>Frequency</strong></td><td>How many times each person saw it on average</td><td>Impressions / Reach</td></tr>
    <tr><td><strong>Clicks</strong></td><td>How many times people clicked</td><td>Counted by the platform</td></tr>
    <tr><td><strong>CTR</strong> (click-through rate)</td><td>How appealing the ad is</td><td>Clicks / Impressions × 100</td></tr>
    <tr><td><strong>CPC</strong> (cost per click)</td><td>What each click cost</td><td>Cost / Clicks</td></tr>
    <tr><td><strong>CPM</strong> (cost per mille)</td><td>What 1,000 impressions cost</td><td>Cost / Impressions × 1,000</td></tr>
    <tr><td><strong>Conversions</strong></td><td>How many people did the thing you wanted (bought, signed up)</td><td>Counted by your tracking</td></tr>
    <tr><td><strong>Conversion rate</strong> (CVR)</td><td>How well the website turns visitors into customers</td><td>Conversions / Clicks × 100</td></tr>
    <tr><td><strong>CPA</strong> (cost per acquisition)</td><td>What each conversion cost</td><td>Cost / Conversions</td></tr>
    <tr><td><strong>ROAS</strong> (return on ad spend)</td><td>Revenue for every unit of money spent on ads</td><td>Revenue / Ad cost</td></tr>
  </tbody>
</table>
</div>

<h2>A worked example</h2>
<p>An online plant shop spends <strong>5,000 kr</strong> on a social ad campaign.</p>
<ul>
  <li>The ad got <strong>200,000 impressions</strong> and <strong>2,000 clicks</strong>. CTR = 2,000 / 200,000 × 100 = <strong>1%</strong>.</li>
  <li>CPC = 5,000 / 2,000 = <strong>2.50 kr</strong> per click. CPM = 5,000 / 200,000 × 1,000 = <strong>25 kr</strong>.</li>
  <li><strong>50 people bought</strong>. Conversion rate = 50 / 2,000 × 100 = <strong>2.5%</strong>.</li>
  <li>CPA = 5,000 / 50 = <strong>100 kr</strong> per customer.</li>
  <li>Each order was worth 400 kr on average, so revenue = 20,000 kr. ROAS = 20,000 / 5,000 = <strong>4</strong> (often written 4x or 400%).</li>
</ul>
<p>Is that good? It depends on the profit margin. If each plant costs the shop 250 kr to buy and ship, each sale earns 150 kr before ads, but each customer cost 100 kr in ads. So the shop makes 50 kr per sale. Positive, but thin. That is why you never judge ROAS without knowing the margin.</p>

<div data-widget="metrics-calculator"></div>

<h2>Business-level metrics</h2>
<p>Once you are comfortable with campaign metrics, add these three. They decide whether marketing is truly profitable:</p>
<ul>
  <li><strong>CAC</strong> (customer acquisition cost): total marketing and sales cost divided by new customers won. Like CPA, but for all marketing combined.</li>
  <li><strong>LTV or CLV</strong> (customer lifetime value): how much profit an average customer brings over the whole relationship, not just the first order.</li>
  <li><strong>LTV:CAC ratio</strong>: if a customer is worth 3,000 kr over time and costs 1,000 kr to win, the ratio is 3:1. Many businesses aim for around 3:1, though the right number depends on the business.</li>
</ul>
<p>LTV is why a subscription company can happily lose money on the first month: they know customers stay for a long time.</p>

<h2>Vanity metrics</h2>
<p>Some numbers look impressive but do not tell you if the business is growing. These are called <strong>vanity metrics</strong>: followers, likes, raw page views and impressions on their own. They are not useless (awareness matters), but they should never be the only thing you report. Always ask: "What did this lead to?"</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>A high CTR with a terrible conversion rate usually means the ad promised something the landing page did not deliver. A low CTR with a great conversion rate usually means the ad is boring but the offer is strong. The numbers tell a story, so read them together.</p>
</div>

<h2>SMART goals</h2>
<p>Good goals are <strong>SMART</strong>: Specific, Measurable, Achievable, Relevant and Time-bound.</p>
<ul>
  <li>Weak: "Grow the business online."</li>
  <li>SMART: "Get 120 online orders per month at a CPA under 150 kr by the end of June."</li>
</ul>

<h2>Summary</h2>
<ul>
  <li>Pick one to three KPIs that match the business goal.</li>
  <li>Learn the core formulas: CTR, CPC, CPM, conversion rate, CPA and ROAS.</li>
  <li>Profit beats revenue: judge ROAS and CPA against margins and lifetime value.</li>
  <li>Report vanity metrics only together with results that matter.</li>
</ul>
`,
  quiz: [
    {
      q: "An ad got 50,000 impressions and 1,000 clicks. What is the CTR?",
      options: ["0.5%", "2%", "5%", "50%"],
      answer: 1,
      explain: "1,000 / 50,000 × 100 = 2%.",
    },
    {
      q: "You spent 3,000 kr and got 30 sales. What is your CPA?",
      options: ["10 kr", "30 kr", "100 kr", "300 kr"],
      answer: 2,
      explain: "CPA = cost / conversions = 3,000 / 30 = 100 kr.",
    },
    {
      q: "You spent 2,000 kr on ads that brought in 10,000 kr in revenue. What is the ROAS?",
      options: ["0.2", "2", "5", "8,000"],
      answer: 2,
      explain: "ROAS = revenue / ad cost = 10,000 / 2,000 = 5 (or 500%).",
    },
    {
      q: "Which of these is most likely a vanity metric when reported on its own?",
      options: ["Cost per acquisition", "Number of followers", "Revenue", "Customer lifetime value"],
      answer: 1,
      explain:
        "Followers can look good while sales stay flat. Report them together with results that matter.",
    },
    {
      q: "Which goal is SMART?",
      options: [
        "Become famous on social media",
        "Improve our marketing",
        "Get 80 demo bookings per month at under 400 kr each by September 30",
        "Post more often",
      ],
      answer: 2,
      explain: "It is specific, measurable, realistic, relevant and has a deadline.",
    },
  ],
};
