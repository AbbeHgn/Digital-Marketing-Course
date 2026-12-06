export default {
  title: "Buying models: CPM, CPC, CPA, CPV, CPL and flat fees",
  description:
    "How digital advertising is bought and priced: CPM, CPC, CPA, CPV, CPL, CPI and flat-fee sponsorships explained with examples, formulas and when each buying model makes sense.",
  minutes: 11,
  body: /* html */ `
<p class="lead">When you buy advertising, you agree on what you pay for: being seen, being clicked, being watched or getting a result. These agreements are called <strong>buying models</strong> (or pricing models). Knowing them lets you compare channels fairly and spot good and bad deals.</p>

<h2>The buying models</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Model</th><th>You pay for</th><th>Common in</th><th>Who carries the risk?</th></tr></thead>
  <tbody>
    <tr><td><strong>CPM</strong> (cost per mille)</td><td>1,000 impressions</td><td>Social, display, video, CTV, programmatic</td><td>Advertiser</td></tr>
    <tr><td><strong>vCPM</strong> (viewable CPM)</td><td>1,000 impressions that were actually viewable</td><td>Display, programmatic</td><td>Shared</td></tr>
    <tr><td><strong>CPC</strong> (cost per click)</td><td>A click</td><td>Search, shopping, some social</td><td>Shared</td></tr>
    <tr><td><strong>CPV</strong> (cost per view)</td><td>A video view (for example 30 seconds watched)</td><td>YouTube, video platforms</td><td>Shared</td></tr>
    <tr><td><strong>CPCV</strong> (cost per completed view)</td><td>A video watched to the end</td><td>Video, CTV</td><td>Shared</td></tr>
    <tr><td><strong>CPL</strong> (cost per lead)</td><td>A lead, like a form fill</td><td>Lead generation, affiliate</td><td>Publisher</td></tr>
    <tr><td><strong>CPA</strong> (cost per action/acquisition)</td><td>A sale or specific action</td><td>Affiliate marketing</td><td>Publisher</td></tr>
    <tr><td><strong>CPI</strong> (cost per install)</td><td>An app install</td><td>App campaigns</td><td>Publisher</td></tr>
    <tr><td><strong>Flat fee / sponsorship</strong></td><td>A fixed placement or period</td><td>Newsletters, podcasts, influencers, homepage takeovers</td><td>Advertiser</td></tr>
    <tr><td><strong>Revenue share</strong></td><td>A percentage of sales</td><td>Affiliate, partnerships</td><td>Publisher</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The buying model is how you <strong>pay</strong>. The goal is what you <strong>want</strong>. They do not have to match. On Meta you usually pay per impression (CPM) even when the campaign is optimised for purchases. What matters in the end is your real cost per result: total cost divided by results.</p>
</div>

<h2>Converting between models</h2>
<p>Because all models describe the same chain (impressions → clicks → conversions), you can convert between them using CTR and conversion rate:</p>
<ul>
  <li><strong>CPC = CPM / (CTR × 1,000)</strong>. A 60 kr CPM with a 1% CTR: 60 / 10 = 6 kr per click.</li>
  <li><strong>CPA = CPC / conversion rate</strong>. 6 kr per click with a 3% conversion rate: 6 / 0.03 = 200 kr per sale.</li>
</ul>
<p>This lets you compare offers. A news site offers banners at a 30 kr CPM. Cheap? If the CTR is only 0.1%, each click costs 30 kr, five times the social ad above. Always translate prices into the result you care about.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>A podcast offers a sponsorship for 8,000 kr per episode with 20,000 listeners. What is the effective CPM? (8,000 / 20,000 × 1,000 = 400 kr.) Is that expensive? Compare with a social video CPM of 60 kr, then think about the extra trust a host's personal recommendation gives. Price is only half the answer.</p>
</div>

<h2>Typical price levels</h2>
<p>Prices vary hugely by country, season, audience and quality, so treat any benchmark as a rough guide. Broadly:</p>
<ul>
  <li>Display and open-web banners have the lowest CPMs, but also low attention.</li>
  <li>Social feed CPMs are in the middle and rise sharply in Q4 (Black Friday and Christmas), when everyone advertises.</li>
  <li>LinkedIn, CTV and premium video have high CPMs because of valuable audiences or full-screen attention.</li>
  <li>Search CPCs depend on how much a customer is worth in that industry.</li>
</ul>

<h2>Performance models: CPA, CPL and affiliate</h2>
<p>In <strong>affiliate marketing</strong>, publishers (bloggers, comparison sites, coupon sites, creators) promote a product and earn a commission per sale or lead, often through affiliate networks like Awin, Impact, CJ or Adtraction (popular in the Nordics). The advertiser pays only for results, which sounds perfect, but watch for:</p>
<ul>
  <li><strong>Coupon and cashback sites</strong> claiming credit for sales that would have happened anyway.</li>
  <li><strong>Brand bidding</strong>: affiliates buying search ads on your brand name to earn commission. Set clear rules.</li>
  <li><strong>Low-quality leads</strong> in CPL deals. Pay for qualified leads where possible.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Cheap CPMs often mean poor quality: ads that nobody sees, placements on junk sites or fake traffic from bots. Always check viewability, placement reports and real outcomes, not just the price per thousand.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Buying models define what you pay for: impressions, clicks, views, leads, sales or a fixed fee.</li>
  <li>The buying model and the optimisation goal are different things. Judge by real cost per result.</li>
  <li>Use CTR and conversion rate to translate between CPM, CPC and CPA.</li>
  <li>Performance models (CPA, CPL, affiliate) shift risk but need rules against low-quality or stolen credit.</li>
</ul>
`,
  quiz: [
    {
      q: "What does CPM mean?",
      options: ["Cost per minute", "Cost per 1,000 impressions", "Cost per marketing lead", "Clicks per month"],
      answer: 1,
      explain: "M stands for mille, Latin for thousand.",
    },
    {
      q: "A CPM of 50 kr and a CTR of 0.5%. What is the effective CPC?",
      options: ["0.25 kr", "5 kr", "10 kr", "25 kr"],
      answer: 2,
      explain: "CPC = CPM / (CTR × 1,000) = 50 / 5 = 10 kr.",
    },
    {
      q: "In which buying model does the publisher carry most of the risk?",
      options: ["CPM", "Flat fee", "CPA", "Sponsorship"],
      answer: 2,
      explain: "With CPA the advertiser pays only when a sale or action happens.",
    },
    {
      q: "A podcast sponsorship costs 6,000 kr for 30,000 listeners. What is the effective CPM?",
      options: ["20 kr", "200 kr", "2,000 kr", "5 kr"],
      answer: 1,
      explain: "6,000 / 30,000 × 1,000 = 200 kr.",
    },
    {
      q: "Why might an extremely cheap CPM be a warning sign?",
      options: [
        "It always means great value",
        "It can mean ads nobody sees, junk placements or bot traffic",
        "Cheap CPMs are illegal",
        "It means the ad is too short",
      ],
      answer: 1,
      explain: "Check viewability, placements and real results, not just the price.",
    },
  ],
};
