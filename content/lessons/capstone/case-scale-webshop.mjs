export default {
  title: "Case study: scale a webshop from 50k to 500k kr a month",
  description:
    "Expert case study: plan how a small webshop grows tenfold in 18 months. Unit economics, channel sequencing, creative, retention, operations and the realistic growth path, with the trade-offs made explicit.",
  minutes: 20,
  body: /* html */ `
<p class="lead">Growth cases test whether you can connect everything: unit economics, channels, creative, retention and operations. There is no single right answer, but there are many wrong ones. Work through it before opening the expert answers.</p>

<h2>The situation</h2>
<p><strong>Björkdal</strong> makes wooden toys and children's room decor in Dalarna. The webshop sells about 50,000 kr a month, mostly from Instagram followers and word of mouth. The founder wants to reach 500,000 kr a month within 18 months and has 400,000 kr to invest in marketing over that period.</p>
<h3>Facts</h3>
<ul>
  <li>Average order value 640 kr incl. VAT. Contribution margin after product, packaging, shipping and fees: 44% of revenue ex VAT (about 225 kr per order).</li>
  <li>Return rate 2%. Reviews average 4.8 stars. Customers often buy again at birthdays and Christmas: about 30% order a second time within a year.</li>
  <li>Traffic: 6,000 sessions a month, conversion rate 1.3%. Email list: 1,800 subscribers.</li>
  <li>Production capacity: about 400 orders a month today; can grow to 1,200 with one more employee and new equipment (three months of lead time).</li>
  <li>Strong seasonality: November and December are 35% of annual sales.</li>
  <li>No paid advertising so far, no SEO work, product photos are good, no video.</li>
</ul>

<h2>Question 1: What does the goal require, in numbers?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>500,000 kr ÷ 640 kr ≈ <strong>780 orders a month</strong>, up from about 78 today. Even with conversion rate improved to 2%, that needs roughly 39,000 sessions a month, about 6.5 times today's traffic. Production must at least double its planned expansion, or the goal has to wait for capacity. The 400,000 kr spread over 18 months is about 22,000 kr a month, far too little to buy 33,000 extra sessions a month through ads alone. So growth must come from a mix of paid, owned, earned and repeat purchases, and the budget must be reinvested from profits as it works.</p>
</details>

<h2>Question 2: What can the business afford to pay for a customer?</h2>
<details class="faq"><summary>Expert answer</summary>
<p>First-order contribution is about 225 kr. With 30% buying again within a year, simple LTV over 12 months is roughly 225 + 0.3 × 225 ≈ 290 kr, and higher over several years (children have many birthdays). A target CAC of around 150 to 200 kr keeps first orders near break-even and the relationship clearly profitable. Break-even ROAS on VAT-inclusive revenue is about 1.25 ÷ 0.44 ≈ 2.8. Tell the founder plainly: the margins are decent but not huge, so scaling depends on repeat purchases, a rising average order value (bundles, gift sets) and cheap owned channels.</p>
</details>

<h2>Question 3: Which channels, in which order?</h2>
<details class="faq"><summary>Expert answer</summary>
<ol>
  <li><strong>Months 1–3, foundation:</strong> fix tracking (GA4, Meta pixel plus Conversions API, consent mode), improve the shop (bundles, gift finder, clear delivery times, reviews on product pages), start a welcome flow and post-purchase flow, and begin SEO on gift and age-based terms ("present till 2-åring", "träleksaker") and a content hub for parents. Launch small Meta prospecting tests with video of the products being made in Dalarna (craft and origin stories perform well for this category). Order the production expansion now.</li>
  <li><strong>Months 4–9, learning and scaling what works:</strong> scale Meta spend in steps as long as CAC stays under 200 kr; add Google Shopping and non-brand search for gift terms; test creator partnerships with parenting accounts on commission plus product; build the email list with a gift guide and birthday reminder signup; introduce a referral offer.</li>
  <li><strong>Months 10–18, peak and compounding:</strong> prepare Christmas from September (creative, stock, early-access for subscribers), spend the largest share of the paid budget in October to early December, run a Black Friday approach that fits the brand (bundles instead of deep discounts), and use the post-Christmas period for retention and the birthday-reminder programme. Explore retail or marketplace partners if production allows.</li>
</ol>
</details>

<h2>Question 4: What are the biggest risks?</h2>
<details class="faq"><summary>Expert answer</summary>
<ul>
  <li><strong>Capacity:</strong> selling 780 orders a month with capacity for 400 would destroy delivery times and reviews. Growth must be paced to production.</li>
  <li><strong>Cash flow:</strong> stock for Christmas must be built months ahead. The founder needs a cash plan, not just a marketing plan.</li>
  <li><strong>Creative fatigue</strong> on a small catalogue: plan a steady stream of new angles and formats.</li>
  <li><strong>Over-dependence on one channel:</strong> keep investing in email, SEO and referrals so the business is not at the mercy of Meta CPMs.</li>
  <li><strong>Realism:</strong> tenfold in 18 months is ambitious. Present a realistic scenario (for example 250,000 to 350,000 kr a month by month 18, with 500,000 kr reached in the second Christmas season) alongside the ambitious one, with the assumptions shown.</li>
</ul>
</details>

<div class="callout key">
  <p class="callout-title">Key lesson</p>
  <p>Growth plans fail when they are only media plans. The expert version checks unit economics, capacity, cash and retention, sequences channels from cheap and owned to paid and scaled, and tells the founder the truth about what is realistic.</p>
</div>
`,
  quiz: [
    {
      q: "At an average order value of 640 kr, roughly how many orders a month does 500,000 kr require?",
      options: ["About 78", "About 390", "About 780", "About 1,560"],
      answer: 2,
      explain: "500,000 ÷ 640 ≈ 781 orders.",
    },
    {
      q: "Contribution margin is 44% of revenue ex VAT, with 25% VAT included in prices. What is the approximate break-even ROAS on VAT-inclusive revenue?",
      options: ["1.1", "2.3", "2.8", "4.4"],
      answer: 2,
      explain: "1 ÷ 0.44 ≈ 2.27 on ex-VAT revenue, times 1.25 ≈ 2.8 on VAT-inclusive revenue.",
    },
    {
      q: "Why must the production expansion be ordered at the very start of the plan?",
      options: [
        "Because ads require it",
        "Because capacity is 400 orders a month, far below the goal, and the expansion takes months",
        "Because it is cheaper in winter",
        "It does not need to be",
      ],
      answer: 1,
      explain: "Selling beyond capacity ruins delivery times and reviews.",
    },
    {
      q: "Which channels should be built first for a small shop with a limited budget?",
      options: [
        "Only large-scale TV",
        "Tracking, shop improvements, email flows, SEO and small paid tests, scaled as results prove out",
        "A big Black Friday discount immediately",
        "Programmatic display",
      ],
      answer: 1,
      explain: "Foundations and owned channels compound and make paid spend more efficient.",
    },
    {
      q: "Why present a realistic scenario alongside the founder's tenfold goal?",
      options: [
        "To discourage them",
        "Because honest ranges and assumptions build trust and allow better decisions about cash and capacity",
        "Because goals are not allowed",
        "To avoid doing the work",
      ],
      answer: 1,
      explain: "Realistic forecasting protects the business from over-investing in stock and staff.",
    },
  ],
};
