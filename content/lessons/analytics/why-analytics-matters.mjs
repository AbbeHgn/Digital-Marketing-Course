export default {
  title: "Why analytics matters and what GA4 measures",
  description:
    "An introduction to web analytics and Google Analytics 4 for beginners: what GA4 is, how its event-based data model works, accounts and properties, and the questions analytics answers.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Every channel you have learned so far ends at the same place: a website. Web analytics shows what happens there. Which channels bring visitors who buy? Where do people give up? Which pages work? Without analytics, marketing is guessing. With it, you can prove what works and fix what does not.</p>

<h2>What web analytics answers</h2>
<ul>
  <li><strong>Acquisition:</strong> where do visitors come from? Google, ads, email, social, AI assistants?</li>
  <li><strong>Engagement:</strong> what do they do? Which pages do they read, how long do they stay?</li>
  <li><strong>Conversion:</strong> how many do what we want (buy, sign up, book), and from which sources?</li>
  <li><strong>Retention:</strong> do they come back?</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Analytics is not about collecting data, it is about making <strong>decisions</strong>. A good analyst starts with a question ("Which channel brings our cheapest customers?") and finds the data to answer it, rather than staring at dashboards hoping for insight.</p>
</div>

<h2>Google Analytics 4 in a nutshell</h2>
<p><strong>Google Analytics 4 (GA4)</strong> is the free analytics tool used by the majority of websites. It replaced the older Universal Analytics, which stopped collecting data in 2023. GA4 measures websites and apps together, and links easily with Google Ads, Search Console and BigQuery (Google's data warehouse).</p>
<p>Alternatives exist: privacy-focused tools like Matomo, Plausible and Piwik PRO, and product analytics tools like Mixpanel or Amplitude. But GA4 is the one employers expect you to know, so this module focuses on it.</p>

<h2>How GA4 is organised</h2>
<ul>
  <li><strong>Account:</strong> usually one per company.</li>
  <li><strong>Property:</strong> one per website or app (or one for a website and its app together). Reports live here.</li>
  <li><strong>Data stream:</strong> a source of data inside a property: a web stream for the website, an iOS or Android stream for apps. Each web stream has a <strong>Measurement ID</strong> that looks like G-XXXXXXX.</li>
</ul>

<h2>Everything is an event</h2>
<p>GA4 records everything as an <strong>event</strong>: a page view, a scroll, a click, a video play, a purchase. Each event can carry <strong>parameters</strong>, extra details such as the page title, the product name or the order value.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Event</th><th>Example parameters</th></tr></thead>
  <tbody>
    <tr><td>page_view</td><td>page_location, page_title</td></tr>
    <tr><td>scroll</td><td>percent_scrolled (90)</td></tr>
    <tr><td>generate_lead</td><td>form_name, value</td></tr>
    <tr><td>purchase</td><td>transaction_id, value, currency, items</td></tr>
  </tbody>
</table>
</div>
<p>This event model is flexible: you can track almost anything as long as you name it and send it.</p>

<h2>Users, sessions and engagement</h2>
<ul>
  <li><strong>Users:</strong> the number of people (strictly, browsers or devices, unless they log in) who visited.</li>
  <li><strong>Sessions:</strong> visits. One user can have many sessions. A session ends after 30 minutes of inactivity by default.</li>
  <li><strong>Engaged session:</strong> a session that lasted longer than 10 seconds, had a key event, or viewed two or more pages.</li>
  <li><strong>Engagement rate:</strong> engaged sessions divided by all sessions. The opposite is the <strong>bounce rate</strong>.</li>
  <li><strong>Average engagement time:</strong> how long the page was actually in focus on screen.</li>
</ul>

<h2>The main reports</h2>
<p>In the left menu of GA4 you will find:</p>
<ul>
  <li><strong>Home and Realtime:</strong> a quick overview and what is happening right now (great for testing tracking).</li>
  <li><strong>Reports → Acquisition:</strong> where users and sessions come from (the <em>Traffic acquisition</em> report is the one you will use most).</li>
  <li><strong>Reports → Engagement:</strong> events, pages and screens, landing pages.</li>
  <li><strong>Reports → Monetization:</strong> e-commerce purchases and revenue.</li>
  <li><strong>Explore:</strong> build your own analyses: funnels, paths, segments and free-form tables.</li>
  <li><strong>Advertising:</strong> attribution and conversion paths.</li>
</ul>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Google offers a free <strong>GA4 demo account</strong> with real data from the Google Merchandise Store (search "Google Analytics demo account"). Open it, go to Reports → Acquisition → Traffic acquisition, and answer: which channel brought the most sessions last month, and which had the highest engagement rate?</p>
</div>

<h2>Important settings to check on any new property</h2>
<ul>
  <li><strong>Data retention:</strong> the default is 2 months for detailed exploration data. Change it to 14 months in Admin → Data collection and modification → Data retention.</li>
  <li><strong>Internal traffic filter:</strong> exclude visits from your own office so colleagues do not inflate numbers.</li>
  <li><strong>Google Ads and Search Console links:</strong> connect them in Admin so data flows between tools.</li>
  <li><strong>Enhanced measurement:</strong> on by default; it records scrolls, outbound clicks, site search, file downloads and video plays automatically.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>GA4 numbers will never match your ad platforms, your CRM or your shop system exactly. Consent choices, ad blockers, different attribution rules and time zones all cause gaps. Aim for numbers that are consistent and trustworthy for decisions, not perfect.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Analytics answers where visitors come from, what they do, whether they convert and whether they return.</li>
  <li>GA4 is organised into accounts, properties and data streams.</li>
  <li>Everything in GA4 is an event with parameters.</li>
  <li>Know users, sessions, engaged sessions and engagement rate, and set data retention to 14 months.</li>
</ul>
`,
  quiz: [
    {
      q: "How does GA4 record a page view, a scroll and a purchase?",
      options: ["As sessions", "As events", "As cookies only", "As keywords"],
      answer: 1,
      explain: "GA4 uses an event-based model. Everything is an event with parameters.",
    },
    {
      q: "Which counts as an engaged session in GA4?",
      options: [
        "Any visit at all",
        "A visit longer than 10 seconds, with a key event or with 2+ page views",
        "Only visits that end in a purchase",
        "Only visits from Google",
      ],
      answer: 1,
      explain: "Any one of those three conditions makes a session engaged.",
    },
    {
      q: "What should you change the default data retention setting to?",
      options: ["2 months", "14 months", "1 day", "It cannot be changed"],
      answer: 1,
      explain: "14 months keeps detailed data available for year-on-year analysis in Explore.",
    },
    {
      q: "Your GA4 numbers do not exactly match Meta Ads. What is the most likely explanation?",
      options: [
        "One tool is hacked",
        "Different attribution rules, consent, ad blockers and time zones cause gaps",
        "GA4 is broken",
        "Meta does not use data",
      ],
      answer: 1,
      explain: "Tools measure differently. Look for consistent trends, not perfect matches.",
    },
    {
      q: "What does a data stream's Measurement ID look like?",
      options: ["UA-12345-1", "G-XXXXXXX", "AW-123", "#12345"],
      answer: 1,
      explain: "GA4 web streams have IDs starting with G-.",
    },
  ],
};
