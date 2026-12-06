export default {
  title: "Data and targeting in a world with fewer cookies",
  description:
    "Programmatic targeting in 2026: first-, second- and third-party data, cookies and mobile IDs, why Chrome kept third-party cookies but signal loss continues, identity solutions, contextual targeting and retail data.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Programmatic advertising became powerful because of data: knowing something about the person or the context behind each impression. Privacy laws, browser changes and phone settings have made that data scarcer. This lesson explains the types of data, what changed and how targeting works today.</p>

<h2>First-, second- and third-party data</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>Where it comes from</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Zero-party data</strong></td><td>Information customers deliberately tell you</td><td>Preferences in a quiz or profile</td></tr>
    <tr><td><strong>First-party data</strong></td><td>Collected directly by you from your customers and visitors</td><td>Purchases, newsletter subscribers, website behaviour (with consent)</td></tr>
    <tr><td><strong>Second-party data</strong></td><td>Another company's first-party data shared through a partnership</td><td>A retailer's shopper segments, a publisher's reader data</td></tr>
    <tr><td><strong>Third-party data</strong></td><td>Collected by data companies from many sources and sold as segments</td><td>"In-market for cars" segments in a DSP</td></tr>
  </tbody>
</table>
</div>
<p>First-party data has become the most valuable, because it is accurate, collected with consent and not dependent on third-party cookies.</p>

<h2>Signal loss: what changed</h2>
<ul>
  <li><strong>Privacy laws</strong> like GDPR require consent for most tracking in the EU, and US states have their own privacy laws.</li>
  <li><strong>Safari and Firefox</strong> block third-party cookies by default and limit other tracking.</li>
  <li><strong>Apple's App Tracking Transparency</strong> (2021) asks iPhone users if apps may track them; most say no, so mobile advertising IDs are often unavailable.</li>
  <li><strong>Chrome:</strong> Google planned for years to remove third-party cookies, then reversed course. Since 2025, Chrome keeps third-party cookies and Google retired most of its Privacy Sandbox replacement technologies. But because of Safari, iOS, consent rules and ad blockers, a large share of impressions still has no reliable user identifier.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Chrome keeping cookies did not bring back the old world. Programmatic strategies in 2026 assume that many impressions are "unaddressable" (no ID) and combine first-party data, contextual targeting and modelling instead of relying on cookies.</p>
</div>

<h2>Targeting options today</h2>
<h3>Contextual targeting</h3>
<p>Target the <strong>content</strong> rather than the person: articles about running, videos about cooking, positive news about travel. Modern contextual tools use AI to understand the topic, sentiment and suitability of a page or video. It needs no personal data and fits naturally with what people are already interested in.</p>

<h3>First-party audiences</h3>
<p>Upload consented customer data (usually hashed email addresses) to a DSP to reach existing customers, exclude them, or build lookalikes. Identity solutions such as <strong>Unified ID 2.0</strong> and <strong>RampID</strong> help match these audiences across publishers when users have logged in.</p>

<h3>Publisher and retailer data</h3>
<p>Publishers with logged-in readers (news subscriptions, streaming accounts) and retailers with purchase data sell targeting through PMPs, curated deals and data clean rooms. Retail media data (Module 5) is especially valuable because it is based on real purchases.</p>

<h3>Third-party segments</h3>
<p>Still available in DSPs, but quality varies. Always ask how the data was collected, how fresh it is and whether it was collected with valid consent.</p>

<h3>Geography, device and time</h3>
<p>Location (city, postcode area, radius around a store), device type, operating system, time of day and weather are simple, privacy-friendly signals that still work well.</p>

<h2>Retargeting in programmatic</h2>
<p>Retargeting website visitors on the open web still works where there is consent and an identifier (for example on Chrome with consent, or with logged-in IDs). Expect smaller audiences than before, especially on iPhones, and combine it with contextual and first-party approaches.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Data quality varies enormously. Some third-party segments are little better than random. Test segments against a contextual or broad control group before spending a big budget on them.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Understanding data and privacy is one of the most valued skills in modern ad tech. Combine this lesson with the consent mode lesson in Module 4 and you can explain the whole picture in an interview: consent, first-party data, identity, contextual and modelling.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Zero- and first-party data are the most valuable; second-party comes from partners; third-party is bought.</li>
  <li>Signal loss comes from privacy laws, Safari/Firefox, Apple's ATT and consent; Chrome kept cookies but many impressions still lack IDs.</li>
  <li>Targeting today combines contextual, first-party audiences with identity solutions, publisher and retail data, and simple signals.</li>
  <li>Test third-party data and expect smaller retargeting pools.</li>
</ul>
`,
  quiz: [
    {
      q: "A shop's own purchase data about its customers is...",
      options: ["Third-party data", "First-party data", "Second-party data", "Contextual data"],
      answer: 1,
      explain: "First-party data is collected directly from your own customers.",
    },
    {
      q: "What did Google decide about third-party cookies in Chrome?",
      options: [
        "They were removed in 2024",
        "Chrome keeps them, and most Privacy Sandbox technologies were retired",
        "They became illegal worldwide",
        "They only work on iPhones",
      ],
      answer: 1,
      explain: "Google reversed its plan, but other signal loss remains.",
    },
    {
      q: "What is contextual targeting based on?",
      options: ["The person's browsing history", "The content of the page or video", "Their email address", "Their phone number"],
      answer: 1,
      explain: "Contextual targeting uses the content, not personal data.",
    },
    {
      q: "Why are many impressions still \"unaddressable\" in 2026?",
      options: [
        "Because ads are banned",
        "Because of Safari and Firefox blocking, Apple's ATT, consent choices and ad blockers",
        "Because DSPs stopped working",
        "Because all sites are private",
      ],
      answer: 1,
      explain: "Many users cannot be identified across sites, whatever Chrome does.",
    },
  ],
};
