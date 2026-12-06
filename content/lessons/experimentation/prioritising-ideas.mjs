export default {
  title: "Prioritising ideas: frameworks that actually work",
  description:
    "How to decide what to test first: ICE, PIE and PXL prioritisation frameworks compared, expected value thinking, test capacity, and why testing everything is a mistake.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Every team has more ideas than it can test. With limited traffic, each test slot is precious: a site that can run 12 tests a year should not waste three on button colours. Prioritisation turns a messy backlog into a plan that maximises learning and impact.</p>

<h2>Know your test capacity first</h2>
<p>Use the sample size calculator from lesson 1 on your main pages. If a typical test on the product page needs four weeks, and you can run two tests at once on different pages without overlap, your capacity is roughly 25 tests a year. That number makes prioritisation real: you must choose.</p>
<p>Also decide what does <strong>not</strong> need a test: clear bug fixes, legal requirements, accessibility fixes and obvious improvements with low risk. Just ship them and monitor.</p>

<h2>ICE</h2>
<p>Score each idea from 1 to 10 on:</p>
<ul>
  <li><strong>Impact:</strong> how much it could move the metric if it works.</li>
  <li><strong>Confidence:</strong> how sure you are it will work, based on evidence.</li>
  <li><strong>Ease:</strong> how easy and cheap it is to build and test.</li>
</ul>
<p>Average or multiply the scores and sort. ICE is quick and popular for growth teams. Its weakness: scores are subjective, so the loudest person's ideas often get the highest "confidence".</p>

<h2>PIE</h2>
<p>From the CRO world: <strong>Potential</strong> (how much room for improvement the page has), <strong>Importance</strong> (how valuable its traffic is) and <strong>Ease</strong>. PIE is good for choosing which <em>pages</em> to work on first.</p>

<h2>PXL</h2>
<p>Developed by the CXL institute to reduce subjectivity. Instead of 1–10 gut scores, it asks yes/no questions, each worth points, for example:</p>
<ul>
  <li>Is the change above the fold? Is it noticeable within 5 seconds?</li>
  <li>Does it add or remove an element, or change something people already see?</li>
  <li>Is it designed to increase motivation, or reduce friction?</li>
  <li>Is it supported by user testing, qualitative feedback, analytics data or heatmaps? (one point each)</li>
  <li>Does it run on a high-traffic page?</li>
  <li>Ease of implementation (graded).</li>
</ul>
<p>Because evidence earns points, PXL rewards ideas backed by research, which is exactly the habit you want in a team.</p>

<h2>Expected value thinking</h2>
<p>Experts sometimes go one step further and estimate the money:</p>
<p><code>Expected value = chance of success × size of win × value of the metric − cost of the test</code></p>
<p>Example: a new checkout flow has a 30% chance of a 5% lift on 20 million kr of annual online revenue: 0.30 × 0.05 × 20,000,000 = 300,000 kr expected value. A button colour test with a 10% chance of a 0.5% lift is worth 0.10 × 0.005 × 20,000,000 = 10,000 kr. Rough numbers are fine. The comparison is what matters.</p>

<div class="table-wrap">
<table>
  <thead><tr><th>Framework</th><th>Best for</th><th>Watch out for</th></tr></thead>
  <tbody>
    <tr><td>ICE</td><td>Fast growth backlogs with many idea types</td><td>Subjective scores</td></tr>
    <tr><td>PIE</td><td>Choosing which pages to optimise</td><td>Ignores evidence quality</td></tr>
    <tr><td>PXL</td><td>CRO teams wanting objective, evidence-based ranking</td><td>Takes longer to score</td></tr>
    <tr><td>Expected value</td><td>Big decisions, leadership buy-in</td><td>Needs rough revenue estimates</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Whatever framework you choose, use it consistently, re-score as new evidence arrives, and favour bold, research-backed ideas on high-traffic pages. Small cosmetic tweaks rarely produce detectable results on normal traffic.</p>
</div>

<h2>Balance the portfolio</h2>
<p>A healthy test roadmap mixes:</p>
<ul>
  <li><strong>Iterations</strong> on proven winners (high confidence, moderate impact).</li>
  <li><strong>Bold bets</strong> like new offers, pricing presentation or page redesigns (lower confidence, high impact).</li>
  <li><strong>Learning tests</strong> that answer strategic questions ("Do our customers care more about price or sustainability?") and guide future work across channels, including ad creative and email.</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>Your backlog has: (A) new hero image on the home page, idea from the CEO; (B) show delivery date and free-shipping threshold on product pages, backed by survey and analytics data; (C) change the footer link colour; (D) add Swish as a payment option, requested in 12% of exit-survey answers. You can run two tests this month. Which, and why?</p>
  <details><summary>Show an expert answer</summary>
  <p>B and D. Both are backed by several sources of evidence, sit on high-value steps (product pages and checkout) and could have a large impact. D may not even need a test if adding a popular payment method is low-risk: you could simply launch it and monitor, freeing the slot. A has weak evidence (an opinion) but could be tested later or framed as a learning test. C has tiny expected impact and should not use a test slot at all.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Know your test capacity. Ship obvious fixes without testing.</li>
  <li>ICE, PIE and PXL rank ideas. PXL rewards evidence and reduces opinion.</li>
  <li>Expected value compares ideas in money terms.</li>
  <li>Balance iterations, bold bets and learning tests.</li>
</ul>
`,
  quiz: [
    {
      q: "What do the letters in ICE stand for?",
      options: ["Insight, Cost, Effort", "Impact, Confidence, Ease", "Idea, Channel, Execution", "Importance, Clarity, Engagement"],
      answer: 1,
      explain: "ICE scores Impact, Confidence and Ease.",
    },
    {
      q: "What is the main advantage of the PXL framework?",
      options: [
        "It is the fastest",
        "It uses yes/no questions and rewards ideas backed by evidence, reducing subjectivity",
        "It needs no data",
        "It only applies to email",
      ],
      answer: 1,
      explain: "PXL gives points for evidence like user tests, analytics and heatmaps.",
    },
    {
      q: "A test has a 20% chance of a 10% lift on a page driving 5 million kr per year. What is the rough expected value (before costs)?",
      options: ["10,000 kr", "100,000 kr", "500,000 kr", "1,000,000 kr"],
      answer: 1,
      explain: "0.20 × 0.10 × 5,000,000 = 100,000 kr.",
    },
    {
      q: "Which change usually does not need an A/B test?",
      options: [
        "A new pricing page layout",
        "Fixing a broken checkout button on Safari",
        "A new free-shipping threshold",
        "A new landing page concept",
      ],
      answer: 1,
      explain: "Clear bug fixes should simply be shipped and monitored.",
    },
    {
      q: "Why should small cosmetic tweaks rarely use test slots on a normal-traffic site?",
      options: [
        "They are always harmful",
        "Their effects are usually too small to detect with the available traffic",
        "They take too long to build",
        "Testing tools do not support them",
      ],
      answer: 1,
      explain: "Tiny expected effects need enormous samples, so the test will likely be inconclusive.",
    },
  ],
};
