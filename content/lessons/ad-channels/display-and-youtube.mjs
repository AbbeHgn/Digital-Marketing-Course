export default {
  title: "Display and YouTube video advertising",
  description:
    "How display banner ads and YouTube video ads work: ad sizes, responsive display ads, YouTube formats (skippable, bumper, Shorts), video metrics like view rate and how to make video ads people watch.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Display ads (banners) were the first ads on the internet, and video is now one of the most powerful ad formats there is. This lesson covers both: how they are bought, what formats exist, how to judge them and how to make ads that people actually notice.</p>

<h2>Display advertising</h2>
<p><strong>Display ads</strong> are visual ads (images, animations or rich media) shown on websites and apps. They are bought through Google (Demand Gen and Performance Max reach Google's network of millions of partner sites and apps), through programmatic platforms (Module 11) or directly from publishers like news sites.</p>

<h3>Common sizes</h3>
<p>The industry standard sizes (from the IAB, the ad industry's trade body) that cover most inventory:</p>
<ul>
  <li><strong>300×250</strong> medium rectangle: the most common, works on desktop and mobile.</li>
  <li><strong>728×90</strong> leaderboard and <strong>970×250</strong> billboard: top of desktop pages.</li>
  <li><strong>320×50</strong> and <strong>320×100</strong> mobile banners.</li>
  <li><strong>300×600</strong> half page and <strong>160×600</strong> skyscraper: sidebars.</li>
</ul>
<p><strong>Responsive display ads</strong> save you from designing every size: upload images, logos, headlines and descriptions, and the platform builds ads to fit each space.</p>

<h3>What display is good and bad at</h3>
<ul>
  <li><strong>Good:</strong> cheap reach, retargeting people who visited your site, contextual placements (a running shoe ad on a running blog), building familiarity.</li>
  <li><strong>Weak:</strong> low attention ("banner blindness"), low CTRs (often around 0.1%), accidental clicks on mobile, and placements on low-quality sites if you do not control them.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Do not judge display by clicks. Most people never click a banner, even when it influences them. Judge it by reach, viewability, retargeting results and its effect on branded search and total sales.</p>
</div>

<h2>YouTube and online video</h2>
<p>YouTube is the second-largest search engine and one of the most watched "TV channels" in the world, now increasingly on actual TV screens. You buy YouTube ads in Google Ads, through Video campaigns, Demand Gen or Performance Max.</p>

<h3>YouTube ad formats</h3>
<div class="table-wrap">
<table>
  <thead><tr><th>Format</th><th>How it works</th><th>Used for</th></tr></thead>
  <tbody>
    <tr><td><strong>Skippable in-stream</strong></td><td>Plays before or during a video; skippable after 5 seconds</td><td>Consideration, traffic, conversions</td></tr>
    <tr><td><strong>Non-skippable in-stream</strong></td><td>Up to 15 seconds (longer on TV screens), cannot be skipped</td><td>Awareness, full message delivery</td></tr>
    <tr><td><strong>Bumper ads</strong></td><td>6 seconds, non-skippable</td><td>Cheap reach and reminders</td></tr>
    <tr><td><strong>In-feed ads</strong></td><td>Appear in search results and recommendations; people choose to watch</td><td>Product demos, tutorials, longer content</td></tr>
    <tr><td><strong>Shorts ads</strong></td><td>Vertical ads between Shorts</td><td>Reach younger audiences, mobile-first creative</td></tr>
    <tr><td><strong>Masthead</strong></td><td>Top of the YouTube home page, reserved in advance</td><td>Huge launches</td></tr>
  </tbody>
</table>
</div>

<h3>Video metrics</h3>
<ul>
  <li><strong>Views and view rate:</strong> how many people watched (for skippable ads, typically 30 seconds or the full ad if shorter, or an interaction).</li>
  <li><strong>CPV:</strong> cost per view.</li>
  <li><strong>Video quartiles:</strong> how many watched 25%, 50%, 75% and 100%. Shows where people lose interest.</li>
  <li><strong>Unique reach and frequency:</strong> how many different people saw it, and how often.</li>
  <li><strong>Brand lift:</strong> surveys showing whether the ad increased awareness or consideration compared with people who did not see it.</li>
</ul>

<h2>Making video ads people watch</h2>
<p>Google's research on effective YouTube ads is often summarised as <strong>ABCD</strong>:</p>
<ul>
  <li><strong>A – Attention:</strong> hook people in the first five seconds, before the skip button. Start with action, a face, a question or the product in use.</li>
  <li><strong>B – Branding:</strong> show the brand early and often (logo, product, spoken name), not only at the end.</li>
  <li><strong>C – Connection:</strong> make people feel something: humour, surprise, a relatable problem, a real person.</li>
  <li><strong>D – Direction:</strong> tell people what to do next with a clear call to action.</li>
</ul>
<p>Also: design for sound off (add captions), make vertical and square versions for mobile and Shorts, and make several lengths (6, 15 and 30 seconds) from the same shoot.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>You do not need a film crew. Phone-filmed videos with a real person explaining the product often beat expensive productions on YouTube Shorts, Reels and TikTok. Tools like CapCut and Canva make editing easy.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Check where your ads appear. Use placement reports and exclusions to avoid ads on children's content (which also has special legal rules), low-quality apps and sites that do not fit your brand.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Display gives cheap reach and retargeting; judge it beyond clicks.</li>
  <li>YouTube offers skippable, non-skippable, bumper, in-feed, Shorts and masthead formats.</li>
  <li>Measure video with views, quartiles, reach, frequency and brand lift.</li>
  <li>Use ABCD: grab attention fast, brand early, connect emotionally and give direction.</li>
</ul>
`,
  quiz: [
    {
      q: "Which banner size is the most common and works on both desktop and mobile?",
      options: ["728×90", "300×250", "970×250", "160×600"],
      answer: 1,
      explain: "The 300×250 medium rectangle is the most widely available size.",
    },
    {
      q: "Why should you not judge display ads only by clicks?",
      options: [
        "Clicks are not tracked",
        "Most people never click banners even when the ads influence them",
        "Display ads cannot be clicked",
        "Clicks are free",
      ],
      answer: 1,
      explain: "Display builds familiarity and supports other channels.",
    },
    {
      q: "How long is a YouTube bumper ad?",
      options: ["6 seconds", "15 seconds", "30 seconds", "2 minutes"],
      answer: 0,
      explain: "Bumpers are 6-second non-skippable ads.",
    },
    {
      q: "What does the A in Google's ABCD framework stand for?",
      options: ["Analytics", "Attention", "Audience", "Automation"],
      answer: 1,
      explain: "Hook viewers in the first five seconds, before they can skip.",
    },
    {
      q: "Which metric shows where viewers stop watching your video ad?",
      options: ["Video quartiles", "CPM", "Quality Score", "Bounce rate"],
      answer: 0,
      explain: "Quartiles show the share who watched 25%, 50%, 75% and 100%.",
    },
  ],
};
