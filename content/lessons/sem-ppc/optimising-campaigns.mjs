export default {
  title: "Reading the numbers and optimising a campaign week by week",
  description:
    "A practical Google Ads optimisation routine for beginners: which metrics to check, how to diagnose problems with CTR, conversion rate and impression share, and a weekly and monthly checklist.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Launching a campaign is the easy part. The real skill is improving it, week after week. This lesson gives you a simple routine that professional PPC managers use, and a way to diagnose problems by reading the numbers together.</p>

<h2>The metrics in Google Ads</h2>
<p>You already know most of these from Module 1. In Google Ads, add these columns to your campaign view:</p>
<ul>
  <li><strong>Impressions, clicks, CTR, average CPC, cost</strong>: the basics.</li>
  <li><strong>Conversions, conversion rate, cost per conversion (CPA), conversion value and ROAS</strong> (value / cost).</li>
  <li><strong>Search impression share</strong>: of all the searches you were eligible for, the share where your ad showed.</li>
  <li><strong>Search lost IS (budget)</strong>: the share you missed because your budget ran out.</li>
  <li><strong>Search lost IS (rank)</strong>: the share you missed because your Ad Rank was too low (bid or quality).</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Never judge one number alone. Read them as a chain: <strong>impressions → CTR → clicks → conversion rate → conversions → CPA / ROAS</strong>. Find the weakest link in the chain and fix that first.</p>
</div>

<h2>Diagnosing problems</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Symptom</th><th>Likely cause</th><th>What to try</th></tr></thead>
  <tbody>
    <tr><td>Few impressions</td><td>Keywords too narrow, bids or budget too low, low quality</td><td>Add keywords, check lost IS, raise bids or improve ads</td></tr>
    <tr><td>Low CTR</td><td>Ads not relevant to the searches, weak offer, poor position</td><td>Rewrite ads, add assets, add negatives for irrelevant searches</td></tr>
    <tr><td>High CTR, low conversion rate</td><td>Landing page does not deliver, wrong traffic, broken form</td><td>Test the page yourself, check search terms, check tracking</td></tr>
    <tr><td>Good conversion rate, CPA too high</td><td>Clicks too expensive</td><td>Improve Quality Score, refine targeting, test bid strategy</td></tr>
    <tr><td>Great CPA but budget runs out at noon</td><td>Budget too small for demand</td><td>Raise the budget: this is a good problem</td></tr>
    <tr><td>Sudden drop in conversions</td><td>Tracking broken, site down, disapproved ads, competitor entered</td><td>Check tracking first, then the site, then auction insights</td></tr>
  </tbody>
</table>
</div>

<h2>Your weekly routine (about 30 to 60 minutes)</h2>
<ol>
  <li><strong>Check spend and conversions</strong> against last week and against the goal. Anything surprising?</li>
  <li><strong>Read the search terms report.</strong> Add negative keywords for irrelevant searches. Add new keywords for good ones you are not targeting yet.</li>
  <li><strong>Check for problems</strong>: disapproved ads, policy warnings, broken links, the Recommendations tab notifications.</li>
  <li><strong>Look at keywords and ad groups</strong>: pause keywords that spent a lot with no conversions (for example spend more than two times your target CPA with zero conversions).</li>
  <li><strong>Write down what you changed and why</strong> in a change log. Future you will thank you.</li>
</ol>

<h2>Your monthly routine</h2>
<ol>
  <li><strong>Review ads</strong>: replace the weakest headlines (look at asset performance), test a new offer or angle.</li>
  <li><strong>Segment the data</strong>: by device, location, time of day and audience. Are mobile users converting worse? Is one city much cheaper?</li>
  <li><strong>Check impression share</strong>: if you lose a lot to budget on a profitable campaign, ask for more budget. If you lose to rank, improve quality or bids.</li>
  <li><strong>Check Auction insights</strong>: which competitors show up with you, and how often?</li>
  <li><strong>Review bid targets</strong> against business profitability.</li>
  <li><strong>Report</strong> to the client or manager (see Module 4 for building reports).</li>
</ol>

<h2>The Recommendations tab and Optimization Score</h2>
<p>Google shows an <strong>Optimization Score</strong> and a list of recommendations. Some are genuinely useful (fix a missing asset, a tracking problem). Others mostly increase your spend (raise budgets, switch to broad match). Treat them as suggestions from a salesperson who means well: read each one and decide. Never enable "auto-apply recommendations" without understanding what they will change.</p>

<h2>Testing like a pro</h2>
<p>Change one thing at a time and give it enough time and data. A common rule: wait until each version has at least a couple of weeks and a meaningful number of conversions before deciding. Use the built-in <strong>Experiments</strong> feature for bigger tests like bid strategies or landing pages.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Daily fiddling is the most common beginner mistake. Changing bids and ads every day resets learning and makes results impossible to read. Look daily if you like, but act weekly.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Before any change, ask: "If this works, what number will move?" Write the answer in your change log. It turns random tinkering into real experiments, and gives you great stories for job interviews.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Read metrics as a chain and fix the weakest link.</li>
  <li>Impression share lost to budget vs rank tells you whether to spend more or improve quality.</li>
  <li>Weekly: search terms, negatives, problems, wasteful keywords, change log.</li>
  <li>Monthly: ads, segments, impression share, competitors, targets and reporting.</li>
  <li>Treat Google's recommendations as suggestions, not orders.</li>
</ul>
`,
  quiz: [
    {
      q: "Your ad has a high CTR but very few conversions. Where should you look first?",
      options: ["The landing page and tracking", "The company logo", "The billing settings", "The campaign name"],
      answer: 0,
      explain: "People like the ad but do not convert, so check the page, search terms and tracking.",
    },
    {
      q: "A profitable campaign shows a high \"Search lost IS (budget)\". What does that suggest?",
      options: [
        "The ads are bad",
        "The campaign is missing searches because the budget runs out, so more budget could bring more profit",
        "The keywords are too broad",
        "Tracking is broken",
      ],
      answer: 1,
      explain: "Lost impression share due to budget means demand exceeds your budget.",
    },
    {
      q: "Conversions suddenly dropped to zero overnight. What should you check first?",
      options: ["Conversion tracking and the website", "The colour of the ads", "Competitors' social media", "Your job title"],
      answer: 0,
      explain: "Sudden drops to zero are often tracking breaks or site problems.",
    },
    {
      q: "How should you treat Google's Recommendations tab?",
      options: [
        "Apply everything automatically",
        "Ignore it completely",
        "Read each suggestion and apply only those that fit your goals",
        "Delete the account",
      ],
      answer: 2,
      explain: "Some recommendations help, others mainly increase spend.",
    },
    {
      q: "What is the risk of changing bids and ads every day?",
      options: [
        "None",
        "It resets learning and makes results hard to read",
        "Google will ban you",
        "It lowers your budget automatically",
      ],
      answer: 1,
      explain: "Act weekly and change one thing at a time.",
    },
  ],
};
