export default {
  title: "Consent mode and privacy-friendly measurement",
  description:
    "How cookie banners, GDPR consent and Google Consent Mode v2 affect your data, the difference between basic and advanced consent mode, and privacy-friendly ways to measure marketing in 2026.",
  minutes: 11,
  body: /* html */ `
<p class="lead">In Module 1 you learned that in the EU and UK most tracking needs the visitor's consent. That means a big share of visitors may never appear in your analytics or ad platforms. This lesson explains how marketers measure responsibly with consent, and how Google's Consent Mode fills some of the gaps.</p>

<h2>The consent problem</h2>
<p>Under GDPR and the ePrivacy rules, analytics and advertising cookies need the visitor's clear, freely given consent. Depending on the site and the banner design, a large share of visitors (often somewhere between a third and two thirds) click "Reject". Without consent their visits are not tracked with cookies, so:</p>
<ul>
  <li>GA4 shows fewer users and conversions than really happened.</li>
  <li>Ad platforms see fewer conversions, so Smart Bidding has less to learn from.</li>
  <li>Remarketing audiences get smaller.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Respecting a "no" is the law, not an option. The marketer's job is to make the banner honest and clear, collect data properly from people who say yes, and use modelling and first-party data to understand the rest.</p>
</div>

<h2>Consent management platforms</h2>
<p>A <strong>consent management platform</strong> (CMP) shows the cookie banner, stores each visitor's choice and tells your tags what is allowed. Popular CMPs include Cookiebot, CookieYes, Usercentrics, OneTrust and Didomi. For advertisers using Google's ad products in the European Economic Area, Google requires a Google-certified CMP.</p>
<p>A fair banner gives equal weight to "Accept" and "Reject", explains purposes in plain words and does not pre-tick boxes. Regulators in several EU countries have fined companies for tricky banners.</p>

<h2>Google Consent Mode v2</h2>
<p><strong>Consent Mode</strong> is a way for your CMP to tell Google's tags (GA4, Google Ads, Floodlight) what the visitor agreed to. Since March 2024, Google requires <strong>Consent Mode v2</strong> for advertisers who use audiences, remarketing and conversion measurement for users in the EEA. It uses four main signals:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Signal</th><th>Controls</th></tr></thead>
  <tbody>
    <tr><td><code>analytics_storage</code></td><td>Analytics cookies (GA4)</td></tr>
    <tr><td><code>ad_storage</code></td><td>Advertising cookies</td></tr>
    <tr><td><code>ad_user_data</code></td><td>Sending user data to Google for advertising</td></tr>
    <tr><td><code>ad_personalization</code></td><td>Using data for personalised ads and remarketing</td></tr>
  </tbody>
</table>
</div>

<h3>Basic vs advanced consent mode</h3>
<ul>
  <li><strong>Basic:</strong> Google tags do not load at all until the visitor consents. No data from people who decline.</li>
  <li><strong>Advanced:</strong> Google tags load but, without consent, send only cookieless "pings" (no identifiers). Google uses these with machine learning to <strong>model</strong> the conversions and behaviour of people who declined, filling some of the gap in reports.</li>
</ul>
<p>Which one to use is a legal and business decision. Many companies follow their legal team's advice here, so as a marketer you mainly need to understand the difference and check it is set up correctly.</p>

<h2>Checking that consent mode works</h2>
<ol>
  <li>Open the site in a private window and click "Reject".</li>
  <li>Use GTM Preview (Tag Assistant): the Consent tab shows the default and updated consent state for each signal.</li>
  <li>In Google Ads, check the consent mode status in the conversion diagnostics; in GA4, check that data still arrives after "Accept".</li>
</ol>

<h2>Other privacy-friendly measurement</h2>
<ul>
  <li><strong>First-party data:</strong> information customers share with you directly (account sign-ups, newsletter subscribers, purchases). With consent, it can power <strong>enhanced conversions</strong> in Google Ads and the <strong>Conversions API</strong> in Meta, which match conversions using hashed (scrambled) email addresses instead of cookies.</li>
  <li><strong>Server-side tracking:</strong> sending data from your server instead of the browser, giving more control over what is shared. It still requires consent where the law says so.</li>
  <li><strong>Cookieless analytics tools</strong> like Plausible, Fathom or Matomo (configured without cookies) can sometimes run without consent under certain national rules, but get legal advice first.</li>
  <li><strong>Aggregated measurement</strong>: marketing mix modelling and lift tests do not need to follow individuals at all.</li>
</ul>

<h2>And third-party cookies?</h2>
<p>For years the industry prepared for Google Chrome to remove third-party cookies. In 2025 Google changed course: Chrome keeps third-party cookies, and Google retired most of its Privacy Sandbox replacement technologies. Safari and Firefox still block third-party cookies by default, and consent rules still apply everywhere. The lesson for marketers: build on first-party data and consent, not on third-party cookies.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Never send personal data like names, emails or phone numbers to GA4 (for example in a URL like /thank-you?email=anna@example.com). It breaks Google's terms and privacy law. Check thank-you page URLs and form setups for this mistake.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Consent rules mean many visitors are not tracked with cookies. That is normal and legal.</li>
  <li>A CMP manages consent; Google Consent Mode v2 passes the choices to Google tags.</li>
  <li>Basic mode blocks tags without consent; advanced mode sends cookieless pings used for modelling.</li>
  <li>First-party data, enhanced conversions, server-side tracking and aggregated methods help measure responsibly.</li>
</ul>
`,
  quiz: [
    {
      q: "What does a consent management platform (CMP) do?",
      options: [
        "Shows the cookie banner, stores choices and tells tags what is allowed",
        "Runs Google Ads campaigns",
        "Writes blog posts",
        "Speeds up the website",
      ],
      answer: 0,
      explain: "A CMP handles the consent banner and communicates choices to tags.",
    },
    {
      q: "In advanced consent mode, what happens when a visitor declines cookies?",
      options: [
        "They are tracked with cookies anyway",
        "Google tags send cookieless pings used to model behaviour and conversions",
        "The website closes",
        "Nothing is ever loaded on any page",
      ],
      answer: 1,
      explain: "Advanced mode sends cookieless signals, enabling conversion modelling.",
    },
    {
      q: "Which consent signal controls personalised ads and remarketing?",
      options: ["analytics_storage", "ad_personalization", "functionality_storage", "security_storage"],
      answer: 1,
      explain: "ad_personalization covers using data for personalised advertising.",
    },
    {
      q: "What did Google decide about third-party cookies in Chrome in 2025?",
      options: [
        "They were removed completely",
        "Chrome keeps them, and most Privacy Sandbox technologies were retired",
        "They became mandatory on every site",
        "They only work on mobile",
      ],
      answer: 1,
      explain: "Google changed course. Building on first-party data and consent is still the right strategy.",
    },
    {
      q: "Which is a privacy mistake you must avoid?",
      options: [
        "Using UTM tags",
        "Sending email addresses to GA4 in page URLs",
        "Using a cookie banner",
        "Asking for consent",
      ],
      answer: 1,
      explain: "Personal data must never be sent to GA4.",
    },
  ],
};
