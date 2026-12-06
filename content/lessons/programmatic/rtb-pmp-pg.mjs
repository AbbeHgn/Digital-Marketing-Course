export default {
  title: "Real-time bidding vs private marketplaces and programmatic guaranteed",
  description:
    "How programmatic deals work: open auction real-time bidding step by step, private marketplaces (PMPs), preferred deals and programmatic guaranteed, floor prices, first-price auctions and when to use each.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Programmatic ad space can be bought in several ways, from an open auction anyone can join to fixed, reserved deals with a single publisher. Knowing these deal types helps you balance price, quality, control and scale.</p>

<h2>Real-time bidding (RTB) step by step</h2>
<p>In the <strong>open auction</strong>, every impression is auctioned in real time. The whole process takes around 100 to 200 milliseconds, faster than a blink:</p>
<ol>
  <li>A person opens a web page or app with an ad slot.</li>
  <li>The publisher's systems send a <strong>bid request</strong> to SSPs and exchanges, with information such as the site, page context, ad size, device, approximate location and any available (consented) user identifiers.</li>
  <li>Exchanges pass the bid request to many DSPs.</li>
  <li>Each DSP checks whether the impression matches any campaign (targeting, brand safety, frequency, budget) and decides how much to bid.</li>
  <li>The highest valid bid wins. Today most exchanges use <strong>first-price auctions</strong>: the winner pays what it bid. (Older second-price auctions charged just above the second-highest bid.)</li>
  <li>The winning ad is delivered and shown on the page.</li>
</ol>
<p>Bid requests follow a common technical standard called <strong>OpenRTB</strong>, maintained by IAB Tech Lab.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>RTB means you can decide, <strong>for every single impression</strong>, whether it is worth buying and how much to pay. That precision is the core power of programmatic.</p>
</div>

<h2>The deal types</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Deal type</th><th>Who can buy</th><th>Price</th><th>Volume guaranteed?</th><th>Typical use</th></tr></thead>
  <tbody>
    <tr><td><strong>Open auction (RTB)</strong></td><td>Any buyer</td><td>Auction</td><td>No</td><td>Scale, efficiency, broad reach</td></tr>
    <tr><td><strong>Private marketplace (PMP)</strong></td><td>Invited buyers only</td><td>Auction, usually with a floor price</td><td>No</td><td>Premium publishers, better quality</td></tr>
    <tr><td><strong>Preferred deal</strong></td><td>One buyer gets first look</td><td>Fixed price</td><td>No</td><td>Priority access to good inventory</td></tr>
    <tr><td><strong>Programmatic guaranteed (PG)</strong></td><td>One buyer</td><td>Fixed price</td><td>Yes, reserved</td><td>Big campaigns, takeovers, CTV, sponsorships</td></tr>
  </tbody>
</table>
</div>
<p>Each deal is identified by a <strong>Deal ID</strong> that the publisher creates in its SSP and the buyer enters in the DSP.</p>

<h2>Choosing the right mix</h2>
<ul>
  <li><strong>Open auction</strong> gives the widest reach at the lowest prices, but quality varies. Use strong brand safety, fraud filters and inclusion or exclusion lists.</li>
  <li><strong>PMPs</strong> give access to premium publishers (big news, magazines, streaming) and their first-party data, with more transparency.</li>
  <li><strong>Programmatic guaranteed</strong> works like a traditional direct deal, but automated: perfect when you need guaranteed delivery on specific sites or CTV services.</li>
</ul>
<p>Many advertisers combine them: PG and PMPs for quality and key moments, open auction for efficient reach and retargeting.</p>

<h2>Curated marketplaces</h2>
<p>A growing trend is <strong>curation</strong>: SSPs or specialist companies package inventory from many publishers into deals (for example "premium Nordic news sites with high attention" or "sustainability content") and offer them via a single Deal ID. It combines the quality of PMPs with more scale.</p>

<h2>Floor prices and bidding</h2>
<p>Publishers set <strong>floor prices</strong>: the minimum CPM they accept. In the DSP, buyers set <strong>bids</strong> (a fixed CPM) or let the DSP's algorithm optimise bids towards a goal (for example cost per completed view or cost per acquisition), within limits.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>The cheapest open-auction inventory often hides low-quality sites built only to show ads ("made for advertising" sites), with many ads per page and little real attention. Cheap CPMs can mean expensive results. Always check placement reports.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>A premium Swedish news site offers you a PMP with a 120 kr floor CPM, while open auction display costs about 25 kr CPM. List three questions you would ask to decide whether the PMP is worth it (think viewability, audience, attention, brand safety and results).</p>
</div>

<h2>Summary</h2>
<ul>
  <li>RTB auctions each impression in about 100 to 200 ms; most auctions are now first-price.</li>
  <li>Deal types: open auction, private marketplace, preferred deal and programmatic guaranteed.</li>
  <li>Deal IDs connect publisher and buyer; curated marketplaces package quality inventory at scale.</li>
  <li>Balance quality, price, control and scale. Cheap inventory needs careful checks.</li>
</ul>
`,
  quiz: [
    {
      q: "Roughly how long does a real-time bidding auction take?",
      options: ["About 100 to 200 milliseconds", "About 10 seconds", "About 1 minute", "About 1 day"],
      answer: 0,
      explain: "The whole auction happens while the page loads.",
    },
    {
      q: "In a first-price auction, what does the winner pay?",
      options: ["Nothing", "What it bid", "The second-highest bid plus a little", "The floor price only"],
      answer: 1,
      explain: "First-price auctions charge the winning bid.",
    },
    {
      q: "Which deal type guarantees a reserved volume at a fixed price?",
      options: ["Open auction", "Private marketplace", "Preferred deal", "Programmatic guaranteed"],
      answer: 3,
      explain: "Programmatic guaranteed reserves inventory for one buyer at a fixed price.",
    },
    {
      q: "What is a private marketplace (PMP)?",
      options: [
        "An auction open to all buyers",
        "An invitation-only auction, usually with premium publishers and floor prices",
        "A shop for private sellers",
        "A social media group",
      ],
      answer: 1,
      explain: "PMPs offer better quality and transparency to invited buyers.",
    },
  ],
};
