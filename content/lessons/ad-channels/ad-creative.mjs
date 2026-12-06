export default {
  title: "Creative that works: hooks, formats and testing",
  description:
    "How to make ad creative that performs in 2026: the hook, body and call to action, UGC-style video, static images that convert, formats and sizes, creative testing and avoiding ad fatigue.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Targeting decides who <em>could</em> see your ad. Creative decides whether they stop scrolling, pay attention and act. Studies by platforms and research firms consistently find that creative quality is one of the biggest drivers of ad results, and with AI handling targeting, it matters more than ever.</p>

<h2>The structure of a performing ad</h2>
<ol>
  <li><strong>Hook</strong> (first 1 to 3 seconds, or the first glance at an image): stop the scroll. A bold statement, a question, a surprising visual, a face, the problem shown in action.</li>
  <li><strong>Body:</strong> show the product solving a problem, the benefit, the proof (reviews, results, demonstrations).</li>
  <li><strong>Call to action:</strong> tell people exactly what to do next: "Shop the collection", "Book a free trial", "Get the guide".</li>
</ol>

<h3>Hooks that work</h3>
<ul>
  <li><strong>The problem:</strong> "Tired of plants dying after two weeks?"</li>
  <li><strong>The surprising fact:</strong> "This 49 kr plant cleans the air in your bedroom."</li>
  <li><strong>The result first:</strong> show the before and after, then explain.</li>
  <li><strong>The person talking to camera:</strong> "I tested five robot vacuums so you don't have to."</li>
  <li><strong>Pattern interrupt:</strong> an unexpected movement, sound or visual that does not look like an ad.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Test the <strong>idea</strong>, not the button colour. Big differences in results come from different angles (price vs quality vs convenience vs social proof), different hooks and different formats, not from small tweaks of the same ad.</p>
</div>

<h2>Formats and sizes to prepare</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Format</th><th>Aspect ratio</th><th>Where</th></tr></thead>
  <tbody>
    <tr><td>Vertical full-screen</td><td>9:16</td><td>Reels, Stories, TikTok, Shorts, Snapchat</td></tr>
    <tr><td>Portrait feed</td><td>4:5</td><td>Facebook and Instagram feeds</td></tr>
    <tr><td>Square</td><td>1:1</td><td>Feeds, carousels, many placements</td></tr>
    <tr><td>Landscape</td><td>16:9</td><td>YouTube, CTV, some display</td></tr>
  </tbody>
</table>
</div>
<p>Keep important text and logos away from the edges in 9:16 videos, where the platform's buttons and captions cover the screen ("safe zones").</p>

<h2>Creative styles</h2>
<ul>
  <li><strong>UGC-style video</strong> (user-generated content): real people filming with a phone, talking about the product. Feels native on social and often outperforms polished ads.</li>
  <li><strong>Static images:</strong> still convert very well, especially simple product images with a clear benefit or offer. Do not drop them for video only.</li>
  <li><strong>Demonstrations and tutorials:</strong> show how it works.</li>
  <li><strong>Social proof:</strong> reviews, star ratings, "50,000 customers", press logos.</li>
  <li><strong>Comparison:</strong> us vs the old way (careful with naming competitors).</li>
  <li><strong>Founder stories:</strong> why the company exists. Builds trust for small brands.</li>
</ul>

<h2>Creative testing</h2>
<p>Professionals run a steady testing process:</p>
<ol>
  <li>Write down hypotheses: "A UGC video with the problem hook will beat our product photo for new customers."</li>
  <li>Launch several genuinely different concepts in the same campaign or a test campaign.</li>
  <li>Give each enough spend to judge (for example two to three times the target CPA each).</li>
  <li>Look at early signals: <strong>thumb-stop rate</strong> (share of impressions that watched 3 seconds), <strong>hold rate</strong> (how many keep watching), CTR, then cost per result.</li>
  <li>Keep the winners, create variations of them and kill the losers.</li>
</ol>

<h2>Ad fatigue</h2>
<p><strong>Ad fatigue</strong> happens when the same people see an ad too many times and stop responding. Signs: rising frequency, falling CTR, rising CPM and CPA. The fix is a steady flow of new creative. Smaller accounts might refresh monthly, big spenders weekly.</p>

<h2>AI tools for creative</h2>
<p>Platforms now generate image variations, backgrounds, text and even videos automatically (Meta Advantage+ creative, Google's asset generation, TikTok Symphony), and tools like Canva, CapCut and generative AI image and video tools help small teams produce more. Use them to multiply good ideas, but review everything: AI creative can look generic, make claims you cannot support or use faces and voices without permission.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Build a "swipe file": a folder of ads that stopped you scrolling, from the Meta Ad Library, TikTok's Creative Center and your own feeds. Note why each one worked. It becomes your idea bank for every campaign.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Ads must follow advertising law and platform policies: no misleading claims, clear prices, no fake reviews, care with health and finance claims, and permission for music, people and images. "Before and after" ads for weight loss, for example, are restricted on many platforms.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Hook, body, call to action. The first seconds decide everything.</li>
  <li>Prepare 9:16, 4:5, 1:1 and 16:9 versions and respect safe zones.</li>
  <li>Test genuinely different ideas, judge with thumb-stop rate, CTR and cost per result.</li>
  <li>Fight ad fatigue with a steady flow of fresh creative; use AI tools but review everything.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the job of the hook in an ad?",
      options: ["To show the legal terms", "To stop people scrolling in the first seconds", "To list all product features", "To show the logo only"],
      answer: 1,
      explain: "The hook grabs attention so the rest of the ad gets seen.",
    },
    {
      q: "Which aspect ratio fits Reels, Stories and TikTok?",
      options: ["16:9", "1:1", "9:16", "4:3"],
      answer: 2,
      explain: "Full-screen vertical video is 9:16.",
    },
    {
      q: "What is the most valuable thing to test in ad creative?",
      options: ["Different button colours", "Genuinely different angles, hooks and formats", "Font sizes only", "The ad's file name"],
      answer: 1,
      explain: "Big performance differences come from different ideas.",
    },
    {
      q: "Frequency is rising, CTR falling and CPA rising. What is the likely problem?",
      options: ["Ad fatigue", "Too little budget", "The website is too fast", "Too many sales"],
      answer: 0,
      explain: "People have seen the ad too often. Refresh the creative.",
    },
  ],
};
