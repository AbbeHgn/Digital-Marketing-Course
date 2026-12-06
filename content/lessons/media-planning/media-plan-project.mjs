export default {
  title: "Project: build a full media plan",
  description:
    "Build a complete multi-channel media plan: goal ladder, audience, channel mix, budget allocation, flighting calendar, reach and results forecast, KPIs, measurement and a campaign timeline. Portfolio project.",
  minutes: 15,
  project: true,
  body: /* html */ `
<p class="lead">This project brings together almost everything in the course. You will build a complete media plan for a multi-channel campaign, the kind of document media agencies present to clients. It is one of the strongest pieces you can have in a marketing portfolio.</p>

<h2>Choose a brief</h2>
<p>Use a real brand, or this example:</p>
<div class="persona">
  <p class="persona-name">Brief: "Fjällvind" outdoor jackets, autumn campaign</p>
  <p>A Swedish brand selling outdoor jackets online and through 40 sports stores. Autumn is the main season. Budget: 1.2 million kr for September to November. Goals: grow online sales by 25% vs last autumn, increase brand awareness among 25 to 50-year-old outdoor enthusiasts in Sweden from 18% to 28%, and support store sales. Last year's online conversion rate was 2.2% and the average order value 1,900 kr.</p>
</div>

<h2>The sections of your plan</h2>
<h3>1. Situation and goal ladder</h3>
<p>Summarise the situation and write the full goal ladder: business, marketing, communication and media objectives, with numbers.</p>

<h3>2. Audience</h3>
<p>Define the core target and the broader audience. Describe how to reach them in each channel (targeting options, first-party data, contextual).</p>

<h3>3. Insight and proposition</h3>
<p>One audience insight and a single-minded proposition that the creative will build on.</p>

<h3>4. Channel mix and roles</h3>
<p>Choose channels and give each a clear role in the funnel. Explain why you left out other channels.</p>

<h3>5. Budget allocation</h3>
<div class="table-wrap">
<table>
  <thead><tr><th>Channel</th><th>Role</th><th>Budget</th><th>Share</th><th>Main KPI</th></tr></thead>
  <tbody>
    <tr><td>Online video + CTV</td><td>Brand building, reach</td><td>360,000 kr</td><td>30%</td><td>Reach, completion rate</td></tr>
    <tr><td>Meta + TikTok</td><td>Reach, consideration, conversion</td><td>300,000 kr</td><td>25%</td><td>CPM, CPA</td></tr>
    <tr><td>Google Search + Shopping/PMax</td><td>Capture demand</td><td>240,000 kr</td><td>20%</td><td>ROAS</td></tr>
    <tr><td>Digital out-of-home near stores</td><td>Local fame, store support</td><td>120,000 kr</td><td>10%</td><td>Reach, store sales lift</td></tr>
    <tr><td>Creators</td><td>Trust, content for ads</td><td>60,000 kr</td><td>5%</td><td>CPA, content performance</td></tr>
    <tr><td>Testing reserve</td><td>Scale winners</td><td>120,000 kr</td><td>10%</td><td>–</td></tr>
  </tbody>
</table>
</div>
<p>This is an example. Your split must follow from your objectives and reasoning.</p>

<h3>6. Flighting calendar</h3>
<p>A week-by-week calendar (a Gantt-style table) showing when each channel runs and at what weight. For example, heavy brand video in September, conversion channels peaking in late October and around Black Friday.</p>

<h3>7. Forecast</h3>
<p>Estimate reach and frequency for brand channels, and impressions, clicks, conversions, revenue and ROAS for performance channels. Give conservative, expected and optimistic scenarios, and list your assumptions.</p>

<div data-widget="metrics-calculator"></div>

<h3>8. Measurement plan</h3>
<p>KPIs per objective, tracking setup (UTMs, GA4 key events, pixels and server-side tracking), a source of truth for sales, and one incrementality test (for example a geo test for DOOH or a lift test on Meta).</p>

<h3>9. Timeline and roles</h3>
<p>Key dates from brief to launch and report, with a simple RACI for the main tasks.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Every number in the plan should be traceable to a reason: an objective, an assumption or a past result. When a client asks "why 30% on video?", you should be able to answer in one sentence.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Media plans are often delivered as a spreadsheet (the detailed plan) plus a short slide deck (the story). Build both. A clean Google Sheets plan with formulas that update when you change the budget impresses employers.</p>
</div>

<h2>🛠️ Portfolio project: a full media plan</h2>
<div class="project-box">
  <p><strong>Your task:</strong> build a complete media plan for the Fjällvind brief or a real brand.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>Situation summary and the full goal ladder.</li>
    <li>Audience definition, insight and single-minded proposition.</li>
    <li>Channel mix with roles, and reasons for excluded channels.</li>
    <li>Budget allocation table and a week-by-week flighting calendar.</li>
    <li>Forecast with three scenarios and clear assumptions.</li>
    <li>Measurement plan, including one incrementality test.</li>
    <li>Timeline, roles (RACI) and a post-campaign reporting plan.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> a spreadsheet plan plus a 10 to 12 slide presentation. Record a three-minute video walking through it: it shows communication skills, which employers value as much as the plan itself.</p>
</div>

<h2>Module complete</h2>
<p>Fantastic! You can now turn business goals into media objectives, plan reach and frequency, build a channel mix, set budgets, write briefs, run campaigns and learn from results. Next up: programmatic advertising, the technology behind most open-web ad buying.</p>
`,
  quiz: [
    {
      q: "What should every number in a media plan be traceable to?",
      options: ["A guess", "An objective, assumption or past result", "The CEO's preference", "A competitor's plan"],
      answer: 1,
      explain: "Traceable numbers make the plan defensible and easy to update.",
    },
    {
      q: "What does a flighting calendar show?",
      options: [
        "Flight times for the team",
        "When each channel runs and at what weight, week by week",
        "The creative concepts",
        "The list of competitors",
      ],
      answer: 1,
      explain: "It visualises timing and intensity per channel.",
    },
    {
      q: "Why include an incrementality test in the measurement plan?",
      options: [
        "To spend more money",
        "To learn what the campaign truly caused, beyond platform-reported numbers",
        "Because platforms require it",
        "To avoid reporting",
      ],
      answer: 1,
      explain: "Incrementality tests check real impact.",
    },
    {
      q: "Why explain which channels you left out?",
      options: [
        "It is not necessary",
        "It shows strategic thinking and answers the client's likely questions",
        "To make the plan longer",
        "Because every channel must be used",
      ],
      answer: 1,
      explain: "Good planners justify both choices and omissions.",
    },
  ],
};
