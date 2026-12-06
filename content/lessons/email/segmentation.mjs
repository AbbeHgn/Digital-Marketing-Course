export default {
  title: "Segmentation and personalisation",
  description:
    "How to segment an email list and personalise emails: segments by behaviour, purchase history and engagement, RFM analysis, dynamic content, preference centres and personalisation that feels helpful, not creepy.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Sending the same email to everyone is easy but rarely the most effective. <strong>Segmentation</strong> means splitting your list into groups that get different emails. <strong>Personalisation</strong> means adapting content to each person. Both make emails more relevant, which leads to more clicks, more sales and fewer unsubscribes.</p>

<h2>Ways to segment</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>Based on</th><th>Example segment</th></tr></thead>
  <tbody>
    <tr><td><strong>Demographic</strong></td><td>Location, language, age</td><td>Subscribers in Gothenburg (for a local event)</td></tr>
    <tr><td><strong>Signup source</strong></td><td>How they joined</td><td>Downloaded the "beginner's guide"</td></tr>
    <tr><td><strong>Behaviour</strong></td><td>Clicks, pages viewed, products browsed</td><td>Clicked e-bike content in the last 60 days</td></tr>
    <tr><td><strong>Purchase history</strong></td><td>What, when, how often, how much</td><td>Bought running shoes 6 months ago</td></tr>
    <tr><td><strong>Lifecycle stage</strong></td><td>Relationship with the brand</td><td>Subscribers who have never bought</td></tr>
    <tr><td><strong>Engagement</strong></td><td>Recent activity</td><td>Clicked in the last 90 days vs inactive for 180 days</td></tr>
    <tr><td><strong>Preferences</strong></td><td>What they told you</td><td>"Only send me offers", "weekly digest"</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Behaviour beats demographics. What someone <strong>did</strong> (clicked, browsed, bought) predicts what they want next far better than their age or gender.</p>
</div>

<h2>RFM: a classic way to segment customers</h2>
<p><strong>RFM</strong> scores customers on three things:</p>
<ul>
  <li><strong>Recency:</strong> how recently they bought.</li>
  <li><strong>Frequency:</strong> how often they buy.</li>
  <li><strong>Monetary value:</strong> how much they spend.</li>
</ul>
<p>This creates groups such as <em>champions</em> (bought recently, often, a lot: reward them, ask for reviews and referrals), <em>new customers</em> (help them buy a second time), <em>at risk</em> (used to buy often but not lately: win them back) and <em>lost</em>. Many e-commerce email tools calculate RFM-style segments automatically.</p>

<h2>A simple starting segmentation</h2>
<p>If you are just starting, these four segments already make a big difference:</p>
<ol>
  <li><strong>Engaged non-buyers:</strong> subscribers who click but have not bought. Send proof, guides and first-purchase reasons.</li>
  <li><strong>First-time buyers:</strong> encourage a second purchase, the hardest and most valuable step.</li>
  <li><strong>Repeat customers:</strong> loyalty, early access, new products.</li>
  <li><strong>Inactive:</strong> no clicks for six months. Re-engage or remove.</li>
</ol>

<h2>Personalisation</h2>
<ul>
  <li><strong>Basic:</strong> first name, location, the right language.</li>
  <li><strong>Dynamic content:</strong> blocks that change by segment, for example a different hero image for runners and cyclists, in the same email.</li>
  <li><strong>Product recommendations</strong> based on browsing or purchases.</li>
  <li><strong>Timing:</strong> send-time optimisation (the tool sends when each person usually engages) and lifecycle timing (replenishment reminders).</li>
  <li><strong>AI-driven personalisation:</strong> many tools now predict the next purchase date, churn risk and best product for each subscriber.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out: helpful vs creepy</p>
  <p>"You looked at these hiking boots, here are reviews and sizing tips" feels helpful. "We noticed you were on our site at 2:14 am" feels creepy. Personalise to help the reader, use only data people would expect you to have, and follow the privacy policy and consent they agreed to.</p>
</div>

<h2>Preference centres</h2>
<p>A <strong>preference centre</strong> is a page where subscribers choose what they get (topics, frequency) instead of only "unsubscribe from everything". Offering "send me less" saves many people who would otherwise leave completely.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>An online pet shop has 20,000 subscribers. Design five segments based on behaviour and purchases (think dogs vs cats, new vs loyal, food buyers vs toy buyers). For each, write one email idea that would only make sense for that segment.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Segment by behaviour, purchases, lifecycle, engagement and preferences, not just demographics.</li>
  <li>RFM groups customers by recency, frequency and monetary value.</li>
  <li>Start with four segments: engaged non-buyers, first-time buyers, repeat customers and inactive.</li>
  <li>Personalise to be helpful, never creepy, and offer a preference centre.</li>
</ul>
`,
  quiz: [
    {
      q: "Which usually predicts what a subscriber wants best?",
      options: ["Their age", "Their behaviour, like clicks and purchases", "Their name", "The day they subscribed"],
      answer: 1,
      explain: "Behaviour is a stronger predictor than demographics.",
    },
    {
      q: "What does RFM stand for?",
      options: ["Reach, Frequency, Marketing", "Recency, Frequency, Monetary value", "Revenue, Funnel, Media", "Retention, Follow, Message"],
      answer: 1,
      explain: "RFM scores customers on how recently, how often and how much they buy.",
    },
    {
      q: "What is a preference centre?",
      options: [
        "A store location",
        "A page where subscribers choose topics and frequency instead of unsubscribing completely",
        "A customer service phone line",
        "A segment of VIP customers",
      ],
      answer: 1,
      explain: "It keeps people subscribed on their terms.",
    },
    {
      q: "Which personalisation feels helpful rather than creepy?",
      options: [
        "\"We saw you on our site at 2:14 am\"",
        "\"Here are sizing tips for the boots you looked at\"",
        "\"We know where you live\"",
        "Mentioning private details the person never shared",
      ],
      answer: 1,
      explain: "Help the reader using data they would expect you to have.",
    },
  ],
};
