export default {
  title: "What programmatic means and why it exists",
  description:
    "Programmatic advertising explained for beginners: what it is, how it replaced manual ad buying, its benefits and risks, who uses it, and the key terms you will hear in media agencies.",
  minutes: 10,
  body: /* html */ `
<p class="lead">When you open a news site and see an ad, there is a good chance it was bought by software in the fraction of a second while the page was loading. That is <strong>programmatic advertising</strong>: buying and selling ad space automatically, using data and algorithms. It is how most display, video, connected TV and digital audio ads on the open web are traded.</p>

<h2>How ads used to be bought</h2>
<p>Before programmatic, buying online ads worked like buying newspaper ads: a media buyer called or emailed a publisher's sales team, negotiated a price, signed an insertion order (IO), sent the creative files, and the publisher put them on its site. This worked for a few big publishers but was slow, manual and impossible to scale to thousands of websites and apps.</p>

<h2>What programmatic changed</h2>
<p>Programmatic replaced phone calls with software and data:</p>
<ul>
  <li><strong>Automation:</strong> buying across thousands of sites and apps from one platform.</li>
  <li><strong>Impression-by-impression decisions:</strong> instead of buying "one million impressions on site X", you decide for each single impression whether it is worth buying and at what price.</li>
  <li><strong>Audience buying:</strong> you can buy the <em>person</em> (based on data) or the <em>context</em>, not just the website.</li>
  <li><strong>Real-time optimisation:</strong> shift budgets to better-performing sites, creatives and audiences while the campaign runs.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Programmatic is a <strong>way of buying</strong>, not a channel. You can buy banners, video, connected TV, audio and digital billboards programmatically. Social platforms and Google Search also use automated auctions, but "programmatic" usually refers to buying on the open web and streaming services through ad tech platforms.</p>
</div>

<h2>Benefits</h2>
<ul>
  <li><strong>Scale:</strong> reach audiences across a huge number of websites, apps and screens.</li>
  <li><strong>Efficiency:</strong> less manual work, faster campaign launches.</li>
  <li><strong>Targeting:</strong> use first-party data, third-party data and contextual signals.</li>
  <li><strong>Control and transparency</strong> (when set up well): see where ads ran, what they cost and how they performed.</li>
  <li><strong>Independence:</strong> an alternative to the walled gardens of Google, Meta and Amazon.</li>
</ul>

<h2>Risks and challenges</h2>
<ul>
  <li><strong>Complexity:</strong> many technology layers, many fees.</li>
  <li><strong>Ad tech "tax":</strong> fees taken by intermediaries. Industry studies have found that only around half or a bit more of advertisers' money sometimes reaches the publisher.</li>
  <li><strong>Quality problems:</strong> ad fraud (bots), ads nobody sees, and low-quality "made for advertising" sites.</li>
  <li><strong>Brand safety:</strong> ads appearing next to harmful content.</li>
  <li><strong>Privacy rules</strong> limiting data use and tracking.</li>
</ul>
<p>The rest of this module explains each of these and how professionals manage them.</p>

<h2>Key terms you will hear</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
  <tbody>
    <tr><td>Inventory</td><td>The ad space available to buy</td></tr>
    <tr><td>Impression</td><td>One ad shown once</td></tr>
    <tr><td>Publisher / supply side</td><td>Websites, apps and streaming services selling ad space</td></tr>
    <tr><td>Advertiser / demand side</td><td>Brands and agencies buying ad space</td></tr>
    <tr><td>DSP</td><td>Demand-side platform: software buyers use</td></tr>
    <tr><td>SSP</td><td>Supply-side platform: software sellers use</td></tr>
    <tr><td>RTB</td><td>Real-time bidding: auctions for each impression</td></tr>
    <tr><td>Open web</td><td>The internet outside the big walled gardens</td></tr>
  </tbody>
</table>
</div>

<h2>Who works with programmatic?</h2>
<p>Programmatic buying is done by <strong>programmatic specialists</strong> or <strong>traders</strong> at media agencies, independent ad tech companies and, increasingly, in-house teams at big brands. It is a technical but well-paid niche, and many people enter it through a junior trader or campaign executive role.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>The Trade Desk offers free online training ("The Trade Desk Academy") and Google offers Display &amp; Video 360 certification through Skillshop. Completing one gives you real platform vocabulary for interviews.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Programmatic is automated, data-driven buying of ad space, impression by impression.</li>
  <li>It replaced manual insertion orders and scales across the open web, CTV, audio and DOOH.</li>
  <li>Benefits: scale, efficiency, targeting, control. Risks: complexity, fees, fraud, brand safety and privacy.</li>
  <li>It is a way of buying, not a channel.</li>
</ul>
`,
  quiz: [
    {
      q: "What is programmatic advertising?",
      options: [
        "Advertising about computer programs",
        "Automated, data-driven buying and selling of ad space",
        "TV ads only",
        "Ads written by robots",
      ],
      answer: 1,
      explain: "Software buys and sells impressions automatically.",
    },
    {
      q: "Programmatic is best described as...",
      options: ["A channel, like TV", "A way of buying media across channels", "A social network", "A type of email"],
      answer: 1,
      explain: "You can buy display, video, CTV, audio and DOOH programmatically.",
    },
    {
      q: "What does a DSP do?",
      options: [
        "Helps publishers sell ad space",
        "Helps advertisers buy ad space",
        "Designs ads",
        "Hosts websites",
      ],
      answer: 1,
      explain: "DSP = demand-side platform, used by buyers.",
    },
    {
      q: "Which is a known risk of programmatic advertising?",
      options: ["It cannot target anyone", "Ad fraud and low-quality placements", "It only works offline", "It is always free"],
      answer: 1,
      explain: "Quality control is a core part of programmatic work.",
    },
  ],
};
