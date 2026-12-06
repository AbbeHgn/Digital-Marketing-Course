export default {
  title: "Retail media and marketplace ads",
  description:
    "What retail media is and why it is the fastest-growing ad channel: Amazon Ads sponsored products, retailer ad networks, how they work, key metrics like ACoS and TACoS, and when brands should use them.",
  minutes: 11,
  body: /* html */ `
<p class="lead">When you search for "protein powder" on Amazon or a big online grocery store, the first products you see are often ads. That is <strong>retail media</strong>: advertising sold by retailers on their own websites, apps, stores and beyond. It has become one of the fastest-growing parts of digital advertising.</p>

<h2>What retail media is</h2>
<p>A <strong>retail media network</strong> (RMN) is a retailer that sells advertising to brands, using its own shoppers and purchase data. Examples:</p>
<ul>
  <li><strong>Amazon Ads:</strong> by far the largest, including Sponsored Products, Prime Video ads and the Amazon DSP.</li>
  <li><strong>Walmart Connect</strong>, Target's Roundel, Instacart, eBay and Etsy ads in the US.</li>
  <li>In Europe and the Nordics: marketplaces and retailers like Zalando, Bol, Allegro, Otto and grocery chains with their own ad networks.</li>
  <li>Delivery and travel apps (Uber, food delivery apps, booking sites) also sell ads to brands.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Retail media is powerful for two reasons: <strong>timing</strong> (people are shopping right now, wallet in hand) and <strong>closed-loop measurement</strong> (the retailer can see whether someone who saw the ad bought the product, because the sale happens on its own platform).</p>
</div>

<h2>The main ad formats</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Format</th><th>Where it shows</th><th>How it is bought</th></tr></thead>
  <tbody>
    <tr><td><strong>Sponsored products</strong></td><td>Inside search results and product pages, looking like normal listings</td><td>CPC, keywords or automatic targeting</td></tr>
    <tr><td><strong>Sponsored brands</strong></td><td>Banner with logo and several products at the top of results</td><td>CPC or CPM</td></tr>
    <tr><td><strong>Sponsored display</strong></td><td>On and off the retailer's site, retargeting shoppers</td><td>CPC or vCPM</td></tr>
    <tr><td><strong>Offsite / DSP</strong></td><td>Across the web, apps and streaming TV using the retailer's data</td><td>CPM, programmatic</td></tr>
    <tr><td><strong>In-store media</strong></td><td>Screens in physical stores</td><td>Flat fee or CPM</td></tr>
  </tbody>
</table>
</div>

<h2>How sponsored products work</h2>
<p>Sponsored products work much like Google search ads: a CPC auction on keywords. But there is a twist. Retailers usually only show ads for products that are <strong>in stock and have a competitive offer</strong>, and relevance is judged partly on how well the product sells. Good product pages (titles, images, reviews, ratings and price) are essential before spending on ads.</p>

<h2>Metrics: ACoS and TACoS</h2>
<p>Retail media uses a few special metrics:</p>
<ul>
  <li><strong>ACoS</strong> (advertising cost of sales) = ad spend / ad-attributed sales × 100. It is the inverse of ROAS: an ACoS of 25% equals a ROAS of 4.</li>
  <li><strong>TACoS</strong> (total advertising cost of sales) = ad spend / <em>total</em> sales (ads and organic) × 100. It shows whether ads are helping the whole business grow.</li>
  <li><strong>New-to-brand</strong>: the share of ad-driven buyers who have not bought the brand in the past year.</li>
</ul>
<p>Example: a brand spends 20,000 kr and gets 80,000 kr in ad-attributed sales. ACoS = 25%. Total sales including organic were 200,000 kr, so TACoS = 10%.</p>

<h2>Why ads help organic rankings on marketplaces</h2>
<p>On many marketplaces, sales help a product rank higher in normal (organic) results. Ads that bring sales for a new product can push it up organically, which then brings more sales without ads. That is why sellers often accept a high ACoS at launch and lower it later. Watching TACoS tells you whether this flywheel is working.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Retail media skills are in high demand and fewer marketers have them. If you are interested in e-commerce, try selling a few products on a marketplace or study Amazon Ads' free learning console. It is a strong niche to specialise in.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Every retailer has its own platform, rules and reports, and each one claims credit using its own data. A brand selling through ten retailers can drown in different dashboards. Focus on the retailers that drive most of the sales, and compare results using the same definitions.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Retail media is advertising sold by retailers using their shoppers and purchase data.</li>
  <li>Formats include sponsored products, sponsored brands, display, offsite DSP and in-store screens.</li>
  <li>ACoS = ad spend / ad sales; TACoS = ad spend / total sales.</li>
  <li>Strong product pages and stock come first; ads can then boost organic rankings.</li>
</ul>
`,
  quiz: [
    {
      q: "What makes retail media especially powerful?",
      options: [
        "It is always free",
        "Shoppers are ready to buy, and the retailer can link ads to real purchases",
        "It only works offline",
        "It needs no product information",
      ],
      answer: 1,
      explain: "Timing and closed-loop measurement are retail media's strengths.",
    },
    {
      q: "A brand spends 10,000 kr and gets 50,000 kr in ad-attributed sales. What is the ACoS?",
      options: ["5%", "20%", "50%", "500%"],
      answer: 1,
      explain: "ACoS = 10,000 / 50,000 × 100 = 20% (the same as a ROAS of 5).",
    },
    {
      q: "What does TACoS compare ad spend to?",
      options: ["Only ad-attributed sales", "Total sales, including organic", "The number of clicks", "The product price"],
      answer: 1,
      explain: "TACoS shows ads' cost relative to the whole business.",
    },
    {
      q: "What should a brand fix before spending on sponsored products?",
      options: [
        "Its TikTok bio",
        "Product titles, images, reviews, price and stock",
        "Its office furniture",
        "Nothing, ads fix everything",
      ],
      answer: 1,
      explain: "Retailers favour products that are in stock and convert well.",
    },
  ],
};
