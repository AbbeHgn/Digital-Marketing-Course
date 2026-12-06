export default {
  title: "The digital ad landscape: walled gardens and the open web",
  description:
    "A beginner's map of digital advertising in 2026: search, social, video, display, retail media, audio and AI assistants, the difference between walled gardens and the open web, and who the big players are.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Digital advertising is now the biggest part of all advertising worldwide, larger than TV, print and radio combined. But "digital ads" is not one thing. It is a landscape of very different channels, each good at different jobs. This lesson gives you the map before we explore each area.</p>

<h2>The main ad channels</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Channel</th><th>Examples</th><th>Best at</th></tr></thead>
  <tbody>
    <tr><td><strong>Search</strong></td><td>Google Ads, Microsoft Advertising</td><td>Capturing existing demand (people already looking)</td></tr>
    <tr><td><strong>Social</strong></td><td>Meta (Facebook, Instagram, Threads), TikTok, LinkedIn, Snapchat, Pinterest, Reddit</td><td>Creating demand, precise audiences, creative storytelling</td></tr>
    <tr><td><strong>Online video</strong></td><td>YouTube, social video, streaming services</td><td>Awareness, emotion, explaining products</td></tr>
    <tr><td><strong>Display</strong></td><td>Banners on news sites, apps and blogs</td><td>Cheap reach, retargeting</td></tr>
    <tr><td><strong>Retail media</strong></td><td>Amazon Ads, Walmart Connect, Zalando, supermarket chains' ad networks</td><td>Reaching shoppers right where they buy</td></tr>
    <tr><td><strong>Connected TV and audio</strong></td><td>Streaming TV apps, Spotify, podcasts</td><td>TV-style reach with digital targeting</td></tr>
    <tr><td><strong>Digital out-of-home</strong></td><td>Digital screens in stations, malls and streets</td><td>Local, physical-world reach</td></tr>
    <tr><td><strong>AI assistants</strong></td><td>Ads in Google AI Mode, ChatGPT and others</td><td>A new, fast-growing channel in 2026</td></tr>
  </tbody>
</table>
</div>

<h2>Walled gardens vs the open web</h2>
<p>A useful way to divide the landscape:</p>
<ul>
  <li><strong>Walled gardens</strong> are big platforms that own the audience, the data and the ad-buying tools: Google (Search, YouTube), Meta, Amazon, TikTok, Apple, Microsoft and LinkedIn. You buy ads in their own tools (like Meta Ads Manager), using their data, and you mostly measure with their reports. Their data stays inside the walls.</li>
  <li><strong>The open web</strong> is everything else: news sites, blogs, apps, streaming services and many smaller publishers. Ads here are mostly bought through <strong>programmatic</strong> technology (Module 11), where software buys impressions across thousands of sites at once.</li>
</ul>
<p>The walled gardens take the majority of digital ad spending. They are easy to start with, have huge reach and powerful targeting. The open web offers more choice and independence, but needs more expertise.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>No channel is "best". Each one does a job in the funnel. Search catches people who are ready. Social and video create interest. Retargeting brings people back. Retail media wins the moment of purchase. A good marketer picks channels by the job, the audience and the budget.</p>
</div>

<h2>Push vs pull</h2>
<ul>
  <li><strong>Pull (intent) channels</strong>: people come looking. Search, retail media search results, AI assistants. High conversion, limited volume (you cannot create more searches by spending more).</li>
  <li><strong>Push (interruption) channels</strong>: you show ads to people who were doing something else. Social feeds, video, display, TV. Unlimited reach, but you must earn attention.</li>
</ul>
<p>Most growing businesses eventually need both: push to create demand, pull to capture it.</p>

<h2>Trends shaping 2026</h2>
<ul>
  <li><strong>AI runs the campaigns.</strong> Google Performance Max, Meta Advantage+ and TikTok Smart+ automate targeting, bidding and placements. The marketer's work moves to strategy, creative, data and measurement.</li>
  <li><strong>Creative is the new targeting.</strong> On platforms like Meta, the algorithm uses your ad's content to decide who sees it. Varied, strong creative matters more than detailed audience settings.</li>
  <li><strong>Retail media keeps growing</strong>, because retailers have first-party purchase data advertisers want.</li>
  <li><strong>Streaming and connected TV</strong> keep taking budget from classic TV, with ad tiers on services like Netflix, Disney+ and Prime Video.</li>
  <li><strong>AI search and chat ads</strong> are new: Google shows ads in AI Overviews and AI Mode, and OpenAI started selling ads in ChatGPT in 2026.</li>
  <li><strong>Privacy and first-party data</strong> keep shaping how targeting and measurement work.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Every major platform publishes free ad libraries: the Meta Ad Library, the Google Ads Transparency Center, the TikTok Ad Library and LinkedIn's ad library on each company page. Spend ten minutes looking at what a brand runs everywhere. It is the best free education in advertising.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Digital ad channels include search, social, video, display, retail media, CTV, audio, DOOH and AI assistants.</li>
  <li>Walled gardens own audience and data; the open web is mostly bought programmatically.</li>
  <li>Pull channels capture demand; push channels create it.</li>
  <li>AI automation, creative, retail media, streaming and first-party data are the big trends.</li>
</ul>
`,
  quiz: [
    {
      q: "Which of these is a walled garden?",
      options: ["A small news blog", "Meta (Facebook and Instagram)", "A digital billboard", "An independent podcast"],
      answer: 1,
      explain: "Walled gardens own the audience, data and buying tools, like Meta, Google and Amazon.",
    },
    {
      q: "Search is a \"pull\" channel. What does that mean?",
      options: [
        "Ads pull people's data",
        "People come looking for something, so you capture existing demand",
        "You must pull the ad down every day",
        "It only works on mobile",
      ],
      answer: 1,
      explain: "Pull channels reach people with intent; push channels interrupt.",
    },
    {
      q: "Which channel reaches shoppers on a store's own website or app?",
      options: ["Retail media", "Podcast ads", "Digital out-of-home", "Email"],
      answer: 0,
      explain: "Retail media sells ads on retailers' sites and apps, often using their purchase data.",
    },
    {
      q: "What does \"creative is the new targeting\" mean?",
      options: [
        "Targeting settings are banned",
        "Platforms use the ad's content to find the right audience, so varied creative matters more",
        "Only designers can run ads",
        "Ads must be animated",
      ],
      answer: 1,
      explain: "AI-driven platforms like Meta match ads to people based largely on the creative.",
    },
  ],
};
