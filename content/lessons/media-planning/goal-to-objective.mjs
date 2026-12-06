export default {
  title: "From business goal to media objective",
  description:
    "Learn how media planning starts: turn a business goal into marketing and media objectives, understand brand building vs sales activation, and pick the right KPIs for each objective.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Media planning is deciding <strong>where, when and how much</strong> to advertise to reach a goal. A media planner connects business problems to channels and budgets. Every good plan starts with the same thing: a clear chain from the business goal down to the media objective.</p>

<h2>The goal ladder</h2>
<p>Think of objectives as a ladder, each step supporting the one above:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Level</th><th>Question</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Business goal</strong></td><td>What does the company need?</td><td>Grow revenue from the new oat drink by 20% this year</td></tr>
    <tr><td><strong>Marketing objective</strong></td><td>What must change in the market?</td><td>Get 50,000 new households to try the product</td></tr>
    <tr><td><strong>Communication objective</strong></td><td>What must people know, think or feel?</td><td>Raise awareness among 25 to 45-year-olds in big cities from 15% to 35%; make the drink known as "the creamy one for coffee"</td></tr>
    <tr><td><strong>Media objective</strong></td><td>Who must we reach, how often, where and when?</td><td>Reach 60% of the target audience at least 3 times during the 8-week launch</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>If you cannot explain how a media objective helps the business goal, the plan is broken. "Get 1 million impressions" is not a goal; it is a means. Always ask "so that...?" until you reach a business result.</p>
</div>

<h2>Brand building and sales activation</h2>
<p>Marketing effectiveness research, especially by Les Binet and Peter Field, describes two kinds of advertising effects:</p>
<ul>
  <li><strong>Sales activation:</strong> short-term, targeted, rational messages that drive immediate action ("20% off this weekend"). Effects are quick but fade fast. Measured with clicks, conversions and ROAS.</li>
  <li><strong>Brand building:</strong> broad reach, emotional, memorable advertising that builds long-term preference and lets the brand charge more. Effects grow slowly but last. Measured with awareness, consideration, brand search and long-term sales.</li>
</ul>
<p>Their research suggests that many brands get the best long-term results by spending a substantial share, often cited as around 60% for many consumer brands, on brand building and the rest on activation. The right balance depends on the category, the brand's size and the time frame (B2B and new digital brands often have a different split).</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Digital dashboards make activation look great because its effects are easy to measure next week. Brand building is harder to measure but drives future demand. Plans that cut all brand building because "it does not convert" often see sales fall months later.</p>
</div>

<h2>Common media objectives and KPIs</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Objective</th><th>KPIs</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Reach, frequency, CPM, ad recall, brand lift</td></tr>
    <tr><td>Consideration</td><td>Video completion, engagement, site visits, brand searches</td></tr>
    <tr><td>Conversion</td><td>Leads, sales, CPA, ROAS, conversion rate</td></tr>
    <tr><td>Loyalty</td><td>Repeat purchase rate, retention, customer lifetime value</td></tr>
  </tbody>
</table>
</div>

<h2>Defining the target audience for media</h2>
<p>Media plans describe the audience in a way platforms can buy: age ranges, locations, interests, behaviours, B2B job titles and your own customer data. Planners also distinguish between the <strong>core target</strong> (the most likely buyers) and the <strong>broader audience</strong> who might buy in future. Brand building needs broad reach; activation can be narrower.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>A local gym wants 300 new members before summer. Write the full goal ladder: business goal, marketing objective, communication objective and media objective with numbers and a time frame.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Media planning decides where, when and how much to advertise.</li>
  <li>Build the goal ladder: business → marketing → communication → media objective.</li>
  <li>Balance brand building (long-term, broad, emotional) and sales activation (short-term, targeted).</li>
  <li>Choose KPIs that fit the objective, and describe the audience in buyable terms.</li>
</ul>
`,
  quiz: [
    {
      q: "Which is a media objective rather than a business goal?",
      options: [
        "Grow revenue 20% this year",
        "Reach 60% of the target audience at least 3 times in 8 weeks",
        "Open two new stores",
        "Improve profit margins",
      ],
      answer: 1,
      explain: "Media objectives describe reach, frequency, where and when.",
    },
    {
      q: "What characterises sales activation?",
      options: [
        "Slow, long-lasting emotional effects",
        "Short-term, targeted messages driving immediate action",
        "Only TV advertising",
        "No measurable effect",
      ],
      answer: 1,
      explain: "Activation drives quick results that fade fast.",
    },
    {
      q: "Why can cutting all brand building be risky?",
      options: [
        "Brand ads are cheaper",
        "Brand building drives future demand, so sales may fall later",
        "Platforms require brand ads",
        "It is illegal",
      ],
      answer: 1,
      explain: "Its effects are slower and harder to measure but important for long-term growth.",
    },
    {
      q: "What should you keep asking to connect a media metric to the business?",
      options: ["\"How much?\"", "\"So that...?\"", "\"Who?\"", "\"When?\""],
      answer: 1,
      explain: "Asking \"so that\" leads from media metrics to business results.",
    },
  ],
};
