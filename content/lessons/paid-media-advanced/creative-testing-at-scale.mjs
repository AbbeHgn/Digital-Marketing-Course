export default {
  title: "Creative testing at scale in the age of AI delivery",
  description:
    "How expert advertisers test ad creative in 2026: concepts vs variations, creative diversity for Meta's Andromeda, testing frameworks, hook rate and hold rate, creative fatigue and how to read results without fooling yourself.",
  minutes: 15,
  body: /* html */ `
<p class="lead">Targeting and bidding are now largely automated. What the AI cannot invent from nothing is a strong idea. In most accounts today, <strong>creative is the biggest performance lever you control</strong>. The best advertisers run creative like a production line: research, make, test, learn, repeat.</p>

<h2>Concepts, not tweaks</h2>
<p>Many teams "test" by changing a button colour or one word. With AI delivery, that wastes effort: tiny variations look the same to the system and reach the same people. Experts separate three levels:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Level</th><th>Example</th><th>Impact</th></tr></thead>
  <tbody>
    <tr><td><strong>Concept / angle</strong></td><td>"Saves you time" vs "Loved by 40,000 runners" vs "Made to last 10 years"</td><td>Biggest: reaches different motivations and people</td></tr>
    <tr><td><strong>Format and persona</strong></td><td>Creator talking to camera, product demo, static comparison, carousel, meme; young parent vs senior athlete</td><td>Large: changes who stops scrolling</td></tr>
    <tr><td><strong>Iteration</strong></td><td>New hook, different first 3 seconds, shorter cut, new headline</td><td>Medium: improves a winning concept</td></tr>
  </tbody>
</table>
</div>
<p>This matches Meta's own guidance since its Andromeda changes: diversify concepts, formats and personas so the system has genuinely different ads to match with different people.</p>

<h2>Where ideas come from</h2>
<ul>
  <li><strong>Customer research:</strong> reviews (yours and competitors'), support tickets, sales calls, surveys. Copy the exact words customers use.</li>
  <li><strong>Ad libraries:</strong> the Meta Ad Library, TikTok Creative Center and Google Ads Transparency Center show competitors' live ads. Ads that have run for months are usually working.</li>
  <li><strong>Your own data:</strong> which landing pages, products, search terms and emails perform best.</li>
  <li><strong>Creators:</strong> user-generated content (UGC) and creator partnerships produce native-looking ads at volume.</li>
</ul>

<h2>Reading creative metrics</h2>
<p>For video, track the funnel inside the ad:</p>
<ul>
  <li><strong>Hook rate</strong> (thumb-stop rate): 3-second video views ÷ impressions. Does the opening stop the scroll?</li>
  <li><strong>Hold rate:</strong> people who watch much of the video (for example ThruPlays or 15-second views) ÷ 3-second views. Does the story keep attention?</li>
  <li><strong>CTR (link)</strong> and <strong>conversion rate</strong>: does it make people act?</li>
  <li><strong>CPA or ROAS</strong>: the final judge, but noisy for small budgets.</li>
</ul>
<p>The diagnosis follows the funnel. Low hook rate: fix the first seconds. Good hook, low hold: fix the middle. Good engagement but low conversion: the message or landing page does not match, or the offer is weak.</p>

<h2>How to structure tests</h2>
<p>There are two common approaches, each with trade-offs:</p>
<ol>
  <li><strong>Let the system decide (in-campaign testing):</strong> add several new concepts into your main campaign or ad set and let delivery allocate spend. Fast and realistic, but the system often picks a winner early and gives others little spend, so "losers" may never have been tested fairly.</li>
  <li><strong>Controlled tests:</strong> use Meta's A/B test tool, Google Ads experiments or a dedicated testing campaign with equal budgets per concept. Fairer, but costs more and runs slower. Graduate winners into the main campaign.</li>
</ol>
<p>Many teams combine them: a steady weekly flow of new concepts into a testing campaign, winners promoted to scaling campaigns, and the main campaign refreshed every few weeks.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not declare a winner on a handful of conversions. With 8 vs 12 purchases, the difference is very likely chance (use the A/B calculator from Module 6). For small budgets, judge concepts on earlier signals with more data, such as hook rate, CTR and cost per add-to-cart, and confirm with purchases over time.</p>
</div>

<h2>Creative fatigue</h2>
<p>As the same people see an ad again and again, performance falls. Signs: rising frequency, falling CTR, rising CPM and CPA over a few weeks. With broad audiences and many concepts, fatigue is slower, but it always comes. The answer is a steady pipeline of new concepts, not just re-editing one old ad.</p>

<h2>Generative AI in creative production</h2>
<p>Platforms now generate and adapt assets automatically: Google's text customization and asset generation, Meta's Advantage+ creative enhancements (backgrounds, text variations, image expansion, music) and many third-party tools. Use them to multiply formats and sizes, but keep human control over the core idea, claims and brand. Review generated text and images before they run, use brand guidelines and exclusions, and never let AI invent product claims.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A skincare brand runs 12 ads on Meta. All are the same product photo with different headlines. Results have dropped for six weeks, frequency is 5.8 and CPM has risen 40%. What is your plan?</p>
  <details><summary>Show an expert answer</summary>
  <p>This is creative fatigue combined with low creative diversity: 12 near-identical ads look like one ad to the system, so it keeps showing similar content to the same people. Plan: research customer reviews for 4 to 6 distinct angles (results, ingredients, routine simplicity, dermatologist proof, price per use, before-and-after), produce them in different formats (creator video, demo, static comparison, carousel) and personas, and test them as new concepts. Track hook and hold rates to iterate. Retire the tired ads once new winners appear, and set up a pipeline of a few new concepts every week or two.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Creative is the biggest lever you control. Test concepts and formats, not tiny tweaks.</li>
  <li>Find angles from customer language, ad libraries, your data and creators.</li>
  <li>Diagnose with hook rate, hold rate, CTR and conversion rate, in that order.</li>
  <li>Balance fast in-campaign testing with fair controlled tests, and do not trust tiny samples.</li>
  <li>Fight fatigue with a steady pipeline of new concepts. Use generative AI with human review.</li>
</ul>
`,
  quiz: [
    {
      q: "Which test is likely to have the biggest impact on a Meta account?",
      options: [
        "Changing the button colour",
        "Testing a new concept or angle, such as durability instead of price",
        "Changing one word in the headline",
        "Moving the logo",
      ],
      answer: 1,
      explain: "Different concepts reach different motivations and people, which matters most with AI delivery.",
    },
    {
      q: "A video ad has a high hook rate but a very low hold rate. Where is the problem?",
      options: ["The first 3 seconds", "The middle of the video does not keep attention", "The landing page", "The bid"],
      answer: 1,
      explain: "People stop for the opening but leave before the message lands.",
    },
    {
      q: "Ad A got 8 purchases and Ad B got 12 on similar spend. What is the right conclusion?",
      options: [
        "B is 50% better, scale it",
        "The difference is likely chance at this sample size. Gather more data or judge on earlier signals",
        "A should be deleted",
        "Both are failures",
      ],
      answer: 1,
      explain: "Tiny samples produce big random swings. Check significance before calling a winner.",
    },
    {
      q: "Which signs together suggest creative fatigue?",
      options: [
        "Falling frequency and rising CTR",
        "Rising frequency, falling CTR and rising CPA over several weeks",
        "A new product launch",
        "Lower CPM",
      ],
      answer: 1,
      explain: "The same people see the ad repeatedly and respond less.",
    },
    {
      q: "Where can you see competitors' currently running Facebook and Instagram ads?",
      options: ["Google Search Console", "Meta Ad Library", "GA4", "Merchant Center"],
      answer: 1,
      explain: "The Meta Ad Library is public and shows active ads for any page.",
    },
    {
      q: "What is a sensible rule for AI-generated ad assets?",
      options: [
        "Let them run without checking",
        "Use them to multiply formats, but review them and keep humans in control of the core idea and claims",
        "Never use them",
        "Only use them for brand campaigns",
      ],
      answer: 1,
      explain: "Generative tools save time, but brand safety and accuracy need human review.",
    },
  ],
};
