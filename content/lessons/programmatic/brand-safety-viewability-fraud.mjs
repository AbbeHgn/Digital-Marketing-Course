export default {
  title: "Brand safety, viewability and ad fraud",
  description:
    "Programmatic quality control for beginners: viewability standards, invalid traffic and ad fraud, made-for-advertising sites, brand safety and suitability tools, inclusion and exclusion lists, and attention metrics.",
  minutes: 12,
  body: /* html */ `
<p class="lead">In programmatic buying, you often do not know exactly where your ad will appear until afterwards. That creates three big risks: ads nobody can see, ads seen by bots instead of people, and ads appearing next to harmful content. Managing these risks is a core part of every programmatic specialist's job.</p>

<h2>Viewability</h2>
<p>An impression is counted when an ad is served, but that does not mean anyone could see it. The ad might be at the bottom of a page nobody scrolls to, or in a background tab. <strong>Viewability</strong> measures whether an ad had the chance to be seen. The industry standard (from the Media Rating Council, MRC):</p>
<ul>
  <li><strong>Display ad:</strong> at least 50% of the ad's pixels on screen for at least 1 continuous second.</li>
  <li><strong>Video ad:</strong> at least 50% of the pixels on screen for at least 2 continuous seconds.</li>
  <li>Large display ads (over 242,500 pixels) need only 30% of pixels in view.</li>
</ul>
<p><strong>Viewability rate</strong> = viewable impressions / measured impressions. Many advertisers aim for 70% or more, and some buy on <strong>vCPM</strong> (paying only for viewable impressions).</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Viewability is a minimum, not a goal. One second at 50% means the ad <em>could</em> have been seen. Whether anyone actually paid attention is a different question, which is why attention metrics are growing.</p>
</div>

<h2>Attention metrics</h2>
<p>Attention measurement (from companies such as Adelaide and Lumen, and built into some verification tools) estimates how much real human attention an ad gets, using signals like time in view, screen share, scroll speed and eye-tracking panels. Research in this area consistently finds big differences between placements with similar CPMs, so some advertisers now optimise towards "attentive seconds" rather than cheap impressions.</p>

<h2>Ad fraud and invalid traffic</h2>
<p><strong>Invalid traffic (IVT)</strong> is any impression or click not from a real, interested human. It ranges from harmless (search engine crawlers, which systems filter) to criminal fraud:</p>
<ul>
  <li><strong>Bot traffic:</strong> software pretending to be people, loading pages and clicking ads.</li>
  <li><strong>Domain spoofing:</strong> a low-quality site pretending to be a premium news site to get higher prices.</li>
  <li><strong>Ad stacking and pixel stuffing:</strong> many ads hidden on top of each other or in tiny 1×1 spaces.</li>
  <li><strong>App and CTV fraud:</strong> fake apps or devices generating impressions in the background.</li>
</ul>
<p>Defences: verification tools that block suspicious impressions before bidding (pre-bid) and measure them after (post-bid), buying through authorised sellers (ads.txt, app-ads.txt, sellers.json), buying through trusted PMPs and curated deals, and watching for strange patterns (very high CTR with no conversions, traffic at 3 am from data centres).</p>

<h2>Made-for-advertising (MFA) sites</h2>
<p><strong>MFA sites</strong> exist mainly to show ads: thin content, many ads per page, auto-refreshing ad slots and traffic bought cheaply to resell as impressions. They are technically not fraud, and can look good on cheap CPM and viewability, but deliver little real value. A 2023 study by the US Association of National Advertisers (ANA) found that MFA sites took a significant share of programmatic impressions and spend. Many DSPs and verification companies now offer MFA filters.</p>

<h2>Brand safety and suitability</h2>
<p>Brand safety tools classify content into risk categories (adult content, violence, hate speech, illegal drugs, terrorism, misinformation, and so on), often based on shared industry frameworks (first developed by the advertiser group GARM and now kept alive by bodies such as IAB and the verification companies). You choose which categories and risk levels to avoid. Tools:</p>
<ul>
  <li><strong>Verification partners:</strong> Integral Ad Science (IAS) and DoubleVerify, integrated with DSPs.</li>
  <li><strong>Inclusion lists</strong> (allow lists): only buy on approved sites and apps. Most control, less scale.</li>
  <li><strong>Exclusion lists</strong> (block lists): avoid specific sites and apps.</li>
  <li><strong>Keyword blocking:</strong> avoid pages containing certain words. Use carefully: blocking "shooting" also blocks photography and sports news, which harms quality journalism and reduces your reach.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Over-blocking is a real problem. Very aggressive keyword lists keep brands off serious news sites (because news covers difficult topics), which reduces reach and hurts trustworthy publishers. Aim for suitability that fits your brand, not blocking everything that might be uncomfortable.</p>
</div>

<h2>A quality checklist for programmatic campaigns</h2>
<ol>
  <li>Verification partner active (pre-bid filtering and post-bid measurement).</li>
  <li>Buy only from authorised sellers (ads.txt, sellers.json); use supply path optimisation.</li>
  <li>MFA filtering on; check placement reports weekly and exclude poor sites.</li>
  <li>Brand suitability settings agreed with the brand, not just default keyword lists.</li>
  <li>Viewability target and frequency caps set.</li>
  <li>Judge results on outcomes (conversions, attention, lift), not only CPM and CTR.</li>
</ol>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Visit three websites you have never heard of from search results or ads. Count the ads per screen, check if they auto-refresh and whether the content seems written for readers. Would you want your brand there? This is how planners spot MFA sites.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Viewability (MRC): 50% of pixels for 1 second (display) or 2 seconds (video). Attention metrics go further.</li>
  <li>Invalid traffic includes bots, spoofing and hidden ads; verification, authorised sellers and trusted deals help.</li>
  <li>MFA sites deliver cheap impressions with little value; filter them.</li>
  <li>Use verification, inclusion and exclusion lists and sensible suitability settings without over-blocking news.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the MRC standard for a viewable display ad?",
      options: [
        "100% of pixels for 10 seconds",
        "At least 50% of pixels on screen for at least 1 continuous second",
        "Any ad that loads",
        "At least one click",
      ],
      answer: 1,
      explain: "Video requires 50% for 2 seconds.",
    },
    {
      q: "What is domain spoofing?",
      options: [
        "Buying a new domain name",
        "A low-quality site pretending to be a premium site to get higher prices",
        "A website redesign",
        "A type of email",
      ],
      answer: 1,
      explain: "Authorised seller files like ads.txt help prevent it.",
    },
    {
      q: "What are made-for-advertising (MFA) sites?",
      options: [
        "Premium news sites",
        "Sites built mainly to show ads, with thin content and many ads per page",
        "Ad agencies' websites",
        "Government websites",
      ],
      answer: 1,
      explain: "They can look cheap and viewable but deliver little real value.",
    },
    {
      q: "Why can very aggressive keyword blocking be a problem?",
      options: [
        "It increases fraud",
        "It blocks ads from serious news and other safe content, reducing reach and hurting quality publishers",
        "It is illegal",
        "It makes ads bigger",
      ],
      answer: 1,
      explain: "Aim for brand suitability, not blocking everything.",
    },
    {
      q: "Which companies are well-known ad verification partners?",
      options: ["IAS and DoubleVerify", "Canva and CapCut", "Shopify and WooCommerce", "Slack and Notion"],
      answer: 0,
      explain: "They measure viewability, fraud and brand safety.",
    },
  ],
};
