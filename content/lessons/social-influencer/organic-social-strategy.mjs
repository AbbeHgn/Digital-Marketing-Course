export default {
  title: "Organic social strategy and community management",
  description:
    "Build an organic social media strategy step by step: goals, audience, content pillars and formats, posting rhythm, community management, customer service on social and handling a crisis.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Organic social means everything you do on social media without paying for ads: posting, replying, building a community. It is "free" in money but costs time and skill. Done with a strategy, it builds brand awareness, trust and loyal fans. Done without one, it is a lot of posts nobody sees.</p>

<h2>Step 1: Goals and KPIs</h2>
<p>Organic social rarely drives large direct sales on its own. Typical goals:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Goal</th><th>KPIs</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Reach, impressions, video views, follower growth</td></tr>
    <tr><td>Engagement and community</td><td>Engagement rate, comments, shares, saves, DMs</td></tr>
    <tr><td>Traffic</td><td>Link clicks, sessions from social in GA4</td></tr>
    <tr><td>Customer care</td><td>Response time, resolution rate, sentiment</td></tr>
    <tr><td>Brand perception</td><td>Positive vs negative mentions, share of voice</td></tr>
  </tbody>
</table>
</div>
<p>A common engagement rate formula: <strong>engagements (likes, comments, shares, saves) / reach × 100</strong>. Some tools divide by followers or impressions instead, so always say which formula you use.</p>

<h2>Step 2: Audience and positioning</h2>
<p>Use your persona. On social, add: what entertains them, which creators they follow, what language and humour they use. Then decide how your brand <strong>shows up</strong>: the helpful expert, the funny friend, the behind-the-scenes maker, the inspiring guide?</p>

<h2>Step 3: Content pillars and formats</h2>
<p>Pick three to five social pillars, for example for a café:</p>
<ul>
  <li><strong>Behind the scenes:</strong> baking at 5 am, new menu testing.</li>
  <li><strong>People:</strong> the team, regulars, the farmer who supplies the oats.</li>
  <li><strong>Education:</strong> how to make perfect cold brew at home.</li>
  <li><strong>Community:</strong> local events, customer photos, collaborations with neighbours.</li>
  <li><strong>Offers and news:</strong> seasonal menu, opening hours (the smallest pillar).</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>People follow <strong>people</strong> and <strong>stories</strong>, not logos. Brands that show the humans behind them, take a clear perspective and talk like a person usually beat polished corporate accounts on organic reach.</p>
</div>

<h2>Step 4: Posting rhythm</h2>
<p>Consistency matters more than volume. A realistic starting rhythm for a small brand might be three to five posts a week on the main platform plus daily Stories when there is something to show. Use a scheduling tool (Meta Business Suite, Buffer, Later, Hootsuite) to plan ahead, and check your analytics for when your audience is online.</p>

<h2>Step 5: Community management</h2>
<p><strong>Community management</strong> is the daily work of talking with people: replying to comments and messages, joining conversations, thanking fans, sharing user content (with permission) and moderating. It is often the most underrated part of social media.</p>
<ul>
  <li><strong>Reply fast</strong>, ideally within hours. People expect it, especially in DMs.</li>
  <li><strong>Reply like a human</strong>, in the brand's voice, not copy-paste.</li>
  <li><strong>Ask questions</strong> and start conversations; engagement in the first hour boosts reach.</li>
  <li><strong>Engage outside your account</strong>: comment helpfully on creators' and partners' posts.</li>
  <li><strong>Moderate</strong>: hide spam and abuse according to a clear policy, but never delete fair criticism.</li>
</ul>

<h2>Customer service on social</h2>
<p>Many people complain publicly on social media. Handle it well:</p>
<ol>
  <li>Acknowledge quickly and empathetically in public.</li>
  <li>Move details (order numbers, personal data) to DMs or email.</li>
  <li>Solve the problem, then follow up publicly if appropriate.</li>
</ol>
<p>A well-handled complaint can turn a critic into a fan, and everyone else is watching how you behave.</p>

<h2>When things go wrong: a mini crisis plan</h2>
<ul>
  <li>Know who decides and who replies when something blows up (a bad review going viral, a mistake in a post).</li>
  <li>Pause scheduled posts that might look tone-deaf.</li>
  <li>Get the facts, respond honestly and quickly, apologise if you were wrong, and explain what you will do.</li>
  <li>Do not argue, delete criticism or go silent for days.</li>
</ul>

<h2>Social listening</h2>
<p><strong>Social listening</strong> means monitoring what people say about your brand, competitors and topics, even when they do not tag you. Tools like Brandwatch, Talkwalker, Sprout Social and Mention do this at scale; for small brands, saved searches on each platform and Google Alerts are a start. Listening reveals content ideas, product feedback and problems before they grow.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Find a brand that is great at replying to comments (food brands, airlines and gaming companies often are). Screenshot five of their replies and describe what makes them good: speed, humour, helpfulness, tone?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Set organic social goals (awareness, engagement, traffic, care) with matching KPIs.</li>
  <li>Define how your brand shows up, then plan pillars, formats and a sustainable rhythm.</li>
  <li>Community management, fast human replies and good customer service build loyalty.</li>
  <li>Have a simple crisis plan and use social listening to stay informed.</li>
</ul>
`,
  quiz: [
    {
      q: "A post reached 2,000 people and got 100 engagements. What is the engagement rate by reach?",
      options: ["0.5%", "2%", "5%", "20%"],
      answer: 2,
      explain: "100 / 2,000 × 100 = 5%.",
    },
    {
      q: "What is community management?",
      options: [
        "Buying followers",
        "The daily work of replying, starting conversations and moderating",
        "Designing the logo",
        "Running Google Ads",
      ],
      answer: 1,
      explain: "It is the conversation side of social media.",
    },
    {
      q: "A customer complains publicly about a late order. What should you do first?",
      options: [
        "Delete the comment",
        "Acknowledge quickly and empathetically, then move details to DMs",
        "Argue publicly",
        "Ignore it",
      ],
      answer: 1,
      explain: "Respond in public, solve in private, follow up.",
    },
    {
      q: "What is social listening?",
      options: [
        "Listening to podcasts",
        "Monitoring what people say about your brand, competitors and topics across social media",
        "Reading only your own comments",
        "Recording phone calls",
      ],
      answer: 1,
      explain: "Listening reveals ideas, feedback and early warnings.",
    },
  ],
};
