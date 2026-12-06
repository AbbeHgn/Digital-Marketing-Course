export default {
  title: "Incrementality testing: proving your ads actually work",
  description:
    "How to run incrementality tests: holdout groups, geo experiments, conversion lift studies, iROAS and incremental CPA. Plain-English design rules and common mistakes.",
  minutes: 16,
  body: /* html */ `
<p class="lead">Attribution tells you who was on the path. An incrementality test tells you what would have happened without the ads. It is the closest thing marketing has to proof, and knowing how to design and read one puts you in the top tier of marketers.</p>

<h2>The idea: a fair comparison</h2>
<p>Medicine tests a new drug by giving it to one group and a placebo to a similar group, then comparing results. Marketing does the same:</p>
<ul>
  <li><strong>Test group</strong> (treatment): sees the ads.</li>
  <li><strong>Control group</strong> (holdout): does not see them, but is otherwise as similar as possible.</li>
</ul>
<p>Because the two groups are alike, any difference in sales is caused by the ads. That difference is the <strong>lift</strong>.</p>

<h2>The key numbers</h2>
<ul>
  <li><strong>Lift</strong> = (test conversions − control conversions) ÷ control conversions. If the test group bought 1,300 times and the control group (scaled to the same size) 1,000 times, lift is 30%.</li>
  <li><strong>Incremental conversions</strong> = test − control = 300.</li>
  <li><strong>Incremental CPA</strong> (iCPA) = spend ÷ incremental conversions.</li>
  <li><strong>iROAS</strong> (incremental return on ad spend) = incremental revenue ÷ spend.</li>
  <li><strong>Incrementality factor</strong> = incremental conversions ÷ conversions the platform reported. Many teams use this to "correct" platform numbers between tests.</li>
</ul>
<div data-widget="lift-test"></div>
<p>In the default example, the platform reported 700 conversions, but only 300 were incremental. The platform ROAS looks like 3.7, the true incremental ROAS is 1.6. That gap is common, and it is exactly what tests are designed to reveal.</p>

<h2>Three ways to build a control group</h2>

<h3>1. User-level holdouts (conversion lift studies)</h3>
<p>The platform randomly splits its users: some are eligible to see your ads, a holdout group is not. Meta's <strong>Conversion Lift</strong> and Google's <strong>conversion lift</strong> and <strong>incrementality experiments</strong> work this way. They are fairly easy to set up through your account team or in the platform. In late 2025 Google lowered the minimum spend for its incrementality experiments to about 5,000 USD.</p>
<p><strong>Weakness:</strong> the platform runs and grades the test. It is still a real experiment, but it can only test that platform's own ads.</p>

<h3>2. Geo experiments (matched markets)</h3>
<p>You split a country into regions. Ads run (or are increased) in test regions and are switched off (or kept steady) in control regions. Then you compare total sales from <em>your own</em> data, like shop orders or CRM revenue, between the regions. Open-source tools such as Meta's <strong>GeoLift</strong> and Google's geo-experiment methods help choose matched regions and calculate results.</p>
<p><strong>Strength:</strong> uses your real sales, works for any channel including TV, radio and outdoor, and nobody needs to track individuals. <strong>Weakness:</strong> needs enough regions and sales to see a signal, and can be disturbed by regional events (a local festival, a store opening).</p>

<h3>3. On/off or "go dark" tests</h3>
<p>Switch a channel off everywhere for a few weeks and watch total sales. This is the simplest test but also the weakest, because there is no control group: seasonality, news and promotions all mix into the result. Use it only when nothing better is possible, and compare against the same weeks last year and a forecast.</p>

<h2>Designing a test that gives an answer</h2>
<p>Most failed tests fail at the design stage. Plan these points before you start:</p>
<ol>
  <li><strong>One clear question.</strong> "Does our Meta prospecting create incremental sales at an iROAS above 1.5?" is testable. "Is social good?" is not.</li>
  <li><strong>The decision you will make.</strong> Write down in advance what you will do if the result is high, low or unclear. This stops people from explaining away results they dislike.</li>
  <li><strong>Enough power.</strong> Small effects need big tests. A test that can only detect a 50% lift will miss a real 10% lift and wrongly conclude "no effect". Use the test tool's power or feasibility calculation.</li>
  <li><strong>Long enough.</strong> Usually at least 2 to 4 weeks, covering full weeks, plus extra time afterwards for delayed purchases (a "cooldown").</li>
  <li><strong>Clean conditions.</strong> No big promotions, price changes or website launches during the test that affect one group more than the other.</li>
  <li><strong>Pre-registration.</strong> Write the plan, metric and duration in a shared document before launch.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>A result of "no significant lift" does <em>not</em> prove the channel has no effect. It may mean the test was too small to detect it. Always report the <strong>range</strong> of plausible results (the confidence interval), not just a single number.</p>
</div>

<h2>What experts typically test first</h2>
<ul>
  <li><strong>Brand search:</strong> how much would we lose by pausing or reducing it? (Often less than expected, but it depends on how aggressively competitors bid on your name.)</li>
  <li><strong>Retargeting:</strong> frequently shows much lower incrementality than its attributed ROAS suggests.</li>
  <li><strong>Upper-funnel video and social:</strong> often undervalued by last-click reports. Tests frequently show they create more value than attribution credits them with.</li>
  <li><strong>The biggest budget line:</strong> the larger the spend, the more money a wrong assumption costs.</li>
</ul>

<h2>Turning results into decisions</h2>
<p>Suppose your test shows Meta prospecting has an iROAS of 2.2 and your break-even ROAS (from your margin) is 2.0. The channel is profitable but only just. Options: keep it at the current level, improve creative and retest, or reduce spend to the level where returns are higher (lesson 5 shows why smaller budgets often have better returns).</p>
<p>Use the incrementality factor to adjust day-to-day reporting. If tests show only 45% of Meta's reported conversions are incremental, a reported ROAS of 4.0 corresponds to roughly 1.8 incremental. Re-test every 6 to 12 months or after big changes, because the factor drifts.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>You ran a 3-week geo test on YouTube with 4 test regions and 4 control regions. Result: lift of +4%, but the confidence interval runs from −3% to +11%. Your manager says "so YouTube does nothing, cut it." How do you respond?</p>
  <details><summary>Show an expert answer</summary>
  <p>The test is inconclusive, not negative. The true effect could be anywhere from slightly negative to +11%, and the best estimate is positive. The test was likely underpowered: too few regions, too short, or too small a budget change for the effect size. Propose a follow-up with more regions or a bigger spend difference, run for longer with a cooldown period, and agree in advance what minimum lift would justify the spend. Until then, keep YouTube at a modest, steady level rather than making a big decision on an unclear result.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Incrementality tests compare a group that sees ads with a similar group that does not.</li>
  <li>Key outputs: lift, incremental conversions, iCPA and iROAS.</li>
  <li>Options: platform lift studies, geo experiments and on/off tests, from most to least rigorous in typical use.</li>
  <li>Design matters most: one question, a pre-agreed decision, enough power, full weeks, clean conditions.</li>
  <li>"Not significant" usually means "not enough data", not "no effect".</li>
</ul>
`,
  quiz: [
    {
      q: "In a test, the group that saw ads converted 2,400 times and the control group (same size) 2,000 times. What is the lift?",
      options: ["4%", "20%", "40%", "120%"],
      answer: 1,
      explain: "(2,400 − 2,000) ÷ 2,000 = 0.20 = 20%.",
    },
    {
      q: "You spent 100,000 kr. The test showed 250 incremental sales with an average order value of 600 kr. What is the iROAS?",
      options: ["0.6", "1.5", "2.5", "6.0"],
      answer: 1,
      explain: "Incremental revenue 250 × 600 = 150,000 kr. 150,000 ÷ 100,000 = 1.5.",
    },
    {
      q: "What is the main strength of a geo experiment?",
      options: [
        "It needs no planning",
        "It measures real sales from your own data, works for any channel and does not require tracking individuals",
        "It always finishes in one day",
        "It is run and graded by the ad platform",
      ],
      answer: 1,
      explain: "Geo tests compare regions using your own sales data, so they work even for offline channels.",
    },
    {
      q: "A test finds 'no statistically significant lift'. What is the correct interpretation?",
      options: [
        "The channel definitely has zero effect",
        "The test could not detect an effect. It may have been too small or short, so look at the confidence interval",
        "The channel is harmful",
        "The test proves the platform's numbers are right",
      ],
      answer: 1,
      explain: "Absence of evidence is not evidence of absence. Underpowered tests often miss real effects.",
    },
    {
      q: "Which channel is most often found to be far less incremental than its attributed ROAS suggests?",
      options: ["Upper-funnel video", "Retargeting", "Podcast sponsorships", "Out-of-home billboards"],
      answer: 1,
      explain: "Retargeting reaches people already close to buying, so it collects credit for many sales that would have happened anyway.",
    },
    {
      q: "Why should you write down what decision you will make before a test starts?",
      options: [
        "It is legally required",
        "It prevents people from reinterpreting or ignoring results they do not like",
        "It makes the test cheaper",
        "Platforms require it",
      ],
      answer: 1,
      explain: "Pre-registration protects the test from bias after the fact.",
    },
  ],
};
