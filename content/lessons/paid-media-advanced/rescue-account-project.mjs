export default {
  title: "Project: rescue a struggling ad account",
  description:
    "Portfolio project: diagnose a realistic struggling e-commerce ad account across Google Ads and Meta, and write a prioritised 30-60-90 day turnaround plan with budget, bidding, creative and measurement fixes.",
  minutes: 30,
  project: true,
  body: /* html */ `
<p class="lead">Agencies often test candidates with exactly this kind of task: "Here is an account in trouble. What would you do?" In this project you diagnose a realistic account and present a turnaround plan.</p>

<h2>The account</h2>
<div class="card">
  <p><strong>Company:</strong> Hemma Ljus, a Swedish webshop selling lamps and home lighting. Average order value 1,450 kr incl. VAT. Contribution margin (after product, shipping, fees and returns) 35% of revenue excluding VAT.</p>
  <p><strong>Monthly ad spend:</strong> 260,000 kr. Revenue from all channels has been flat for six months while spend has risen 40%.</p>
  <div class="table-wrap">
  <table>
    <thead><tr><th>Campaign</th><th>Spend (kr)</th><th>Platform revenue incl. VAT (kr)</th><th>Platform ROAS</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td>Google: Brand search</td><td>18,000</td><td>410,000</td><td>22.8</td><td>Few competitors bid on the brand</td></tr>
      <tr><td>Google: Performance Max (all products)</td><td>120,000</td><td>720,000</td><td>6.0</td><td>No brand exclusions. 60% of conversions from returning customers</td></tr>
      <tr><td>Google: Generic search</td><td>22,000</td><td>99,000</td><td>4.5</td><td>"Search lost IS (budget)" 45%</td></tr>
      <tr><td>Meta: Retargeting (7-day visitors)</td><td>55,000</td><td>385,000</td><td>7.0</td><td>Frequency 9.4</td></tr>
      <tr><td>Meta: Prospecting (interest audiences)</td><td>45,000</td><td>99,000</td><td>2.2</td><td>14 ad sets, most in "Learning limited". 5 ads, all product photos, unchanged for 4 months</td></tr>
    </tbody>
  </table>
  </div>
  <p>Tracking: GA4 and Google Ads conversion tag send revenue including VAT. Meta pixel only, no Conversions API. No offline or margin data. Platforms together claim about 1.7 times the revenue the shop recorded from paid traffic.</p>
</div>

<h2>Your task</h2>
<ol>
  <li><strong>Calculate the true break-even.</strong> Work out break-even ROAS on the VAT-inclusive revenue the platforms report.</li>
  <li><strong>Diagnose.</strong> Write the five most important problems you see, ranked by impact, with the evidence from the table. Think about incrementality, saturation, structure, creative and measurement.</li>
  <li><strong>Plan the first 30 days:</strong> quick wins and fixes (for example brand exclusions in PMax, new customer goals, retargeting frequency, Meta consolidation, CAPI).</li>
  <li><strong>Plan days 31 to 60:</strong> creative pipeline, budget reallocation using marginal-return thinking, profit-based values.</li>
  <li><strong>Plan days 61 to 90:</strong> incrementality tests (which campaigns, what design) and how you will report MER and new-customer CAC.</li>
  <li><strong>Budget table:</strong> show your proposed split of the 260,000 kr after 60 days, with reasons.</li>
  <li><strong>Risks:</strong> what could go wrong, and how you will tell the client early.</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Hints</p>
  <ul>
    <li>Break-even on ex-VAT revenue is 1 ÷ 0.35 ≈ 2.86. On VAT-inclusive revenue it is 1.25 × 2.86 ≈ 3.57. Which campaigns now look unprofitable?</li>
    <li>Which campaigns probably claim sales that would have happened anyway?</li>
    <li>Which campaign is limited by budget with demand left to capture?</li>
    <li>What does a frequency of 9.4 on a small retargeting audience suggest?</li>
  </ul>
</div>

<h2>Deliverable</h2>
<p>A 5 to 8 slide presentation or a 3 to 4 page document, written for the shop's owner. Start with a one-slide summary: the problem, the plan, the expected impact and how you will prove it.</p>

<h2>Make it portfolio-ready</h2>
<p>Present it as a case study: "Turnaround plan for a home-lighting webshop". In interviews, walk through your diagnosis order (is it real, what changed, where, why) and your marginal-return logic. It shows exactly the thinking senior media buyers are hired for.</p>
`,
  quiz: [
    {
      q: "Contribution margin is 35% of revenue excluding 25% VAT. What is break-even ROAS on VAT-inclusive revenue?",
      options: ["2.86", "about 3.57", "1.35", "6.0"],
      answer: 1,
      explain: "1 ÷ 0.35 ≈ 2.86 on ex-VAT revenue. Multiply by 1.25 for VAT-inclusive: ≈ 3.57.",
    },
    {
      q: "Which campaign in the Hemma Ljus account is most likely over-credited by attribution?",
      options: ["Generic search", "Meta prospecting", "Meta retargeting with frequency 9.4", "None"],
      answer: 2,
      explain: "Retargeting a small, warm audience at very high frequency collects credit for sales that would mostly happen anyway.",
    },
    {
      q: "Generic search has 45% impression share lost to budget and a ROAS of 4.5. What should you consider?",
      options: [
        "Pausing it immediately",
        "Testing more budget there, since there is uncaptured demand, while checking marginal returns against break-even",
        "Moving it into retargeting",
        "Deleting all keywords",
      ],
      answer: 1,
      explain: "It is budget-limited with real demand left. Its ROAS of 4.5 is above the 3.57 break-even, so test increases in steps and stop when marginal ROAS approaches break-even.",
    },
    {
      q: "What is the most likely fix for 14 Meta prospecting ad sets stuck in 'Learning limited'?",
      options: [
        "Create more ad sets",
        "Consolidate into fewer, broader ad sets and add diverse new creative concepts",
        "Lower the budget",
        "Turn off Advantage+ placements",
      ],
      answer: 1,
      explain: "Consolidation pools data so ad sets exit learning, and creative diversity gives the system more to work with.",
    },
    {
      q: "Why add brand exclusions and a new customer goal to Performance Max here?",
      options: [
        "To raise reported ROAS",
        "Because PMax is likely harvesting brand searches and returning customers, inflating results without adding many new customers",
        "Because it is required",
        "To lower CTR",
      ],
      answer: 1,
      explain: "60% returning-customer conversions and no brand exclusions are classic signs of low incrementality.",
    },
  ],
};
