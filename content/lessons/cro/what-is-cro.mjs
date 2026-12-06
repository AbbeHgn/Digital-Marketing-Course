export default {
  title: "What conversion rate is and why small gains matter",
  description:
    "Conversion rate optimization (CRO) for beginners: what a conversion rate is, how to calculate it, typical benchmarks, and why improving it is often the cheapest way to grow a business.",
  minutes: 10,
  body: /* html */ `
<p class="lead">Most businesses try to grow by getting more visitors. But there is often a cheaper way: turning more of the visitors you already have into customers. That is <strong>conversion rate optimization</strong> (CRO), and it makes every other marketing channel more profitable at the same time.</p>

<h2>What is a conversion rate?</h2>
<p>A <strong>conversion</strong> is any action you want visitors to take: buy, sign up, book, download, call. The <strong>conversion rate</strong> is the share of visitors (or sessions) who do it:</p>
<p><strong>Conversion rate = conversions / visitors × 100</strong></p>
<p>A webshop with 20,000 sessions and 400 orders in a month has a conversion rate of 400 / 20,000 × 100 = <strong>2%</strong>.</p>

<h2>Why small gains matter so much</h2>
<p>Look what happens when that shop improves its conversion rate from 2% to 2.5%, a gain that sounds tiny:</p>
<div class="table-wrap">
<table>
  <thead><tr><th></th><th>Before</th><th>After</th></tr></thead>
  <tbody>
    <tr><td>Sessions</td><td>20,000</td><td>20,000</td></tr>
    <tr><td>Conversion rate</td><td>2.0%</td><td>2.5%</td></tr>
    <tr><td>Orders</td><td>400</td><td>500</td></tr>
    <tr><td>Revenue (avg. order 600 kr)</td><td>240,000 kr</td><td>300,000 kr</td></tr>
    <tr><td>Ad spend</td><td>60,000 kr</td><td>60,000 kr</td></tr>
    <tr><td>Cost per order</td><td>150 kr</td><td>120 kr</td></tr>
  </tbody>
</table>
</div>
<p>That is <strong>25% more orders</strong> and a 20% lower cost per order, with the same traffic and the same ad budget. To get the same growth through ads, the shop would need 25% more visitors, which might cost far more than 25% more money.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>CRO multiplies everything. A better website improves results from SEO, ads, email and social all at once. And because Smart Bidding sees more conversions per click, ad platforms can often bid more competitively too.</p>
</div>

<h2>What is a "good" conversion rate?</h2>
<p>It depends heavily on the industry, the price, the traffic source and what counts as a conversion. Very rough ranges for e-commerce purchase conversion rates are often quoted at around 1 to 4%, while a free newsletter signup or a lead form can convert much higher. Benchmarks help you spot big problems, but the best benchmark is <strong>your own site last month</strong>.</p>
<p>Always look at conversion rate by segment:</p>
<ul>
  <li><strong>By device:</strong> mobile often converts lower than desktop. A huge gap usually signals a mobile problem.</li>
  <li><strong>By traffic source:</strong> email and brand search usually convert best; cold social traffic converts lower.</li>
  <li><strong>By landing page:</strong> some pages might convert at 5% and others at 0.5%.</li>
  <li><strong>New vs returning visitors.</strong></li>
</ul>

<h2>Other metrics CRO cares about</h2>
<ul>
  <li><strong>Average order value (AOV):</strong> CRO can also increase how much each customer spends (bundles, upsells, free shipping thresholds).</li>
  <li><strong>Revenue per visitor (RPV)</strong> = revenue / visitors. Combines conversion rate and order value.</li>
  <li><strong>Micro conversions:</strong> add to cart, start checkout, start form. Show where people drop off.</li>
  <li><strong>Lead quality:</strong> for lead forms, more leads is only good if they are real prospects.</li>
</ul>

<h2>The CRO process</h2>
<p>CRO is not guessing or copying what a competitor did. It is a repeatable process:</p>
<ol>
  <li><strong>Research:</strong> find where and why people drop off (analytics, recordings, surveys, user tests).</li>
  <li><strong>Hypothesis:</strong> "If we change X, then Y will improve, because Z."</li>
  <li><strong>Prioritise:</strong> pick ideas with the best mix of impact, confidence and ease.</li>
  <li><strong>Test:</strong> run an A/B test or, with low traffic, make the change and monitor.</li>
  <li><strong>Learn:</strong> document what happened and why, win or lose. Then repeat.</li>
</ol>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>"Best practices" lists ("always use green buttons!") are starting points, not rules. What works for one audience can fail for another. The only way to know is to research your own users and test.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Use the calculator from Module 1 below. Keep everything the same and only change conversions to see how a higher conversion rate changes CPA and ROAS.</p>
</div>

<div data-widget="metrics-calculator"></div>

<h2>Summary</h2>
<ul>
  <li>Conversion rate = conversions / visitors × 100.</li>
  <li>Small conversion rate gains can mean big growth in sales and lower costs, with no extra traffic.</li>
  <li>Compare against your own past performance and by segment (device, source, page).</li>
  <li>CRO is a process: research, hypothesis, prioritise, test, learn.</li>
</ul>
`,
  quiz: [
    {
      q: "A site has 8,000 visitors and 160 sales. What is the conversion rate?",
      options: ["0.5%", "2%", "5%", "20%"],
      answer: 1,
      explain: "160 / 8,000 × 100 = 2%.",
    },
    {
      q: "Conversion rate rises from 2% to 3% with the same traffic. How many more sales is that?",
      options: ["1% more", "10% more", "50% more", "100% more"],
      answer: 2,
      explain: "Going from 2 to 3 sales per 100 visitors is a 50% increase.",
    },
    {
      q: "What is the best benchmark for your conversion rate?",
      options: ["A random industry article", "Your own site's past performance and segments", "A competitor's guess", "The highest number you can find online"],
      answer: 1,
      explain: "Your own data is the most relevant comparison.",
    },
    {
      q: "Mobile converts at 0.8% and desktop at 3.5%. What does this suggest?",
      options: ["Mobile users never buy", "There may be a problem with the mobile experience", "Desktop is broken", "Nothing at all"],
      answer: 1,
      explain: "A big gap is a signal to investigate the mobile journey.",
    },
    {
      q: "What is the first step of the CRO process?",
      options: ["Change the button colour", "Research where and why visitors drop off", "Copy a competitor", "Buy more ads"],
      answer: 1,
      explain: "Research first, then hypotheses and tests.",
    },
  ],
};
