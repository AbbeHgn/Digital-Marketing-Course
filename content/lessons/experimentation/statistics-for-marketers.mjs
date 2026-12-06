export default {
  title: "Statistics for marketers: significance, power and sample size",
  description:
    "The statistics behind A/B testing explained in plain English: conversion rates as estimates, p-values, confidence intervals, statistical power, minimum detectable effect and how to calculate sample size and test duration.",
  minutes: 17,
  body: /* html */ `
<p class="lead">You do not need to be a mathematician to run good experiments, but you do need to understand five ideas. Without them, you will celebrate wins that are not real and abandon ideas that actually worked. With them, you will be the person in the room who knows whether a result can be trusted.</p>

<h2>Idea 1: every conversion rate is an estimate</h2>
<p>If 30 out of 1,000 visitors buy, the conversion rate is 3.0%. But if you could replay the same week with different visitors, you might get 2.6% or 3.4% just by chance. The smaller the sample, the more results jump around. That randomness is called <strong>noise</strong>, and statistics is the tool for separating real differences (signal) from noise.</p>
<p>Try flipping a coin 10 times: getting 7 heads is common and proves nothing. Flip it 10,000 times and getting 7,000 heads would be very strong evidence the coin is unfair. Tests work the same way.</p>

<h2>Idea 2: statistical significance and the p-value</h2>
<p>An A/B test starts with a sceptical assumption called the <strong>null hypothesis</strong>: "there is no real difference between A and B". The <strong>p-value</strong> answers one question:</p>
<p class="big-quote">If there really were no difference, how surprising would a result at least this big be?</p>
<p>A p-value of 0.03 means: if A and B were truly identical, you would see a difference this large only about 3% of the time. By convention, results with p below 0.05 are called <strong>statistically significant</strong> at 95% confidence.</p>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>A p-value is <strong>not</strong> "the chance that B is better". And 95% confidence still means that roughly 1 in 20 tests of ideas that do nothing will look like a winner by pure chance. Run 20 useless tests and expect about one false win.</p>
</div>

<h2>Idea 3: confidence intervals tell you the size</h2>
<p>"Significant" only says the difference is probably not zero. The <strong>confidence interval</strong> tells you how big it plausibly is. "Lift +8%, 95% interval +1% to +15%" means the true effect is probably somewhere in that range. Always report the interval, because a lift of +1% and a lift of +15% lead to very different business cases.</p>

<h2>Idea 4: statistical power</h2>
<p><strong>Power</strong> is the chance that your test detects a real effect when there is one. The standard is 80%. A test with low power will often say "no significant difference" even when the change really works. Power depends on:</p>
<ul>
  <li><strong>Sample size:</strong> more visitors, more power.</li>
  <li><strong>Effect size:</strong> big effects are easier to detect than small ones.</li>
  <li><strong>Baseline conversion rate:</strong> rare events (0.5% conversion) need much bigger samples than common ones (20% add-to-cart rate).</li>
</ul>

<h2>Idea 5: minimum detectable effect (MDE)</h2>
<p>Before a test, you choose the <strong>smallest lift worth detecting</strong>. This is a business decision: what is the smallest improvement that would justify building and maintaining the change? Then you calculate how many visitors you need to detect it with 80% power. Smaller MDEs need dramatically more traffic: halving the MDE roughly <strong>quadruples</strong> the sample size.</p>
<div data-widget="sample-size"></div>
<p>Play with the calculator. With a 3% conversion rate and a 10% relative MDE, you need roughly 53,000 visitors per version. Many small sites simply do not have the traffic to detect small improvements on purchases. That is not a failure: it tells you to test <em>bolder</em> changes, or to measure a step with more conversions, such as add-to-cart.</p>

<h2>Putting it together: reading a result</h2>
<div class="table-wrap">
<table>
  <thead><tr><th></th><th>Visitors</th><th>Orders</th><th>Conv. rate</th></tr></thead>
  <tbody>
    <tr><td>A (control)</td><td>24,000</td><td>720</td><td>3.00%</td></tr>
    <tr><td>B (new checkout)</td><td>24,000</td><td>816</td><td>3.40%</td></tr>
  </tbody>
</table>
</div>
<p>Relative lift = (3.40 − 3.00) ÷ 3.00 = <strong>+13.3%</strong>. Using the A/B calculator from Module 6, the p-value is roughly 0.01, so it is significant at 95%. The confidence interval for the lift runs roughly from +3% to +24%. A good summary: "B very likely improves conversion. The best estimate is +13%, but the true effect could be as small as about +3%. Even at +3% it pays for itself, so we ship B."</p>
<div data-widget="ab-test"></div>

<h2>Frequentist vs Bayesian, in one paragraph</h2>
<p>Everything above is the classic <strong>frequentist</strong> approach. Many testing tools (for example VWO and others) report <strong>Bayesian</strong> results instead, such as "94% chance to beat control" and "expected loss". Bayesian outputs are often easier to explain to managers. Both approaches are valid when used properly. Both are ruined by the same mistakes: stopping early, testing too many things at once, and tiny samples. Learn what your tool reports and stick to one decision rule.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A small webshop has 600 visitors a day and a 1.5% purchase rate. The owner wants to test a new product page headline and expects "maybe a 5% improvement". How do you respond?</p>
  <details><summary>Show an expert answer</summary>
  <p>Detecting a 5% relative lift on a 1.5% purchase rate needs several hundred thousand visitors per version, which would take years at 600 visitors a day. The test cannot give an answer. Options: test much bolder changes (a new offer, free shipping threshold, a redesigned product page) where a 20 to 30% lift is plausible; use a higher-frequency metric like add-to-cart rate; or skip testing for low-risk improvements based on research and best practice, and monitor results before and after. Save formal A/B tests for high-risk, high-impact decisions.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Conversion rates are noisy estimates. Bigger samples mean less noise.</li>
  <li>A p-value below 0.05 means the result would be surprising if there were no real difference. It is not the chance B is better.</li>
  <li>Confidence intervals show how big the effect plausibly is. Always report them.</li>
  <li>Power (usually 80%) is the chance to detect a real effect. Underpowered tests miss real wins.</li>
  <li>Choose a minimum detectable effect before testing and calculate the sample size and duration.</li>
</ul>
`,
  quiz: [
    {
      q: "What does a p-value of 0.02 mean?",
      options: [
        "There is a 98% chance B is better",
        "If there were no real difference, a result at least this large would happen only about 2% of the time",
        "The test is 2% complete",
        "B is 2% better than A",
      ],
      answer: 1,
      explain: "The p-value measures how surprising the data would be if the null hypothesis were true.",
    },
    {
      q: "You halve the minimum detectable effect from 20% to 10%. What happens to the required sample size?",
      options: ["It halves", "It stays the same", "It roughly doubles", "It roughly quadruples"],
      answer: 3,
      explain: "Sample size scales with 1 ÷ effect². Half the effect means about four times the sample.",
    },
    {
      q: "What is statistical power?",
      options: [
        "The number of visitors in a test",
        "The chance that a test detects a real effect when one exists",
        "The p-value",
        "The speed of the testing tool",
      ],
      answer: 1,
      explain: "80% power is the usual standard. Low power leads to missed wins.",
    },
    {
      q: "A test result says 'lift +6%, 95% confidence interval −2% to +14%'. What is the right reading?",
      options: [
        "B is definitely 6% better",
        "The result is not significant: the true effect could be negative, zero or positive",
        "B is worse",
        "The test is broken",
      ],
      answer: 1,
      explain: "The interval includes zero, so the test cannot rule out no effect.",
    },
    {
      q: "Your site cannot get enough traffic to detect a 5% lift on purchases. What is a good approach?",
      options: [
        "Run the test anyway and stop when it looks good",
        "Test bolder changes, use a higher-frequency metric, or make low-risk changes without a formal test",
        "Lower the confidence level to 50%",
        "Only test button colours",
      ],
      answer: 1,
      explain: "Match the test to your traffic. Bigger expected effects need fewer visitors.",
    },
    {
      q: "You run 20 tests of changes that truly do nothing, at 95% confidence. How many 'winners' should you expect by chance?",
      options: ["0", "About 1", "About 10", "20"],
      answer: 1,
      explain: "A 5% false positive rate means about 1 in 20 null tests looks significant.",
    },
  ],
};
