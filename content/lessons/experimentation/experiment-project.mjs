export default {
  title: "Project: design and analyse an experiment",
  description:
    "Portfolio project: research a real website, write an evidence-based test plan with sample size and decision rules, then analyse a provided result set including a sample ratio check, segments and a recommendation.",
  minutes: 30,
  project: true,
  body: /* html */ `
<p class="lead">This project has two parts. First, you design an experiment for a real website like a professional. Second, you analyse a realistic result set and make a recommendation. Together they prove you can run tests that people can trust.</p>

<h2>Part 1: design an experiment</h2>
<p>Choose a real website (your own, an employer's, a client's, or a public webshop you know well). Then:</p>
<ol>
  <li><strong>Research:</strong> walk through the main funnel on mobile and desktop. Read 30+ customer reviews of the brand or its competitors. If you have access to analytics, find the step with the biggest drop-off. Note at least three problems with evidence.</li>
  <li><strong>Hypothesis:</strong> pick the strongest problem and write a hypothesis with the template: "Because we saw [evidence], we believe [change] for [audience] will cause [effect]. We will measure [primary metric] over [duration]."</li>
  <li><strong>Variants:</strong> describe or sketch the control and the variant.</li>
  <li><strong>Metrics:</strong> one primary metric, two or three guardrails.</li>
  <li><strong>Sample size and duration:</strong> use the calculator in lesson 1 with realistic (or estimated) traffic and conversion rate, and state your minimum detectable effect.</li>
  <li><strong>Decision rule:</strong> what you will do if B wins, loses or is inconclusive.</li>
  <li><strong>Risks and QA:</strong> devices and browsers to check, possible flicker, tracking checks, SRM check.</li>
</ol>

<h2>Part 2: analyse this result</h2>
<p>An outdoor webshop tested a new product page layout that shows delivery date and free-returns information directly under the price. The plan: 50/50 split, 4 full weeks, primary metric purchase conversion rate, guardrail revenue per visitor.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Segment</th><th>Visitors A</th><th>Orders A</th><th>Visitors B</th><th>Orders B</th></tr></thead>
  <tbody>
    <tr><td>Mobile</td><td>41,200</td><td>989</td><td>41,050</td><td>1,108</td></tr>
    <tr><td>Desktop</td><td>18,800</td><td>752</td><td>18,950</td><td>739</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>60,000</strong></td><td><strong>1,741</strong></td><td><strong>60,000</strong></td><td><strong>1,847</strong></td></tr>
  </tbody>
</table>
</div>
<p>Average order value was 812 kr in A and 806 kr in B.</p>
<p>Answer these in your write-up:</p>
<ol>
  <li>Is there a sample ratio mismatch? (Check the total split.)</li>
  <li>What are the conversion rates and the relative lift overall? Use the A/B calculator from lesson 1 to check significance.</li>
  <li>What happens in each segment? Is the mobile result significant on its own? What about desktop?</li>
  <li>What happened to revenue per visitor?</li>
  <li>What is your recommendation, and how confident are you? Be careful about over-reading segment results that were not planned in advance.</li>
  <li>What would you test next?</li>
</ol>
<div class="callout tip">
  <p class="callout-title">Hints</p>
  <ul>
    <li>Overall: A converts at 2.90%, B at 3.08%, a lift of about +6%.</li>
    <li>Segments with fewer visitors are noisier. A segment result found after the test is a new hypothesis, not a conclusion.</li>
    <li>Revenue per visitor = conversion rate × average order value.</li>
  </ul>
</div>

<h2>Deliverable</h2>
<p>A 2 to 3 page document (or slides): the test plan from part 1 and the analysis and recommendation from part 2. Write the recommendation first, in plain language a CEO can act on.</p>

<h2>Make it portfolio-ready</h2>
<p>Experimentation skills are rare and highly valued. In interviews, explain why you checked for sample ratio mismatch and how you treated segments. That shows you will protect the company from false wins.</p>
`,
  quiz: [
    {
      q: "In the project data, both groups have exactly 60,000 visitors. What does that tell you about sample ratio mismatch?",
      options: ["There is a serious SRM", "The split matches the planned 50/50, so there is no SRM at the total level", "The test is invalid", "Nothing can be concluded"],
      answer: 1,
      explain: "An even split as planned means no sample ratio mismatch overall.",
    },
    {
      q: "What is the overall relative lift of B over A (2.90% vs 3.08%)?",
      options: ["About +0.2%", "About +6%", "About +18%", "About +60%"],
      answer: 1,
      explain: "(3.08 − 2.90) ÷ 2.90 ≈ 0.062, about +6%.",
    },
    {
      q: "Revenue per visitor in A is 2.90% × 812 kr. Roughly what is it?",
      options: ["2.35 kr", "23.5 kr", "235 kr", "8.12 kr"],
      answer: 1,
      explain: "0.029 × 812 ≈ 23.5 kr per visitor.",
    },
    {
      q: "Mobile shows a strong lift but desktop shows none. Segments were not planned in advance. How should you treat this?",
      options: [
        "Ship B only on mobile and call it proven",
        "As an interesting signal and a new hypothesis to confirm, not a firm conclusion",
        "Ignore all segment data forever",
        "Restart the whole test on desktop only",
      ],
      answer: 1,
      explain: "Unplanned segment findings can be chance. Confirm them with a follow-up test.",
    },
    {
      q: "What should a test plan include before launch?",
      options: [
        "Only the variant design",
        "Hypothesis, primary metric, guardrails, sample size, duration and decision rule",
        "Only the expected winner",
        "The budget for ads",
      ],
      answer: 1,
      explain: "Agreeing these in advance prevents most testing mistakes.",
    },
  ],
};
