export default {
  title: "Targeting: audiences, lookalikes, retargeting and contextual",
  description:
    "Ad targeting explained for beginners: demographic, interest, contextual and first-party audiences, lookalikes, retargeting, exclusions and how AI-driven broad targeting changes the game in 2026.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Targeting decides who sees your ads. Done well, your budget reaches people likely to care. Done badly, you pay to show ads to people who will never buy. In 2026 targeting looks different from a few years ago, because platform AI now does much of the work. This lesson explains every type and when to use it.</p>

<h2>The main types of targeting</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Type</th><th>Based on</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Demographic</strong></td><td>Age, gender, location, language, sometimes income or parental status</td><td>Women 25 to 45 in Stockholm</td></tr>
    <tr><td><strong>Interest and behaviour</strong></td><td>What people engage with on the platform</td><td>People interested in yoga</td></tr>
    <tr><td><strong>In-market and intent</strong></td><td>Recent signals that someone is shopping for something</td><td>In-market for cars (Google)</td></tr>
    <tr><td><strong>Contextual</strong></td><td>The content of the page, video or search</td><td>Ads for hiking boots on hiking articles</td></tr>
    <tr><td><strong>First-party (custom) audiences</strong></td><td>Your own data: customer lists, website visitors, app users, video viewers</td><td>Upload a customer email list (with consent)</td></tr>
    <tr><td><strong>Lookalike / similar</strong></td><td>People who resemble your best customers</td><td>1% lookalike of past purchasers</td></tr>
    <tr><td><strong>Retargeting (remarketing)</strong></td><td>People who already interacted with you</td><td>Visited a product page but did not buy</td></tr>
    <tr><td><strong>B2B / firmographic</strong></td><td>Job title, company, industry, company size</td><td>Marketing managers at companies with 50 to 500 employees (LinkedIn)</td></tr>
  </tbody>
</table>
</div>

<h2>Retargeting</h2>
<p>Most visitors leave a website without buying. <strong>Retargeting</strong> shows them ads afterwards to bring them back. It usually has the best results of any audience, because these people already know you. Good practice:</p>
<ul>
  <li><strong>Segment by intent:</strong> cart abandoners deserve a different message (and maybe an offer) than people who read one blog post.</li>
  <li><strong>Set time windows:</strong> someone who viewed a product yesterday is warmer than someone from 90 days ago.</li>
  <li><strong>Cap frequency:</strong> seeing the same ad 20 times a week feels creepy and wastes money.</li>
  <li><strong>Exclude buyers</strong> (unless you are selling them something new).</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Retargeting often looks amazing in reports because it reaches people who were going to buy anyway. Do not move all budget into it. Without prospecting (reaching new people) the retargeting pool dries up.</p>
</div>

<h2>Lookalikes and broad targeting</h2>
<p>A <strong>lookalike audience</strong> asks the platform to find new people similar to a seed audience, like your best customers. They used to be the strongest prospecting tool. Today, on Meta and TikTok, <strong>broad targeting</strong> (only country and age, letting the AI find people) often performs as well or better for sales campaigns, because the algorithm learns from your conversions and creative. Many platforms now treat audience inputs as <em>suggestions</em> rather than hard limits.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>In AI-driven campaigns, your three biggest targeting levers are: <strong>(1) the conversion event you optimise for, (2) the creative, which attracts certain people, and (3) the first-party data you share as signals.</strong> Detailed interest stacking matters much less than it used to.</p>
</div>

<h2>Contextual targeting is back</h2>
<p>With privacy limits on tracking individuals, <strong>contextual targeting</strong> (placing ads next to relevant content) is having a comeback. Modern contextual tools use AI to understand the meaning and tone of a page or video, not just keywords. It needs no personal data and fits naturally: a recipe site is a great place for a kitchen brand.</p>

<h2>First-party data and customer lists</h2>
<p>Your own data is your most valuable targeting asset. With proper consent and a privacy policy that covers it, you can upload hashed customer email lists (Google Customer Match, Meta Custom Audiences, LinkedIn Matched Audiences) to:</p>
<ul>
  <li>exclude existing customers from acquisition campaigns,</li>
  <li>upsell or win back past customers,</li>
  <li>seed lookalikes and give AI campaigns strong signals.</li>
</ul>

<h2>Exclusions matter as much as inclusions</h2>
<p>Excluding the wrong people saves money: existing customers, employees, job seekers, regions you do not deliver to, unsuitable content categories and placements. Review exclusions in every new campaign.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Plan targeting for an online plant shop launching a new "easy plants for beginners" collection. Write one prospecting audience, one lookalike seed, two retargeting segments with different messages and three exclusions.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Targeting types: demographic, interest, intent, contextual, first-party, lookalike, retargeting and B2B.</li>
  <li>Retargeting performs strongly but needs segments, time windows, frequency caps and prospecting alongside it.</li>
  <li>On AI-driven platforms, broad targeting plus good creative and conversion data often wins.</li>
  <li>First-party data and smart exclusions are your most valuable targeting tools.</li>
</ul>
`,
  quiz: [
    {
      q: "What is retargeting?",
      options: [
        "Showing ads to people who already interacted with your brand or site",
        "Changing the target CPA",
        "Targeting only new people",
        "Advertising on TV",
      ],
      answer: 0,
      explain: "Retargeting brings back people who visited, engaged or added to cart.",
    },
    {
      q: "What is contextual targeting based on?",
      options: ["The user's browsing history", "The content of the page, video or search where the ad appears", "Customer emails", "Job titles"],
      answer: 1,
      explain: "Contextual targeting matches ads to content and needs no personal data.",
    },
    {
      q: "Why can retargeting results look better than they really are?",
      options: [
        "Because it is free",
        "Because it reaches people who might have bought anyway",
        "Because it has no clicks",
        "Because platforms hide its cost",
      ],
      answer: 1,
      explain: "Retargeting gets credit for some sales that would have happened without ads.",
    },
    {
      q: "On Meta and TikTok in 2026, what often performs as well as detailed interest targeting for sales?",
      options: ["Broad targeting with strong creative and conversion data", "Targeting one city block", "Only targeting people over 80", "No ads at all"],
      answer: 0,
      explain: "The AI finds buyers using conversion signals and creative.",
    },
    {
      q: "Which is a sensible exclusion for a campaign aimed at new customers?",
      options: ["Existing customers", "People in your delivery area", "Mobile users", "Women"],
      answer: 0,
      explain: "Exclude people who already bought, so you pay to reach new ones.",
    },
  ],
};
