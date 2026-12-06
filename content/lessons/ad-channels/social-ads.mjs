export default {
  title: "Social ads: Meta, TikTok, LinkedIn, Snapchat and Pinterest",
  description:
    "A beginner's guide to social media advertising in 2026: how Meta Ads Manager and Advantage+ work, TikTok Spark Ads, LinkedIn B2B targeting, Snapchat, Pinterest and Reddit, and which platform fits which goal.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Social media ads let you reach almost anyone, at any stage of the funnel, with images, videos and carousels in the feeds where people spend hours every day. Each platform has its own audience, formats and strengths. This lesson walks through the main ones.</p>

<h2>How social ad campaigns are built</h2>
<p>Most social platforms use the same three-level structure:</p>
<ol>
  <li><strong>Campaign:</strong> the objective (awareness, traffic, engagement, leads, app promotion, sales).</li>
  <li><strong>Ad set</strong> (or ad group): budget, schedule, audience, placements and the optimisation event.</li>
  <li><strong>Ad:</strong> the creative (image, video, carousel), text, headline, call to action and link.</li>
</ol>
<p>The <strong>objective</strong> matters a lot: the platform shows your ad to people most likely to do what you chose. Choose "Traffic" and you get clickers. Choose "Sales" and the algorithm looks for buyers, which is usually what a business really wants, as long as conversion tracking works.</p>

<h2>Meta: Facebook, Instagram, Messenger, Threads and WhatsApp</h2>
<p>Meta has the largest advertising audience in the world and is the default social ad platform for most businesses. You buy in <strong>Meta Ads Manager</strong>.</p>
<ul>
  <li><strong>Advantage+</strong> is Meta's AI automation. Advantage+ campaigns automate audiences, placements, budget and creative variations. Meta's ranking system (often called Andromeda) now relies heavily on the creative itself to find the right people.</li>
  <li><strong>Targeting today:</strong> broad targeting (just country, age and maybe gender) often beats detailed interest targeting for sales campaigns. Your own customer lists and website visitors remain valuable for retargeting and as signals.</li>
  <li><strong>Formats:</strong> single image, video, carousel, collection, Reels and Stories (full-screen 9:16), lead forms and click-to-WhatsApp or Messenger ads.</li>
  <li><strong>Tracking:</strong> the Meta Pixel on the website plus the <strong>Conversions API</strong> (server-side) for more reliable data with consent.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>On Meta in 2026, the winning formula is simple structure plus many creative variations: fewer campaigns, broad audiences, and a steady flow of genuinely different ads (different hooks, formats, angles and people). Refresh creative regularly, because ads wear out.</p>
</div>

<h2>TikTok</h2>
<p>TikTok reaches a huge audience, especially under 35, and is strong for discovery: people find products they did not know they wanted ("TikTok made me buy it").</p>
<ul>
  <li>Ads must <strong>feel like TikTok</strong>: vertical, sound on, fast, human, native-looking. Polished TV ads usually flop.</li>
  <li><strong>Spark Ads</strong> boost existing organic posts, from your account or a creator's (with their permission), keeping likes and comments.</li>
  <li><strong>Smart+</strong> is TikTok's automated campaign type, similar to Advantage+.</li>
  <li><strong>TikTok Shop</strong> lets people buy inside the app in markets where it is available.</li>
</ul>

<h2>LinkedIn</h2>
<p>LinkedIn is the leading platform for <strong>B2B</strong> (business-to-business) advertising, because you can target by job title, seniority, company, industry and company size.</p>
<ul>
  <li>Clicks are expensive (often many times the cost on Meta), but one B2B customer can be worth a lot.</li>
  <li><strong>Lead Gen Forms</strong> pre-fill the user's profile data, giving high form completion rates.</li>
  <li><strong>Thought Leader Ads</strong> promote posts from real employees, like the CEO, which often perform better than company-page ads.</li>
  <li>Document ads, video, conversation ads and event ads are also available.</li>
</ul>

<h2>Snapchat, Pinterest, Reddit and X</h2>
<ul>
  <li><strong>Snapchat:</strong> younger audience, full-screen vertical video, AR lenses. Strong in some markets, including the Nordics.</li>
  <li><strong>Pinterest:</strong> people plan purchases here (home, fashion, recipes, weddings), so intent is high. Great for visual products.</li>
  <li><strong>Reddit:</strong> communities around every interest; ads can target subreddits. Authenticity is essential, and Reddit content is often cited by AI search.</li>
  <li><strong>X (Twitter):</strong> real-time conversation; many brands have reduced spend due to brand safety concerns, so check suitability carefully.</li>
</ul>

<h2>Which platform for which goal?</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Business</th><th>Start with</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Webshop selling to consumers</td><td>Meta, then TikTok and Pinterest</td><td>Reach, strong sales optimisation, visual formats</td></tr>
    <tr><td>Local service</td><td>Meta with location targeting</td><td>Easy local reach, lead forms, WhatsApp ads</td></tr>
    <tr><td>B2B software or services</td><td>LinkedIn, then Meta retargeting</td><td>Job-title targeting; cheaper retargeting on Meta</td></tr>
    <tr><td>Brand for under-25s</td><td>TikTok, Snapchat, Instagram Reels</td><td>Where the audience spends time</td></tr>
  </tbody>
</table>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Meta Blueprint, TikTok Academy and LinkedIn Marketing Labs all offer free training. Doing one short course per platform helps you speak the platform's language in interviews.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>The "Boost post" button is the easiest way to advertise and often the least effective. It gives you fewer options for objectives and tracking. Use the full Ads Manager for anything that matters.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Social campaigns have three levels: campaign (objective), ad set (audience, budget, placements) and ad (creative).</li>
  <li>Meta is the default; its AI (Advantage+) relies on creative variety and good tracking.</li>
  <li>TikTok rewards native, human, vertical video; LinkedIn is the B2B choice; Pinterest and Reddit fit specific audiences.</li>
  <li>Choose the objective you really want, and use the full ads manager instead of boosting.</li>
</ul>
`,
  quiz: [
    {
      q: "A webshop wants purchases from Meta ads. Which campaign objective fits best?",
      options: ["Traffic", "Engagement", "Sales", "Awareness"],
      answer: 2,
      explain: "The Sales objective makes Meta look for people likely to buy.",
    },
    {
      q: "Which platform lets you target by job title and company size?",
      options: ["TikTok", "LinkedIn", "Pinterest", "Snapchat"],
      answer: 1,
      explain: "LinkedIn's professional data makes it the main B2B ad platform.",
    },
    {
      q: "What are TikTok Spark Ads?",
      options: [
        "Ads that glow on screen",
        "Ads that boost existing organic posts, including creators' posts",
        "Radio ads",
        "Banner ads on websites",
      ],
      answer: 1,
      explain: "Spark Ads promote real posts, keeping their likes and comments.",
    },
    {
      q: "What helps Meta's AI find the right people most in 2026?",
      options: ["Very detailed interest lists", "A steady flow of varied creative and good conversion tracking", "Posting at midnight", "Using only text ads"],
      answer: 1,
      explain: "Meta's system uses the creative and conversion signals to find buyers.",
    },
    {
      q: "What does the Meta Conversions API do?",
      options: [
        "Translates ads into other languages",
        "Sends conversion data from your server to Meta for more reliable tracking",
        "Creates new Facebook pages",
        "Blocks bots",
      ],
      answer: 1,
      explain: "It complements the browser pixel with server-side data.",
    },
  ],
};
