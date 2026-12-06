export default {
  title: "Scaling an account and diagnosing performance drops",
  description:
    "A senior media buyer's playbook: how to scale ad spend without breaking performance, and a step-by-step method to diagnose why results suddenly dropped, from tracking to auctions to the website.",
  minutes: 16,
  body: /* html */ `
<p class="lead">Two moments define a media buyer's reputation: when the business says "grow faster", and when results suddenly fall and everyone looks at you. This lesson gives you a calm, structured approach to both.</p>

<h2>Part 1: Scaling without breaking things</h2>
<h3>Vertical scaling: more money into what works</h3>
<ul>
  <li>Raise budgets in steps (often 10 to 20% every few days) rather than doubling overnight, so the algorithm stays stable and you can measure marginal returns.</li>
  <li>Loosen targets gradually (for example Target ROAS 500% → 450%) when you want more volume at a lower but still profitable margin.</li>
  <li>Watch marginal CPA, frequency and CPM as you go. When they jump, you have found the edge of the current curve.</li>
</ul>
<h3>Horizontal scaling: new curves</h3>
<ul>
  <li><strong>New creative concepts</strong> that reach new segments (often the best lever on social).</li>
  <li><strong>New keyword themes</strong>, broad match or AI Max with good guardrails on Search.</li>
  <li><strong>New products or offers:</strong> bundles, entry products, subscriptions.</li>
  <li><strong>New markets</strong> and languages.</li>
  <li><strong>New channels:</strong> YouTube, TikTok, Microsoft Advertising, Pinterest, retail media, CTV.</li>
</ul>
<h3>Fix the foundations first</h3>
<p>Scaling magnifies everything, including problems. Before a big push, check that tracking is accurate, conversion values reflect profit, the website handles the traffic and the checkout converts well, stock is available and customer service can cope.</p>

<h2>Part 2: Diagnosing a performance drop</h2>
<p>When CPA doubles or revenue falls, beginners start changing bids. Experts first find out <em>what</em> changed, working from the most common and cheapest-to-check causes downward. Use this order:</p>

<h3>Step 1: Is it real? Check tracking</h3>
<ul>
  <li>Do sales in the shop or CRM show the same drop? If the business is fine but the ad platforms show fewer conversions, it is a <strong>tracking problem</strong>, not a performance problem.</li>
  <li>Did a website release, new consent banner, checkout change or tag manager edit happen? Check change history and Tag Assistant.</li>
  <li>Conversion delay: recent days always look worse in platforms because late conversions have not arrived yet. Compare like with like.</li>
</ul>

<h3>Step 2: What changed in the account?</h3>
<ul>
  <li>Open <strong>Change history</strong>. Budget, target, bid strategy, audience, creative or conversion goal changes often explain it, including automatically applied recommendations.</li>
  <li>Did campaigns enter a learning phase? Were ads disapproved? Did a payment fail?</li>
</ul>

<h3>Step 3: Break the metric down</h3>
<p>CPA = CPC ÷ conversion rate. Revenue = traffic × conversion rate × order value. Find which part moved:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>What moved</th><th>Likely causes</th></tr></thead>
  <tbody>
    <tr><td>CPC or CPM up</td><td>More competition, seasonality, lower quality or relevance, broader targeting reaching pricier auctions</td></tr>
    <tr><td>CTR down</td><td>Creative fatigue, a competitor's stronger offer, ads showing for less relevant searches or placements</td></tr>
    <tr><td>Conversion rate down</td><td>Website issues (speed, bugs, out of stock), price changes, weaker traffic quality, a competitor promotion, tracking</td></tr>
    <tr><td>Order value down</td><td>Mix shift to cheaper products, discount codes, fewer bundles</td></tr>
    <tr><td>Impressions down</td><td>Budget limits, lower Ad Rank, smaller audiences, policy issues, falling demand</td></tr>
  </tbody>
</table>
</div>

<h3>Step 4: Segment to find where</h3>
<p>Split by campaign, device, country, product, audience, placement and day. A drop that is concentrated in one segment (only mobile, only one product category, only Safari) points to a specific cause, such as a broken mobile checkout or a product out of stock.</p>

<h3>Step 5: Look outside the account</h3>
<ul>
  <li><strong>Demand:</strong> Google Trends, search volume and organic traffic. Is the whole market down?</li>
  <li><strong>Competitors:</strong> Auction insights, ad libraries, price comparison sites. Did someone launch a sale?</li>
  <li><strong>Calendar and news:</strong> holidays, pay day, weather, news events, platform outages.</li>
</ul>

<h3>Step 6: Act, then measure</h3>
<p>Fix the root cause, make one significant change at a time where possible, write down what you changed and why, and set a date to review. Communicate early with your manager or client: "Here is what we see, here is what we have ruled out, here is the plan and when we will know more" builds far more trust than silence.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Always ask "is it real?" before "why?". A surprising share of "performance drops" turn out to be tracking breaks, reporting delays or website problems. Bid changes cannot fix any of them.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>Monday morning: Google Ads CPA for a webshop rose from 210 kr to 390 kr last week. CPC is unchanged, CTR is unchanged, clicks are unchanged. Shopify shows sales down 35% across all channels, including organic and email. What happened, and what do you check first?</p>
  <details><summary>Show an expert answer</summary>
  <p>CPC, CTR and clicks are stable, so the auction and ads are not the problem. Conversion rate collapsed, and sales fell in every channel, including unpaid ones. That points to the website or offer, not the ads: check for a broken checkout or payment method (especially on one device or browser), slow pages after a release, stock-outs on bestsellers, a price increase, shipping changes, or a competitor sale. Check the site on mobile yourself, look at GA4 funnel steps by device and browser, and ask the developers what was released. Reduce spend temporarily if the site is broken, then restore it once fixed.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Scale vertically in steps and horizontally with new creative, keywords, products, markets and channels.</li>
  <li>Fix tracking, values, website and stock before a big push.</li>
  <li>Diagnose in order: is it real, what changed, which part of the metric, where, and what is happening outside.</li>
  <li>Make one change at a time, document it, and communicate early.</li>
</ul>
`,
  quiz: [
    {
      q: "Your ad platforms show 40% fewer conversions, but sales in the shop system are normal. What is the most likely problem?",
      options: ["Ads stopped working", "Tracking is broken or delayed", "Competitors raised bids", "Creative fatigue"],
      answer: 1,
      explain: "If the business is fine but platforms see fewer conversions, measurement is the issue.",
    },
    {
      q: "CPA = CPC ÷ conversion rate. CPC is flat but CPA doubled. What changed?",
      options: ["The auction", "Conversion rate roughly halved", "The budget", "CTR"],
      answer: 1,
      explain: "With CPC unchanged, a doubled CPA means conversion rate halved.",
    },
    {
      q: "A drop only happens on mobile Safari users. What does that suggest?",
      options: [
        "The whole market is down",
        "A specific technical issue such as a broken checkout, payment method or tracking on that browser",
        "A competitor sale",
        "Seasonality",
      ],
      answer: 1,
      explain: "A drop concentrated in one segment points to a cause specific to that segment.",
    },
    {
      q: "What is the safest way to scale a well-performing campaign's budget?",
      options: [
        "Triple it overnight",
        "Raise it in steps of around 10 to 20% while watching marginal CPA, frequency and CPM",
        "Duplicate it ten times",
        "Lower the target and the budget at the same time",
      ],
      answer: 1,
      explain: "Gradual steps keep the algorithm stable and reveal where returns start to fall.",
    },
    {
      q: "Where in Google Ads do you check whether someone changed bids, budgets or targets recently?",
      options: ["Auction insights", "Change history", "Keyword planner", "Merchant Center"],
      answer: 1,
      explain: "Change history logs every change, including automatically applied recommendations.",
    },
    {
      q: "Which of these is an example of horizontal scaling?",
      options: [
        "Raising the daily budget by 20%",
        "Launching new creative concepts and entering a new country",
        "Lowering the target ROAS",
        "Increasing manual bids",
      ],
      answer: 1,
      explain: "Horizontal scaling adds new response curves rather than pushing further along the current one.",
    },
  ],
};
