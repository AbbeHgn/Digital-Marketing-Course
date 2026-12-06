export default {
  title: "Attribution models in depth: who gets credit for a sale?",
  description:
    "Attribution models explained simply: last click, first click, linear, position-based, time decay and data-driven. How GA4 and ad platforms attribute conversions in 2026, lookback windows and why their numbers never match.",
  minutes: 16,
  body: /* html */ `
<p class="lead">In Module 4 you met attribution briefly. Now we go deep, because attribution settings quietly decide which campaigns look like heroes and which get their budget cut. If you understand this lesson, you will understand most arguments in any marketing team.</p>

<h2>The basic idea</h2>
<p>A <strong>conversion path</strong> is the list of marketing touchpoints a person had before converting. For example:</p>
<p><code>Instagram ad → Google organic search → Newsletter email → Google brand search ad → Purchase</code></p>
<p>An <strong>attribution model</strong> is a rule for splitting the credit (the sale, and its value) across those touchpoints. A <strong>lookback window</strong> decides how far back in time a touchpoint can be and still get credit.</p>

<h2>The classic rule-based models</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Model</th><th>Rule</th><th>Favours</th></tr></thead>
  <tbody>
    <tr><td><strong>Last click</strong></td><td>100% to the final touchpoint</td><td>Brand search, retargeting, email: channels that close sales</td></tr>
    <tr><td><strong>Last non-direct click</strong></td><td>100% to the final touchpoint that is not someone typing your URL directly</td><td>Same, but ignores "direct" visits that usually come from earlier marketing</td></tr>
    <tr><td><strong>First click</strong></td><td>100% to the first touchpoint</td><td>Social, display, video, influencers: channels that create awareness</td></tr>
    <tr><td><strong>Linear</strong></td><td>Equal shares to every touchpoint</td><td>Long journeys, every channel looks "involved"</td></tr>
    <tr><td><strong>Position-based</strong> (U-shaped)</td><td>40% first, 40% last, 20% shared by the middle</td><td>Both openers and closers</td></tr>
    <tr><td><strong>Time decay</strong></td><td>More credit the closer the touchpoint was to the sale</td><td>Closers, but less extreme than last click</td></tr>
  </tbody>
</table>
</div>
<p>None of these is "correct". Each is a simple opinion written as a rule. Try them on a path below and notice how dramatically the picture changes.</p>
<div data-widget="attribution-compare"></div>

<h2>Data-driven attribution (DDA)</h2>
<p><strong>Data-driven attribution</strong> does not use a fixed rule. It looks at thousands of paths, both those that converted and those that did not, and estimates how much each touchpoint raises the chance of converting. A simple way to picture it:</p>
<ul>
  <li>Paths that include a YouTube ad convert at 3.0%.</li>
  <li>Otherwise similar paths without the YouTube ad convert at 2.4%.</li>
  <li>So YouTube seems to add about 0.6 percentage points of conversion probability, and earns a matching share of credit.</li>
</ul>
<p>Google's model is based on ideas from game theory (called <em>Shapley values</em>): it compares what happens with and without each channel in every combination, then shares credit fairly between the "players". It is smarter than any fixed rule, but remember: it still only learns from <strong>tracked</strong> paths. It is a better estimate of correlation, not a proof of cause. Ads that reach people who were going to buy anyway can still collect credit.</p>

<h2>Attribution in GA4 today</h2>
<p>In Google Analytics 4 you find the settings under <em>Admin → Data display → Attribution settings</em>. Since November 2023, GA4 offers only three reporting models:</p>
<ul>
  <li><strong>Data-driven</strong> (the default)</li>
  <li><strong>Paid and organic last click</strong> (a last non-direct click model)</li>
  <li><strong>Google paid channels last click</strong> (gives all credit to the last Google Ads click if there was one)</li>
</ul>
<p>First click, linear, position-based and time decay were removed. You can still see how channels behave earlier in the journey in the <em>Advertising → Attribution paths</em> report, which shows early, mid and late touchpoints.</p>
<p>You also choose <strong>key event lookback windows</strong>: by default 30 days for acquisition events (like first_visit) and 90 days for other key events, with shorter options available.</p>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Changing the attribution model in GA4 changes historical reports too, because GA4 recalculates them. Write down when you changed it, and tell anyone who reads your reports, or month-on-month comparisons will confuse everyone.</p>
</div>
<p>One more GA4 trap: the <strong>user acquisition</strong> report always shows the channel that first brought the user, while <strong>traffic acquisition</strong> shows the channel of each session. And the <em>Advertising</em> reports use your chosen attribution model. Same data, three different answers.</p>

<h2>Attribution inside the ad platforms</h2>
<p>Each ad platform uses its own model and window, and only sees its own ads:</p>
<ul>
  <li><strong>Google Ads</strong> uses data-driven attribution by default for most conversion actions, with a click-through window you set per conversion action (often 30 days, up to 90). It can also count view-through conversions for video and display.</li>
  <li><strong>Meta</strong> (Facebook and Instagram) defaults to <strong>7-day click, 1-day engage-through and 1-day view</strong>. Since early 2026, "click" means a click on the link only. Likes, comments, shares and saves now count as "engage-through", together with engaged video views. Meta also offers an <em>Incremental attribution</em> setting that tries to count only conversions its model believes the ad caused.</li>
  <li><strong>TikTok, LinkedIn, Snapchat, Pinterest</strong> and others each have their own default click and view windows.</li>
</ul>
<p>View-through conversions are the most debated. A "1-day view" conversion means someone saw (not clicked) an ad and bought within a day. Some of those people were influenced; many simply scrolled past the ad and would have bought anyway.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>GA4 sees the whole website journey but mostly from clicks. Ad platforms see their own ads, including views, but nothing else. That is why GA4 usually shows fewer conversions for social ads than Meta does, and why neither is "the truth".</p>
</div>

<h2>How the model shapes budget decisions</h2>
<p>Imagine a brand with this simple funnel:</p>
<ul>
  <li>TikTok and YouTube ads introduce people to the product.</li>
  <li>People later search for the brand on Google and click a brand search ad.</li>
</ul>
<p>Under last click, brand search gets nearly all the credit and video looks useless. A manager who cuts video "because it does not convert" will see brand searches fall a few weeks later, and nobody will understand why. Under first click, the opposite mistake happens. This is why experts:</p>
<ol>
  <li>Use <strong>data-driven</strong> attribution for day-to-day optimisation, because it gives some credit to upper-funnel channels.</li>
  <li>Look at <strong>assisted</strong> and early-path conversions before cutting any awareness channel.</li>
  <li>Validate big decisions with <strong>incrementality tests</strong> (lesson 4) and <strong>MMM</strong> (lesson 5).</li>
</ol>

<h2>Choosing windows sensibly</h2>
<p>Match the lookback window to how long people take to decide:</p>
<ul>
  <li>Impulse products (a 199 kr T-shirt): short windows, like 7 days, are usually enough.</li>
  <li>Considered purchases (a 15,000 kr sofa, a B2B software subscription): people research for weeks. Short windows will undervalue the ads that started the journey.</li>
</ul>
<p>Check <em>time to conversion</em> data in GA4 explorations or Google Ads' "days to conversion" segment to see how long your customers really take.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>Your CEO compares two reports. Meta says Facebook ads drove 300 sales last month. GA4 says Paid Social drove 120. The CEO asks which one is lying. What do you answer?</p>
  <details><summary>Show an expert answer</summary>
  <p>Neither is lying. They count with different rules. Meta counts sales within 7 days of a link click plus 1 day after an engagement or a view, and it can match people across devices because they are logged in to Facebook or Instagram. GA4 uses its own attribution model, mostly sees clicks, and may share credit with other channels on the path, such as Google search. The true number of sales <em>caused</em> by Meta is probably somewhere between, or even below both. The way to find out is a conversion lift or geo test. Meanwhile, use Meta's number to compare ads inside Meta, and GA4 to compare channels against each other with one consistent ruler.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>An attribution model splits credit between touchpoints. A lookback window decides how far back it looks.</li>
  <li>Rule-based models each favour certain channels: last click favours closers, first click favours openers.</li>
  <li>Data-driven attribution learns from real paths and is the default in GA4 and Google Ads, but it still measures correlation.</li>
  <li>GA4 offers data-driven and two last-click models. Ad platforms use their own windows, such as Meta's 7-day click, 1-day engage-through, 1-day view.</li>
  <li>Never cut an awareness channel on last-click data alone.</li>
</ul>
`,
  quiz: [
    {
      q: "A path is: TikTok ad → organic search → email → brand search ad → purchase. Under last click, which touchpoint gets the credit?",
      options: ["TikTok ad", "Organic search", "Email", "Brand search ad"],
      answer: 3,
      explain: "Last click gives 100% to the final touchpoint before the conversion.",
    },
    {
      q: "Which attribution models can you select in GA4 today?",
      options: [
        "First click, linear and time decay",
        "Data-driven, paid and organic last click, and Google paid channels last click",
        "Only last click",
        "Any model you build yourself",
      ],
      answer: 1,
      explain: "Google removed first click, linear, time decay and position-based in November 2023.",
    },
    {
      q: "What does a '1-day view' conversion in Meta mean?",
      options: [
        "Someone clicked the ad and bought within a day",
        "Someone saw the ad without clicking and converted within one day",
        "The ad ran for one day",
        "The conversion took one day to process",
      ],
      answer: 1,
      explain: "View-through conversions count people who saw but did not click. Some were influenced, many were not.",
    },
    {
      q: "A manager wants to stop YouTube ads because they have almost no last-click conversions. What is the best response?",
      options: [
        "Agree, last click is the most accurate model",
        "Check data-driven and early-path data, and run a holdout or geo test before cutting, because video often starts journeys that end in search",
        "Double the YouTube budget immediately",
        "Switch GA4 to first click and report that instead",
      ],
      answer: 1,
      explain: "Upper-funnel channels look weak under last click. Validate with better attribution and an experiment before cutting.",
    },
    {
      q: "How does data-driven attribution decide credit?",
      options: [
        "It gives equal credit to each touchpoint",
        "It compares converting and non-converting paths to estimate how much each touchpoint raises the chance of converting",
        "It always gives 40% to the first and last touch",
        "It uses only the most expensive channel",
      ],
      answer: 1,
      explain: "It learns from real paths, using game-theory ideas (Shapley values) to share credit.",
    },
    {
      q: "You sell 20,000 kr sofas and customers typically research for 3 to 5 weeks. Which lookback window fits best?",
      options: ["1 day", "7 days", "30 days or longer", "No window"],
      answer: 2,
      explain: "Windows shorter than the real decision time undervalue the ads that started the journey.",
    },
  ],
};
