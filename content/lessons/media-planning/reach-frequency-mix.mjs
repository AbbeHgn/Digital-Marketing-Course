export default {
  title: "Reach, frequency and the media mix",
  description:
    "Media planning basics: reach, frequency, impressions, GRPs and effective frequency explained with examples, how channels combine in a media mix, and how to choose between TV, digital, social and more.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Two questions sit at the heart of every media plan: how many people should we reach, and how often? This lesson explains reach and frequency, the language of media planners, and how to combine channels into a media mix.</p>

<h2>Reach and frequency</h2>
<ul>
  <li><strong>Reach:</strong> the number (or percentage) of different people in the target audience who see the ad at least once.</li>
  <li><strong>Frequency:</strong> how many times, on average, each reached person sees it.</li>
  <li><strong>Impressions</strong> = reach × average frequency.</li>
</ul>
<p>Example: 200,000 people see an ad an average of 4 times = 800,000 impressions. The same 800,000 impressions could also be 80,000 people seeing it 10 times. Same budget, very different effect.</p>

<h2>Gross rating points (GRPs)</h2>
<p>TV and traditional media planners use <strong>rating points</strong>. One rating point = 1% of the target audience. <strong>GRPs</strong> = reach % × average frequency. Reaching 60% of the audience 3 times = 180 GRPs. When only the specific target audience is counted, they are often called <strong>TRPs</strong> (target rating points). Digital channels increasingly use the same language, so knowing it helps when working with TV, video and CTV.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Too little frequency and people do not remember you. Too much and you waste money and annoy people. The right level depends on the message and how new or complex it is.</p>
</div>

<h2>Effective frequency</h2>
<p><strong>Effective frequency</strong> is the number of exposures needed for the ad to work. An old rule of thumb is "3+": people need to see an ad around three times within a purchase cycle. Today planners adjust it:</p>
<ul>
  <li><strong>Higher frequency</strong> for new brands, complex messages, strong competition, or short campaign windows.</li>
  <li><strong>Lower frequency</strong> for well-known brands, simple reminders, and very emotional or entertaining ads.</li>
</ul>
<p>Use <strong>frequency caps</strong> in digital campaigns (for example max 3 per person per week) so budget spreads to more people instead of hitting the same ones again and again.</p>

<h2>Reach first for growth</h2>
<p>Research on how brands grow, popularised by Byron Sharp's <em>How Brands Grow</em> and the Ehrenberg-Bass Institute, argues that brands mainly grow by reaching more category buyers, including light buyers, rather than only targeting loyal customers. This supports plans that prioritise broad, continuous reach, especially for consumer brands.</p>

<h2>The media mix</h2>
<p>A <strong>media mix</strong> combines channels so each does what it does best. Channels also work better together: people who see a brand on TV or YouTube are more likely to click its search ad later.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Channel</th><th>Strengths</th><th>Limitations</th></tr></thead>
  <tbody>
    <tr><td>Linear TV</td><td>Huge fast reach, emotion, trust</td><td>Expensive, falling among younger people, less targetable</td></tr>
    <tr><td>Connected TV / streaming</td><td>TV screen with digital targeting</td><td>Higher CPMs, fragmented across services</td></tr>
    <tr><td>Online video (YouTube)</td><td>Reach, targeting, sound and motion</td><td>Skippable, variable attention</td></tr>
    <tr><td>Social</td><td>Precise targeting, creative formats, scale</td><td>Short attention, ad fatigue</td></tr>
    <tr><td>Search</td><td>Captures intent, very measurable</td><td>Limited by existing demand</td></tr>
    <tr><td>Display / programmatic</td><td>Cheap reach, retargeting, contextual</td><td>Low attention, quality control needed</td></tr>
    <tr><td>Audio / podcasts</td><td>Reach during commutes and workouts, host trust</td><td>No visuals</td></tr>
    <tr><td>Out-of-home (incl. digital)</td><td>Local, unskippable, builds fame</td><td>Hard to measure directly</td></tr>
    <tr><td>Retail media</td><td>Near purchase, closed-loop measurement</td><td>Only for products sold at that retailer</td></tr>
  </tbody>
</table>
</div>

<h2>Choosing the mix</h2>
<ol>
  <li><strong>Start with the audience:</strong> where do they spend time and attention?</li>
  <li><strong>Match the objective:</strong> broad reach channels for awareness, intent channels for conversion.</li>
  <li><strong>Consider the creative:</strong> does the idea need sound and motion (video), a demo, a visual, or a quick message?</li>
  <li><strong>Check the budget threshold:</strong> each channel needs a minimum spend to make an impact. With a small budget, do fewer channels properly.</li>
  <li><strong>Plan the timing</strong> so channels support each other (next lessons).</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Ask about <strong>attention</strong>, not just impressions. A full-screen video with sound watched for 15 seconds is worth much more than a banner at the bottom of a page. Attention metrics and attention-adjusted CPMs are a growing trend in media planning.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Reach = how many different people; frequency = how often; impressions = reach × frequency.</li>
  <li>GRPs = reach % × frequency; one rating point is 1% of the audience.</li>
  <li>Effective frequency depends on the brand, message and competition; use frequency caps.</li>
  <li>Build a mix where each channel plays to its strengths and channels support each other.</li>
</ul>
`,
  quiz: [
    {
      q: "100,000 people see an ad an average of 5 times. How many impressions is that?",
      options: ["20,000", "100,005", "500,000", "5,000,000"],
      answer: 2,
      explain: "Impressions = reach × frequency = 100,000 × 5.",
    },
    {
      q: "A campaign reaches 50% of the target audience with an average frequency of 4. How many GRPs?",
      options: ["54", "200", "12.5", "2,000"],
      answer: 1,
      explain: "GRPs = 50 × 4 = 200.",
    },
    {
      q: "When might you need a higher effective frequency?",
      options: [
        "For a famous brand with a simple reminder",
        "For a new brand with a complex message in a competitive category",
        "Never",
        "Only on radio",
      ],
      answer: 1,
      explain: "Unfamiliar brands and complex messages need more exposures.",
    },
    {
      q: "What is a frequency cap?",
      options: [
        "A limit on how many times one person sees an ad in a period",
        "A limit on the budget",
        "A type of hat",
        "The maximum number of channels",
      ],
      answer: 0,
      explain: "Caps spread budget to more people and reduce annoyance.",
    },
  ],
};
