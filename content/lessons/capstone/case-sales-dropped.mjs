export default {
  title: "Case study: sales dropped 30%. Find out why",
  description:
    "Expert case study: diagnose a sudden 30% sales drop at an online retailer using data from analytics, ad platforms, Search Console and the business, step by step, then recommend actions.",
  minutes: 20,
  body: /* html */ `
<p class="lead">This is the first of three expert case studies. Each one gives you realistic data and asks you to think like a head of marketing. Work through the questions before opening the expert answers. The goal is not to guess the answer, it is to practise a method.</p>

<h2>The situation</h2>
<p><strong>Fjällbo</strong> is a Swedish online shop for home textiles and decor. Revenue normally runs at about 3.6 million kr a month. On Monday morning the CEO messages you: "Sales in October are down 30% compared to September. What is going on?"</p>

<h3>Data you can see</h3>
<div class="table-wrap">
<table>
  <thead><tr><th>Metric (October vs September)</th><th>September</th><th>October</th><th>Change</th></tr></thead>
  <tbody>
    <tr><td>Sessions (all)</td><td>412,000</td><td>396,000</td><td>−4%</td></tr>
    <tr><td>Organic search sessions</td><td>151,000</td><td>104,000</td><td>−31%</td></tr>
    <tr><td>Paid search + Shopping sessions</td><td>118,000</td><td>131,000</td><td>+11%</td></tr>
    <tr><td>Paid social sessions</td><td>72,000</td><td>89,000</td><td>+24%</td></tr>
    <tr><td>Email sessions</td><td>38,000</td><td>39,000</td><td>+3%</td></tr>
    <tr><td>Conversion rate (all)</td><td>1.95%</td><td>1.42%</td><td>−27%</td></tr>
    <tr><td>Average order value</td><td>448 kr</td><td>452 kr</td><td>+1%</td></tr>
    <tr><td>Orders</td><td>8,034</td><td>5,623</td><td>−30%</td></tr>
  </tbody>
</table>
</div>
<p>More information:</p>
<ul>
  <li>A new website theme and checkout were launched on 2 October.</li>
  <li>Mobile conversion rate fell from 1.70% to 1.02%. Desktop fell from 2.60% to 2.45%.</li>
  <li>Search Console shows average position for top category pages dropped from about 4 to about 9 from 3 October. Many category URLs changed (for example /kategori/kuddar → /collections/kuddar).</li>
  <li>The marketing team increased paid social budget by 25% in October "to compensate".</li>
  <li>Last year, October sales were about 5% lower than September.</li>
</ul>

<h2>Step 1: Is it real?</h2>
<p>Before analysing, check whether the drop is real. Questions to ask: does the order count in the shop system match analytics? Did tracking change with the new theme?</p>
<details class="faq"><summary>Expert answer</summary>
<p>Orders in analytics fell 30%, and the CEO is looking at revenue in the shop system, which also fell. So the drop is real, not just tracking. But with a new theme, you should still verify the purchase event fires correctly on all devices and payment methods, because a partial tracking loss could exaggerate the drop in analytics specifically.</p>
</details>

<h2>Step 2: Break it down</h2>
<p>Orders = sessions × conversion rate. Which part explains most of the drop?</p>
<details class="faq"><summary>Expert answer</summary>
<p>Sessions fell only 4%, but conversion rate fell 27%. Conversion rate is the main problem. There is also a second problem: organic sessions fell 31%, which was partly hidden in total sessions because paid traffic rose. Normal seasonality explains only about 5%.</p>
</details>

<h2>Step 3: Find where</h2>
<p>Which segments and channels show the problem most clearly?</p>
<details class="faq"><summary>Expert answer</summary>
<p>Mobile conversion fell 40% (1.70% to 1.02%), desktop only 6%. That points to a mobile-specific problem in the new theme or checkout: something like a broken element, a slow page, a payment method missing on mobile or a confusing new checkout step. Organic search dropped right after launch with URL changes, which points to missing or broken redirects and lost rankings.</p>
</details>

<h2>Step 4: Causes and actions</h2>
<p>List the likely root causes and what you would do this week, this month and next.</p>
<details class="faq"><summary>Expert answer</summary>
<p><strong>Cause 1: mobile checkout or theme problem.</strong> This week: test the mobile purchase flow on iPhone and Android yourself, watch session recordings of mobile checkouts, check GA4 funnel steps by device and browser, look for errors and speed issues (Core Web Vitals), check payment methods like Swish and Klarna. Fix with the developers and monitor daily.</p>
<p><strong>Cause 2: SEO migration without redirects.</strong> This week: crawl old URLs from the previous sitemap and analytics, set up 301 redirects one-to-one to the new collection URLs, check canonicals and internal links, resubmit sitemaps (Module 14). Expect recovery over weeks.</p>
<p><strong>Cause 3: compensating with paid social while conversion is broken.</strong> The extra 25% budget sent more traffic to a broken mobile experience, probably at a poor return. Pause the increase until the site is fixed.</p>
<p><strong>Communicate:</strong> send the CEO a short note today with what you found, what is being fixed, expected recovery timeline and what you will report on Friday. Afterwards, propose a launch checklist (QA, SEO redirects, tracking tests) for future site changes.</p>
</details>

<div class="callout key">
  <p class="callout-title">Key lesson</p>
  <p>Big drops usually have one or two root causes, not twenty. A structured breakdown (is it real, which part of the formula, which segment, what changed) finds them fast. Spending more on ads rarely fixes a problem on the website.</p>
</div>
`,
  quiz: [
    {
      q: "Sessions fell 4% and conversion rate fell 27%. Which is the main driver of the 30% order drop?",
      options: ["Sessions", "Conversion rate", "Average order value", "Seasonality"],
      answer: 1,
      explain: "Orders = sessions × conversion rate. Conversion rate fell far more.",
    },
    {
      q: "Mobile conversion fell 40% while desktop fell 6%, right after a new theme launched. What is the most likely cause?",
      options: [
        "A national holiday",
        "A mobile-specific problem in the new theme or checkout",
        "Competitor prices",
        "Email fatigue",
      ],
      answer: 1,
      explain: "A device-specific drop right after a site change points to the change.",
    },
    {
      q: "Organic sessions fell 31% the day after many URLs changed. What should you check first?",
      options: ["Ad budgets", "Redirects from old to new URLs", "Email subject lines", "Social media followers"],
      answer: 1,
      explain: "URL changes without 301 redirects are a classic migration traffic loss.",
    },
    {
      q: "Was increasing paid social by 25% a good response?",
      options: [
        "Yes, more traffic always helps",
        "No, it sent more paid traffic to a broken mobile experience, likely at poor returns",
        "Yes, because social is cheap",
        "It does not matter",
      ],
      answer: 1,
      explain: "Fix the conversion problem first. Extra traffic to a broken funnel wastes money.",
    },
    {
      q: "How much of the drop does normal seasonality explain?",
      options: ["All of it", "About 5 percentage points", "None, and it should be ignored", "About 50%"],
      answer: 1,
      explain: "Last year October was about 5% below September, so most of the drop has other causes.",
    },
  ],
};
