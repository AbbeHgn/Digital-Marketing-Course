export default {
  title: "Marketing automation and CRM strategy",
  description:
    "Expert-level CRM and lifecycle marketing: first-party data strategy, customer data platforms, lifecycle stages, RFM segmentation, lead scoring, marketing-sales alignment and using AI responsibly in automation under GDPR.",
  minutes: 15,
  body: /* html */ `
<p class="lead">In Module 9 you built email automations. At expert level, CRM is a strategy: how the company collects, connects and uses customer data to give each customer the right message at the right time, across every channel. With cookies and tracking weaker than ever, first-party customer data is one of a company's most valuable assets.</p>

<h2>First-party data strategy</h2>
<ul>
  <li><strong>Zero-party data:</strong> what customers tell you on purpose (preferences, sizes, quiz answers).</li>
  <li><strong>First-party data:</strong> what you observe in your own channels (purchases, website and app behaviour, email engagement, support tickets).</li>
  <li><strong>Second and third-party data:</strong> from partners or data vendors. Increasingly restricted and less reliable.</li>
</ul>
<p>A first-party data strategy answers: what data do we need, why would customers give it to us (the value exchange: loyalty points, personalised advice, faster checkout), how do we get consent, where do we store it, and how will we use it?</p>
<p>Under the GDPR you need a <strong>legal basis</strong> for every use (often consent for marketing emails and tracking, sometimes legitimate interest for some customer communications), clear privacy information, data minimisation and respect for people's rights to access and delete their data. Sweden's data protection authority IMY enforces this, and fines can be significant.</p>

<h2>The CRM and data stack</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Tool</th><th>Role</th><th>Examples</th></tr></thead>
  <tbody>
    <tr><td>CRM</td><td>Records of customers, leads, deals and interactions</td><td>HubSpot, Salesforce, Pipedrive</td></tr>
    <tr><td>Marketing automation / ESP</td><td>Email, SMS, push flows and campaigns</td><td>Klaviyo, Rule, HubSpot, Braze, Mailchimp</td></tr>
    <tr><td>CDP (customer data platform)</td><td>Unifies data from many sources into one profile per customer and sends audiences to other tools</td><td>Segment, mParticle, Bloomreach, or "composable" CDPs on a data warehouse</td></tr>
    <tr><td>Data warehouse</td><td>Central store for analysis and modelling</td><td>BigQuery, Snowflake</td></tr>
  </tbody>
</table>
</div>
<p>Small companies can do a lot with an e-commerce platform plus a good email tool. Larger ones connect everything through a warehouse or CDP so audiences and predictions flow to ads, email, website personalisation and customer service.</p>

<h2>Lifecycle stages</h2>
<p>Map customers by where they are in their relationship with you, and give each stage a goal and key messages:</p>
<ol>
  <li><strong>Subscriber / lead:</strong> convert to first purchase (welcome series, education, social proof).</li>
  <li><strong>New customer:</strong> drive the critical second purchase (onboarding, usage tips, cross-sell).</li>
  <li><strong>Active repeat customer:</strong> grow frequency and value (personalised recommendations, loyalty).</li>
  <li><strong>At risk:</strong> win back before they lapse (reminders, replenishment timing, check-ins).</li>
  <li><strong>Lapsed:</strong> reactivate or let go (win-back offers, then suppression to protect deliverability).</li>
  <li><strong>VIP / advocates:</strong> reward and activate referrals and reviews.</li>
</ol>

<h2>RFM segmentation</h2>
<p><strong>RFM</strong> scores customers on <strong>Recency</strong> (how recently they bought), <strong>Frequency</strong> (how often) and <strong>Monetary value</strong> (how much). Each gets a score, often 1 to 5. Customers scoring 5-5-5 are your champions. A customer with high frequency and value but low recency is a valuable customer at risk: a priority for win-back. RFM is simple enough for a spreadsheet and powerful enough for real decisions, including which customers to exclude from acquisition ads and which to use as seed audiences.</p>

<h2>B2B: lead scoring and marketing-sales alignment</h2>
<ul>
  <li><strong>Lead scoring:</strong> points for fit (company size, industry, role) and engagement (pricing page visits, demo requests, webinar attendance). Leads above a threshold become <strong>MQLs</strong> (marketing qualified) and go to sales. Sales accepts them as <strong>SQLs</strong> when they qualify.</li>
  <li><strong>Service level agreement:</strong> marketing promises a number of qualified leads, sales promises to follow up within a set time. Both are measured on pipeline and revenue.</li>
  <li><strong>Closed-loop reporting:</strong> sales outcomes flow back to marketing and to ad platforms (offline conversions, Module 12).</li>
</ul>

<h2>AI in CRM, used responsibly</h2>
<p>Modern tools predict churn risk, next purchase date, likely LTV and best send time, and generate content variations. Use predictions to prioritise and personalise, test them against simple rules with holdout groups, and keep humans reviewing generated content. Under the GDPR, people have rights regarding solely automated decisions with legal or similarly significant effects, so be careful with automated decisions about prices, credit or access.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The best CRM programmes feel like good service, not like marketing. Each message should be useful for the customer at that moment. Measure lifecycle programmes with holdout groups to prove their incremental value.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A webshop sends the same weekly newsletter with discounts to all 120,000 subscribers. Open rates are falling and unsubscribes rising. Repeat purchase rate is 22%. How would you redesign the CRM strategy?</p>
  <details><summary>Show an expert answer</summary>
  <p>Move from one-size-fits-all campaigns to lifecycle and segment-based communication. Build core automated flows (welcome, post-purchase and second-purchase nudges, browse and cart abandonment, replenishment where relevant, win-back, sunset for inactive subscribers). Segment campaigns with RFM: champions get early access and new arrivals instead of discounts, at-risk customers get win-back offers, lapsed ones get a final attempt then suppression. Collect zero-party data (preferences) to personalise. Reduce blanket discounting. Measure with holdout groups and track repeat rate, revenue per subscriber and unsubscribe and complaint rates.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>First-party and zero-party data, collected with consent and a clear value exchange, are core assets.</li>
  <li>CRM, automation tools, CDPs and warehouses connect data to every channel.</li>
  <li>Plan communication by lifecycle stage. Use RFM to segment by value and risk.</li>
  <li>In B2B, align marketing and sales on qualified pipeline with closed-loop reporting.</li>
  <li>Use AI predictions with holdouts, human review and GDPR in mind.</li>
</ul>
`,
  quiz: [
    {
      q: "What is zero-party data?",
      options: [
        "Data bought from vendors",
        "Information customers intentionally share with you, like preferences or quiz answers",
        "Anonymous web traffic",
        "Data with no value",
      ],
      answer: 1,
      explain: "Customers give it on purpose, usually in exchange for something useful.",
    },
    {
      q: "What does RFM stand for?",
      options: ["Reach, Frequency, Media", "Recency, Frequency, Monetary value", "Revenue, Funnel, Margin", "Retention, Follow-up, Marketing"],
      answer: 1,
      explain: "RFM scores customers by how recently, how often and how much they buy.",
    },
    {
      q: "A customer has high frequency and high monetary value but has not bought in a long time. What should you do?",
      options: ["Ignore them", "Prioritise them for a win-back programme", "Delete their data", "Send them acquisition ads only"],
      answer: 1,
      explain: "High-value customers at risk of lapsing are the most valuable to win back.",
    },
    {
      q: "What does a CDP mainly do?",
      options: [
        "Designs emails",
        "Unifies customer data from many sources into single profiles and shares audiences with other tools",
        "Hosts the website",
        "Runs A/B tests",
      ],
      answer: 1,
      explain: "A customer data platform connects data so every channel can use it.",
    },
    {
      q: "How should you prove a lifecycle email flow creates extra revenue?",
      options: [
        "Count all revenue from people who opened the email",
        "Use a holdout group that does not receive the flow and compare results",
        "Look at open rates",
        "Ask the email tool",
      ],
      answer: 1,
      explain: "Holdouts show incremental impact, like other incrementality tests.",
    },
  ],
};
