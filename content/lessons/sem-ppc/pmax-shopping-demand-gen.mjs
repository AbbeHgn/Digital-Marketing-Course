export default {
  title: "Performance Max, Shopping and Demand Gen campaigns",
  description:
    "Beyond search ads: how Google Shopping and Merchant Center work, what Performance Max does, when to use Demand Gen and YouTube, and how AI Max and ads in AI Mode change Google Ads in 2026.",
  minutes: 13,
  body: /* html */ `
<p class="lead">Search ads are the core of Google Ads, but Google has many more places to show your ads: product listings with images, YouTube, Gmail, Discover, Maps and now AI-powered search. This lesson explains the campaign types that reach them and when each one makes sense.</p>

<h2>Shopping ads and Merchant Center</h2>
<p><strong>Shopping ads</strong> show a product image, title, price and store name, often in a carousel above or beside search results, and in the Shopping tab. They are essential for webshops because shoppers see the product and price before they click.</p>
<p>Shopping ads do not use keywords. Instead they use a <strong>product feed</strong>: a list of all your products with title, description, price, image, availability and other details, uploaded to <strong>Google Merchant Center</strong>. Platforms like Shopify and WooCommerce can sync the feed automatically.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>In Shopping, <strong>your product feed is your keyword list and your ad copy</strong>. Clear product titles with the words people search for ("Women's waterproof trail running shoe, size 38, blue") make a huge difference. Feed optimisation is a valued skill in e-commerce jobs.</p>
</div>
<p>Merchant Center also lets products appear in <strong>free listings</strong> on the Shopping tab, so every webshop should set it up even before paying for ads.</p>

<h2>Performance Max (PMax)</h2>
<p><strong>Performance Max</strong> is one campaign that runs across all of Google's channels: Search, Shopping, YouTube, Display, Discover, Gmail and Maps. You provide:</p>
<ul>
  <li>A goal and a budget (it uses Smart Bidding).</li>
  <li><strong>Assets</strong>: headlines, descriptions, images, logos and videos (Google can create some from your site if you do not supply them).</li>
  <li><strong>Audience signals</strong>: hints about who your customers are, such as your customer list or website visitors. They are starting points, not strict limits.</li>
  <li>For shops, a product feed from Merchant Center.</li>
</ul>
<p>Google's AI then decides where to show what, to whom. PMax can work very well for webshops with good conversion tracking. Its weakness is transparency: you see less about where money goes, although Google has added more reporting (channel performance, search term insights and placement data) over time.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>PMax will happily take credit for sales that would have happened anyway, for example people already searching your brand name. Use <strong>brand exclusions</strong> or keep a separate brand Search campaign, and judge PMax by total business results, not only its own reports.</p>
</div>

<h2>Demand Gen</h2>
<p><strong>Demand Gen</strong> campaigns show visual ads (images, carousels and videos) on YouTube (including Shorts), Discover, Gmail and, since Google retired standalone Display campaigns in 2026, the Google display network of partner websites and apps. They are built to create interest in people who are not searching yet, a bit like social media ads. You can target lookalike audiences, interests and your own customer lists.</p>

<h2>Video campaigns</h2>
<p>YouTube ads come in several formats: skippable in-stream ads (you usually pay only if someone watches 30 seconds or interacts), non-skippable ads, short bumper ads (6 seconds) and Shorts ads. They are mostly used for awareness and consideration, measured with views, reach and brand lift. Module 5 covers video advertising in more depth.</p>

<h2>AI Max and ads in AI search</h2>
<p>In 2025 and 2026 Google added AI to every part of search advertising:</p>
<ul>
  <li><strong>AI Max for Search</strong> expands Search campaigns to more relevant searches, tailors ad text and picks landing pages automatically. Google began moving eligible Search campaigns onto it in 2026, and it replaces the older Dynamic Search Ads.</li>
  <li><strong>Ads in AI Overviews and AI Mode</strong>: Search, Shopping and PMax ads can now appear inside or next to Google's AI answers. You do not buy these separately. Eligible campaigns (especially broad match, AI Max and PMax) can show there automatically.</li>
  <li>Other AI assistants have started selling ads too, for example ads in ChatGPT launched in 2026. It is early, but "AI search ads" is becoming a channel to watch.</li>
</ul>

<h2>Which campaign type when?</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Business</th><th>Start with</th><th>Then add</th></tr></thead>
  <tbody>
    <tr><td>Local service (plumber, dentist)</td><td>Search with call and location assets</td><td>Performance Max for local goals, Demand Gen for awareness</td></tr>
    <tr><td>Webshop</td><td>Shopping or PMax with a good feed, plus brand Search</td><td>Search for key categories, Demand Gen and YouTube</td></tr>
    <tr><td>B2B software</td><td>Search on problem and competitor keywords</td><td>Demand Gen with customer list lookalikes, YouTube demos</td></tr>
    <tr><td>New brand nobody searches for</td><td>Demand Gen and YouTube to create interest</td><td>Search once people start searching</td></tr>
  </tbody>
</table>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Google's free <strong>Skillshop</strong> certifications (Search, Display, Video, Shopping, Apps and Measurement) cover each campaign type in detail. They take a few hours each and look great on a junior CV. Module 18 (Career Launch) has the full list.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Shopping ads run on a product feed in Merchant Center. Feed quality is everything.</li>
  <li>Performance Max runs across all Google channels using AI, assets and audience signals.</li>
  <li>Demand Gen creates demand with visual ads on YouTube, Discover, Gmail and display partners.</li>
  <li>AI Max and ads in AI Overviews and AI Mode are now part of Google search advertising.</li>
</ul>
`,
  quiz: [
    {
      q: "What do Shopping ads use instead of keywords?",
      options: ["Hashtags", "A product feed from Google Merchant Center", "Email lists", "Video views"],
      answer: 1,
      explain: "The product feed tells Google what you sell, so titles and data quality matter.",
    },
    {
      q: "Which campaign type runs across all Google channels from one campaign?",
      options: ["Search", "Performance Max", "Shopping", "Call-only"],
      answer: 1,
      explain: "Performance Max uses AI to place ads across Search, YouTube, Display, Discover, Gmail and Maps.",
    },
    {
      q: "What are audience signals in Performance Max?",
      options: [
        "Strict limits on who can see ads",
        "Hints about likely customers that guide the AI",
        "Sound effects in video ads",
        "The campaign budget",
      ],
      answer: 1,
      explain: "Signals are starting points. PMax can go beyond them.",
    },
    {
      q: "A new brand that nobody searches for yet wants to grow. Which campaign type fits best first?",
      options: ["Brand Search", "Demand Gen and YouTube", "Shopping only", "None"],
      answer: 1,
      explain: "Demand Gen and YouTube create interest in people who are not searching yet.",
    },
    {
      q: "Why should you be careful about Performance Max and brand searches?",
      options: [
        "PMax cannot show on Search",
        "PMax may take credit for brand sales that would have happened anyway",
        "Brand searches are banned",
        "PMax only shows on YouTube",
      ],
      answer: 1,
      explain: "Use brand exclusions or a separate brand campaign and judge total results.",
    },
  ],
};
