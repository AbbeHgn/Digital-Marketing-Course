export default {
  title: "Tracking that survives privacy rules: consent mode, enhanced conversions, server-side and CAPI",
  description:
    "How experts build durable conversion tracking in 2026: Google consent mode (basic vs advanced), enhanced conversions, offline conversion imports, server-side tagging, Google tag gateway and the Meta Conversions API.",
  minutes: 16,
  body: /* html */ `
<p class="lead">Smart Bidding, Advantage+ and every other AI buying system are only as good as the conversion data you feed them. Lose 30% of your conversions to blocked cookies and the algorithm thinks your ads are 30% worse than they are, so it bids too low and misses customers. This lesson covers the tools professionals use to keep that data accurate, legal and complete.</p>

<h2>Why browser-only tracking breaks</h2>
<p>Classic tracking works like this: a script (a "pixel" or "tag") runs in the visitor's browser, sets a cookie and sends a message to Google, Meta or TikTok when something happens. That chain can break at many points: consent is denied, the browser limits cookies to a few days, an ad blocker stops the script, or the purchase happens later on the phone or in a store.</p>
<p>The solutions below either <strong>respect consent while sending less</strong>, <strong>add first-party data</strong> you already have, or <strong>move tracking to your own server</strong>.</p>

<h2>1. Consent mode (Google)</h2>
<p>In the European Economic Area and the UK, Google requires advertisers who use its ad and measurement products to pass consent signals. Consent mode does that with four settings:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Signal</th><th>Controls</th></tr></thead>
  <tbody>
    <tr><td><code>ad_storage</code></td><td>Cookies used for advertising</td></tr>
    <tr><td><code>analytics_storage</code></td><td>Cookies used for analytics</td></tr>
    <tr><td><code>ad_user_data</code></td><td>Whether personal data may be sent to Google for advertising (needed for enhanced conversions)</td></tr>
    <tr><td><code>ad_personalization</code></td><td>Whether data may be used for personalised ads such as remarketing</td></tr>
  </tbody>
</table>
</div>
<p>Your consent banner (a "consent management platform", such as Cookiebot, Usercentrics, OneTrust or CookieYes) sets these to <em>granted</em> or <em>denied</em>. There are two ways to implement it:</p>
<ul>
  <li><strong>Basic consent mode:</strong> Google tags do not load at all until the visitor accepts. If they decline, nothing is sent. Google can only use a general model to estimate missing conversions.</li>
  <li><strong>Advanced consent mode:</strong> tags load immediately with consent set to denied. When denied, they send <strong>cookieless pings</strong>: no cookies and no personal identifiers, just signals such as "a key event happened" with a timestamp and whether an ad click was in the URL. Google uses these to build an advertiser-specific model of the missing conversions, which is more accurate.</li>
</ul>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Advanced mode recovers more data, but it sends some information before consent. Whether it fits your legal interpretation is a decision for the company's legal or privacy owner, not something a marketer should decide alone. Your job is to explain the trade-off clearly.</p>
</div>
<p>Conversion modelling only switches on when your site meets Google's data thresholds, so very small sites may see little benefit.</p>

<h2>2. Enhanced conversions</h2>
<p>When someone buys or fills in a form, you usually already know their email address or phone number. <strong>Enhanced conversions</strong> (Google Ads) and <strong>advanced matching</strong> (Meta) send that information <strong>hashed</strong>, which means scrambled into a code with an algorithm called SHA-256 that cannot be reversed. The platform hashes its own users' emails the same way and looks for matches. That lets it connect a conversion to an ad click even when cookies were lost or the person switched devices.</p>
<ul>
  <li><strong>Enhanced conversions for web:</strong> improves online sales and sign-up measurement.</li>
  <li><strong>Enhanced conversions for leads:</strong> the hashed email from the form is used later to match the sale when it closes in your CRM.</li>
</ul>
<p>It requires the <code>ad_user_data</code> consent signal to be granted, and your privacy policy must explain it.</p>

<h2>3. Offline conversion imports: optimise for real revenue</h2>
<p>For lead generation (B2B software, insurance, solar panels, education), the form submit is not the goal. The goal is a signed customer, often weeks later. If you only track form submits, Smart Bidding will happily find people who fill in forms but never buy.</p>
<p>The fix is to send outcomes from your CRM (HubSpot, Salesforce, Pipedrive and so on) back to the ad platforms:</p>
<ol>
  <li>Store the click ID (<code>gclid</code> for Google, <code>fbclid</code>/<code>fbc</code> for Meta) or hashed email with each lead.</li>
  <li>When the lead becomes qualified or closes, upload that event with its value, either through a direct CRM integration, a scheduled file, or the API.</li>
  <li>Switch bidding to optimise for <em>qualified leads</em> or <em>closed revenue</em> instead of raw form fills.</li>
</ol>
<p>This one change is often the biggest performance improvement a B2B account ever gets.</p>

<h2>4. Server-side tagging</h2>
<p>With <strong>server-side tagging</strong>, the browser sends one stream of data to <em>your own</em> tagging server (for example a server-side Google Tag Manager container, hosted on your subdomain such as <code>data.yourshop.se</code>). Your server then forwards the right data to GA4, Google Ads, Meta and others.</p>
<p>Benefits:</p>
<ul>
  <li><strong>Control:</strong> you decide exactly what each vendor receives, and can strip out personal data before it leaves.</li>
  <li><strong>Durability:</strong> first-party requests are less often blocked, and cookies set by your server can last longer.</li>
  <li><strong>Speed:</strong> fewer third-party scripts in the browser make pages faster.</li>
</ul>
<p>Costs: hosting (often a modest monthly fee via Google Cloud or a provider such as Stape), plus technical setup and maintenance. Server-side tagging does <strong>not</strong> remove the need for consent: the same rules apply.</p>
<p>A lighter option is <strong>Google tag gateway for advertisers</strong>, which serves the Google tag from your own domain through your CDN (such as Cloudflare) or web server. Google describes combining it with server-side tagging as the most durable setup.</p>

<h2>5. Meta Conversions API (CAPI)</h2>
<p>The <strong>Conversions API</strong> sends events from your server directly to Meta, alongside the browser pixel. TikTok (Events API), Snapchat, Pinterest and LinkedIn have similar tools. Most shop platforms like Shopify and WooCommerce have built-in integrations.</p>
<p>Two concepts matter:</p>
<ul>
  <li><strong>Deduplication:</strong> if both pixel and server send the same purchase, Meta must know it is one sale. You do this by sending the same <code>event_id</code> from both.</li>
  <li><strong>Event match quality (EMQ):</strong> a score in Events Manager showing how well Meta can match your events to people. More hashed customer details (email, phone, name, city) with consent means a higher score and better optimisation.</li>
</ul>

<h2>The tracking health checklist</h2>
<p>Experts audit tracking before touching budgets. A quick monthly check:</p>
<ul class="check-list">
  <li>Do purchases in GA4 and the ad platforms roughly match the shop or CRM (within a known, stable gap)?</li>
  <li>Is each conversion counted once? (Look for duplicate tags or thank-you pages that reload.)</li>
  <li>Are only meaningful actions set as <em>primary</em> conversions used for bidding?</li>
  <li>Do conversions carry real values, ideally profit or predicted lifetime value?</li>
  <li>Is consent mode sending the right signals? (Use Tag Assistant to check.)</li>
  <li>Is the Meta event match quality "Good" or better, and deduplication working?</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A B2B software company gets 400 demo requests a month from Google Ads at a great cost per lead, but sales says most are students and tiny companies. Bidding is set to Maximize Conversions on "demo request". What do you change?</p>
  <details><summary>Show an expert answer</summary>
  <p>The algorithm is doing exactly what it was told: find cheap demo requests. Capture the gclid and hashed email with each lead, set up enhanced conversions for leads, and import CRM stages back into Google Ads, for example "sales-qualified lead" (value 2,000 kr) and "closed deal" (actual contract value). Make the qualified stages the primary conversions and move to value-based bidding. Lead volume will likely drop, but the number of real customers and revenue per krona spent should rise. Also add qualifying questions (company size, role) to the form.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Browser-only tracking loses data to consent, browsers, blockers and device switching.</li>
  <li>Consent mode passes four consent signals. Advanced mode sends cookieless pings so Google can model missing conversions.</li>
  <li>Enhanced conversions and advanced matching use hashed first-party data to recover lost matches.</li>
  <li>Offline conversion imports let bidding optimise for real revenue instead of form fills.</li>
  <li>Server-side tagging, Google tag gateway and Conversions APIs make tracking more durable, but never replace consent.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the main difference between basic and advanced consent mode?",
      options: [
        "Basic mode is free, advanced mode costs money",
        "In basic mode tags wait for consent and send nothing if it is denied. In advanced mode tags send cookieless pings when consent is denied, enabling better modelling",
        "Advanced mode ignores the user's choice",
        "There is no difference",
      ],
      answer: 1,
      explain: "Advanced mode sends limited, cookieless signals that let Google build an advertiser-specific conversion model.",
    },
    {
      q: "How does enhanced conversions protect customer data while improving matching?",
      options: [
        "It sends email addresses in plain text",
        "It hashes first-party data such as emails with SHA-256 before sending, so platforms can match without reading the raw data",
        "It stores data on the customer's phone",
        "It does not use customer data at all",
      ],
      answer: 1,
      explain: "Hashing turns data into a one-way code that can be matched against the platform's own hashed users.",
    },
    {
      q: "A lead generation account optimises for form fills, but most leads are low quality. What is the strongest fix?",
      options: [
        "Lower the budget",
        "Import qualified-lead and closed-deal conversions from the CRM and bid on those instead",
        "Switch to Maximize Clicks",
        "Remove the form",
      ],
      answer: 1,
      explain: "Feeding real outcomes back lets the algorithm look for people who become customers, not just people who fill in forms.",
    },
    {
      q: "Your Meta pixel and Conversions API both send each purchase. What prevents double counting?",
      options: ["Event match quality", "Sending the same event_id from both for deduplication", "Turning off the pixel", "Using a 1-day click window"],
      answer: 1,
      explain: "A shared event_id lets Meta recognise the two messages as one purchase.",
    },
    {
      q: "Which statement about server-side tagging is true?",
      options: [
        "It means you no longer need consent",
        "It sends data to your own server first, giving more control over what vendors receive and making tracking more durable",
        "It only works for Meta",
        "It makes websites slower",
      ],
      answer: 1,
      explain: "It improves control, durability and often speed, but privacy laws and consent still apply.",
    },
    {
      q: "Which consent signal must be granted for enhanced conversions to be used?",
      options: ["analytics_storage", "ad_user_data", "functionality_storage", "security_storage"],
      answer: 1,
      explain: "ad_user_data controls sending user data to Google for advertising. When denied, enhanced conversions are disabled.",
    },
  ],
};
