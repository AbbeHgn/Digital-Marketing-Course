export default {
  title: "Building an experimentation programme",
  description:
    "How companies build a culture of experimentation: test velocity, documentation and learning libraries, roles, tools (client-side vs server-side, feature flags, warehouse-native), CUPED variance reduction and getting leadership buy-in.",
  minutes: 14,
  body: /* html */ `
<p class="lead">One good test is a project. A steady flow of good tests, shared learnings and decisions based on evidence is a programme, and it is a lasting competitive advantage. Companies like Booking.com, Amazon and Spotify are famous for running experiments constantly. This lesson shows how to build that capability, even in a small team.</p>

<h2>The experimentation loop</h2>
<ol>
  <li><strong>Research</strong> to find problems and opportunities (lesson 3).</li>
  <li><strong>Hypothesis</strong> with evidence, primary metric and guardrails.</li>
  <li><strong>Prioritise</strong> with a consistent framework (lesson 4).</li>
  <li><strong>Design and QA</strong> the variants, calculate sample size.</li>
  <li><strong>Run</strong> for the planned duration without peeking.</li>
  <li><strong>Analyse</strong> with the pre-agreed rules, including segments and guardrails.</li>
  <li><strong>Decide and document:</strong> ship, iterate or drop, and record what was learned.</li>
  <li><strong>Share</strong> learnings so they inform ads, email, product and the next tests.</li>
</ol>

<h2>Measure the programme, not just tests</h2>
<ul>
  <li><strong>Velocity:</strong> tests launched per month (limited by traffic and team capacity).</li>
  <li><strong>Win rate:</strong> share of tests with a significant positive result. Expect a minority. A very high win rate usually means weak statistics or timid tests.</li>
  <li><strong>Impact:</strong> estimated cumulative value of shipped winners (discounted for the winner's curse) and validated by holdbacks.</li>
  <li><strong>Learning quality:</strong> are tests answering important questions?</li>
</ul>

<h2>Documentation: the learning library</h2>
<p>Every test gets a one-page record: hypothesis, evidence, screenshots of variants, dates, audience, sample sizes, results with confidence intervals, decision and what was learned. Store them in a searchable place (Notion, Confluence, a spreadsheet or a dedicated tool). This prevents the same failed idea being tested again in two years, and helps new team members learn fast.</p>

<h2>Tools and approaches</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Approach</th><th>How it works</th><th>Good for</th></tr></thead>
  <tbody>
    <tr><td><strong>Client-side testing</strong> (e.g. VWO, AB Tasty, Optimizely Web, Convert)</td><td>A script changes the page in the browser</td><td>Marketing teams testing content and layout without developers. Watch for flicker and speed impact.</td></tr>
    <tr><td><strong>Server-side and feature flags</strong> (e.g. Optimizely Feature Experimentation, LaunchDarkly, Statsig, GrowthBook)</td><td>The server decides which version to deliver</td><td>Product features, pricing, checkout, apps. No flicker, more developer work.</td></tr>
    <tr><td><strong>Warehouse-native analysis</strong></td><td>Assignments and outcomes analysed in your data warehouse (e.g. BigQuery)</td><td>Using real business metrics like profit and retention as test outcomes</td></tr>
  </tbody>
</table>
</div>
<p>Note: Google Optimize, once the most popular free testing tool, was shut down in September 2023. Many alternatives now integrate with GA4.</p>

<h2>Advanced technique: variance reduction</h2>
<p>Big experimentation teams use methods like <strong>CUPED</strong> (Controlled-experiment Using Pre-Experiment Data, developed at Microsoft). The idea: some of the difference between users is predictable from their behaviour before the test (heavy buyers keep buying). Adjusting for that pre-test behaviour removes noise, so tests reach significance with fewer users or in less time. You do not need to calculate it yourself, but knowing it exists, and that many modern tools offer it, is a sign of expertise.</p>

<h2>Experimentation beyond the website</h2>
<ul>
  <li><strong>Ads:</strong> Google Ads experiments and Meta A/B tests for bidding, creative and audiences (Module 13).</li>
  <li><strong>Email:</strong> subject lines, send times and flows, with holdout groups for automations.</li>
  <li><strong>Incrementality tests</strong> for channels (Module 12) are experiments too.</li>
  <li><strong>Offline:</strong> store layouts, direct mail, pricing in different regions.</li>
</ul>

<h2>Getting leadership buy-in</h2>
<ul>
  <li>Start with a few high-impact tests on important pages, and report results in money terms.</li>
  <li>Celebrate learning, not only wins. A test that stops a bad launch saves money too.</li>
  <li>Agree decision rules in advance so results are not overruled by opinion. A useful phrase: "Let's test it" ends many debates.</li>
  <li>Share a short monthly summary: tests run, results, decisions, estimated impact, next tests.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The goal of experimentation is better decisions, not more winning tests. A programme succeeds when the company routinely asks "how will we know if this works?" before it launches anything.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A company has run 40 A/B tests in a year and reports a 75% win rate with a combined "+180% conversion uplift", but overall conversion rate has barely changed. What is likely wrong?</p>
  <details><summary>Show an expert answer</summary>
  <p>Several things. A 75% win rate is suspiciously high, suggesting peeking, stopping early, many metrics or underpowered tests producing false positives. Adding up lifts is wrong: tests overlap, effects shrink after launch (winner's curse), and many wins were probably noise. Fix: pre-registered test plans, fixed durations or sequential statistics, one primary metric, SRM checks, and holdback groups to measure the real combined impact. Report a conservative estimate and validate it against overall business metrics.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Run a repeatable loop: research, hypothesis, prioritise, design, run, analyse, decide, share.</li>
  <li>Track velocity, win rate, validated impact and learning quality.</li>
  <li>Document every test in a learning library.</li>
  <li>Choose client-side, server-side or warehouse-native tools to fit the test. Know that CUPED-style methods speed up tests.</li>
  <li>Build buy-in with money-based reporting and agreed decision rules.</li>
</ul>
`,
  quiz: [
    {
      q: "A team reports an 80% test win rate. What is the most likely explanation?",
      options: [
        "They are exceptionally good",
        "Statistical problems such as peeking, many metrics or underpowered tests are creating false winners",
        "Their tool is better",
        "Their customers are unusual",
      ],
      answer: 1,
      explain: "Real win rates are usually a minority of tests. Very high rates suggest weak methods.",
    },
    {
      q: "What is the main benefit of server-side testing compared with client-side testing?",
      options: [
        "No developers are ever needed",
        "No flicker and the ability to test deeper features like pricing and checkout logic",
        "It is always free",
        "It only works on mobile",
      ],
      answer: 1,
      explain: "The server delivers the variant directly, which suits product and checkout tests.",
    },
    {
      q: "What does CUPED do?",
      options: [
        "Translates tests into other languages",
        "Uses pre-experiment data to reduce noise, so tests need fewer users or less time",
        "Blocks bots",
        "Chooses the winning variant automatically",
      ],
      answer: 1,
      explain: "Adjusting for predictable pre-test behaviour reduces variance.",
    },
    {
      q: "Why keep a learning library of all tests?",
      options: [
        "It is legally required",
        "To avoid repeating failed ideas, share insights across teams and onboard new people quickly",
        "To raise the win rate",
        "To replace analytics",
      ],
      answer: 1,
      explain: "Documented learnings compound over time.",
    },
    {
      q: "Why is adding up the lifts of all winning tests misleading?",
      options: [
        "Lifts should be multiplied by ten",
        "Tests overlap, winners shrink after launch and some wins are noise, so the real combined effect is smaller",
        "Lifts are always negative",
        "Tools hide the real lifts",
      ],
      answer: 1,
      explain: "Use holdbacks and business metrics to estimate the real cumulative impact.",
    },
  ],
};
