export default {
  title: "Setting the marketing budget and forecasting results",
  description:
    "How to set a marketing budget and forecast results: percentage of revenue, objective-and-task, competitive parity and marginal-return methods, building a forecast with scenarios, and presenting ranges instead of single numbers.",
  minutes: 15,
  body: /* html */ `
<p class="lead">"How much should we spend on marketing next year, and what will we get?" Every marketing leader must answer this. Done badly, it is a guess. Done well, it is a model built from unit economics, response curves and honest uncertainty.</p>

<h2>Four ways to set a budget</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Method</th><th>How</th><th>Strength</th><th>Weakness</th></tr></thead>
  <tbody>
    <tr><td><strong>Percentage of revenue</strong></td><td>Spend a fixed share, e.g. 8% of revenue</td><td>Simple, easy to benchmark</td><td>Backwards: budget falls when you most need growth</td></tr>
    <tr><td><strong>Competitive parity / share of voice</strong></td><td>Match competitors, or aim for share of voice above market share</td><td>Considers the market</td><td>Competitors may be wrong. Hard to measure their spend</td></tr>
    <tr><td><strong>Objective and task</strong></td><td>Work back from goals: how many customers, at what CAC?</td><td>Linked to goals</td><td>Only as good as its assumptions</td></tr>
    <tr><td><strong>Marginal return</strong></td><td>Spend until the marginal return reaches your profit threshold</td><td>Economically optimal</td><td>Needs response curves (MMM, tests)</td></tr>
  </tbody>
</table>
</div>
<p>Experts combine them: objective-and-task to connect to goals, marginal returns to set the efficient limit, and percentage-of-revenue and competitive benchmarks as sanity checks.</p>
<p>A useful finding from effectiveness research (also from Binet and Field): brands whose <strong>share of voice</strong> (share of category advertising) is above their <strong>share of market</strong> tend to grow, and those below tend to shrink. "Excess share of voice" is a classic argument for brand investment.</p>

<h2>Objective and task: a worked example</h2>
<p>Goal: 12,000 new customers next year. Last year new-customer CAC was 520 kr, but you expect it to rise as you scale (marginal returns). Plan:</p>
<ol>
  <li>Split the goal by channel based on capacity: search can likely deliver 5,000 at about 400 kr, paid social 5,000 at about 600 kr, creators and other channels 2,000 at about 750 kr.</li>
  <li>Budget = 5,000 × 400 + 5,000 × 600 + 2,000 × 750 = 2.0 + 3.0 + 1.5 = <strong>6.5 million kr</strong>.</li>
  <li>Check against unit economics: average CAC 542 kr vs LTV on contribution of 1,800 kr: about 3.3:1, payback within the CFO's limit? If not, adjust the goal or the plan.</li>
  <li>Add brand-building budget and a test budget on top, with their own goals (share of search, brand lift).</li>
</ol>

<h2>Building a forecast</h2>
<p>A good marketing forecast is built from drivers, not a straight line:</p>
<p><code>Revenue = traffic × conversion rate × average order value</code> (by channel and month)</p>
<ul>
  <li><strong>Baseline:</strong> last year's monthly pattern (seasonality) plus the underlying trend.</li>
  <li><strong>Planned changes:</strong> budget increases (with diminishing returns), CRO improvements, new markets, price changes.</li>
  <li><strong>External factors:</strong> market growth, competition, AI search impact on organic traffic.</li>
</ul>
<p>Tools: a spreadsheet is enough for most companies. Google Ads Performance Planner, Meta's reach and frequency estimates and MMM scenario planners (such as Meridian's Scenario Planner) help with specific parts.</p>

<h2>Scenarios and ranges</h2>
<p>Never present one number. Present three scenarios:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Scenario</th><th>Assumption</th><th>New customers</th><th>Revenue</th></tr></thead>
  <tbody>
    <tr><td>Conservative</td><td>CAC +20% above plan, conversion flat</td><td>10,000</td><td>48 M kr</td></tr>
    <tr><td>Expected</td><td>Plan assumptions</td><td>12,000</td><td>53 M kr</td></tr>
    <tr><td>Ambitious</td><td>CRO wins and strong creative, CAC −10%</td><td>13,500</td><td>57 M kr</td></tr>
  </tbody>
</table>
</div>
<p>Then agree <strong>triggers</strong>: "If CAC is above 650 kr for two consecutive months, we cut social spend by 20% and review." This builds trust because leadership knows what you will do if things go off plan.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The budget is not a fixed amount to spend. It is an investment plan with expected returns, assumptions, ranges and rules for adjusting. Ask for flexibility to move money toward what works during the year.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>The CEO asks: "If we double the marketing budget from 4 to 8 million kr, will we double sales from marketing?" How do you answer?</p>
  <details><summary>Show an expert answer</summary>
  <p>Almost certainly not. Because of diminishing returns, the extra 4 million kr will bring fewer customers per krona than the first 4 million. Use response curves (from step tests, platform planners or an MMM) to estimate the marginal CAC of the extra spend, and check it against LTV and payback. A realistic answer might be "about 50 to 70% more marketing-driven sales, with new-customer CAC rising from 520 to about 700 kr", plus scenarios. Suggest increasing in stages, with geo tests on the increase, and investing part of it in brand building and CRO, which raise the curve itself.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Combine objective-and-task and marginal-return methods, with benchmarks as sanity checks.</li>
  <li>Share of voice above share of market tends to support growth.</li>
  <li>Forecast from drivers (traffic, conversion, order value) with seasonality and diminishing returns.</li>
  <li>Present scenarios, ranges and triggers, and ask for flexibility.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the main weakness of setting the budget as a fixed percentage of revenue?",
      options: [
        "It is too complicated",
        "Budget falls when revenue falls, just when growth investment may be most needed, and it ignores returns",
        "It is illegal",
        "It always overspends",
      ],
      answer: 1,
      explain: "It ties spend to past results rather than future opportunities.",
    },
    {
      q: "You need 4,000 new customers at an expected CAC of 500 kr. What is the acquisition budget?",
      options: ["200,000 kr", "2,000,000 kr", "4,500 kr", "20,000,000 kr"],
      answer: 1,
      explain: "4,000 × 500 = 2,000,000 kr.",
    },
    {
      q: "What does 'excess share of voice' mean?",
      options: [
        "Too many ads",
        "Having a share of category advertising above your share of the market, which tends to support growth",
        "Loud audio ads",
        "Social media comments",
      ],
      answer: 1,
      explain: "Brands with SOV above SOM tend to grow over time.",
    },
    {
      q: "Why present conservative, expected and ambitious scenarios?",
      options: [
        "To confuse leadership",
        "Because forecasts are uncertain. Ranges and triggers set realistic expectations and build trust",
        "Because one number is not allowed",
        "To spend more",
      ],
      answer: 1,
      explain: "Honest uncertainty with clear rules for adjusting is more credible than false precision.",
    },
    {
      q: "Doubling the budget will most likely do what to marketing-driven sales?",
      options: [
        "Exactly double them",
        "Increase them by less than double, because of diminishing returns",
        "Triple them",
        "Have no effect",
      ],
      answer: 1,
      explain: "Each extra krona reaches less responsive audiences at higher prices.",
    },
  ],
};
