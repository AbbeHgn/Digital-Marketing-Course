export default {
  title: "Case study: the CEO wants to cut the brand budget",
  description:
    "Expert case study: a CEO wants to move all brand-building spend into performance marketing because 'it does not convert'. Build the evidence-based response using attribution limits, share of search, incrementality and unit economics.",
  minutes: 20,
  body: /* html */ `
<p class="lead">This case is about one of the most common conflicts in marketing: short-term efficiency versus long-term growth. Your job is not to win an argument, it is to help the company make a good decision with evidence.</p>

<h2>The situation</h2>
<p><strong>Klarvatten</strong> sells water filters and bottles online and through retailers in Sweden and Norway. Annual revenue is about 95 million kr, growing 6% a year, with 18 million kr in marketing. The split is roughly 40% brand (YouTube, CTV, podcasts, a sponsorship with a trail-running series) and 60% performance (search, Shopping, paid social retargeting and prospecting, affiliates).</p>
<p>The new CEO, previously CFO, writes: "Our performance channels show ROAS 4 to 6. Brand shows almost nothing in GA4. I want to move the brand budget into performance next year. Prepare a recommendation for the board in two weeks."</p>

<h3>What you can find out</h3>
<ul>
  <li>Last-click attribution gives brand channels about 2% of conversions. Data-driven attribution in GA4 gives them 9%.</li>
  <li>Branded search volume has grown 35% over two years, in step with the brand campaigns. Share of search against the two main competitors has risen from 21% to 29%.</li>
  <li>Paid search: 55% of spend and 70% of conversions are on <strong>brand keywords</strong>. Non-brand search ROAS is 2.1.</li>
  <li>Retargeting ROAS is 7.8. Prospecting on Meta is 2.4. The team ran one holdout test on retargeting last year: incremental ROAS was about 1.3.</li>
  <li>Contribution margin is 42% of revenue, so break-even ROAS is about 2.4.</li>
  <li>Non-brand search impression share is already 85%, with only 4% lost to budget.</li>
  <li>Retail partners report that Klarvatten products sell through faster since the podcast and CTV campaigns started, and have given more shelf space.</li>
  <li>A geo test of the CTV campaign in Norway two years ago showed a 9% lift in total sales in test regions (confidence interval +2% to +16%), including retail.</li>
</ul>

<h2>Question 1: What is wrong with the CEO's reading of the data?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>The CEO is comparing measurements with different rulers. Platform and last-click ROAS credit the channels that are closest to purchase, especially brand search and retargeting, which mainly <em>capture</em> demand that already exists. Brand channels create that demand but get little last-click credit, because their effect shows up later as brand searches, direct visits and retail sales that GA4 cannot see. The performance numbers are also inflated: retargeting's incremental ROAS was 1.3, not 7.8, and most paid search conversions come from people already searching the brand name. The only causal evidence available, the Norway geo test, shows brand advertising lifting total sales.</p>
</details>

<h2>Question 2: What would likely happen if the brand budget were moved into performance?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>Performance channels are close to saturation: non-brand search impression share is already 85% with little lost to budget, and prospecting on Meta returns only 2.4, right at break-even. The extra 7 million kr would buy expensive marginal conversions at returns below break-even. Meanwhile branded search, share of search, retail sell-through and shelf space would likely erode over 6 to 18 months, not immediately, so the first quarters might look fine while the foundation weakens. By the time the drop is visible, rebuilding costs more than maintaining would have.</p>
</details>

<h2>Question 3: What do you recommend to the board?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>Recommend keeping brand investment broadly at its level, but making the whole budget more accountable:</p>
<ol>
  <li><strong>Re-cut the performance budget first:</strong> cap brand-keyword search spend (test a reduction in a few regions to measure true incrementality), cut retargeting toward its incremental return, and move the savings to non-brand search and prospecting only where marginal ROAS stays above 2.4.</li>
  <li><strong>Make brand measurable:</strong> quarterly share-of-search and brand-tracking reports, brand lift studies, a new geo test on CTV or YouTube in Sweden, and a first marketing mix model including retail sales.</li>
  <li><strong>Agree decision rules with the board:</strong> for example, if the Swedish geo test shows an iROAS below 1.5 over the test window, reduce the channel by a set amount.</li>
  <li><strong>Present a scenario comparison:</strong> expected contribution over 24 months for "cut brand" vs "keep and optimise", with ranges and the retail risk made explicit.</li>
</ol>
<p>Frame it in the CEO's language: this is about return on the whole budget, including the part GA4 cannot see.</p>
</details>

<h2>Question 4: How would you present it?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>Answer first: "Moving the brand budget to performance would likely reduce profit over two years. I recommend keeping brand investment and cutting waste in performance instead, with a test plan so we can measure both." Then three slides: (1) why the current numbers mislead, with the retargeting holdout as proof; (2) the evidence brand is working: share of search, branded search, retail sell-through, the Norway geo test; (3) the plan, the tests and the decision rules. Pre-wire the CFO's successor and the sales director (who owns retail) before the board meeting.</p>
</details>

<div class="callout key">
  <p class="callout-title">Key lesson</p>
  <p>Never defend brand spend with faith. Defend it with the limits of attribution, with causal evidence, and with a plan to measure it properly. And be equally honest about performance channels that look better than they are.</p>
</div>
`,
  quiz: [
    {
      q: "Why do brand channels show almost nothing in last-click attribution?",
      options: [
        "They have no effect",
        "Their effect appears later as brand searches, direct visits and retail sales, which get credited elsewhere or are invisible to GA4",
        "GA4 blocks video channels",
        "They are too cheap to track",
      ],
      answer: 1,
      explain: "Brand creates demand that is later captured by other channels.",
    },
    {
      q: "Retargeting shows ROAS 7.8 but a holdout test showed incremental ROAS 1.3. Which number should guide the budget?",
      options: ["7.8", "1.3", "The average of both", "Neither"],
      answer: 1,
      explain: "The holdout measures what the ads actually caused.",
    },
    {
      q: "Non-brand search impression share is 85% with 4% lost to budget. What does this mean for moving 7 million kr into search?",
      options: [
        "Search can easily absorb it at the same ROAS",
        "Search is near saturation, so extra spend would buy expensive marginal conversions",
        "Search will double its conversions",
        "Impression share is irrelevant",
      ],
      answer: 1,
      explain: "Little room left means diminishing returns on extra spend.",
    },
    {
      q: "Which piece of evidence is causal rather than correlational?",
      options: ["Share of search rising", "Retailers' comments", "The Norway geo test with a lift of 9%", "Data-driven attribution"],
      answer: 2,
      explain: "A geo experiment compares with a control group, so it measures cause.",
    },
    {
      q: "What is the strongest way to make a brand budget accountable?",
      options: [
        "Report impressions",
        "Share of search and brand tracking plus geo tests, brand lift studies and an MMM, with agreed decision rules",
        "Switch to last-click",
        "Ask the agency",
      ],
      answer: 1,
      explain: "Combine leading indicators with causal tests and clear rules.",
    },
  ],
};
