export default {
  title: "Platform by platform: who is there and what works",
  description:
    "A beginner's guide to social media platforms in 2026: Instagram, TikTok, Facebook, YouTube, LinkedIn, Pinterest, Snapchat, Threads, Reddit and more, who uses them, what content works and how algorithms decide reach.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Social media is where billions of people spend hours every day. But each platform is its own world with its own audience, culture and content style. A post that works on LinkedIn fails on TikTok. This lesson gives you a practical map of the main platforms and how their algorithms decide who sees your content.</p>

<h2>How social algorithms work today</h2>
<p>Most feeds are no longer just posts from people you follow. They are <strong>recommendation feeds</strong>: the platform shows each person the content it predicts they will engage with, from any account. TikTok made this famous, and Instagram, Facebook, YouTube, LinkedIn and others followed.</p>
<p>That means:</p>
<ul>
  <li>A small account can reach a big audience if the content is good. Followers matter less than before.</li>
  <li>The signals that matter most are <strong>watch time and completion, shares, saves, comments</strong> and replays. Likes count less.</li>
  <li>The first seconds and the first hour after posting are important: early engagement tells the algorithm whether to show it to more people.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>On social media, you are not competing with other brands. You are competing with friends, creators, news and entertainment for attention. Content has to be worth watching on its own, not just because a brand posted it.</p>
</div>

<h2>The main platforms</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Platform</th><th>Audience (broadly)</th><th>What works</th><th>Good for</th></tr></thead>
  <tbody>
    <tr><td><strong>Instagram</strong></td><td>Very broad, strong among 18 to 40</td><td>Reels, carousels, Stories, aesthetic and personal content</td><td>Consumer brands, lifestyle, local businesses, creators</td></tr>
    <tr><td><strong>TikTok</strong></td><td>Huge, skews younger but growing in all ages</td><td>Short, authentic, trend-aware video, humour, education, behind the scenes</td><td>Discovery, product launches, entertainment, e-commerce</td></tr>
    <tr><td><strong>Facebook</strong></td><td>Largest overall, older on average</td><td>Groups, events, local community, video, link posts</td><td>Local businesses, communities, older audiences</td></tr>
    <tr><td><strong>YouTube</strong></td><td>Almost everyone</td><td>Tutorials, reviews, long-form, Shorts</td><td>Search-driven evergreen content, education, trust</td></tr>
    <tr><td><strong>LinkedIn</strong></td><td>Professionals and decision makers</td><td>Personal stories with lessons, expertise, carousels/documents, video</td><td>B2B, employer branding, personal brands, recruiting</td></tr>
    <tr><td><strong>Pinterest</strong></td><td>Planners, strong among women, home, food, fashion</td><td>Inspiring vertical images and ideas that link out</td><td>E-commerce, DIY, recipes, weddings; long-lasting traffic</td></tr>
    <tr><td><strong>Snapchat</strong></td><td>Younger, strong in the Nordics</td><td>Private messaging, Stories, AR lenses</td><td>Youth brands, AR experiences</td></tr>
    <tr><td><strong>Threads, X, Bluesky</strong></td><td>Conversation-focused</td><td>Text posts, opinions, news, real-time talk</td><td>Thought leadership, media, tech, customer conversation</td></tr>
    <tr><td><strong>Reddit</strong></td><td>Interest communities</td><td>Honest discussion, expertise, AMAs</td><td>Niche audiences; often cited by Google and AI answers</td></tr>
  </tbody>
</table>
</div>
<p>Audience details change, so check each platform's own business pages and recent research (for example DataReportal's yearly reports) for the country you work in.</p>

<h2>Social search</h2>
<p>Many people, especially younger ones, now search on TikTok, Instagram, YouTube and Reddit for recommendations ("best brunch Stockholm", "skincare routine for dry skin"). Use the words people search for in captions, on-screen text and spoken audio, because platforms read all of these.</p>

<h2>Choosing platforms</h2>
<ol>
  <li><strong>Where is your audience?</strong> Ask customers, check competitors, look at research.</li>
  <li><strong>What content can you make well?</strong> If nobody on the team wants to be on camera, a video-first platform will be hard (though faceless formats exist).</li>
  <li><strong>What is the goal?</strong> Awareness, community, traffic, sales, recruiting?</li>
  <li><strong>Start with one or two platforms</strong> and do them properly before adding more.</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Before posting on a new platform, spend a week consuming it as a user. Follow 20 accounts in your niche, save posts that stop you, and notice the formats, lengths, sounds and humour. Native fluency is the biggest predictor of success.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>You do not own your followers. Platforms change algorithms, policies and even availability (TikTok's future in the US was uncertain for years). Always try to move your best followers to channels you own, like your newsletter or website.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Recommendation feeds reward content people watch, share and save, not just follower count.</li>
  <li>Each platform has its own audience and style: match content to the platform.</li>
  <li>Social platforms are search engines too; use searchable words.</li>
  <li>Start with one or two platforms, and build owned channels alongside.</li>
</ul>
`,
  quiz: [
    {
      q: "What do recommendation feeds mean for small accounts?",
      options: [
        "They can never reach new people",
        "Great content can reach many people even with few followers",
        "They must pay to post",
        "They are hidden from search",
      ],
      answer: 1,
      explain: "Feeds show content from any account if people engage with it.",
    },
    {
      q: "Which signals usually matter most to social algorithms?",
      options: ["Likes only", "Watch time, shares, saves and comments", "Number of hashtags", "Length of the bio"],
      answer: 1,
      explain: "Deeper engagement signals predict what people want to see.",
    },
    {
      q: "Which platform is the main choice for B2B marketing and professionals?",
      options: ["Snapchat", "Pinterest", "LinkedIn", "TikTok"],
      answer: 2,
      explain: "LinkedIn is where professionals and decision makers spend time.",
    },
    {
      q: "Why move followers to owned channels like a newsletter?",
      options: [
        "Because social media is illegal",
        "Because you do not control platform algorithms, rules or availability",
        "Because newsletters are free on every platform",
        "Because followers dislike social media",
      ],
      answer: 1,
      explain: "Owned channels protect you from platform changes.",
    },
  ],
};
