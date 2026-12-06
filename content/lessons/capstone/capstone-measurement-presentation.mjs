export default {
  title: "Capstone part 3: measurement plan and presentation",
  description:
    "Capstone project, part 3 of 3: design the measurement system for your growth plan, including tracking, attribution, a test calendar and reporting, then present the whole plan to leadership in a ten-slide deck.",
  minutes: 45,
  project: true,
  body: /* html */ `
<p class="lead">A plan nobody can measure is a hope. A plan nobody understands is a document. In the final part you make your growth plan measurable and present it the way a head of marketing would.</p>

<h2>Step 1: Measurement plan</h2>
<p>Using Module 12 as your guide, write:</p>
<ol>
  <li><strong>North-star and KPI tree:</strong> the north-star metric from part 1, the three to five input metrics that drive it, and who owns each.</li>
  <li><strong>Tracking foundation:</strong> what must be true before launch: conversion events and values (profit where possible), consent mode choice, enhanced conversions and Conversions API, UTM conventions, one source of truth for sales.</li>
  <li><strong>Attribution approach:</strong> the model and windows used for daily optimisation, and how platform numbers will be adjusted with incrementality factors.</li>
  <li><strong>Test calendar for 12 months:</strong> at least four incrementality tests (which channel, which method, when, what decision depends on it) and the main CRO experiments, with sample size estimates.</li>
  <li><strong>MMM roadmap:</strong> when the business will have enough data, what to collect from today, and the tool or partner.</li>
  <li><strong>Reporting:</strong> a weekly operational view, a monthly leadership report with the three layers (business results, channel contribution with method and confidence, operational metrics), and a quarterly strategy review.</li>
</ol>

<h2>Step 2: The ten-slide presentation</h2>
<p>Build a deck for the leadership team. Suggested structure:</p>
<ol>
  <li><strong>The recommendation</strong> in one slide: the goal, the strategy in one sentence, the budget, the expected result with a range.</li>
  <li><strong>The diagnosis:</strong> the main challenge and the three facts that prove it.</li>
  <li><strong>Where we play and how we win:</strong> segments, positioning, what we stop doing.</li>
  <li><strong>The plan:</strong> channel roles and the brand/activation balance.</li>
  <li><strong>Creative and customer experience:</strong> concepts, distinctive assets, key landing and retention improvements.</li>
  <li><strong>Budget by month and channel</strong>, with the triggers.</li>
  <li><strong>Forecast:</strong> three scenarios with CAC, MER and contribution after marketing.</li>
  <li><strong>How we will know:</strong> the measurement plan and the test calendar.</li>
  <li><strong>Risks and what we need:</strong> top risks, mitigations, decisions required from the room.</li>
  <li><strong>The first 90 days:</strong> what happens in the first quarter, week by week where it matters.</li>
</ol>
<p>Apply Module 16: answer first, one message per chart, business units, honest ranges. Add an appendix with the detailed tables and the assumptions log.</p>

<h2>Step 3: Rehearse the hard questions</h2>
<p>Write your answers to these before anyone asks them:</p>
<ul>
  <li>"Why not put all of it into the channels with the best ROAS?"</li>
  <li>"What if CAC comes in 30% higher than planned?"</li>
  <li>"How will we know the brand spend is working, and when?"</li>
  <li>"What would you cut first if we had 20% less budget?"</li>
  <li>"What is the single biggest assumption in this plan, and how will we test it?"</li>
</ul>

<div class="callout key">
  <p class="callout-title">What a strong capstone shows</p>
  <p>Connected thinking from customer research to unit economics to channels to measurement. Choices and trade-offs, not lists. Honest numbers with ranges. A plan to learn, not just a plan to spend.</p>
</div>

<h2>Deliverable for part 3 and the whole capstone</h2>
<ul>
  <li>The measurement plan (3 to 4 pages).</li>
  <li>The ten-slide deck plus appendix.</li>
  <li>A short recorded or written walk-through (5 minutes) explaining your recommendation, as you would in an interview.</li>
</ul>

<h2>Make it portfolio-ready</h2>
<p>Publish the deck and a one-page summary as a case study: "Growth plan for [business]: from diagnosis to measurement". Present it in interviews from the recommendation slide, and offer the appendix for anyone who wants depth. With the projects from earlier modules, you now have a portfolio that shows both channel skills and leadership thinking. You are ready for the final exam.</p>
`,
  quiz: [
    {
      q: "What should the first slide of the leadership deck contain?",
      options: [
        "The research methodology",
        "The recommendation: goal, strategy in one sentence, budget and expected result with a range",
        "A list of all channels",
        "The agenda only",
      ],
      answer: 1,
      explain: "Answer first, as the pyramid principle recommends.",
    },
    {
      q: "What are the three layers of a monthly leadership report?",
      options: [
        "Impressions, clicks, conversions",
        "Business results, channel contribution with method and confidence, operational metrics",
        "Search, social, email",
        "Past, present, future",
      ],
      answer: 1,
      explain: "Separating layers prevents mixing measurements with different rules.",
    },
    {
      q: "Why include a test calendar in the measurement plan?",
      options: [
        "To look busy",
        "Because incrementality tests and experiments produce the causal evidence that attribution cannot, and must be planned in advance",
        "Because platforms require it",
        "To reduce the budget",
      ],
      answer: 1,
      explain: "Planned tests turn the biggest assumptions into evidence over the year.",
    },
    {
      q: "A leader asks 'what would you cut first with 20% less budget?'. What kind of answer shows expertise?",
      options: [
        "Cut everything equally",
        "Cut the spend with the lowest marginal and incremental returns first, named specifically, while protecting foundations like tracking and retention",
        "Refuse to cut",
        "Cut the newest channel",
      ],
      answer: 1,
      explain: "Marginal-return thinking and specificity show command of the plan.",
    },
    {
      q: "What must be true before the plan launches?",
      options: [
        "All creative is finished",
        "Tracking foundations: correct conversion events and values, consent handling, UTM conventions and one source of truth for sales",
        "The MMM is built",
        "All tests are complete",
      ],
      answer: 1,
      explain: "Without reliable measurement, the plan cannot be managed or proven.",
    },
  ],
};
