export default {
  title: "Google Ads account structure: campaigns, ad groups, keywords and ads",
  description:
    "How a Google Ads account is organised: account, campaigns, ad groups, keywords, ads and assets. Learn which settings live where and how to structure a simple, effective account.",
  minutes: 12,
  body: /* html */ `
<p class="lead">A messy Google Ads account wastes money and is impossible to improve. A clean one makes problems obvious. In this lesson you will learn the building blocks of an account and how professionals organise them.</p>

<h2>The building blocks</h2>
<p>A Google Ads account works like a set of folders inside folders:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Level</th><th>What it is</th><th>Main settings here</th></tr></thead>
  <tbody>
    <tr><td><strong>Account</strong></td><td>One per business, linked to billing</td><td>Payment, time zone, currency, conversion tracking, linked tools (GA4, Merchant Center)</td></tr>
    <tr><td><strong>Campaign</strong></td><td>A group with one goal and one budget</td><td>Campaign type, daily budget, bidding strategy, locations, languages, schedule, networks</td></tr>
    <tr><td><strong>Ad group</strong></td><td>A theme inside the campaign</td><td>Keywords, ads, sometimes its own bids</td></tr>
    <tr><td><strong>Keywords</strong></td><td>The searches you want to show for</td><td>Match types, negative keywords</td></tr>
    <tr><td><strong>Ads</strong></td><td>What people see</td><td>Headlines, descriptions, final URL</td></tr>
    <tr><td><strong>Assets</strong></td><td>Extra info added to ads</td><td>Sitelinks, callouts, calls, location, images</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p><strong>Budget, bidding and targeting live at the campaign level.</strong> So if two things need different budgets, different locations or different goals, they belong in different campaigns.</p>
</div>

<h2>Choosing the campaign type</h2>
<p>When you create a campaign, Google asks for an objective and a type. The main types in 2026:</p>
<ul>
  <li><strong>Search:</strong> text ads on Google search results. The best place to start for most businesses. Many Search campaigns now use <strong>AI Max</strong> features that expand to more searches and adapt the ad text automatically (covered later).</li>
  <li><strong>Performance Max:</strong> one campaign that runs across all Google channels, driven by AI.</li>
  <li><strong>Shopping:</strong> product ads with image and price, built from a product feed in Google Merchant Center.</li>
  <li><strong>Demand Gen:</strong> visual ads on YouTube, Discover, Gmail and Google's display network. Google moved the old Display campaign type into Demand Gen during 2026.</li>
  <li><strong>Video:</strong> YouTube ads for reach and awareness.</li>
  <li><strong>App:</strong> promotes app installs and actions.</li>
</ul>

<h2>Important campaign settings</h2>
<ul>
  <li><strong>Networks:</strong> new Search campaigns may include the Search Partner network and the Display network by default. For a first campaign, untick Display. Showing text ads on random websites rarely works.</li>
  <li><strong>Locations:</strong> choose where customers are. Then check the location option: "Presence: people in or regularly in your targeted locations" is usually safer than also including people who are just interested in the location.</li>
  <li><strong>Budget:</strong> a daily average. Google can spend up to twice the daily budget on a busy day but will not exceed about 30.4 times the daily budget in a month.</li>
  <li><strong>Ad schedule:</strong> for example, a business that answers phones 8 to 17 may only want call-focused ads during those hours.</li>
</ul>

<h2>Structuring campaigns and ad groups</h2>
<p>Good structure follows how the <strong>business</strong> makes money and how <strong>customers</strong> search. Common ways to split campaigns:</p>
<ul>
  <li><strong>By product or service line</strong>: a separate campaign for "bike repair" and "bike sales", because margins differ.</li>
  <li><strong>Brand vs non-brand</strong>: searches for your own name ("cykelverkstan") are cheap and convert very well. Keep them separate so they do not hide how the rest performs.</li>
  <li><strong>By location</strong>: if different cities have different budgets or offers.</li>
</ul>
<p>Inside each campaign, create ad groups around <strong>tight themes</strong>: each ad group gets a handful of closely related keywords and ads written for exactly those searches.</p>

<h2>An example account</h2>
<pre><code>Account: Cykelverkstan Uppsala
├── Campaign: Brand  (budget 50 kr/day)
│   └── Ad group: Brand name
├── Campaign: Repairs – Search  (budget 300 kr/day)
│   ├── Ad group: Bike service      → bike service uppsala, cykelservice uppsala
│   ├── Ad group: Puncture repair   → bike puncture repair, flat tyre fix bike
│   └── Ad group: E-bike service    → e-bike service uppsala, elcykel service
└── Campaign: Bikes for sale – Shopping  (budget 200 kr/day)</code></pre>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Do not split too much. Automated bidding learns from conversions, and it learns faster with more data in fewer campaigns. A modern rule of thumb: split only when you need different budgets, goals, locations or messages. Fewer, well-fed campaigns usually beat dozens of tiny ones.</p>
</div>

<h2>Conversion tracking comes first</h2>
<p>Before launching anything, set up <strong>conversion tracking</strong> so Google Ads knows which clicks turned into customers: purchases, form leads, calls or bookings. You can import key events from GA4 or use the Google tag directly. Without it you cannot tell good keywords from bad ones, and smart bidding has nothing to learn from. Module 4 shows how to set this up with Google Tag Manager.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>When creating a new account, Google may push you into "Smart" or simplified campaigns, or ask you to create an ad straight away. Look for the option to switch to <strong>Expert mode</strong> so you can see and control all the settings described here.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Account → campaigns → ad groups → keywords and ads, plus assets.</li>
  <li>Budget, bidding, locations and networks are set per campaign.</li>
  <li>Split campaigns by business needs (products, brand vs non-brand, locations), and keep ad groups tightly themed.</li>
  <li>Set up conversion tracking before spending money.</li>
</ul>
`,
  quiz: [
    {
      q: "At which level do you set the daily budget and bidding strategy?",
      options: ["Account", "Campaign", "Ad group", "Ad"],
      answer: 1,
      explain: "Budget, bidding, locations and networks are campaign settings.",
    },
    {
      q: "Why keep brand searches in a separate campaign?",
      options: [
        "Google requires it",
        "Brand searches are cheap and convert well, so mixing them hides how other keywords perform",
        "Brand keywords cannot be used in ads",
        "To spend more money",
      ],
      answer: 1,
      explain: "Separating brand and non-brand gives you an honest view of each.",
    },
    {
      q: "What should you set up before launching any campaign?",
      options: ["A TikTok account", "Conversion tracking", "A podcast", "A new logo"],
      answer: 1,
      explain: "Without conversion tracking you cannot judge results or use smart bidding well.",
    },
    {
      q: "In 2026, which campaign type replaced the old standalone Display campaigns?",
      options: ["Search", "Shopping", "Demand Gen", "App"],
      answer: 2,
      explain: "Google moved Display campaigns into Demand Gen during 2026.",
    },
    {
      q: "Which statement about ad groups is best practice?",
      options: [
        "Put all keywords in one ad group",
        "Group a handful of closely related keywords with ads written for them",
        "Create one ad group per keyword, always",
        "Ad groups do not matter",
      ],
      answer: 1,
      explain: "Tight themes make ads more relevant, which helps quality and results.",
    },
  ],
};
