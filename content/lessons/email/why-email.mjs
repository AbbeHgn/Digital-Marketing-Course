export default {
  title: "Why email still has the best return of any channel",
  description:
    "Why email marketing is still one of the most profitable digital channels in 2026: owned audiences, types of marketing emails, email tools, and the key metrics (open rate, CTR, conversion, unsubscribe) explained.",
  minutes: 10,
  body: /* html */ `
<p class="lead">Email is one of the oldest digital channels, and still one of the most profitable. Industry studies regularly estimate that email returns many times what it costs, with figures like 36 to 1 often quoted. The reason is simple: you are talking to people who asked to hear from you, and you do not pay per message like you pay per click.</p>

<h2>Why email works</h2>
<ul>
  <li><strong>You own it.</strong> No algorithm decides whether your subscribers see your message (as long as you stay out of spam). If a social platform changes, your email list stays.</li>
  <li><strong>It is cheap per message.</strong> Sending to 10,000 people might cost a few hundred kronor a month in tool fees.</li>
  <li><strong>It is personal and direct.</strong> The inbox is a private space people check every day.</li>
  <li><strong>It converts.</strong> Subscribers already know you, so email often has one of the highest conversion rates of all channels.</li>
  <li><strong>It automates.</strong> Once set up, welcome series and cart reminders run by themselves.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Think of social media and search as places to <strong>meet</strong> people, and email as the place to build a <strong>relationship</strong>. A core goal of most digital marketing is to turn rented attention (followers, visitors) into owned attention (subscribers and customers).</p>
</div>

<h2>Types of marketing emails</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>What it is</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Newsletter</strong></td><td>Regular content: news, tips, stories</td><td>"This week: 3 easy spring recipes"</td></tr>
    <tr><td><strong>Promotional / campaign</strong></td><td>Offers, launches, sales</td><td>"Spring sale: 20% off until Sunday"</td></tr>
    <tr><td><strong>Automated (triggered)</strong></td><td>Sent automatically after an action</td><td>Welcome series, abandoned cart, birthday</td></tr>
    <tr><td><strong>Transactional</strong></td><td>Necessary service messages</td><td>Order confirmation, shipping update, password reset</td></tr>
  </tbody>
</table>
</div>
<p>Transactional emails have the highest open rates of all, because people expect them. They are not primarily marketing, and the law treats them differently, but a small, relevant recommendation can sometimes be included if local rules allow.</p>

<h2>Email tools</h2>
<p>You need an <strong>email service provider</strong> (ESP) to send marketing emails legally and reliably. Popular options:</p>
<ul>
  <li><strong>MailerLite</strong> and <strong>Brevo</strong>: beginner-friendly with free plans.</li>
  <li><strong>Mailchimp</strong>: well-known, many templates and integrations.</li>
  <li><strong>Klaviyo</strong>: the e-commerce favourite, deeply connected to Shopify and other shop platforms.</li>
  <li><strong>Kit</strong> (formerly ConvertKit), <strong>Beehiiv</strong> and <strong>Substack</strong>: popular with creators and newsletter businesses.</li>
  <li><strong>HubSpot</strong>, <strong>ActiveCampaign</strong> and <strong>Salesforce Marketing Cloud</strong>: CRM-based marketing automation, common in B2B and big companies.</li>
</ul>

<h2>Email metrics</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Metric</th><th>Formula</th><th>What it tells you</th></tr></thead>
  <tbody>
    <tr><td><strong>Delivery rate</strong></td><td>Delivered / sent</td><td>Whether emails reach servers (bounces reduce it)</td></tr>
    <tr><td><strong>Open rate</strong></td><td>Opens / delivered</td><td>Subject line and sender appeal (unreliable, see below)</td></tr>
    <tr><td><strong>Click rate (CTR)</strong></td><td>Clicks / delivered</td><td>How engaging the content is</td></tr>
    <tr><td><strong>Click-to-open rate (CTOR)</strong></td><td>Clicks / opens</td><td>How well the content works for those who opened</td></tr>
    <tr><td><strong>Conversion rate</strong></td><td>Conversions / clicks (or delivered)</td><td>Business result</td></tr>
    <tr><td><strong>Revenue per recipient</strong></td><td>Revenue / delivered</td><td>The best single e-commerce metric</td></tr>
    <tr><td><strong>Unsubscribe and spam complaint rate</strong></td><td>Unsubs or complaints / delivered</td><td>Whether you are sending what people want</td></tr>
  </tbody>
</table>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out: open rates are inflated</p>
  <p>Since 2021, Apple Mail Privacy Protection pre-loads emails for many Apple Mail users, which registers an "open" even if the person never read it. Open rates are therefore inflated and unreliable. Use clicks, conversions and revenue as your main success metrics, and use opens only for rough comparisons.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Subscribe to the newsletters of three brands you like with a separate email address. For two weeks, note which emails you open, which you click and why. Which brand would you buy from, and what did its emails do differently?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Email is owned, cheap per message, personal and highly profitable.</li>
  <li>Main types: newsletters, promotions, automated emails and transactional emails.</li>
  <li>Use an email service provider like MailerLite, Brevo, Mailchimp or Klaviyo.</li>
  <li>Judge success on clicks, conversions and revenue per recipient. Open rates are unreliable.</li>
</ul>
`,
  quiz: [
    {
      q: "Why is email called an owned channel?",
      options: [
        "Because emails are free to send",
        "Because no platform algorithm controls whether your subscribers can be reached",
        "Because you own the subscribers' inboxes",
        "Because Google owns email",
      ],
      answer: 1,
      explain: "You control the list and the message, unlike social media reach.",
    },
    {
      q: "Which is a transactional email?",
      options: ["Spring sale announcement", "Weekly newsletter", "Order confirmation", "Product launch"],
      answer: 2,
      explain: "Transactional emails are necessary service messages.",
    },
    {
      q: "Why are open rates unreliable today?",
      options: [
        "Nobody opens emails anymore",
        "Apple Mail Privacy Protection registers opens even if the email was not read",
        "Email tools stopped counting opens",
        "Opens are illegal to track",
      ],
      answer: 1,
      explain: "Use clicks, conversions and revenue instead.",
    },
    {
      q: "1,000 emails delivered, 400 opens, 60 clicks. What is the click rate (CTR)?",
      options: ["4%", "6%", "15%", "40%"],
      answer: 1,
      explain: "CTR = 60 / 1,000 = 6%. Click-to-open would be 60 / 400 = 15%.",
    },
  ],
};
