export default {
  title: "How Smart Bidding and Meta's AI actually decide",
  description:
    "Inside the black box: how Google Smart Bidding, Performance Max, AI Max for Search and Meta's Andromeda and GEM systems choose who sees your ads, the learning phase, and how experts steer them with inputs.",
  minutes: 16,
  body: /* html */ `
<p class="lead">Modern ad buying is mostly done by AI. The media buyer's job has changed from pulling levers by hand to <strong>designing the inputs</strong> the AI learns from: goals, conversion data, values, creative, audiences signals and budgets. You cannot steer a system you do not understand, so let us open the black box.</p>

<h2>What every bidding AI is doing</h2>
<p>For each auction, the system makes a prediction and a decision:</p>
<ol>
  <li><strong>Predict:</strong> how likely is this person, right now, to convert, and how much will the conversion be worth?</li>
  <li><strong>Decide:</strong> given your goal and target, what is the best bid? If the predicted value is high, bid high. If it is low, bid low or not at all.</li>
</ol>
<p>In simple terms, with a Target CPA of 300 kr, if the system predicts a 2% chance of conversion, it can bid up to about 300 × 0.02 = 6 kr for that click. If it predicts 10%, it can bid up to 30 kr. That is the whole logic: <strong>bid = predicted conversion rate × value you are willing to pay</strong>, adjusted for competition.</p>
<p>The prediction uses signals you could never handle manually: device, location, time, language, browser, the exact search, audience membership, past behaviour, the ad and landing page, and many more combined per auction.</p>

<h2>Google: Smart Bidding, Performance Max and AI Max</h2>
<ul>
  <li><strong>Smart Bidding</strong> (Maximize Conversions, Target CPA, Maximize Conversion Value, Target ROAS) sets bids per auction. It learns from <em>your</em> conversion data plus Google's wider patterns.</li>
  <li><strong>Performance Max</strong> goes further: one campaign buys across Search, Shopping, YouTube, Display, Discover, Gmail and Maps. You supply goals, budget, assets, product feed and <em>audience signals</em> (hints, not restrictions), and Google decides where to show ads.</li>
  <li><strong>AI Max for Search</strong> is an optimisation layer for Search campaigns. It adds <em>search term matching</em> (reaching relevant searches beyond your keywords, including "keywordless" matching), <em>text customization</em> (generating ad text from your site and ads) and <em>final URL expansion</em> (sending people to the most relevant page). You keep controls such as brand inclusions and exclusions, locations of interest, URL exclusions and text guidelines. Its search terms appear in reports with "AI Max" as the match type.</li>
</ul>
<p>Google keeps adding features to these systems. At Google Marketing Live 2026 it announced, among other things, <em>journey-aware bidding</em> (a beta where Target CPA campaigns also learn from non-biddable steps such as calls or form starts), wider <em>Smart Bidding Exploration</em> (letting bidding chase new, less obvious searches within a ROAS tolerance) and <em>campaign total budgets</em> for set periods. Details change often, so check Google's announcements when you work in an account.</p>

<h2>Meta: Andromeda, GEM and Advantage+</h2>
<p>Meta's delivery runs in stages:</p>
<ol>
  <li><strong>Retrieval (Andromeda):</strong> from tens of millions of ads, quickly pick a few thousand candidates that might fit this person right now. Andromeda, introduced in 2024, made this step far more personalised.</li>
  <li><strong>Ranking:</strong> predict how likely the person is to take your optimisation event and score each ad. Meta's large <strong>GEM</strong> model (Generative Ads Model) trains the ranking models used across Facebook, Instagram and Reels. Meta reports that it has raised conversions significantly, though these are Meta's own unaudited figures.</li>
  <li><strong>Auction:</strong> the highest total value wins (previous lesson).</li>
</ol>
<p>The practical consequence: because retrieval now matches individual ads to individual people, <strong>each different creative acts like its own targeting</strong>. A video about durability finds different people than a video about style. Meta's own guidance has shifted from narrow audiences to <strong>broad targeting plus creative diversity</strong>, and <strong>Advantage+</strong> settings (audience, placements, creative, and Advantage+ sales campaigns) are the defaults.</p>

<h2>The learning phase</h2>
<p>After launch or a significant change, the system needs data to calibrate its predictions:</p>
<ul>
  <li><strong>Meta:</strong> an ad set is in "Learning" until it gets roughly <strong>50 optimisation events in a week</strong>. Ad sets that cannot reach this show "Learning limited". Results are less stable, and often more expensive, during learning.</li>
  <li><strong>Google:</strong> bid strategies show a "Learning" status after creation or big changes to settings, targets or conversions. Google says this typically takes up to about 50 conversions or three conversion cycles (the usual time from click to conversion).</li>
</ul>
<p>Significant edits restart learning: large budget changes, new targets, new creative, changed audiences or conversion events. That is why experts <strong>batch changes</strong>, change budgets and targets in steps (often 10 to 20% at a time), and avoid editing every day.</p>

<h2>How experts steer the AI</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Lever</th><th>What it tells the AI</th></tr></thead>
  <tbody>
    <tr><td><strong>Conversion goals</strong></td><td>What success is. The single most important input.</td></tr>
    <tr><td><strong>Conversion values</strong></td><td>Which successes matter more (profit, LTV, lead quality).</td></tr>
    <tr><td><strong>Targets</strong> (CPA, ROAS)</td><td>How much each result is worth to you.</td></tr>
    <tr><td><strong>Budget</strong></td><td>How far down the curve it may go.</td></tr>
    <tr><td><strong>Creative and assets</strong></td><td>Who the ads will resonate with (now a form of targeting).</td></tr>
    <tr><td><strong>Audience signals and exclusions</strong></td><td>Where to start learning, and who to avoid (existing customers, employees).</td></tr>
    <tr><td><strong>Brand, URL and negative controls</strong></td><td>Guardrails against wasted or off-brand spend.</td></tr>
    <tr><td><strong>Account structure</strong></td><td>How data is pooled. Fewer, bigger campaigns learn faster.</td></tr>
  </tbody>
</table>
</div>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The AI is a powerful optimiser with no business judgement. It will find exactly what you reward, including cheap low-quality leads, existing customers who would have bought anyway, or brand searches. Your expertise is in defining the reward correctly and setting guardrails.</p>
</div>

<h2>Consolidation: why fewer campaigns often win</h2>
<p>An account with 40 small campaigns, each getting 5 conversions a week, gives the AI 40 tiny data sets. Consolidating into 4 campaigns with 50 conversions each gives it enough data to learn. Split campaigns only when there is a real business reason: different budgets you must control, different goals or margins, different countries or languages, or brand versus non-brand.</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A Performance Max campaign for a webshop reports a ROAS of 8, but new customer numbers are flat. What might be happening, and what do you do?</p>
  <details><summary>Show an expert answer</summary>
  <p>PMax may be spending heavily on brand searches and remarketing to existing customers, where conversions are easy and would mostly happen anyway. Check the channel performance and search term insights reports, and the new versus returning split. Fixes: add brand exclusions (and run brand in its own Search campaign), use the new customer acquisition goal (New Customer Value mode), exclude recent purchasers, and feed profit or LTV values. Expect reported ROAS to fall while new customers and true incremental profit rise.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Bidding AI predicts conversion chance and value per auction, then bids accordingly.</li>
  <li>Google: Smart Bidding, Performance Max and AI Max. Meta: Andromeda retrieval, GEM-trained ranking and Advantage+.</li>
  <li>On Meta, creative variety now works as targeting.</li>
  <li>Respect the learning phase: batch changes and move budgets and targets gradually.</li>
  <li>Your job is to define the goal, value and guardrails, and to give the AI enough data through sensible consolidation.</li>
</ul>
`,
  quiz: [
    {
      q: "With a Target CPA of 400 kr and a predicted conversion rate of 5% for a click, roughly what is the most the system should bid?",
      options: ["5 kr", "20 kr", "80 kr", "400 kr"],
      answer: 1,
      explain: "400 × 0.05 = 20 kr, before adjusting for competition.",
    },
    {
      q: "What does Meta's Andromeda system do?",
      options: [
        "It sets your budget",
        "It retrieves a few thousand candidate ads from tens of millions for each person before ranking",
        "It writes ad copy",
        "It replaces the pixel",
      ],
      answer: 1,
      explain: "Andromeda is the retrieval stage that narrows candidates with personalised matching.",
    },
    {
      q: "Why has creative diversity become so important on Meta?",
      options: [
        "Meta charges less for more ads",
        "Different creatives are matched to different people, so each creative effectively works as targeting",
        "Ads must change every day",
        "Broad targeting is no longer allowed",
      ],
      answer: 1,
      explain: "With personalised retrieval, varied concepts reach different pockets of the audience.",
    },
    {
      q: "Roughly how many optimisation events per week does a Meta ad set need to exit learning?",
      options: ["5", "50", "500", "5,000"],
      answer: 1,
      explain: "About 50 events in a 7-day period. Below that, the ad set may show 'Learning limited'.",
    },
    {
      q: "A PMax campaign has a great ROAS but new customers are flat. Which fix is most appropriate?",
      options: [
        "Raise the ROAS target",
        "Add brand exclusions, use the new customer acquisition goal and exclude recent buyers",
        "Delete all assets",
        "Switch off conversion tracking",
      ],
      answer: 1,
      explain: "PMax often harvests brand and returning customers. Guardrails and new customer goals redirect it.",
    },
    {
      q: "Why does consolidating many small campaigns often improve performance?",
      options: [
        "Google gives discounts to big campaigns",
        "Pooled data gives the bidding AI enough conversions to learn faster and predict better",
        "It reduces CTR",
        "Smaller campaigns cannot use Smart Bidding",
      ],
      answer: 1,
      explain: "Bidding algorithms need conversion volume. Fragmented accounts starve them of data.",
    },
  ],
};
