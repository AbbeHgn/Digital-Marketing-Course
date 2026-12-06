export default {
  title: "Auction theory: why you rarely pay your bid",
  description:
    "How Google Ads and Meta ad auctions really work: Ad Rank, quality, second-price logic, reserve prices, and why relevance is cheaper than money. With an interactive auction simulator.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Every time someone searches on Google or scrolls Instagram, an auction runs in a fraction of a second. Beginners think the highest bid wins. Experts know the auction rewards <em>relevance</em> as much as money, and that understanding this is the cheapest way to lower your costs.</p>

<h2>What the platforms are optimising for</h2>
<p>Ad platforms make money when ads are clicked or seen, but they lose money in the long run if ads annoy users, because users leave. So every auction balances three interests: the advertiser's bid, the chance the user will respond, and the user's experience. Bad ads must pay more to be shown. Good ads get a discount.</p>

<h2>The Google search auction</h2>
<p>Google ranks ads by <strong>Ad Rank</strong>. Google does not publish the exact formula, but it says Ad Rank depends on:</p>
<ul>
  <li>Your <strong>bid</strong> (set by you or by Smart Bidding for this specific auction).</li>
  <li><strong>Ad quality</strong>: expected click-through rate, ad relevance and landing page experience. The 1–10 Quality Score you see in the account is a summary of these, not the exact auction input.</li>
  <li><strong>Ad Rank thresholds</strong>: minimum quality levels an ad must reach to show at all, and to show at the top. They are higher for more valuable searches.</li>
  <li><strong>Context</strong>: the search terms, device, location, time and the other ads and results on the page.</li>
  <li><strong>Expected impact of assets</strong> such as sitelinks, callouts and images.</li>
</ul>
<p>The price you pay works like a <strong>second-price auction</strong>: you pay roughly the minimum needed to keep your position, meaning just enough to beat the Ad Rank of the advertiser below you (or the threshold), never more than your maximum bid.</p>
<div data-widget="ad-auction"></div>
<p>Play with the simulator. Notice two things. First, a higher quality score both raises your position <em>and</em> lowers your price. Second, Rival C bids the most but ranks low because its quality is poor.</p>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Improving relevance (tighter keyword-to-ad match, better landing pages, more compelling ads) is often a cheaper way to win auctions than raising bids. A 20% better quality signal can be worth more than a 20% higher bid, and it costs you nothing per click.</p>
</div>

<h2>The Meta auction</h2>
<p>Meta (Facebook, Instagram, Messenger, Threads, Audience Network) describes its auction with a public formula. The ad with the highest <strong>total value</strong> wins:</p>
<p><code>Total value = advertiser bid × estimated action rate + ad quality</code></p>
<ul>
  <li><strong>Bid:</strong> what you are willing to pay for your chosen result. With the default "highest volume" strategy, Meta bids for you.</li>
  <li><strong>Estimated action rate:</strong> Meta's prediction of how likely <em>this person</em> is to take the action you optimise for (a purchase, a lead). This is where Meta's AI does most of its work.</li>
  <li><strong>Ad quality:</strong> feedback from people who see or hide the ad, and signals of low quality such as clickbait, withheld information or engagement bait.</li>
</ul>
<p>So a highly relevant ad with a low bid can beat a high bid with a boring or annoying ad. This is why creative is now the main lever on Meta (lesson 6).</p>

<h2>Reserve prices and competition</h2>
<p>Auctions have floors. On Google these are the Ad Rank thresholds. In programmatic display, publishers set <strong>floor prices</strong>. And your actual price depends heavily on who else is bidding:</p>
<ul>
  <li><strong>Seasonality:</strong> CPMs and CPCs rise in November and December when every retailer competes for Black Friday and Christmas shoppers. Plan budgets and targets for it.</li>
  <li><strong>New competitors</strong> entering your keywords push up prices. The <em>Auction insights</em> report in Google Ads shows who you compete with, how often, and how often they rank above you.</li>
  <li><strong>Bidding on your brand name:</strong> if competitors bid on it, your brand CPC rises. If nobody does, brand clicks are usually very cheap because your relevance is unbeatable.</li>
</ul>

<h2>The winner's curse and bid shading</h2>
<p>In first-price auctions (you pay what you bid, common in programmatic display today), bidders who bid their full value overpay. Platforms and DSPs apply <strong>bid shading</strong>: they estimate the lowest bid that will still win and bid that instead. You rarely control this yourself, but it explains why the "bid" and the "price paid" are different numbers in reports.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A client's CPCs in Google Ads rose 35% in a month without any changes in the account. Conversion rate is stable. What do you check?</p>
  <details><summary>Show an expert answer</summary>
  <p>Look at Auction insights first: has a new competitor appeared, or has an existing one increased overlap rate and outranking share? Check seasonality (same period last year). Check Quality Score history and landing page speed, in case quality fell. Check whether Smart Bidding raised bids because the target CPA or ROAS was loosened, or because conversion values rose. Then decide: compete (improve ads and landing pages to win on quality, not just money), or shift budget to less contested keywords and channels.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Google ranks ads by Ad Rank: bid, ad quality, thresholds, context and assets. You pay just enough to keep your position.</li>
  <li>Meta picks the ad with the highest total value: bid × estimated action rate + ad quality.</li>
  <li>Relevance and quality lower your price and raise your position at the same time.</li>
  <li>Prices depend on competition and season. Use Auction insights to see who you are up against.</li>
</ul>
`,
  quiz: [
    {
      q: "In a Google search auction, how is the price you pay usually determined?",
      options: [
        "You always pay your maximum bid",
        "You pay roughly the minimum needed to beat the Ad Rank of the ad below you, never more than your max bid",
        "Everyone pays the same price",
        "The price is random",
      ],
      answer: 1,
      explain: "It works like a second-price auction: you pay what you need to keep your position.",
    },
    {
      q: "Meta's auction picks the ad with the highest total value. What is the formula?",
      options: [
        "Bid only",
        "Bid × estimated action rate + ad quality",
        "Budget × CTR",
        "Number of followers × bid",
      ],
      answer: 1,
      explain: "Meta combines your bid, the predicted chance this person will act, and ad quality.",
    },
    {
      q: "Your ad has a low quality score. What happens compared with a competitor with high quality?",
      options: [
        "Nothing, only bids matter",
        "You need a higher bid to reach the same position, and you pay more per click",
        "You always rank first",
        "Your ad gets a discount",
      ],
      answer: 1,
      explain: "Low quality lowers Ad Rank, so you need more money to compete and pay more per click.",
    },
    {
      q: "Which Google Ads report shows which competitors appear in the same auctions as you?",
      options: ["Search terms report", "Auction insights", "Change history", "Asset report"],
      answer: 1,
      explain: "Auction insights shows impression share, overlap rate, outranking share and more by competitor.",
    },
    {
      q: "Why do CPMs often rise in November and December?",
      options: [
        "Platforms raise prices on fixed dates",
        "More advertisers compete for the same users around Black Friday and Christmas, pushing auction prices up",
        "Fewer people use social media",
        "Ads are longer",
      ],
      answer: 1,
      explain: "Auction prices follow demand from advertisers. Seasonal peaks bring more competition.",
    },
    {
      q: "What is the cheapest way to lower CPCs without losing position?",
      options: [
        "Lower bids sharply",
        "Improve relevance: ad-to-keyword match, expected CTR and landing page experience",
        "Pause the campaign for a week",
        "Add more keywords",
      ],
      answer: 1,
      explain: "Better quality raises Ad Rank and lowers the price needed to keep a position.",
    },
  ],
};
