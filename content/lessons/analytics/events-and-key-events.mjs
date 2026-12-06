export default {
  title: "Events, key events (conversions) and users in GA4",
  description:
    "Learn the four types of GA4 events, how to mark key events (formerly conversions), track e-commerce purchases and plan a simple measurement plan for any website.",
  minutes: 12,
  body: /* html */ `
<p class="lead">In the last lesson you learned that GA4 records everything as an event. Now you will learn which events GA4 collects by itself, which ones you must add, and how to mark the important ones as <strong>key events</strong> so you can measure what really matters to the business.</p>

<h2>The four kinds of events</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>Set up by</th><th>Examples</th></tr></thead>
  <tbody>
    <tr><td><strong>Automatically collected</strong></td><td>GA4, nothing to do</td><td>first_visit, session_start, page_view, user_engagement</td></tr>
    <tr><td><strong>Enhanced measurement</strong></td><td>GA4, switch on or off in the data stream</td><td>scroll, click (outbound), view_search_results, file_download, video_start, form_start</td></tr>
    <tr><td><strong>Recommended</strong></td><td>You, using names Google suggests</td><td>sign_up, login, generate_lead, add_to_cart, begin_checkout, purchase</td></tr>
    <tr><td><strong>Custom</strong></td><td>You, with your own names</td><td>quote_calculator_used, chat_opened, brochure_request</td></tr>
  </tbody>
</table>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Always use Google's <strong>recommended event names</strong> when one fits. "generate_lead" and "purchase" unlock extra reports and work better with Google Ads than "form_sent_v2". Only invent custom names when nothing fits, and write them in lowercase with underscores.</p>
</div>

<h2>Key events: the events that matter</h2>
<p>A <strong>key event</strong> is an event you mark as important for the business, such as a purchase, a lead or a booking. GA4 used to call these "conversions", and in March 2024 Google renamed them key events. In Google Ads they are still called conversions. You will hear both words.</p>
<p>To mark an event as a key event: Admin → Data display → Events, find the event and switch on "Mark as key event". If the event does not exist yet, you can create it from another event (for example: create <em>thank_you_view</em> when page_view happens on a page whose URL contains "/thank-you").</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Only mark a few events as key events: the actions that bring money or strong signals of future money. If everything is a key event, nothing is. A typical webshop has one (purchase) and a lead-generation site has one to three (lead form, call click, booking).</p>
</div>

<h2>Macro and micro conversions</h2>
<ul>
  <li><strong>Macro conversions</strong> are the main goals: purchase, lead, booking.</li>
  <li><strong>Micro conversions</strong> are small steps that show interest: add to cart, newsletter signup, viewed pricing page, played a video. Track them as normal events. They help you find where people drop out of the journey.</li>
</ul>

<h2>E-commerce tracking</h2>
<p>For webshops GA4 has a set of e-commerce events that follow the buying journey:</p>
<p><code>view_item_list → view_item → add_to_cart → begin_checkout → add_payment_info → purchase</code></p>
<p>The purchase event carries the order ID, the value, the currency and the items bought. Shop platforms like Shopify, WooCommerce and many others have built-in GA4 integrations or plugins that send these events for you. Once they work, the Monetization reports show revenue by product, channel and campaign.</p>

<h2>Users and identity</h2>
<p>GA4 identifies users in several ways, from most to least accurate:</p>
<ol>
  <li><strong>User-ID:</strong> your own login ID, if the site has accounts. Links the same person across devices.</li>
  <li><strong>Device ID:</strong> a first-party cookie on websites (or app instance ID in apps).</li>
  <li><strong>Modelling:</strong> when people decline cookies, GA4 can estimate their behaviour using consent mode (covered later in this module).</li>
</ol>
<p>So "users" in GA4 is an estimate. One person on a phone and a laptop usually counts as two users unless they log in.</p>

<h2>Custom dimensions</h2>
<p>If you send your own parameters (for example <em>form_name</em> or <em>membership_level</em>), you must register them as <strong>custom dimensions</strong> in Admin before they show up in reports. A common beginner confusion is sending a parameter and then wondering why it is missing.</p>

<h2>Your measurement plan</h2>
<p>Before setting up any tracking, professionals write a short <strong>measurement plan</strong>, a table connecting business goals to the things to track:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Business goal</th><th>KPI</th><th>Event to track</th><th>Key event?</th></tr></thead>
  <tbody>
    <tr><td>Get more bookings</td><td>Bookings per month, cost per booking</td><td>booking_complete</td><td>Yes</td></tr>
    <tr><td>Get more phone calls</td><td>Calls from the website</td><td>click on tel: links (phone_click)</td><td>Yes</td></tr>
    <tr><td>Build the email list</td><td>Signups</td><td>sign_up (method: newsletter)</td><td>No, micro</td></tr>
    <tr><td>Show prices clearly</td><td>Price page engagement</td><td>page_view on /prices/</td><td>No</td></tr>
  </tbody>
</table>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Write a five-row measurement plan for a local yoga studio's website. What are its macro and micro conversions? Which ones would you mark as key events?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>GA4 events are automatic, enhanced measurement, recommended or custom.</li>
  <li>Key events (formerly conversions) are the few events that matter most to the business.</li>
  <li>E-commerce tracking follows the journey from viewing an item to purchase.</li>
  <li>Plan tracking first: goal → KPI → event → key event or not.</li>
</ul>
`,
  quiz: [
    {
      q: "What are key events in GA4?",
      options: [
        "Every event GA4 records",
        "Events you mark as important for the business, formerly called conversions",
        "Events that happen at night",
        "Events from Google Ads only",
      ],
      answer: 1,
      explain: "Key events are your most important actions, like purchases or leads.",
    },
    {
      q: "Which event name should you use when someone submits a contact form?",
      options: ["form_sent_v2", "generate_lead", "Contact Form!", "conversion1"],
      answer: 1,
      explain: "generate_lead is Google's recommended event name for leads.",
    },
    {
      q: "Which of these is a micro conversion for a webshop?",
      options: ["purchase", "add_to_cart", "refund", "session_start"],
      answer: 1,
      explain: "Adding to cart shows interest but is a step before the main goal.",
    },
    {
      q: "You send a parameter called membership_level but it does not appear in reports. What did you probably forget?",
      options: [
        "To register it as a custom dimension",
        "To pay for GA4",
        "To change the logo",
        "To delete the property",
      ],
      answer: 0,
      explain: "Custom parameters must be registered as custom dimensions to show in reports.",
    },
    {
      q: "Which enhanced measurement event is collected without any setup?",
      options: ["purchase", "scroll", "generate_lead", "sign_up"],
      answer: 1,
      explain: "Scroll, outbound clicks, site search, downloads and video plays are enhanced measurement.",
    },
  ],
};
