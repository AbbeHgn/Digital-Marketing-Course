export default {
  title: "How paid search works: auctions, Quality Score and Ad Rank",
  description:
    "Learn how Google Ads works for beginners: what SEM and PPC mean, how the ad auction decides who shows and what they pay, and how Quality Score and Ad Rank let small budgets beat big ones.",
  minutes: 12,
  body: /* html */ `
<p class="lead">SEO earns free clicks slowly. Paid search buys clicks right now. When you search for "plumber Gothenburg" and see results labelled "Sponsored" at the top, those businesses are paying for each click. This module teaches you how to run those ads well, starting with how the auction behind them works.</p>

<h2>SEM, PPC and paid search: the words</h2>
<ul>
  <li><strong>SEM</strong> (search engine marketing): marketing on search engines. Today it almost always means paid search ads.</li>
  <li><strong>PPC</strong> (pay per click): a buying model where you pay when someone clicks. Search ads are the classic PPC ads, but social ads can be PPC too.</li>
  <li><strong>Google Ads</strong>: Google's advertising platform. It runs ads on Google Search, YouTube, Gmail, Google Maps, the Discover feed, AI Overviews and AI Mode, and millions of partner websites and apps.</li>
  <li><strong>Microsoft Advertising</strong>: the same idea for Bing, which also powers ads in Microsoft Copilot. Smaller audience, often cheaper clicks.</li>
</ul>

<h2>Why paid search is so powerful</h2>
<p>Most advertising interrupts people. Search ads appear when someone is <strong>actively looking</strong> for what you sell. A person searching "emergency plumber gothenburg" at 11 pm has a problem and a credit card. That intent is why search is often the first paid channel a business tries, and why it can be very profitable.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>With search ads you do not buy space. You buy <strong>moments of intent</strong>. Your job is to show up for the searches that lead to customers, and not pay for the ones that do not.</p>
</div>

<h2>The auction, step by step</h2>
<p>Every time someone searches, Google runs an <strong>auction</strong> in a fraction of a second:</p>
<ol>
  <li>Google finds all advertisers whose keywords match the search.</li>
  <li>It checks each ad is allowed and relevant.</li>
  <li>It calculates an <strong>Ad Rank</strong> for each ad.</li>
  <li>Ads with high enough Ad Rank are shown, in order. The rest do not show for that search.</li>
  <li>When someone clicks, the advertiser pays, usually <strong>less than their maximum bid</strong>: roughly just enough to beat the Ad Rank of the advertiser below them.</li>
</ol>

<h2>Ad Rank: why money is not everything</h2>
<p>Ad Rank is not just the highest bid. Google combines several factors:</p>
<ul>
  <li><strong>Your bid</strong>: the most you are willing to pay for a click (set by you or by automated bidding).</li>
  <li><strong>Ad quality</strong>: how relevant and useful your ad and landing page are likely to be.</li>
  <li><strong>Ad Rank thresholds</strong>: minimum quality levels an ad must reach to show at all.</li>
  <li><strong>Context of the search</strong>: device, location, time, the words used, other results on the page.</li>
  <li><strong>Assets</strong>: extra information like sitelinks and phone numbers that make your ad more useful.</li>
</ul>
<p>This is good news for small businesses. Google earns money only when people click, so it rewards ads people want to click. A relevant ad with a great landing page can rank above a bigger competitor and pay less per click.</p>

<h2>Quality Score</h2>
<p><strong>Quality Score</strong> is a 1 to 10 rating Google shows for each keyword. It is a diagnostic tool (not used directly in the auction), and it is made of three parts:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Component</th><th>Question it answers</th><th>How to improve it</th></tr></thead>
  <tbody>
    <tr><td><strong>Expected click-through rate</strong></td><td>How likely are people to click this ad for this keyword?</td><td>Stronger, more specific ad text; use the search words in headlines</td></tr>
    <tr><td><strong>Ad relevance</strong></td><td>Does the ad match the meaning of the search?</td><td>Tighter ad groups with closely related keywords</td></tr>
    <tr><td><strong>Landing page experience</strong></td><td>Does the page deliver what the ad promised, quickly and clearly?</td><td>Send people to the most specific page, fast on mobile</td></tr>
  </tbody>
</table>
</div>

<h2>A worked example</h2>
<p>Two shops bid on "running shoes for women".</p>
<ul>
  <li><strong>Shop A</strong> bids 15 kr, but its ad says "Sports equipment sale" and links to its homepage. Quality is low.</li>
  <li><strong>Shop B</strong> bids 10 kr. Its ad says "Women's Running Shoes, Free Returns" and links straight to the women's running shoe page. Quality is high.</li>
</ul>
<p>Shop B can win the higher position <em>and</em> pay less per click, because its ad is more useful to the searcher. Quality is the cheapest way to lower your costs.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Before you write a single ad, look at what competitors run. Search your keywords, and use the free Google Ads Transparency Center to see every ad an advertiser shows on Google and YouTube.</p>
</div>

<h2>What does a click cost?</h2>
<p>It depends on competition and how much a customer is worth. Clicks for "insurance" or "lawyer" can cost hundreds of kronor, because one customer is worth thousands. Clicks for a niche hobby product may cost a few kronor. Google's Keyword Planner shows estimated bid ranges for your keywords.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Google Ads makes it easy to spend money fast. Its default settings are designed to spend your budget, not necessarily to make you a profit. In the next lessons you will learn the settings to check before you launch anything.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Paid search shows ads to people actively searching. You usually pay per click.</li>
  <li>Every search triggers an auction. Ad Rank decides who shows and in what order.</li>
  <li>Ad Rank combines bid, quality, thresholds, context and assets, so quality can beat money.</li>
  <li>Quality Score (1 to 10) is a diagnostic built from expected CTR, ad relevance and landing page experience.</li>
</ul>
`,
  quiz: [
    {
      q: "What does PPC stand for?",
      options: ["Pay per click", "Price per campaign", "Paid public content", "Pay per customer"],
      answer: 0,
      explain: "PPC means you pay each time someone clicks your ad.",
    },
    {
      q: "Why are search ads often effective?",
      options: [
        "They are always the cheapest ads",
        "They appear when people are actively looking for something",
        "They do not need a website",
        "They are shown to everyone in a country",
      ],
      answer: 1,
      explain: "Search ads reach people at a moment of intent.",
    },
    {
      q: "Which is NOT one of the three Quality Score components?",
      options: ["Expected click-through rate", "Ad relevance", "Landing page experience", "Number of followers"],
      answer: 3,
      explain: "Quality Score is made of expected CTR, ad relevance and landing page experience.",
    },
    {
      q: "How can an advertiser with a lower bid appear above one with a higher bid?",
      options: [
        "It is not possible",
        "By having a more relevant, higher-quality ad and landing page",
        "By posting more on social media",
        "By using a longer company name",
      ],
      answer: 1,
      explain: "Ad Rank includes quality, so relevance can beat a bigger bid.",
    },
    {
      q: "When you win a click, what do you usually pay?",
      options: [
        "Exactly your maximum bid",
        "Double your maximum bid",
        "Usually less than your maximum bid, about what is needed to beat the next advertiser",
        "Nothing, the first click is free",
      ],
      answer: 2,
      explain: "The actual cost per click is often lower than your maximum bid.",
    },
  ],
};
