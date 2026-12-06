export default {
  title: "Project: plan a programmatic campaign",
  description:
    "Plan a programmatic campaign step by step: objectives, DSP and deal strategy, audience and contextual targeting, creative formats, brand safety and verification settings, budget, KPIs and optimisation plan.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">In this final module project you will plan a programmatic campaign as a programmatic specialist would: choose the buying strategy, set targeting and quality controls, plan creative formats and define how to measure and optimise. It is a strong portfolio piece for anyone interested in media agencies or ad tech.</p>

<h2>The brief</h2>
<p>Use this example or adapt a real brand:</p>
<div class="persona">
  <p class="persona-name">Brief: "Nordbank" savings app launch</p>
  <p>A new digital savings app launching in Sweden. Target: 25 to 45-year-olds who want to start saving. Budget: 400,000 kr over 6 weeks for programmatic (search and social are planned separately). Goals: reach 50% of the target audience at least 3 times, drive 8,000 app installs, and lift brand awareness. Financial services are regulated, so brand safety and accurate claims are critical.</p>
</div>

<h2>Step 1: Objectives and KPIs</h2>
<p>Write the goal ladder and choose KPIs for each objective: reach and frequency, completion rate and attention for video and CTV, CPI (cost per install) and install rate for performance, brand lift for awareness.</p>

<h2>Step 2: Channels and formats</h2>
<p>Decide which programmatic channels to use and why: CTV and online video for reach and storytelling, display and native for frequency and retargeting, audio for commute moments, DOOH in Stockholm, Gothenburg and Malmö city centres, and mobile in-app for installs.</p>

<h2>Step 3: DSP and deal strategy</h2>
<ul>
  <li>Choose a DSP (for example The Trade Desk or DV360) and explain why.</li>
  <li>Plan deal types: programmatic guaranteed or PMPs with Swedish streaming services and premium news sites, curated deals for quality reach, and open auction for efficient frequency with strict filters.</li>
  <li>Estimate CPMs per deal type to calculate reach.</li>
</ul>

<h2>Step 4: Targeting</h2>
<ul>
  <li><strong>Contextual:</strong> personal finance, career, home buying, lifestyle content.</li>
  <li><strong>First- and second-party:</strong> publisher data on logged-in readers, any consented first-party data from the bank's waiting list.</li>
  <li><strong>Geography and time:</strong> Sweden, with DOOH and boosts around paydays (the 25th).</li>
  <li><strong>Retargeting</strong> of website visitors who did not install, with frequency caps.</li>
  <li><strong>Exclusions:</strong> existing users, unsuitable content, under-18 audiences.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>For regulated categories like finance, gambling, alcohol and health, brand safety, age restrictions and legal review are not optional extras. Build them into the plan from the start and list who approves the creative.</p>
</div>

<h2>Step 5: Quality controls</h2>
<p>Specify: verification partner (pre-bid and post-bid), MFA filtering, authorised sellers only, inclusion list for open auction display, brand suitability categories, viewability target (for example 70%), frequency caps per channel and fraud monitoring for in-app and CTV.</p>

<h2>Step 6: Budget and forecast</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Channel / deal</th><th>Budget</th><th>Est. CPM</th><th>Impressions</th></tr></thead>
  <tbody>
    <tr><td>CTV (PG/PMP with streamers)</td><td>140,000 kr</td><td>300 kr</td><td>~467,000</td></tr>
    <tr><td>Online video (PMP + curated)</td><td>80,000 kr</td><td>110 kr</td><td>~727,000</td></tr>
    <tr><td>Display and native (curated + open, filtered)</td><td>60,000 kr</td><td>40 kr</td><td>1,500,000</td></tr>
    <tr><td>Mobile in-app (install-focused)</td><td>60,000 kr</td><td>50 kr</td><td>1,200,000</td></tr>
    <tr><td>Audio</td><td>30,000 kr</td><td>120 kr</td><td>250,000</td></tr>
    <tr><td>DOOH</td><td>30,000 kr</td><td>100 kr</td><td>300,000 (est. audience)</td></tr>
  </tbody>
</table>
</div>
<p>Then estimate reach and frequency, installs (impressions × CTR × install rate) and whether the goals are realistic. If not, say what you would change.</p>

<h2>Step 7: Creative plan</h2>
<p>List the formats and specs: 15 and 30-second CTV and video, 6-second bumpers, display sizes (300×250, 320×50, 728×90, 300×600), native ads, a 30-second audio spot and DOOH screens. Keep one consistent idea across all of them.</p>

<h2>Step 8: Measurement and optimisation</h2>
<p>Define the tracking (mobile measurement partner for installs, UTMs, ad server), the brand lift study, weekly optimisation actions (shift budget between deals, exclude weak placements, refresh creative, adjust bids) and the final report.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Add a short "risks and mitigations" table: fraud in CTV (verification, trusted deals), low install rates (test creative, optimise towards installs), over-frequency (caps), regulatory issues (legal sign-off). Planners who anticipate risks earn trust quickly.</p>
</div>

<h2>🛠️ Portfolio project: a programmatic campaign plan</h2>
<div class="project-box">
  <p><strong>Your task:</strong> plan a programmatic campaign for the Nordbank brief or a real brand.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>Goal ladder and KPIs per objective.</li>
    <li>Channel and format choices with reasons.</li>
    <li>DSP choice and deal strategy (PG, PMP, curated, open auction).</li>
    <li>Targeting and exclusions.</li>
    <li>Quality controls: verification, MFA, authorised sellers, suitability, viewability, frequency.</li>
    <li>Budget table, forecast and a reality check on the goals.</li>
    <li>Creative specs, measurement plan, optimisation routine and risks.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> a clear slide deck plus a spreadsheet with your forecast formulas. Use correct terminology throughout: it shows you can talk to ad tech teams from day one.</p>
</div>

<h2>Module complete</h2>
<p>Impressive work! You now understand how programmatic advertising works, the ad tech stack, deal types, data and targeting, quality control and the newest channels: CTV, audio and DOOH. One module left: turning all these skills into your first digital marketing job.</p>
`,
  quiz: [
    {
      q: "For a regulated category like finance, when should brand safety and legal review be planned?",
      options: ["After launch", "From the start of the plan", "Only if something goes wrong", "Never"],
      answer: 1,
      explain: "Regulated categories need safety and approvals built in from day one.",
    },
    {
      q: "A budget of 140,000 kr at a 300 kr CPM buys roughly how many impressions?",
      options: ["42,000", "466,667", "4.2 million", "140,000"],
      answer: 1,
      explain: "140,000 / 300 × 1,000 ≈ 466,667 impressions.",
    },
    {
      q: "Which quality control filters out low-value sites built mainly to show ads?",
      options: ["MFA filtering", "Frequency capping", "UTM tagging", "Dayparting"],
      answer: 0,
      explain: "MFA (made-for-advertising) filters avoid those sites.",
    },
    {
      q: "Why add a risks and mitigations table?",
      options: [
        "To scare the client",
        "To show you anticipate problems like fraud, low performance and regulation, with plans to handle them",
        "Because DSPs require it",
        "To lower the budget",
      ],
      answer: 1,
      explain: "Anticipating risks builds trust.",
    },
  ],
};
