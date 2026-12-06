export default {
  title: "From ROAS to profit: break-even, POAS and value-based bidding",
  description:
    "Why ROAS can mislead and how experts bid for profit: contribution margin, break-even ROAS, POAS (profit on ad spend), conversion value rules, product margins and new customer value.",
  minutes: 15,
  body: /* html */ `
<p class="lead">"ROAS 6!" sounds great. But a webshop can have a ROAS of 6 and still lose money on every order, while another earns a healthy profit at ROAS 2. Experts bid for <strong>profit</strong>, not revenue. This lesson shows how.</p>

<h2>Revenue is not profit</h2>
<p>ROAS = revenue ÷ ad spend. Revenue includes everything you must pay before you keep a single krona: the product itself, shipping, payment fees, packaging, returns and VAT. What is left after those variable costs is the <strong>contribution margin</strong>.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Order of 1,000 kr (incl. 25% VAT)</th><th>kr</th></tr></thead>
  <tbody>
    <tr><td>Revenue excluding VAT</td><td>800</td></tr>
    <tr><td>Cost of goods</td><td>−360</td></tr>
    <tr><td>Shipping and packaging</td><td>−60</td></tr>
    <tr><td>Payment fee</td><td>−20</td></tr>
    <tr><td>Expected returns cost (10% return rate)</td><td>−40</td></tr>
    <tr><td><strong>Contribution before marketing</strong></td><td><strong>320</strong></td></tr>
  </tbody>
</table>
</div>
<p>Contribution margin = 320 ÷ 800 = 40% of revenue excluding VAT. <strong>Break-even ROAS</strong> on that basis = 1 ÷ 0.40 = 2.5. But note the trap: if your ad platform tracks revenue <em>including</em> VAT (1,000 kr), break-even ROAS on the platform's numbers is 1,000 ÷ 320 ≈ 3.1. Always check which revenue your tracking sends.</p>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Mixing VAT-inclusive revenue, gross margin that ignores shipping and returns, and platform ROAS is one of the most common and expensive mistakes in e-commerce advertising. Agree one definition with finance and write it down.</p>
</div>

<h2>POAS: profit on ad spend</h2>
<p>Instead of sending revenue as the conversion value, many advanced advertisers send <strong>profit</strong> (contribution) per order. Then:</p>
<p><code>POAS = contribution ÷ ad spend</code></p>
<p>Break-even POAS is always 1.0, which is easy for everyone to understand. More importantly, bidding then automatically favours high-margin products. A 1,000 kr jacket with 50% margin becomes worth more to the algorithm than a 1,200 kr tent with 15% margin, which is correct.</p>
<p>How to implement it:</p>
<ul>
  <li><strong>Calculate profit in the data layer</strong> on the order confirmation page, or better, server-side (so cost prices are not exposed in the browser), and send it as the conversion value.</li>
  <li><strong>Google Ads cost of goods sold (COGS) data:</strong> you can add product cost data to Merchant Center or the conversion tag so Google reports gross profit for Shopping and Performance Max.</li>
  <li><strong>Custom labels</strong> in the product feed (for example "margin_high", "margin_low") let you split products into campaigns with different ROAS targets.</li>
</ul>

<h2>Conversion value rules and differentiated values</h2>
<p>Not all conversions are equal, even with the same basket. Google Ads <strong>conversion value rules</strong> let you adjust values by location, device or audience: for example, value new customers higher, or customers from a region with lower shipping costs. The <strong>new customer acquisition goal</strong> adds a value to new customers (New Customer Value mode) or only targets them (New Customer Only mode, best with a separate budget).</p>
<p>For lead generation, give each lead type a value based on its expected revenue: <code>value = close rate × average deal profit</code>. A "request a quote" lead that closes 20% of the time for 25,000 kr profit is worth 5,000 kr. A newsletter signup that eventually converts 1% of the time for 2,000 kr profit is worth 20 kr. Values like these let Value-based bidding choose wisely.</p>

<h2>Setting the target</h2>
<p>Your Target ROAS (or POAS) is not "break-even". It is break-even plus the profit you need, adjusted for what you know about lifetime value:</p>
<ul>
  <li><strong>Profit-maximising on first order:</strong> target well above break-even, accept less volume.</li>
  <li><strong>Growth mode with strong LTV:</strong> target near or even below first-order break-even, because repeat purchases pay back the acquisition cost (see the LTV lesson in Module 12).</li>
  <li><strong>Remember marginal returns:</strong> a lower target means the AI will buy more expensive conversions at the margin. Your average stays fine while the last conversions may be unprofitable (next lesson).</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A shop sells phone cases (70% margin, 199 kr) and headphones (12% margin, 2,490 kr) in one Performance Max campaign with Target ROAS 500%. Almost all spend goes to headphones, and the owner says ads "are not profitable" despite ROAS 5.2. What is going on and what do you change?</p>
  <details><summary>Show an expert answer</summary>
  <p>The algorithm maximises revenue, and headphones bring big revenue per order, so it chases them. At 12% margin, break-even ROAS for headphones is about 8.3, so ROAS 5.2 loses money on every headphone order. Fix: send profit as the conversion value (POAS bidding), or at least split products by margin with custom labels into separate campaigns with different targets (for example headphones at Target ROAS 1,000%+, cases at 200%). Consider whether headphones should be advertised at all at that margin, or only as part of bundles.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Use contribution margin (after product, shipping, fees and returns), not revenue, to judge ads.</li>
  <li>Break-even ROAS = 1 ÷ contribution margin, on the same revenue basis your tracking uses (watch VAT).</li>
  <li>Sending profit as the conversion value (POAS) makes bidding favour high-margin products.</li>
  <li>Use value rules, new customer goals and lead values to tell the AI what matters.</li>
  <li>Targets depend on goals: profit now, or growth backed by lifetime value.</li>
</ul>
`,
  quiz: [
    {
      q: "Contribution margin is 25% of revenue. What is the break-even ROAS?",
      options: ["1.25", "2.5", "4.0", "25"],
      answer: 2,
      explain: "1 ÷ 0.25 = 4.0.",
    },
    {
      q: "What is the break-even POAS when the conversion value sent is profit?",
      options: ["0", "1.0", "2.5", "It depends on the product"],
      answer: 1,
      explain: "If the value is profit, you break even when profit equals ad spend: POAS = 1.0.",
    },
    {
      q: "Why can a product with high revenue but low margin hurt a revenue-based ROAS campaign?",
      options: [
        "It gets fewer clicks",
        "The algorithm favours it because of its high revenue, even though each sale earns little or loses money after ad costs",
        "It cannot be shown in Shopping",
        "Margins are not tracked by stores",
      ],
      answer: 1,
      explain: "Revenue-based bidding ignores margin. Profit-based values fix that.",
    },
    {
      q: "A 'request a quote' lead closes 10% of the time with 30,000 kr average profit. What value should it get?",
      options: ["300 kr", "3,000 kr", "30,000 kr", "10 kr"],
      answer: 1,
      explain: "Value = close rate × average profit = 0.10 × 30,000 = 3,000 kr.",
    },
    {
      q: "Your platform tracks revenue including 25% VAT. Margin calculations are on revenue excluding VAT. What should you do?",
      options: [
        "Nothing, it makes no difference",
        "Make sure break-even targets use the same revenue basis as the tracking, or change tracking to exclude VAT",
        "Double all targets",
        "Stop tracking revenue",
      ],
      answer: 1,
      explain: "Mixing VAT bases makes targets wrong by about 25%.",
    },
    {
      q: "When can a target below first-order break-even make sense?",
      options: [
        "Never",
        "In growth mode, when strong customer lifetime value pays back the acquisition cost over time",
        "When conversion tracking is broken",
        "When the budget is very small",
      ],
      answer: 1,
      explain: "If repeat purchases are reliable, accepting a first-order loss can be profitable over the customer's lifetime.",
    },
  ],
};
