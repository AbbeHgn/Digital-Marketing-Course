export default {
  title: "Pricing, offer and checkout experiments",
  description:
    "The highest-impact experiments in e-commerce and SaaS: offers, free shipping thresholds, bundles, price presentation, anchoring, plans and checkout friction, plus the legal and ethical limits of price testing in the EU.",
  minutes: 15,
  body: /* html */ `
<p class="lead">Changing a headline might move conversion by a few percent. Changing the offer, the price presentation or the checkout can move revenue by 20% or more. These are the experiments with the biggest upside, and also the ones that need the most care.</p>

<h2>Why the offer beats the design</h2>
<p>People decide based on what they get, what it costs and how risky it feels. Design affects how clearly that is communicated, but the offer itself is usually the bigger lever. Offer elements you can test:</p>
<ul>
  <li><strong>Shipping:</strong> free shipping, a free-shipping threshold, delivery speed, delivery date shown on product pages.</li>
  <li><strong>Risk reversal:</strong> longer return periods, free returns, money-back guarantees, "try for 30 days".</li>
  <li><strong>Bundles and kits:</strong> "complete set" offers that raise average order value.</li>
  <li><strong>Incentives:</strong> gift with purchase instead of discount, loyalty points, first-order offers.</li>
  <li><strong>Payment:</strong> buy now pay later (Klarna), Swish, invoice for businesses.</li>
</ul>

<h2>Free-shipping thresholds: a worked example</h2>
<p>A shop with an average order value of 520 kr tests "free shipping over 599 kr" versus the current flat 49 kr shipping. Results after four weeks:</p>
<div class="table-wrap">
<table>
  <thead><tr><th></th><th>Conv. rate</th><th>Avg. order value</th><th>Revenue per visitor</th><th>Shipping income per order</th></tr></thead>
  <tbody>
    <tr><td>A: 49 kr shipping</td><td>2.80%</td><td>520 kr</td><td>14.56 kr</td><td>49 kr</td></tr>
    <tr><td>B: free over 599 kr</td><td>2.70%</td><td>610 kr</td><td>16.47 kr</td><td>about 20 kr (fewer pay)</td></tr>
  </tbody>
</table>
</div>
<p>Conversion rate dropped slightly, but average order value rose, so revenue per visitor rose 13%. The expert question is: what happened to <strong>profit</strong> per visitor, after the lost shipping income and the extra product cost? Always choose a primary metric that captures what you care about, often <strong>revenue per visitor</strong> or <strong>gross profit per visitor</strong>, not conversion rate alone.</p>

<h2>Price presentation and psychology</h2>
<ul>
  <li><strong>Anchoring:</strong> showing a premium option first makes the middle option feel reasonable.</li>
  <li><strong>Decoy effect:</strong> a third option designed to make one choice look obviously better (the classic "medium popcorn only 5 kr less than large").</li>
  <li><strong>Price framing:</strong> "12 kr per day" versus "4,380 kr per year", or "per meal" for food subscriptions.</li>
  <li><strong>Charm prices</strong> (499 vs 500) and rounded prices for premium brands.</li>
  <li><strong>Plans (SaaS):</strong> number of tiers, which is highlighted as "most popular", monthly vs annual default, free trial vs freemium.</li>
</ul>
<p>Effects vary by audience and category. These are hypotheses to test, not rules.</p>

<h2>Testing actual prices: rules and risks</h2>
<p>Showing different prices to different visitors for the same product is sensitive:</p>
<ul>
  <li>EU consumer law requires prices to be clear and not misleading. The Omnibus Directive (in force since 2022) requires that a "before" price in a discount claim is the <strong>lowest price in the previous 30 days</strong>, and that personalised pricing based on automated decision-making must be disclosed.</li>
  <li>Customers who notice they paid more than a friend lose trust quickly, and it can become a news story.</li>
</ul>
<p>Safer approaches: test prices <strong>sequentially</strong> (time-based) or in different markets, test new products or bundles at different price points, test the presentation and plan structure rather than the same item at two prices, or use survey methods like Van Westendorp price sensitivity research before testing. Involve legal for any live price differences.</p>

<h2>Checkout friction</h2>
<p>Large-scale usability research (for example by the Baymard Institute) has found that average documented online cart abandonment is around 70%, and that many checkouts have far more form fields than needed. Common high-impact checkout tests:</p>
<ul>
  <li>Guest checkout instead of forced account creation.</li>
  <li>Fewer form fields, address lookup and autofill.</li>
  <li>Showing total cost, including delivery, early.</li>
  <li>Express payment buttons (Apple Pay, Google Pay, Klarna, Swish).</li>
  <li>Clear error messages that keep entered data.</li>
  <li>Trust signals near the payment step: return policy, security, contact options.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Avoid "dark patterns": fake countdown timers, fake low-stock warnings, pre-ticked add-ons or hidden subscriptions. They are increasingly illegal in the EU (the Digital Services Act and consumer protection rules target manipulative design) and they destroy trust and lifetime value even when they lift short-term conversion.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A SaaS company offers three plans: Basic 99 kr/month, Pro 249 kr/month, Business 699 kr/month. 70% of customers choose Basic. The CEO wants to raise Basic to 149 kr. How would you approach this with experimentation?</p>
  <details><summary>Show an expert answer</summary>
  <p>Avoid showing two prices for the same plan to similar visitors at the same time. Instead, test the presentation first: highlight Pro as "most popular", show annual pricing by default with a discount, move a key feature from Basic to Pro, or reorder plans. Measure revenue per visitor and paid conversions, with churn and upgrade rates as guardrails over several months. For the actual price change, consider a time-based or market-based rollout for new customers only, with the old price kept for existing customers, and model the trade-off between fewer signups and higher revenue per customer using LTV, not just first-month revenue.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Offers, pricing presentation and checkout friction are the highest-impact test areas.</li>
  <li>Use revenue or profit per visitor as the primary metric for offer and price tests, not just conversion rate.</li>
  <li>Test price presentation freely. Be careful with live price differences: EU rules and customer trust apply.</li>
  <li>Remove checkout friction. Never use dark patterns.</li>
</ul>
`,
  quiz: [
    {
      q: "A free-shipping test lowers conversion rate slightly but raises average order value a lot. Which metric best decides the winner?",
      options: ["Conversion rate", "Revenue or gross profit per visitor", "Bounce rate", "Number of orders"],
      answer: 1,
      explain: "Revenue or profit per visitor captures both conversion rate and order value.",
    },
    {
      q: "Under the EU Omnibus rules, what must a 'before' price in a discount claim be?",
      options: [
        "Any price you choose",
        "The lowest price in the previous 30 days",
        "The highest price ever charged",
        "The competitor's price",
      ],
      answer: 1,
      explain: "This prevents fake discounts based on briefly inflated prices.",
    },
    {
      q: "What is the decoy effect?",
      options: [
        "Hiding prices",
        "Adding an option designed to make another option look like better value",
        "Showing fake reviews",
        "Charging more for returns",
      ],
      answer: 1,
      explain: "A carefully priced third option can steer choices toward the target option.",
    },
    {
      q: "Which is a safer way to test a price increase than showing two prices at once?",
      options: [
        "Randomly showing different prices on the same product to visitors",
        "Testing presentation and plan structure, or rolling out sequentially or by market for new customers",
        "Changing prices every hour",
        "Hiding the price until checkout",
      ],
      answer: 1,
      explain: "These approaches reduce legal and trust risks while still producing evidence.",
    },
    {
      q: "Which of these is a dark pattern to avoid?",
      options: ["Guest checkout", "A fake countdown timer that resets", "Address autofill", "Showing delivery costs early"],
      answer: 1,
      explain: "Fake urgency is manipulative and increasingly illegal in the EU.",
    },
  ],
};
