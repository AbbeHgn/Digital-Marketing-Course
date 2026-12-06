export default {
  title: "Installing tracking with Google Tag Manager",
  description:
    "Google Tag Manager for beginners: tags, triggers, variables and the data layer explained, how to install GA4 with GTM, track form submissions and button clicks, and test with Preview mode.",
  minutes: 13,
  body: /* html */ `
<p class="lead">Every marketing tool wants its own code on your website: GA4, Google Ads, the Meta pixel, LinkedIn, TikTok, a heatmap tool. Asking a developer to add and change each one is slow. <strong>Google Tag Manager</strong> (GTM) solves this: install one piece of code once, then manage all your tracking from a web interface.</p>

<h2>What Google Tag Manager is</h2>
<p>GTM is a free <strong>tag management system</strong>. A developer (or you, with a plugin) adds the GTM container code to every page of the site once. After that, marketers can add, edit and remove tracking tags without touching the website code. Every change is versioned, so you can see who changed what and roll back mistakes.</p>

<h2>The three building blocks</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Building block</th><th>The question it answers</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Tag</strong></td><td>What should happen?</td><td>Send a "generate_lead" event to GA4</td></tr>
    <tr><td><strong>Trigger</strong></td><td>When should it happen?</td><td>When the page URL contains /thank-you</td></tr>
    <tr><td><strong>Variable</strong></td><td>What extra information do we need?</td><td>The page URL, the text of the clicked button, the order value</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Read every GTM setup as a sentence: <strong>"Fire this TAG when this TRIGGER happens, using these VARIABLES."</strong> For example: "Send a GA4 event called phone_click when someone clicks a link whose URL starts with tel:, and include the Click URL."</p>
</div>

<h2>Installing GA4 with GTM, step by step</h2>
<ol>
  <li>Create a free account at tagmanager.google.com and create a <strong>Web</strong> container for the site.</li>
  <li>Install the container: copy the two code snippets into the site, or use a plugin or built-in integration (WordPress plugins, Shopify, Wix and others make this easy).</li>
  <li>In GTM, click <strong>Tags → New → Google Tag</strong>. Paste your GA4 Measurement ID (G-XXXXXXX). Choose the trigger <strong>Initialization – All Pages</strong> (or All Pages). Save.</li>
  <li>Click <strong>Preview</strong> to open Tag Assistant, which loads your site in debug mode and shows which tags fired.</li>
  <li>In GA4, open <strong>Admin → DebugView</strong> or Realtime to confirm data arrives.</li>
  <li>Back in GTM, click <strong>Submit</strong> and publish the version with a clear name ("Added GA4 base tag").</li>
</ol>

<h2>Tracking a form submission</h2>
<p>The most reliable way is the <strong>thank-you page</strong> method: if the form sends people to a page like /thank-you, create:</p>
<ul>
  <li><strong>Trigger:</strong> Page View, where Page Path contains /thank-you.</li>
  <li><strong>Tag:</strong> Google Analytics: GA4 Event, event name <em>generate_lead</em>, fired by that trigger.</li>
</ul>
<p>Then mark generate_lead as a key event in GA4. If the form does not change the page, use GTM's built-in <strong>Form Submission</strong> trigger, or better, ask the developer to push an event to the data layer when the form succeeds.</p>

<h2>Tracking clicks</h2>
<p>Turn on the built-in click variables (Variables → Configure → Click URL, Click Text). Then create a <strong>Click – Just Links</strong> trigger with a condition, for example Click URL starts with <code>tel:</code> for phone clicks or <code>mailto:</code> for email clicks. Attach a GA4 event tag. Done: you are tracking phone clicks without a developer.</p>

<h2>The data layer</h2>
<p>The <strong>data layer</strong> is a list where the website writes information for GTM to read, like the order value, the product names or whether the user is logged in. It looks like this in the website code:</p>
<pre><code>dataLayer.push({
  event: "purchase",
  ecommerce: { transaction_id: "A1001", value: 799, currency: "SEK" }
});</code></pre>
<p>As a marketer you usually do not write this, but you must be able to tell a developer what you need in it. Many shop platforms and plugins push e-commerce data to the data layer for you.</p>

<h2>Other tags you will manage in GTM</h2>
<ul>
  <li><strong>Google Ads</strong> conversion tracking and remarketing.</li>
  <li><strong>Meta Pixel</strong>, <strong>LinkedIn Insight Tag</strong>, <strong>TikTok Pixel</strong> and others.</li>
  <li><strong>Microsoft Clarity</strong> or Hotjar for heatmaps and recordings.</li>
  <li><strong>Consent management</strong> (a cookie banner) that controls which tags may fire.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not install GA4 twice (for example once directly in the theme and once through GTM). Every page view is then counted double, and your engagement numbers look strange. If you see impossibly low bounce rates or double page views, check for duplicate tags first.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Server-side tagging (running GTM on a server instead of in the visitor's browser) is a growing skill in 2026. It can improve data quality and page speed. You do not need it as a beginner, but knowing what it is helps in interviews.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>GTM lets marketers manage all tracking tags from one place without changing website code.</li>
  <li>Tags say what to do, triggers say when, variables add details.</li>
  <li>Always test with Preview and GA4 DebugView before publishing.</li>
  <li>The data layer passes website information (like order value) to GTM.</li>
</ul>
`,
  quiz: [
    {
      q: "In Google Tag Manager, what decides WHEN a tag fires?",
      options: ["The variable", "The trigger", "The container name", "The workspace"],
      answer: 1,
      explain: "Triggers define when tags fire, for example on all pages or on a click.",
    },
    {
      q: "What is the safest way to check a new tag before publishing?",
      options: ["Publish and hope", "Use Preview mode and GA4 DebugView", "Ask a friend to visit", "Restart the computer"],
      answer: 1,
      explain: "Preview shows which tags fired; DebugView confirms data arrives in GA4.",
    },
    {
      q: "Which trigger condition tracks clicks on phone numbers?",
      options: ["Click URL starts with tel:", "Page Path contains /blog", "Scroll depth 90%", "Click Text equals Home"],
      answer: 0,
      explain: "Phone links start with tel:, so that condition catches them.",
    },
    {
      q: "What is the data layer?",
      options: [
        "A layer of paint on the website",
        "A list where the website writes information, like order value, for GTM to read",
        "A Google Ads report",
        "A type of cookie banner",
      ],
      answer: 1,
      explain: "The data layer passes structured information from the site to GTM.",
    },
    {
      q: "Page views suddenly look doubled. What is a common cause?",
      options: ["Too many blog posts", "GA4 installed twice", "A new logo", "Using UTMs"],
      answer: 1,
      explain: "Duplicate GA4 tags count every page view twice.",
    },
  ],
};
