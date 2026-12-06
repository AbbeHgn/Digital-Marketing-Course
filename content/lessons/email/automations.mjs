export default {
  title: "Automations: welcome series, abandoned cart and win-back",
  description:
    "Email marketing automation for beginners: triggers and flows, how to build a welcome series, abandoned cart and browse abandonment emails, post-purchase flows and win-back campaigns that sell on autopilot.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Email automations (also called flows or journeys) send the right email at the right moment, automatically. Once built, they work around the clock. For many webshops, automated flows bring a large share of all email revenue, despite being a small share of the emails sent, because they are timely and relevant.</p>

<h2>How automation works</h2>
<p>Every automation has:</p>
<ul>
  <li>A <strong>trigger</strong>: the event that starts it (signs up, abandons a cart, makes a purchase, has not bought in 120 days).</li>
  <li><strong>Emails and delays</strong>: what to send and how long to wait between them.</li>
  <li><strong>Conditions and branches</strong>: different paths depending on behaviour (did they buy? did they click?).</li>
  <li><strong>Exit rules</strong>: when to stop (for example, stop the cart flow as soon as they buy).</li>
</ul>

<h2>1. The welcome series</h2>
<p>New subscribers are at their most interested right after signing up. A welcome series typically has three to five emails over one to two weeks:</p>
<ol>
  <li><strong>Immediately:</strong> deliver what was promised (the discount code or lead magnet), say hello and set expectations.</li>
  <li><strong>Day 2:</strong> your story and what makes you different.</li>
  <li><strong>Day 4:</strong> best-sellers or most popular content, with social proof.</li>
  <li><strong>Day 7:</strong> answer common questions or objections (delivery, returns, how to choose).</li>
  <li><strong>Day 10:</strong> a reminder of the offer before it expires, or an invitation to reply.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Welcome emails usually have some of the highest engagement of any emails you will ever send. If you only build one automation, build this one.</p>
</div>

<h2>2. Abandoned cart</h2>
<p>When someone adds products to the cart, starts checkout and leaves, an <strong>abandoned cart flow</strong> reminds them. It only works for people whose email you have (logged in, subscribed, or entered it at the start of checkout) and who have given the necessary consent.</p>
<ul>
  <li><strong>Email 1, about 1 hour later:</strong> a friendly reminder with a picture of the product and a button back to the cart. Answer common doubts (delivery, returns).</li>
  <li><strong>Email 2, about 24 hours later:</strong> social proof: reviews of the product.</li>
  <li><strong>Email 3, about 48 to 72 hours later (optional):</strong> a small incentive, like free shipping, if margins allow. Do not always lead with a discount or people learn to abandon carts on purpose.</li>
</ul>
<p><strong>Browse abandonment</strong> is the softer version: someone viewed a product but did not add it to the cart.</p>

<h2>3. Post-purchase</h2>
<ul>
  <li>Thank you, plus what happens next (transactional).</li>
  <li>How to use or care for the product, a few days after delivery.</li>
  <li>A review request one to two weeks after delivery.</li>
  <li>Cross-sell or replenishment ("Time to restock your coffee?") at the right time.</li>
</ul>

<h2>4. Win-back</h2>
<p>For customers who have not bought for a long time (for example 1.5 to 2 times your normal buying cycle): "We miss you", what is new, maybe a special offer. If they still do not engage, ask whether they want to stay subscribed, then remove inactive subscribers (this protects deliverability).</p>

<h2>Other useful automations</h2>
<ul>
  <li><strong>Birthday or anniversary</strong> emails.</li>
  <li><strong>Price drop</strong> or <strong>back in stock</strong> alerts.</li>
  <li><strong>Lead nurturing</strong> for B2B: a series of helpful emails that moves a lead towards a demo.</li>
  <li><strong>Onboarding</strong> for apps and software: help new users succeed in the first weeks.</li>
</ul>

<h2>Building a flow</h2>
<p>Modern email tools (Klaviyo, MailerLite, Brevo, Mailchimp, HubSpot and others) have visual flow builders and ready-made templates for these flows. They connect to shop platforms like Shopify or WooCommerce, so events such as "added to cart" are tracked automatically.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Draw the flow on paper first: trigger, each email, each wait and each branch. Then write all the emails in one document before building. It is far easier to review and to share with a manager or client.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Automations are easy to forget. Review them at least every quarter: are the products, prices, links and discount codes still valid? An old flow promising a discount code that no longer works is a fast way to annoy customers.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Automations have triggers, emails with delays, conditions and exit rules.</li>
  <li>Build a welcome series first, then abandoned cart, post-purchase and win-back flows.</li>
  <li>Do not lead with discounts in cart flows; answer doubts and show proof first.</li>
  <li>Plan flows on paper and review them regularly.</li>
</ul>
`,
  quiz: [
    {
      q: "What starts an email automation?",
      options: ["A trigger, such as a signup or abandoned cart", "The CEO pressing send", "A full moon", "A social media post"],
      answer: 0,
      explain: "Triggers are the events that start flows.",
    },
    {
      q: "If you can build only one automation, which should it usually be?",
      options: ["Birthday email", "Welcome series", "Win-back", "Annual report"],
      answer: 1,
      explain: "New subscribers are at their most engaged right after signing up.",
    },
    {
      q: "Why not offer a discount in the first abandoned cart email every time?",
      options: [
        "Discounts are illegal",
        "Customers may learn to abandon carts on purpose to get discounts",
        "Email tools do not support discounts",
        "It makes emails too long",
      ],
      answer: 1,
      explain: "Start with reminders, answers and proof; use incentives carefully.",
    },
    {
      q: "What is the main goal of a win-back flow?",
      options: [
        "To welcome new subscribers",
        "To re-engage customers who have not bought for a long time",
        "To confirm orders",
        "To reset passwords",
      ],
      answer: 1,
      explain: "Win-back flows target lapsed customers.",
    },
    {
      q: "What should an abandoned cart flow do when the customer completes the purchase?",
      options: ["Keep sending reminders", "Stop, using an exit rule", "Send a discount anyway", "Unsubscribe them"],
      answer: 1,
      explain: "Exit rules stop flows when the goal is reached.",
    },
  ],
};
