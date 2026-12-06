export default {
  title: "Presenting to leadership and managing stakeholders",
  description:
    "How senior marketers communicate: the pyramid principle, answer-first presentations, one-page business cases, telling stories with data, handling pushback and managing stakeholders across finance, sales and product.",
  minutes: 13,
  body: /* html */ `
<p class="lead">Brilliant analysis is worthless if leadership does not understand it or act on it. The skill that most often separates senior marketers from specialists is not more knowledge, it is clear communication: making a recommendation easy to say yes to.</p>

<h2>Answer first: the pyramid principle</h2>
<p>Barbara Minto's <strong>pyramid principle</strong>, taught at McKinsey and used across consulting, says: start with the answer, then give the supporting arguments, then the evidence. Leaders are busy. They want to know what you recommend before they want to know how you got there.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Weak (chronological)</th><th>Strong (answer first)</th></tr></thead>
  <tbody>
    <tr><td>"We looked at the data from Q3, then ran some tests, and found several things..."</td><td>"I recommend moving 300,000 kr from retargeting to YouTube next quarter. Three reasons: retargeting's incremental ROAS is only 0.8, YouTube's geo test showed 1.9, and our share of search has fallen two quarters in a row."</td></tr>
  </tbody>
</table>
</div>
<p>A useful structure for the opening: <strong>Situation</strong> (what everyone agrees on), <strong>Complication</strong> (what changed or the problem), <strong>Resolution</strong> (your recommendation).</p>

<h2>The one-page business case</h2>
<div class="card">
  <ol>
    <li><strong>Recommendation:</strong> one sentence with the ask (money, people, decision).</li>
    <li><strong>Why now:</strong> the problem or opportunity, with two or three key numbers.</li>
    <li><strong>Expected impact:</strong> outcome in business terms (profit, new customers, payback), with a range.</li>
    <li><strong>Cost and risks:</strong> what it costs, what could go wrong and how you will limit it.</li>
    <li><strong>How we will know:</strong> the metrics, the test design and the decision date.</li>
    <li><strong>Alternatives considered:</strong> including "do nothing".</li>
  </ol>
</div>

<h2>Telling stories with data</h2>
<ul>
  <li><strong>One message per chart.</strong> Write the takeaway as the chart title: "Retargeting drives far fewer extra sales than reported" beats "Retargeting performance Q3".</li>
  <li><strong>Remove clutter:</strong> fewer colours, no 3D, label directly instead of legends where possible. Highlight the one series that matters.</li>
  <li><strong>Use business units:</strong> kronor of profit and number of customers, not CTR and CPM, for leadership.</li>
  <li><strong>Show uncertainty honestly:</strong> ranges, confidence and assumptions. It builds credibility.</li>
  <li><strong>Compare to something:</strong> target, last year, a control group or a benchmark.</li>
</ul>

<h2>Know your stakeholders</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Stakeholder</th><th>Cares about</th><th>Speak in terms of</th></tr></thead>
  <tbody>
    <tr><td>CEO</td><td>Growth, competitive position, risk</td><td>Strategy, market share, big bets</td></tr>
    <tr><td>CFO</td><td>Profit, cash, predictability</td><td>Contribution, payback, ROI ranges, budget control</td></tr>
    <tr><td>Sales</td><td>Pipeline and lead quality</td><td>Qualified opportunities, win rates, sales cycle</td></tr>
    <tr><td>Product and tech</td><td>Roadmap, user experience, effort</td><td>User problems, evidence, clear requirements</td></tr>
    <tr><td>Legal and privacy</td><td>Compliance and risk</td><td>Data flows, consent, documentation</td></tr>
  </tbody>
</table>
</div>
<p>Before a big meeting, talk to key stakeholders one by one ("pre-wiring"). Surprises in meetings create resistance. Agreement built beforehand creates decisions.</p>

<h2>Handling pushback</h2>
<ul>
  <li><strong>Listen for the real concern:</strong> "brand ads don't work" often means "I am worried we cannot measure them".</li>
  <li><strong>Offer a test:</strong> "Let's run a geo test on 20% of the budget for eight weeks and decide based on results." Experiments turn opinions into evidence.</li>
  <li><strong>Separate facts from judgement:</strong> agree on the data first, then debate the decision.</li>
  <li><strong>Be willing to be wrong:</strong> credibility comes from honesty, including about failed tests.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Make it easy to say yes: lead with the recommendation, show the business impact with honest ranges, limit the risk with a test, and set a date to review.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>You have 10 minutes with the CFO to ask for 1.2 million kr more for next year's marketing. Outline how you would structure the conversation.</p>
  <details><summary>Show an expert answer</summary>
  <p>Open with the ask and the return: "I'm asking for 1.2 million kr more, expected to bring 2,000 to 2,600 extra new customers and 1.4 to 2.1 million kr in contribution over 18 months, with payback within 9 months." Then the why now: rising CAC on current channels, evidence from tests on the new channel, competitor share of voice. Then the plan to limit risk: release the money in two stages, with a geo test on the first 400,000 kr and a clear decision point after one quarter. Show the unit economics behind the numbers on one page, and finish with what happens if you do nothing. Pre-wire the CFO's team with the model beforehand.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Lead with the answer. Use situation, complication, resolution.</li>
  <li>Write one-page business cases with impact ranges, risks and how you will measure.</li>
  <li>One message per chart, in business units, with honest uncertainty.</li>
  <li>Tailor to each stakeholder and pre-wire important decisions.</li>
  <li>Turn disagreements into tests.</li>
</ul>
`,
  quiz: [
    {
      q: "According to the pyramid principle, what should come first in a presentation?",
      options: ["The methodology", "The answer or recommendation", "A history of the company", "All the raw data"],
      answer: 1,
      explain: "Lead with the conclusion, then the supporting arguments and evidence.",
    },
    {
      q: "Which chart title is best for leadership?",
      options: ["Q3 data", "Retargeting drives far fewer extra sales than reported", "Chart 4", "Metrics overview"],
      answer: 1,
      explain: "A title that states the takeaway tells the audience what to see.",
    },
    {
      q: "What does a CFO usually care about most in a marketing proposal?",
      options: ["Creative ideas", "Profit, cash, payback and predictability", "Number of likes", "Font choice"],
      answer: 1,
      explain: "Speak in contribution, payback and risk control.",
    },
    {
      q: "What is 'pre-wiring'?",
      options: [
        "Setting up tracking",
        "Discussing a proposal with key stakeholders individually before the decision meeting",
        "Writing code before launch",
        "Booking ad space early",
      ],
      answer: 1,
      explain: "It surfaces concerns early and avoids surprises in the meeting.",
    },
    {
      q: "A sceptical manager says 'brand ads don't work'. What is a constructive response?",
      options: [
        "Argue until they agree",
        "Propose a limited test with clear metrics and a decision date",
        "Ignore them",
        "Spend the money anyway",
      ],
      answer: 1,
      explain: "Experiments turn opinions into evidence and lower the perceived risk.",
    },
  ],
};
