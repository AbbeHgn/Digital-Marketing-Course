export default {
  title: "Unified measurement: using attribution, experiments and MMM together",
  description:
    "How expert teams combine attribution, incrementality tests and marketing mix modelling into one measurement system, with a decision table, a test-and-learn calendar and a reporting framework.",
  minutes: 14,
  body: /* html */ `
<p class="lead">You now know the three main measurement tools. This lesson shows how expert teams join them into one system, so everyone in the company works from the same view of what works. This is exactly the kind of thinking that senior marketing, analytics and agency roles are hired for.</p>

<h2>Right tool, right decision</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Decision</th><th>Speed needed</th><th>Best tool</th></tr></thead>
  <tbody>
    <tr><td>Which ad, keyword or audience to pause today</td><td>Daily</td><td>Platform attribution and in-platform A/B tests</td></tr>
    <tr><td>Which campaigns inside a channel get more budget</td><td>Weekly</td><td>Data-driven attribution, adjusted with incrementality factors</td></tr>
    <tr><td>Is this channel or tactic really adding sales?</td><td>Quarterly</td><td>Incrementality experiment (lift or geo test)</td></tr>
    <tr><td>How to split next year's budget across all channels</td><td>Yearly or half-yearly</td><td>MMM, calibrated with experiments</td></tr>
    <tr><td>How much total budget the business should spend</td><td>Yearly</td><td>MMM response curves plus unit economics (LTV, payback)</td></tr>
  </tbody>
</table>
</div>

<h2>How the three tools feed each other</h2>
<ol>
  <li><strong>Experiments calibrate MMM.</strong> A geo test showing YouTube's iROAS is about 1.5 is used to guide the MMM's estimate of YouTube.</li>
  <li><strong>MMM points to what to test next.</strong> Channels with wide uncertainty ranges, or large budgets, go to the top of the test list.</li>
  <li><strong>Experiments calibrate attribution.</strong> Incrementality factors turn platform-reported numbers into estimates of true impact, so daily optimisation follows reality more closely.</li>
  <li><strong>Attribution guides daily work</strong> within the limits the other two set.</li>
</ol>
<p>Google, Meta and most measurement vendors now describe this same loop, sometimes calling it a "measurement flywheel" or "triangulation".</p>

<h2>A practical setup for a mid-sized company</h2>
<p>You do not need a data science team to start. A realistic plan for a company spending, say, 500,000 to 2 million kr a month:</p>
<ul>
  <li><strong>Foundation (month 1–2):</strong> clean conversion tracking, consent mode, enhanced conversions and server-side or CAPI for the main platforms. One "source of truth" for sales (the shop or CRM). A consistent UTM convention.</li>
  <li><strong>One north-star efficiency metric:</strong> for example <strong>MER</strong> (marketing efficiency ratio = total revenue ÷ total marketing spend) or blended CAC for new customers. It cannot be gamed by attribution settings because it uses totals.</li>
  <li><strong>Test calendar:</strong> one or two incrementality tests per quarter, biggest and most uncertain channels first.</li>
  <li><strong>MMM:</strong> once you have about two years of weekly data and several channels, build a first model with Meridian or Robyn (or a partner), and refresh it a few times a year.</li>
</ul>

<h2>Reporting that leaders trust</h2>
<p>Expert reports separate three layers so nobody mixes them up:</p>
<ol>
  <li><strong>Business results:</strong> revenue, new customers, gross profit, MER or blended CAC. From the finance or shop system.</li>
  <li><strong>Channel contribution:</strong> each channel's estimated incremental impact, with the method shown (test, MMM or adjusted attribution) and a confidence level.</li>
  <li><strong>Operational metrics:</strong> CTR, CPC, conversion rate, platform ROAS. Useful for the team, not for budget battles.</li>
</ol>
<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Label every number with its source and method, for example "Meta ROAS 3.4 (platform, 7-day click / 1-day view)" or "Meta iROAS 1.7 (geo test, March)". This small habit ends most measurement arguments before they start.</p>
</div>

<h2>Common traps</h2>
<ul>
  <li><strong>Mixing rulers:</strong> comparing Meta's ROAS with Google's ROAS as if they were the same measurement.</li>
  <li><strong>False precision:</strong> presenting an MMM result as "TV ROAS = 2.37" when the range is 1.2 to 3.9.</li>
  <li><strong>Testing once and never again:</strong> incrementality changes with creative, competition and budget level.</li>
  <li><strong>Ignoring the long term:</strong> most tests measure weeks. Brand building pays out over months and years, so short tests tend to undervalue it.</li>
  <li><strong>Letting the platforms decide:</strong> Google's and Meta's tools are useful, but each has an interest in showing its own channel well. Use your own sales data as the anchor.</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A company's MER fell from 5.0 to 4.2 over three months, while every platform reports stable or rising ROAS. Leadership is confused. What do you investigate?</p>
  <details><summary>Show an expert answer</summary>
  <p>Platform ROAS can stay stable while total efficiency falls if platforms are claiming more of the sales that would have happened anyway, for example because spend moved into retargeting and brand search, or because new view-through or engagement windows count more. Check: (1) Did the mix shift toward lower-incrementality tactics? (2) Did attribution settings or tracking change? (3) Did base demand drop (seasonality, competition, pricing, stock problems)? (4) Is new-customer share falling while returning-customer sales are being claimed by ads? Then run a holdout on the fastest-growing tactic and compare new customer counts and revenue from the finance system against the period before.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Match the tool to the decision: attribution for daily, experiments for proof, MMM for budget splits.</li>
  <li>The tools calibrate each other in a loop.</li>
  <li>Anchor everything to business results from your own systems, such as MER or blended CAC.</li>
  <li>Report results with their source, method and uncertainty.</li>
</ul>
`,
  quiz: [
    {
      q: "Which tool is best for deciding which keywords to pause this week?",
      options: ["Marketing mix modelling", "A geo experiment", "Platform and data-driven attribution", "A brand survey"],
      answer: 2,
      explain: "Attribution is fast and granular, which suits daily and weekly optimisation.",
    },
    {
      q: "What is MER (marketing efficiency ratio)?",
      options: [
        "Revenue from one campaign divided by its cost",
        "Total revenue divided by total marketing spend",
        "Clicks divided by impressions",
        "Profit divided by revenue",
      ],
      answer: 1,
      explain: "MER uses totals, so it cannot be inflated by attribution settings.",
    },
    {
      q: "How do incrementality experiments improve an MMM?",
      options: [
        "They replace it",
        "Their results are used to calibrate the model's estimates for the tested channels",
        "They make it run faster",
        "They have no connection",
      ],
      answer: 1,
      explain: "Experiments give real-world anchors that guide the model.",
    },
    {
      q: "Which channel should usually be tested first?",
      options: [
        "The smallest channel",
        "A large budget channel with uncertain impact",
        "The channel with the best CTR",
        "Organic social",
      ],
      answer: 1,
      explain: "The more money at stake and the less certain the impact, the more a test is worth.",
    },
    {
      q: "Every platform reports stable ROAS, but total revenue per krona of marketing has dropped. What is a likely cause?",
      options: [
        "The platforms are broken",
        "Platforms are claiming more sales that would have happened anyway, or base demand has fallen",
        "ROAS and MER always move in opposite directions",
        "Nothing, this is impossible",
      ],
      answer: 1,
      explain: "Attributed ROAS can stay flat while true incremental impact falls. Check mix, settings and base demand.",
    },
    {
      q: "Why should reports label each number with its source and method?",
      options: [
        "To make reports longer",
        "So nobody compares numbers measured with different rules as if they were the same",
        "Because platforms require it",
        "To hide bad results",
      ],
      answer: 1,
      explain: "Different tools count differently. Labels stop false comparisons and arguments.",
    },
  ],
};
