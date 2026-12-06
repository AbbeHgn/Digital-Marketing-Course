export default {
  title: "Writing responsive search ads that get clicks",
  description:
    "How to write Google responsive search ads (RSAs): headline and description limits, ad strength, pinning, assets like sitelinks and callouts, and copywriting formulas that raise CTR.",
  minutes: 12,
  body: /* html */ `
<p class="lead">You have a split second to convince someone to click your ad instead of the others. In Google Search, the standard ad format is the <strong>responsive search ad</strong> (RSA). You write several headlines and descriptions, and Google mixes and matches them to find what works best.</p>

<h2>How a responsive search ad works</h2>
<ul>
  <li>Write up to <strong>15 headlines</strong>, each up to <strong>30 characters</strong>.</li>
  <li>Write up to <strong>4 descriptions</strong>, each up to <strong>90 characters</strong>.</li>
  <li>Add a <strong>final URL</strong> (the landing page) and two optional <strong>display path</strong> fields (up to 15 characters each), which make the shown URL look like <em>cykelverkstan.se/service/uppsala</em>.</li>
  <li>Google shows up to three headlines and two descriptions at a time, testing combinations and learning which ones perform best for each search.</li>
</ul>
<p>Aim for at least 8 to 10 headlines and all 4 descriptions. Google's <strong>Ad strength</strong> meter (Poor, Average, Good, Excellent) rates how varied and relevant your text is. It is a helpful guide, though not a direct ranking factor.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Because Google combines headlines in any order, <strong>every headline must make sense on its own</strong> and next to any other. Do not write a headline that only works as the second half of a sentence.</p>
</div>

<h2>What to put in your headlines</h2>
<p>Write a mix of different angles so Google has real choices:</p>
<ol>
  <li><strong>The keyword:</strong> "Bike Service in Uppsala". Matching the search makes the ad feel relevant, and Google bolds matching words.</li>
  <li><strong>The main benefit:</strong> "Ready the Same Day".</li>
  <li><strong>The price or offer:</strong> "Full Service from 495 kr".</li>
  <li><strong>Proof:</strong> "4.9★ from 600+ Reviews".</li>
  <li><strong>Differentiator:</strong> "Free Pickup in Central Uppsala".</li>
  <li><strong>Call to action:</strong> "Book Online in 60 Seconds".</li>
  <li><strong>Brand:</strong> "Cykelverkstan Uppsala".</li>
</ol>
<p>Descriptions expand on these: details of the offer, what happens next, guarantees and a call to action.</p>

<h2>Copywriting tips that work</h2>
<ul>
  <li><strong>Be specific.</strong> "Delivered in 24 hours" beats "Fast delivery". Numbers stand out.</li>
  <li><strong>Talk about the customer</strong>, not yourself: "Get Your Bike Back Tomorrow" vs "We Are Experienced Mechanics".</li>
  <li><strong>Match the intent.</strong> Someone searching "emergency" wants speed, someone searching "best" wants proof.</li>
  <li><strong>Remove doubts:</strong> free returns, no booking fee, warranty, cancel anytime.</li>
  <li><strong>Follow the rules:</strong> no excessive capitals ("FREE!!!"), no unproven claims like "the best in Sweden", and trademarks only where allowed.</li>
</ul>

<h2>Pinning</h2>
<p>You can <strong>pin</strong> a headline to position 1, 2 or 3 so it always shows there, for example a legal disclaimer or your brand. Pinning reduces the combinations Google can test, so use it sparingly.</p>

<h2>Assets: make your ad bigger</h2>
<p><strong>Assets</strong> (formerly called extensions) add extra information below your ad. They make the ad larger and more useful, and they are part of Ad Rank, so they can raise your position without raising your bid. The most useful ones:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Asset</th><th>What it adds</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Sitelinks</strong></td><td>Extra links to other pages</td><td>Prices · E-bike service · Book a time · Reviews</td></tr>
    <tr><td><strong>Callouts</strong></td><td>Short selling points</td><td>Free pickup · Same-day service · 12-month warranty</td></tr>
    <tr><td><strong>Structured snippets</strong></td><td>A list under a header</td><td>Services: Repairs, Tune-ups, Wheel building</td></tr>
    <tr><td><strong>Call</strong></td><td>A phone number or call button</td><td>Great for local services</td></tr>
    <tr><td><strong>Location</strong></td><td>Address and distance, from your Business Profile</td><td>Drottninggatan 5, Uppsala</td></tr>
    <tr><td><strong>Image</strong></td><td>A picture next to the ad</td><td>A photo of the workshop</td></tr>
    <tr><td><strong>Price and promotion</strong></td><td>Prices or a sale</td><td>20% off winter service</td></tr>
  </tbody>
</table>
</div>
<p>Add at least four sitelinks, four callouts, one structured snippet and, if relevant, call, location and image assets to every campaign.</p>

<h2>AI in ad writing</h2>
<p>Google Ads can generate headlines and descriptions from your website, and with AI Max turned on it can tailor text to each search automatically. Use these as a starting point, but always review them. AI-written ads can be generic or make claims the business cannot keep.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Pick a local café. Write 10 headlines (max 30 characters each) and 4 descriptions (max 90 characters) for the search "brunch near me". Count the characters (Google Docs or any character counter helps). Make sure each headline works alone.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>The ad and the landing page are one experience. If the ad says "from 495 kr", that price must be easy to find on the page. Broken promises kill conversion rates and Quality Score.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>RSAs: up to 15 headlines (30 characters) and 4 descriptions (90 characters). Google tests combinations.</li>
  <li>Each headline must work on its own. Mix keyword, benefit, offer, proof and call to action.</li>
  <li>Assets like sitelinks, callouts and calls make ads bigger and help Ad Rank.</li>
  <li>Review AI-generated text before it goes live.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the maximum length of a responsive search ad headline?",
      options: ["15 characters", "30 characters", "90 characters", "150 characters"],
      answer: 1,
      explain: "Headlines can be up to 30 characters. Descriptions up to 90.",
    },
    {
      q: "Why must each headline make sense on its own?",
      options: [
        "Because Google combines headlines in different orders",
        "Because only one headline is ever shown",
        "Because headlines are read aloud",
        "It does not matter",
      ],
      answer: 0,
      explain: "Google mixes and matches headlines, so any combination must read well.",
    },
    {
      q: "Which headline is the strongest?",
      options: ["We Are a Company", "Quality Services", "Bike Service Ready Same Day", "CLICK HERE NOW!!!"],
      answer: 2,
      explain: "It is specific, relevant to the search and focused on the customer's benefit.",
    },
    {
      q: "What do sitelink assets add to an ad?",
      options: ["Extra links to other pages on the site", "A video", "A lower budget", "A new keyword"],
      answer: 0,
      explain: "Sitelinks give searchers more ways into the site and make the ad bigger.",
    },
  ],
};
