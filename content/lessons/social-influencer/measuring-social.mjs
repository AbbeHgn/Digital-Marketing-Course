export default {
  title: "Measuring social and influencer results",
  description:
    "How to measure social media and influencer marketing: platform analytics, engagement rate, reach, UTM links, discount codes, affiliate tracking, cost per result, brand lift and why to be careful with EMV.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Social media and influencer campaigns are famous for "nice numbers" that are hard to connect to business results. Likes and views feel good, but managers ask: what did we get for the money? This lesson shows how to measure social and influencer work honestly and usefully.</p>

<h2>Measure against the goal</h2>
<p>As always, start from the campaign goal and choose metrics that fit:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Goal</th><th>Main metrics</th><th>Efficiency metric</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Reach, impressions, video views, completed views</td><td>CPM, cost per completed view</td></tr>
    <tr><td>Engagement</td><td>Engagement rate, shares, saves, comments</td><td>Cost per engagement</td></tr>
    <tr><td>Traffic</td><td>Link clicks, sessions in GA4, engagement on site</td><td>Cost per click or session</td></tr>
    <tr><td>Sales / leads</td><td>Conversions via UTMs, codes and affiliate links</td><td>CPA, ROAS</td></tr>
    <tr><td>Brand</td><td>Brand lift, branded search growth, sentiment, follower growth</td><td>Cost per lifted person</td></tr>
  </tbody>
</table>
</div>

<h2>Native analytics</h2>
<p>Every platform has built-in analytics: Meta Business Suite (Facebook and Instagram), TikTok Analytics, YouTube Studio and LinkedIn page analytics. For influencer posts, ask creators for <strong>screenshots or shared access</strong> to their post insights (reach, impressions, views, link clicks, saves, audience) within a few days and again after a month. Many influencer platforms collect this automatically.</p>

<h2>Tracking actions after the post</h2>
<ul>
  <li><strong>UTM links</strong> for every creator and post: <em>utm_source=instagram&amp;utm_medium=influencer&amp;utm_campaign=2026_05_spring&amp;utm_content=creator_anna</em>. GA4 then shows sessions and key events per creator.</li>
  <li><strong>Unique discount codes</strong> ("ANNA15"): catch sales from people who did not click (they remember the code). They also leak to coupon sites, so watch for that.</li>
  <li><strong>Affiliate links</strong> through an affiliate platform track sales and calculate commissions automatically.</li>
  <li><strong>Dedicated landing pages</strong> for bigger partnerships.</li>
  <li><strong>"How did you hear about us?"</strong> in checkout or forms: simple but surprisingly useful, especially for word of mouth that tracking cannot see.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Tracked sales are the <strong>minimum</strong> effect, not the full effect. Many people see a creator's post, then search the brand on Google days later, or tell a friend. Look at tracked results <em>and</em> changes in branded search, direct traffic and total sales during the campaign.</p>
</div>

<h2>Calculating cost per result</h2>
<p>Example: a campaign with five micro creators costs 40,000 kr in total. Results: 380,000 views, 4,200 link clicks, 310 sales (via UTMs and codes) worth 186,000 kr.</p>
<ul>
  <li>Cost per 1,000 views (CPM): 40,000 / 380,000 × 1,000 ≈ <strong>105 kr</strong></li>
  <li>Cost per click: 40,000 / 4,200 ≈ <strong>9.5 kr</strong></li>
  <li>CPA: 40,000 / 310 ≈ <strong>129 kr</strong></li>
  <li>ROAS: 186,000 / 40,000 ≈ <strong>4.7</strong></li>
</ul>
<p>Compare each creator against the others and against your paid social ads. Rebook the winners.</p>

<h2>Brand lift and incrementality</h2>
<p>For awareness campaigns, platforms like Meta, TikTok and YouTube offer <strong>brand lift studies</strong> (for bigger budgets): they survey people who saw the ads and people who did not, and measure the difference in awareness, consideration or ad recall. Smaller brands can track branded search volume in Google Search Console and Google Trends before, during and after a campaign.</p>

<h2>Be careful with EMV</h2>
<p>Some influencer tools report <strong>earned media value</strong> (EMV): an estimate of what the reach would have cost as advertising. It can be useful for comparing posts but is not money earned, and different tools calculate it in very different ways. Never present EMV as return on investment.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Follower count and likes are vanity metrics on their own (Module 1). A report that says "We reached 2 million people!" without cost or business outcomes will not convince a manager. Always pair reach with cost and at least one outcome.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Build one simple spreadsheet for every campaign with one row per creator and post: cost, reach, views, engagement rate, clicks, code uses, sales, CPA and notes on the content. After a few campaigns you will know exactly which creators and formats work.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Choose metrics that match the goal: awareness, engagement, traffic, sales or brand.</li>
  <li>Use native analytics, creator screenshots, UTMs, codes, affiliate links and "how did you hear about us".</li>
  <li>Tracked sales are the minimum effect; watch branded search and total sales too.</li>
  <li>Calculate cost per result per creator, and treat EMV with caution.</li>
</ul>
`,
  quiz: [
    {
      q: "Why use unique discount codes for each creator?",
      options: [
        "To make posts longer",
        "To catch sales from people who did not click a link",
        "Because platforms require it",
        "To avoid paying creators",
      ],
      answer: 1,
      explain: "Codes capture buyers who remembered the code instead of clicking.",
    },
    {
      q: "A campaign cost 20,000 kr and drove 160 tracked sales. What is the CPA?",
      options: ["8 kr", "125 kr", "160 kr", "1,250 kr"],
      answer: 1,
      explain: "20,000 / 160 = 125 kr.",
    },
    {
      q: "Why are tracked sales the minimum effect of influencer marketing?",
      options: [
        "Because tracking always overcounts",
        "Because many people buy later via search or word of mouth without being tracked",
        "Because codes do not work",
        "Because creators hide sales",
      ],
      answer: 1,
      explain: "Some influence shows up as branded search, direct visits and total sales.",
    },
    {
      q: "How should you treat earned media value (EMV)?",
      options: [
        "As real revenue",
        "As a rough estimate for comparison, never as ROI",
        "As the only metric that matters",
        "As a legal requirement",
      ],
      answer: 1,
      explain: "EMV is an estimate of equivalent ad cost, not money earned.",
    },
  ],
};
