export default {
  title: "Project: write a CRO audit with test ideas",
  description:
    "A step-by-step CRO audit for beginners: analyse a real website's funnel, find friction with heatmaps and user tests, write hypotheses and a prioritised A/B test roadmap. A portfolio-ready project.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">In this project you will review a real website the way a CRO specialist would: find where it loses customers, figure out why, and propose prioritised tests. A CRO audit is a great portfolio piece because it shows analytical thinking, user empathy and business sense at once.</p>

<h2>Step 1: Choose a site and define the goal</h2>
<p>Pick a real website with a clear conversion goal: a webshop, a booking site, a SaaS signup page or a local business lead form. Write down its main conversion and who its customers are. If you can get analytics access (from the SEO or analytics project), even better.</p>

<h2>Step 2: Map the journey</h2>
<p>Go through the full path as a customer, on mobile and on desktop: landing page → product or service page → cart or form → checkout or confirmation. Screenshot each step. Note every moment you hesitated, got confused or needed information that was missing.</p>

<h2>Step 3: Gather evidence</h2>
<ul>
  <li><strong>With analytics access:</strong> build a GA4 funnel, compare devices and traffic sources, find landing pages with low engagement or conversion.</li>
  <li><strong>Without access:</strong> use PageSpeed Insights, read the site's reviews (on Google, Trustpilot), read competitor reviews for common complaints, and run a mini user test with three to five people.</li>
  <li><strong>Heuristic review:</strong> check each page against what you learned: clarity, message match, value proposition, benefits, social proof, trust signals, friction, anxiety, mobile usability, speed and accessibility.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Every finding needs evidence. "I don't like the colours" is an opinion. "Three of five testers could not find the delivery price, and 12% of Google reviews mention surprise shipping costs" is a finding.</p>
</div>

<h2>Step 4: Write hypotheses</h2>
<p>Turn the strongest findings into hypotheses using the template from the A/B testing lesson. Aim for eight to twelve.</p>

<h2>Step 5: Prioritise with ICE</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Idea</th><th>Impact</th><th>Confidence</th><th>Ease</th><th>ICE score</th></tr></thead>
  <tbody>
    <tr><td>Show delivery cost and date on product page</td><td>8</td><td>8</td><td>9</td><td>8.3</td></tr>
    <tr><td>Add guest checkout</td><td>9</td><td>7</td><td>5</td><td>7.0</td></tr>
    <tr><td>Add reviews to product pages</td><td>7</td><td>7</td><td>6</td><td>6.7</td></tr>
    <tr><td>Redesign homepage hero</td><td>5</td><td>4</td><td>4</td><td>4.3</td></tr>
  </tbody>
</table>
</div>
<p>Separate <strong>quick fixes</strong> (bugs, obvious problems that do not need a test) from <strong>test ideas</strong> (changes where you are not sure of the effect).</p>

<h2>Step 6: Plan the first test</h2>
<p>For the top test idea, write a full test plan: hypothesis, variants (with a simple mock-up), primary metric, guardrail metrics, audience, estimated sample size and duration.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Make mock-ups by taking a screenshot and editing it in Canva or Figma (both have free plans). A side-by-side "current vs proposed" image makes your recommendation instantly understandable.</p>
</div>

<h2>🛠️ Portfolio project: a CRO audit</h2>
<div class="project-box">
  <p><strong>Your task:</strong> write a CRO audit for a real website.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>The site, its main conversion goal and target customer.</li>
    <li>A journey map with screenshots of each step (mobile and desktop).</li>
    <li>Ten findings, each with evidence (data, recordings, user tests, reviews or heuristics).</li>
    <li>A list of quick fixes.</li>
    <li>Eight to twelve hypotheses prioritised with ICE.</li>
    <li>A full test plan with mock-ups for the top idea.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> keep it visual, 10 to 15 slides or pages. Lead with a one-page summary of the three biggest opportunities and their expected impact. If the owner implements a fix, report the before and after conversion rate.</p>
</div>

<h2>Module complete</h2>
<p>Well done! You can now measure conversion rates, research problems, build better landing pages, persuade honestly, run valid A/B tests and fix forms and checkouts. Next up: content marketing, the art of creating content that attracts and keeps customers.</p>
`,
  quiz: [
    {
      q: "Which is a proper CRO finding rather than an opinion?",
      options: [
        "The colours feel boring",
        "4 of 5 testers could not find the delivery price, and reviews mention surprise shipping costs",
        "I would like a bigger logo",
        "The site should look more modern",
      ],
      answer: 1,
      explain: "Findings need evidence from data, users or reviews.",
    },
    {
      q: "What does ICE stand for?",
      options: ["Impact, Confidence, Ease", "Idea, Create, Execute", "Internet, Content, Email", "Income, Cost, Effort"],
      answer: 0,
      explain: "ICE scores each idea on impact, confidence and ease.",
    },
    {
      q: "A checkout button does not work on Safari. What should you do?",
      options: ["A/B test it", "Fix it immediately as a quick fix", "Ignore it", "Wait for next year"],
      answer: 1,
      explain: "Bugs and obvious problems do not need a test, just a fix.",
    },
    {
      q: "What should a test plan include?",
      options: [
        "Only the new design",
        "Hypothesis, variants, primary and guardrail metrics, audience, sample size and duration",
        "Only the budget",
        "A list of competitors",
      ],
      answer: 1,
      explain: "A complete plan makes the test valid and the result trustworthy.",
    },
  ],
};
