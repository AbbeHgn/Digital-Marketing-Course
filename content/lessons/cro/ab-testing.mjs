export default {
  title: "A/B testing: hypotheses, sample size and avoiding false wins",
  description:
    "How A/B testing works for beginners: writing hypotheses, choosing a primary metric, sample size and statistical significance, how long to run a test, common mistakes and A/B testing tools in 2026.",
  minutes: 13,
  body: /* html */ `
<p class="lead">An A/B test is the scientific way to find out whether a change really improves results. Half your visitors see version A (the original), half see version B (the change), and you compare. It sounds simple, but many tests produce "wins" that are really just luck. This lesson shows how to do it properly.</p>

<h2>How an A/B test works</h2>
<ol>
  <li>Write a hypothesis based on research.</li>
  <li>Create version B with one meaningful change.</li>
  <li>The testing tool randomly splits visitors between A and B.</li>
  <li>Run the test until you have enough data.</li>
  <li>Compare the primary metric and decide.</li>
</ol>
<p>Variants: an <strong>A/B/n test</strong> compares several versions at once. A <strong>multivariate test</strong> changes several elements in combinations (needs a lot of traffic). A <strong>split URL test</strong> compares two different pages.</p>

<h2>Write a strong hypothesis</h2>
<p>Use this template:</p>
<div class="callout tip">
  <p class="callout-title">Template</p>
  <p><strong>Because</strong> we saw [research finding], <strong>we believe</strong> that [change] <strong>for</strong> [audience] <strong>will</strong> [improve metric]. <strong>We will know</strong> when [primary metric] changes over [time period].</p>
</div>
<p>Example: "Because 40% of exit-survey answers mention delivery time, we believe showing 'Delivered in 1 to 2 days' next to the buy button for all visitors will increase add-to-cart rate. We will know by comparing add-to-cart rate over three weeks."</p>

<h2>Choose one primary metric</h2>
<p>Decide <strong>before</strong> the test which single metric decides the winner, ideally close to revenue: purchases, revenue per visitor or leads. Also watch a few guardrail metrics (like average order value or refund rate) to make sure you did not win one number by hurting another.</p>

<h2>Statistical significance, simply</h2>
<p>If version B converts at 3.4% and A at 3.0%, is B really better? Or did B just get luckier visitors this week? <strong>Statistical significance</strong> estimates how likely it is that the difference is not just chance. The common standard is <strong>95% confidence</strong>: if there were really no difference, you would see a result this big less than 5% of the time.</p>

<div data-widget="ab-test"></div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Small websites cannot detect small improvements. To prove a 5% relative lift on a 3% conversion rate you need tens of thousands of visitors per version. With little traffic, test <strong>bold</strong> changes (a new offer, a new page layout) that could make a big difference, or focus on research and fixing obvious problems without formal tests.</p>
</div>

<h2>Sample size and test length</h2>
<ul>
  <li>Use a <strong>sample size calculator</strong> before starting (most testing tools and many free websites have one). Enter your current conversion rate and the smallest lift you care about; it tells you how many visitors you need.</li>
  <li>Run tests for <strong>whole weeks</strong> (at least one, usually two to four) so weekday and weekend behaviour are both included.</li>
  <li>Avoid running tests over unusual periods like Black Friday unless that is what you are testing.</li>
</ul>

<h2>Common mistakes that create false wins</h2>
<ul>
  <li><strong>Peeking and stopping early:</strong> checking every day and stopping the moment B looks significant. Early results swing wildly. Decide the sample size in advance and stick to it.</li>
  <li><strong>Too many metrics:</strong> if you check 20 metrics, one will look "significant" by chance.</li>
  <li><strong>Too many changes at once</strong> without knowing which caused the effect (fine for bold redesigns, but know the trade-off).</li>
  <li><strong>Broken variants:</strong> always QA version B on several devices before launch.</li>
  <li><strong>Sample ratio mismatch:</strong> if a 50/50 test shows 5,000 vs 4,200 visitors, something is wrong with the setup.</li>
  <li><strong>Ignoring segments only after the fact:</strong> digging until you find "B won on iPads in Malmö" is not a real result.</li>
</ul>

<h2>A/B testing tools in 2026</h2>
<p>Google Optimize, once the free default, was shut down in 2023. Popular tools now include VWO, Optimizely, AB Tasty, Convert, Kameleoon and free or low-cost options like PostHog and GrowthBook. Many platforms also have built-in testing: email tools test subject lines, Shopify apps test themes and prices, and Google Ads and Meta offer experiments for ads and landing pages.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Most A/B tests do not produce a winner, and that is normal. Industry experience suggests only a minority of tests beat the original. A "losing" test still teaches you something about your customers, so document every result.</p>
</div>

<h2>Prioritising test ideas</h2>
<p>Use a simple scoring model like <strong>ICE</strong> (Impact, Confidence, Ease, each scored 1 to 10) or <strong>PIE</strong> (Potential, Importance, Ease). Average the scores and start with the highest. It stops the loudest person in the meeting from deciding what gets tested.</p>

<h2>Summary</h2>
<ul>
  <li>A/B tests compare versions with randomly split traffic to see what really works.</li>
  <li>Write a research-based hypothesis and pick one primary metric in advance.</li>
  <li>Aim for 95% confidence, calculate sample size first and run whole weeks.</li>
  <li>Do not peek and stop early. Low-traffic sites should test bold changes.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the purpose of an A/B test?",
      options: [
        "To make a website look different every day",
        "To find out whether a change really improves a metric, by comparing randomly split versions",
        "To test the server speed",
        "To check spelling",
      ],
      answer: 1,
      explain: "Random splits let you compare versions fairly.",
    },
    {
      q: "Why should you not stop a test the first day B looks significant?",
      options: [
        "Because tools charge per day",
        "Early results swing a lot, so stopping early creates false wins",
        "Because Google forbids it",
        "Because B always loses later",
      ],
      answer: 1,
      explain: "Decide sample size in advance and do not peek-and-stop.",
    },
    {
      q: "A small site with 2,000 visitors a month wants to test. What is the best approach?",
      options: [
        "Test tiny changes like button shades",
        "Test bold changes that could have a big effect, or fix obvious problems",
        "Run 20 tests at once",
        "Never change anything",
      ],
      answer: 1,
      explain: "Small traffic can only detect big differences.",
    },
    {
      q: "Why run tests for whole weeks?",
      options: [
        "Tools only work on Mondays",
        "To include both weekday and weekend behaviour",
        "To spend more money",
        "Because results are always better on Fridays",
      ],
      answer: 1,
      explain: "Behaviour differs by day, so full weeks give a fairer picture.",
    },
    {
      q: "Version A: 3,000 visitors, 90 sales. Version B: 3,000 visitors, 96 sales. What should you conclude?",
      options: [
        "B is clearly better",
        "The difference is small and likely not significant; you need more data",
        "A is clearly better",
        "The test is broken",
      ],
      answer: 1,
      explain: "3.0% vs 3.2% on this sample is well within chance. Try it in the calculator above.",
    },
  ],
};
