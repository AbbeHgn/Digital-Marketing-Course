export default {
  title: "Marginal returns: why the last 1,000 kr is the most expensive",
  description:
    "Marginal CPA and marginal ROAS explained: how to find the profitable spend level for a campaign, read impression share and bid simulators, and avoid scaling into losses.",
  minutes: 14,
  body: /* html */ `
<p class="lead">In Module 12 you met diminishing returns in marketing mix modelling. In paid media this idea shows up every single day, and it is the core of every "should we spend more?" conversation. Master it and you will make better budget calls than most managers.</p>

<h2>Average versus marginal, with a simple example</h2>
<p>A campaign has these results at three budget levels:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Monthly spend</th><th>Conversions</th><th>Average CPA</th><th>Extra spend</th><th>Extra conversions</th><th>Marginal CPA</th></tr></thead>
  <tbody>
    <tr><td>50,000 kr</td><td>250</td><td>200 kr</td><td>–</td><td>–</td><td>–</td></tr>
    <tr><td>100,000 kr</td><td>400</td><td>250 kr</td><td>50,000 kr</td><td>150</td><td>333 kr</td></tr>
    <tr><td>150,000 kr</td><td>480</td><td>313 kr</td><td>50,000 kr</td><td>80</td><td>625 kr</td></tr>
  </tbody>
</table>
</div>
<p>If a customer is worth 400 kr in profit, the jump from 50k to 100k is profitable (each extra customer costs 333 kr). The jump to 150k is not: the extra 80 customers cost 625 kr each. Yet the <em>average</em> CPA at 150k is 313 kr, below 400 kr, so a manager who only looks at averages will think everything is fine.</p>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Scale spend until the <strong>marginal</strong> CPA reaches what a conversion is worth to you (or marginal ROAS reaches break-even), not until the average does. Averages hide the unprofitable last slice of spend.</p>
</div>
<div data-widget="response-curve"></div>

<h2>Why returns diminish</h2>
<ul>
  <li><strong>Audience depth:</strong> the most interested people are reached first. More spend reaches less interested people.</li>
  <li><strong>Frequency:</strong> more spend on the same audience shows ads to the same people more often.</li>
  <li><strong>Auction pressure:</strong> to get more clicks you must win auctions you used to lose, which means bidding higher, often for worse positions or placements.</li>
  <li><strong>Search demand is finite:</strong> only so many people search for "plumber Uppsala" each month. Once you show for nearly all of them, more money mostly raises the price per click.</li>
</ul>

<h2>Finding the right spend level in practice</h2>
<p>You rarely have a perfect response curve. Experts use several clues:</p>
<ol>
  <li><strong>Impression share (Google Search):</strong> "Search lost IS (budget)" shows how many eligible impressions you missed because the budget ran out. If it is high and marginal returns are good, there is room to grow. "Search lost IS (rank)" means you lose on Ad Rank, which more budget alone will not fix.</li>
  <li><strong>Bid and budget simulators</strong> and <strong>Performance Planner</strong> in Google Ads estimate how conversions change at different budgets and targets. Treat them as estimates, but they show the curve's shape.</li>
  <li><strong>Step tests:</strong> raise the budget by 20% for two weeks, compare extra conversions with extra spend, and calculate the marginal CPA. Repeat.</li>
  <li><strong>Target changes:</strong> lowering a Target ROAS from 500% to 400% buys extra volume at a lower marginal ROAS. Estimate the marginal ROAS of the extra volume: (extra revenue) ÷ (extra spend).</li>
  <li><strong>Frequency and CPM trends</strong> on social: rising frequency and CPM at higher spend signal saturation of the current audience and creative.</li>
</ol>

<h2>The marginal ROAS from a target change</h2>
<p>Example: at Target ROAS 500% a campaign spends 40,000 kr for 200,000 kr revenue. At 400% it spends 70,000 kr for 280,000 kr revenue.</p>
<ul>
  <li>Extra spend: 30,000 kr. Extra revenue: 80,000 kr.</li>
  <li>Marginal ROAS = 80,000 ÷ 30,000 = <strong>2.67</strong>, even though the campaign's average ROAS is 4.0.</li>
  <li>If break-even ROAS is 2.5, the extra spend is barely profitable. If it is 3.0, the extra spend loses money.</li>
</ul>

<h2>Breaking through a ceiling</h2>
<p>When a campaign is saturated, more money is the wrong tool. These raise the whole curve instead:</p>
<ul>
  <li><strong>New creative and offers</strong> that appeal to new segments.</li>
  <li><strong>Better conversion rate</strong> on the landing page or checkout: every improvement lowers CPA at every spend level.</li>
  <li><strong>New keywords, products, markets or channels</strong>, each with its own fresh curve.</li>
  <li><strong>Brand building</strong>, which increases the number of people searching for and choosing you.</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>The CEO says: "Our Google Ads CPA is 280 kr and a customer is worth 450 kr. Let's triple the budget." The campaign has 92% search impression share and 3% lost to budget. What do you say?</p>
  <details><summary>Show an expert answer</summary>
  <p>With 92% impression share and only 3% lost to budget, the campaign already shows for almost every relevant search. Tripling the budget can only buy the remaining few percent of impressions and higher positions at higher CPCs, or push broad match and AI Max into less relevant searches. The marginal CPA of the extra spend would likely be far above 450 kr. Instead: test a modest budget increase and measure marginal CPA, expand to new keyword themes or AI Max with controls, improve conversion rate, and put the rest of the growth budget into channels that create new demand.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Marginal CPA and ROAS describe the extra spend. Averages hide unprofitable spend at the margin.</li>
  <li>Scale until marginal returns reach your break-even or target value.</li>
  <li>Use lost impression share, simulators, step tests and target changes to estimate marginal returns.</li>
  <li>When saturated, raise the curve with creative, conversion rate, new demand and new channels.</li>
</ul>
`,
  quiz: [
    {
      q: "Spend rises from 60,000 to 90,000 kr and conversions from 300 to 360. What is the marginal CPA?",
      options: ["200 kr", "250 kr", "300 kr", "500 kr"],
      answer: 3,
      explain: "Extra spend 30,000 kr ÷ 60 extra conversions = 500 kr.",
    },
    {
      q: "A conversion is worth 400 kr. Average CPA is 320 kr, but the marginal CPA of the last budget increase is 610 kr. What should you do?",
      options: [
        "Increase the budget further, the average is fine",
        "Reduce spend toward the level where marginal CPA is at or below 400 kr",
        "Nothing, only averages matter",
        "Pause the campaign",
      ],
      answer: 1,
      explain: "The last slice of spend loses money even though the average looks good.",
    },
    {
      q: "What does a high 'Search lost IS (rank)' tell you?",
      options: [
        "You need more budget",
        "You lose impressions because of low Ad Rank, so bids or quality need work, and budget alone will not help",
        "Your ads are disapproved",
        "Your conversion tracking is broken",
      ],
      answer: 1,
      explain: "Lost IS (rank) is about Ad Rank (bid and quality), not budget.",
    },
    {
      q: "Lowering Target ROAS from 600% to 450% added 20,000 kr spend and 50,000 kr revenue. What is the marginal ROAS?",
      options: ["2.5", "4.5", "6.0", "1.0"],
      answer: 0,
      explain: "50,000 ÷ 20,000 = 2.5.",
    },
    {
      q: "A campaign is saturated. Which action raises the whole response curve rather than moving along it?",
      options: [
        "Raising the budget",
        "Improving landing page conversion rate and launching new creative for new segments",
        "Lowering the target ROAS",
        "Increasing bids",
      ],
      answer: 1,
      explain: "Better conversion rates and new creative make every krona work harder.",
    },
  ],
};
