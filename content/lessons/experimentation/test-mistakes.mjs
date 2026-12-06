export default {
  title: "The test mistakes that create fake winners",
  description:
    "The most common A/B testing errors and how experts avoid them: peeking and stopping early, sample ratio mismatch, multiple comparisons, novelty effects, seasonality, the winner's curse and Twyman's law.",
  minutes: 15,
  body: /* html */ `
<p class="lead">Most companies that run A/B tests "win" far more often than they really do. Industry experience at large experimentation programmes (Microsoft, Booking.com, Airbnb and others) is that only a minority of ideas actually improve the metric they target. If your team wins most of its tests, something is probably wrong. These are the mistakes that create fake winners.</p>

<h2>1. Peeking and stopping early</h2>
<p>You check the test every day and stop the moment it shows "95% significant". This feels efficient, but it is the most common way to fool yourself. Early in a test, results swing wildly. If you check many times and stop at the first significant moment, your real false-positive rate can rise from 5% to 20% or more.</p>
<p><strong>Fix:</strong> calculate the sample size and duration in advance and stick to it. If you need to monitor, use a tool with <strong>sequential testing</strong> (statistical methods designed for checking repeatedly), and stop early only for clear harm, such as a broken checkout.</p>

<h2>2. Not running full weeks</h2>
<p>People behave differently on Monday morning than on Saturday evening. A test that runs from Tuesday to Thursday may only tell you about weekday shoppers. <strong>Fix:</strong> run whole weeks, usually at least two, and avoid tests that straddle unusual events like Black Friday unless that is what you are testing.</p>

<h2>3. Sample ratio mismatch (SRM)</h2>
<p>You split traffic 50/50, but the results show 52,000 visitors in A and 47,000 in B. That gap is too big to be chance, so something in the setup is broken: a redirect that loses visitors, a bug in one version, bots filtered differently, or tracking that fires only in one version. Any result from a test with SRM is unreliable.</p>
<p><strong>Fix:</strong> check the split before reading results. Many tools flag SRM automatically. A chi-square test on the visitor counts is the standard check.</p>

<h2>4. Too many metrics and variants</h2>
<p>You test five versions and track twenty metrics. With 100 comparisons, several will look significant by chance alone. This is the <strong>multiple comparisons problem</strong>.</p>
<p><strong>Fix:</strong> choose <strong>one primary metric</strong> before the test (the one that decides), a few <strong>guardrail metrics</strong> (things that must not get worse, such as refund rate or page speed), and treat everything else as exploratory. With many variants, use stricter thresholds (tools often apply corrections like Bonferroni or control the false discovery rate).</p>

<h2>5. Novelty and primacy effects</h2>
<p>A flashy new design can win in week one because returning visitors notice something new, then fade. Or the opposite: regular users dislike a change at first, then adapt. <strong>Fix:</strong> run long enough, and compare new versus returning visitors.</p>

<h2>6. The winner's curse</h2>
<p>Among many tests, the ones that "win" tend to be those where random noise happened to push the result up. So the measured lift of a winner is usually <strong>larger than the true lift</strong>. If a test showed +12%, expect less after launch.</p>
<p><strong>Fix:</strong> plan with the lower end of the confidence interval, and use <strong>holdback groups</strong>: keep a small share of users (for example 5%) on the old version for a few months after launch to measure the real long-term effect.</p>

<h2>7. Twyman's law</h2>
<p>"Any figure that looks interesting or different is usually wrong." A +60% lift from changing a button colour is far more likely to be a tracking bug than a miracle. <strong>Fix:</strong> the more surprising a result, the harder you check it: tracking, SRM, segments, bots, and whether the change was even shown correctly.</p>

<h2>8. Testing the wrong metric</h2>
<p>A test increases clicks on "Add to cart" by 20%, but purchases do not change. Or a popup increases email signups but lowers sales. <strong>Fix:</strong> make the primary metric as close to business value as your traffic allows, and always watch revenue or purchases as a guardrail.</p>

<h2>9. Flicker and broken variants</h2>
<p>Client-side testing tools change the page after it loads, so visitors briefly see the original version (flicker). That can hurt the variant, or slow the page for everyone. And variants are sometimes broken on certain browsers or devices. <strong>Fix:</strong> QA every variant on major devices and browsers before launch, use anti-flicker settings carefully, and prefer server-side testing for important experiments.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Write a short test plan before every experiment: hypothesis, primary metric, guardrails, audience, sample size, duration and decision rule. Most of the mistakes above become impossible when these are agreed in advance.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>On day 4 of a planned 3-week test, the marketing director sees "B wins with 97% confidence, +22% conversions" and wants to stop the test and roll out B. Visitor counts are A: 8,950 and B: 8,020 with a planned 50/50 split. What do you say?</p>
  <details><summary>Show an expert answer</summary>
  <p>Two red flags. First, stopping on day 4 is peeking: early results swing a lot and the planned sample has not been reached. Second, the split is 52.7/47.3 when it should be 50/50, which with nearly 17,000 visitors is a clear sample ratio mismatch: something in the setup is losing or misclassifying visitors in B, so the result cannot be trusted at all. Pause the decision, investigate the SRM (redirects, bugs, tracking, bot filtering), fix it, restart the test and run it for the planned full weeks. A +22% lift is also large enough to trigger Twyman's law: verify before celebrating.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Do not peek and stop early. Pre-plan sample size and duration, or use sequential methods.</li>
  <li>Run full weeks. Check for sample ratio mismatch before reading results.</li>
  <li>One primary metric, a few guardrails. Be strict with many variants.</li>
  <li>Expect winners to shrink after launch. Use holdbacks to measure real impact.</li>
  <li>Surprising results are usually errors: check twice.</li>
</ul>
`,
  quiz: [
    {
      q: "Why is stopping a test as soon as it reaches 95% significance a problem?",
      options: [
        "Tools charge more",
        "Repeated checking with early stopping greatly increases the chance of a false winner",
        "It makes the test too long",
        "It is not a problem",
      ],
      answer: 1,
      explain: "Results swing early. Stopping at the first significant moment inflates false positives.",
    },
    {
      q: "A 50/50 test shows 30,000 visitors in A and 26,500 in B. What should you suspect?",
      options: ["B is better", "Sample ratio mismatch: something in the setup is broken", "Seasonality", "Nothing"],
      answer: 1,
      explain: "A split that far from 50/50 with this many visitors is not chance. Investigate before trusting results.",
    },
    {
      q: "What is a guardrail metric?",
      options: [
        "The metric that decides the winner",
        "A metric that must not get worse, such as revenue, refunds or page speed",
        "A vanity metric",
        "The number of variants",
      ],
      answer: 1,
      explain: "Guardrails protect against wins that damage something important.",
    },
    {
      q: "Why are measured lifts of winning tests usually larger than the true effect?",
      options: [
        "Tools exaggerate on purpose",
        "The winner's curse: winners are often the tests where noise happened to push results up",
        "Visitors behave better during tests",
        "Because of VAT",
      ],
      answer: 1,
      explain: "Selecting winners selects for lucky noise too. Expect some shrinkage after launch.",
    },
    {
      q: "A small copy change shows a +70% lift. What does Twyman's law suggest?",
      options: [
        "Roll it out immediately",
        "Such a surprising result is most likely an error, so check tracking, setup and segments first",
        "Run the same change everywhere",
        "Stop testing",
      ],
      answer: 1,
      explain: "Interesting-looking numbers are usually wrong. Verify before acting.",
    },
    {
      q: "What is a holdback group used for?",
      options: [
        "Testing a new design before launch",
        "Keeping a small share of users on the old version after launch to measure the real long-term effect",
        "Blocking bots",
        "Saving budget",
      ],
      answer: 1,
      explain: "Holdbacks show whether a win lasts and how big it really is.",
    },
  ],
};
