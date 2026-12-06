export default {
  title: "The measurement problem: why every dashboard is a little bit wrong",
  description:
    "Why marketing measurement is hard: correlation vs causation, platforms over-counting conversions, lost signals from privacy rules, and the three tools experts use to find the truth.",
  minutes: 14,
  body: /* html */ `
<p class="lead">Welcome to the expert level. Up to now you have learned how to run channels. From here on you learn what senior marketers are really paid for: deciding where the money should go. That starts with one uncomfortable truth. <strong>Most of the numbers you see in ad platforms and analytics tools are estimates, and many of them are biased in the platform's favour.</strong></p>

<h2>A story that happens every week</h2>
<p>A webshop spends 100,000 kr a month on ads. At the end of the month the team adds up what each platform reports:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Source</th><th>Sales it claims</th></tr></thead>
  <tbody>
    <tr><td>Meta Ads Manager</td><td>420</td></tr>
    <tr><td>Google Ads</td><td>380</td></tr>
    <tr><td>TikTok Ads</td><td>150</td></tr>
    <tr><td>Email tool</td><td>260</td></tr>
    <tr><td><strong>Total claimed</strong></td><td><strong>1,210</strong></td></tr>
    <tr><td><strong>Orders in the shop system</strong></td><td><strong>700</strong></td></tr>
  </tbody>
</table>
</div>
<p>The platforms claim 1,210 sales, but only 700 happened. Nobody is lying exactly. Each platform counts a sale if the buyer touched one of its ads within its own time window. One person who saw a Meta ad, clicked a Google ad and opened an email is counted three times. This is called <strong>over-attribution</strong> or double counting, and it is normal.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Every platform grades its own homework. Use platform numbers to optimise <em>inside</em> that platform, but never add them together, and never use them alone to decide how to split budget <em>between</em> platforms.</p>
</div>

<h2>Correlation is not causation</h2>
<p>The deeper problem is not double counting. It is that <strong>"this person saw an ad and then bought" does not prove the ad caused the purchase.</strong></p>
<p>Think about retargeting ads shown to people who already put something in their cart. Many of those people were going to buy anyway. The ad gets credit because it was there at the end, not because it changed anything. The same is true for brand search ads: someone who types your company name into Google already knows you. If you switched the ad off, a big share of them would click the free organic result just below.</p>
<p>Experts call the sales an ad truly <em>caused</em> <strong>incremental</strong> sales. The question every marketing budget should be built on is:</p>
<p class="big-quote">"How many sales would we have lost if we had not run this?"</p>
<p>That is a question about a world that did not happen. You cannot observe it directly, which is exactly why measurement is hard.</p>

<h2>Signal loss: the data is shrinking</h2>
<p>On top of that, a growing share of journeys cannot be tracked at all:</p>
<ul>
  <li><strong>Consent:</strong> in the EU and UK, cookies for analytics and ads need consent. Depending on the site and banner design, a large share of visitors say no, and you lose (or have to model) their data.</li>
  <li><strong>Browsers and phones:</strong> Safari and Firefox limit tracking cookies, and Apple's App Tracking Transparency lets iPhone users block cross-app tracking. Chrome kept third-party cookies but lets users choose, so you cannot rely on them either.</li>
  <li><strong>Ad blockers</strong> stop many tracking scripts from loading.</li>
  <li><strong>Cross-device journeys:</strong> someone sees an ad on their phone and buys on a work laptop. Unless they are logged in, that looks like two strangers.</li>
  <li><strong>Dark social and offline:</strong> a link shared in a WhatsApp group, a podcast mention, a friend's recommendation or a TV ad leaves no click trail at all.</li>
</ul>
<p>Platforms fill some of these gaps with <strong>modelled conversions</strong>: statistical estimates of what they could not see. That is useful, but it is one more reason to treat every number as an estimate.</p>

<h2>The three tools experts use</h2>
<p>Because no single method is perfect, professionals combine three, each answering a different question. You will learn each one in this module.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Method</th><th>Question it answers</th><th>Strength</th><th>Weakness</th></tr></thead>
  <tbody>
    <tr><td><strong>Attribution</strong> (GA4, ad platforms)</td><td>Which touchpoints were on the path to each sale?</td><td>Daily, detailed, down to the ad and keyword</td><td>Shows correlation, not cause. Misses untracked journeys.</td></tr>
    <tr><td><strong>Incrementality experiments</strong> (holdouts, geo tests, lift studies)</td><td>Did this channel or campaign actually cause extra sales?</td><td>The closest thing to proof</td><td>Takes weeks, costs money, tests one thing at a time</td></tr>
    <tr><td><strong>Marketing mix modelling</strong> (MMM)</td><td>How much does each channel contribute overall, and where should next year's budget go?</td><td>Covers every channel, including offline, without tracking individuals</td><td>Needs a lot of history, gives a big-picture view, not ad-level</td></tr>
  </tbody>
</table>
</div>
<p>Using all three together is often called <strong>triangulation</strong> or a <strong>unified measurement</strong> approach. Google, Meta and most large agencies now recommend exactly this.</p>

<h2>Thinking like an analyst</h2>
<p>Before trusting any result, experts ask a few habitual questions:</p>
<ol>
  <li><strong>Compared to what?</strong> "ROAS 5" means nothing without knowing what would have happened without the ads.</li>
  <li><strong>Who is counting, and with which rules?</strong> Which attribution window, which model, which conversions are included?</li>
  <li><strong>Could something else explain it?</strong> Seasonality, a price change, a competitor's stock-out, a viral post, a holiday, a website bug.</li>
  <li><strong>Is the sample big enough?</strong> Ten conversions moving to fifteen is not a trend.</li>
  <li><strong>Does it match the bank account?</strong> If the dashboards say sales doubled and revenue in the finance system did not, the dashboards are wrong.</li>
</ol>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A colleague proudly reports that the retargeting campaign has a ROAS of 14, by far the best in the account, and suggests moving budget from prospecting (ROAS 2.1) into retargeting. What would you say?</p>
  <details><summary>Show an expert answer</summary>
  <p>Retargeting looks great in attribution because it reaches people who were already close to buying, so it collects credit for sales that would have happened anyway. Prospecting creates the new visitors that retargeting later "harvests". Moving budget would likely shrink the retargeting pool and make total sales fall. Before moving money, run a holdout test on retargeting (show ads to 90% of the audience, hold out 10%) to see its true incremental ROAS. It is usually far lower than 14.</p>
  </details>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not swing to the opposite extreme and say "we cannot measure anything". The goal is not perfect truth. It is to make <strong>better budget decisions than you would without the data</strong>, and to know how confident you can be in each number.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Platforms count conversions with their own rules, so their totals overlap and overstate results.</li>
  <li>An ad being on the path does not mean it caused the sale. What matters is <strong>incremental</strong> impact.</li>
  <li>Consent, browsers, phones and offline journeys mean a growing share of conversions is unseen or modelled.</li>
  <li>Experts triangulate with attribution, experiments and marketing mix modelling.</li>
  <li>Always ask: compared to what, counted how, and what else could explain it?</li>
</ul>
`,
  quiz: [
    {
      q: "Meta, Google and your email tool together claim 1,100 sales. Your shop recorded 650. What is the most likely explanation?",
      options: [
        "The shop system is broken",
        "Each platform counts sales where its own ads were touched, so the same sale is counted several times",
        "Someone deleted orders",
        "Ad platforms invent sales on purpose",
      ],
      answer: 1,
      explain: "Platforms use their own windows and rules. A buyer who touched three platforms is counted by all three.",
    },
    {
      q: "What does 'incremental' mean in marketing measurement?",
      options: [
        "Sales that increased compared to last year",
        "Sales that were caused by the marketing and would not have happened without it",
        "Sales from returning customers",
        "Sales counted by a last-click model",
      ],
      answer: 1,
      explain: "Incremental sales are the extra sales caused by the activity, compared with a world where it did not run.",
    },
    {
      q: "Why do brand search ads often look much better in reports than they really are?",
      options: [
        "Google charges less for them",
        "People searching your brand name already intend to find you, and many would click your free organic result anyway",
        "Brand ads are never tracked",
        "They always have a low CTR",
      ],
      answer: 1,
      explain: "The ad catches demand that already existed. Its incremental value is usually far smaller than its reported ROAS.",
    },
    {
      q: "Which method is best suited to decide next year's budget split across TV, search, social and podcasts?",
      options: ["Last-click attribution in GA4", "Marketing mix modelling, checked against experiments", "Meta Ads Manager", "Counting likes"],
      answer: 1,
      explain: "MMM covers all channels, including offline ones, and estimates each one's contribution and diminishing returns.",
    },
    {
      q: "Sales jumped 40% the same month you launched a new campaign. What should an expert check before giving the campaign credit?",
      options: [
        "Nothing, the timing proves it",
        "Seasonality, price changes, promotions, competitor activity and whether the trend existed before",
        "Only the CTR",
        "Whether the ads had nice images",
      ],
      answer: 1,
      explain: "Correlation in time is not causation. Rule out other explanations, or better, run a controlled test.",
    },
    {
      q: "What are 'modelled conversions'?",
      options: [
        "Conversions from fashion models",
        "Statistical estimates of conversions that could not be observed directly, for example because consent was denied",
        "Conversions entered by hand",
        "Fake conversions that should be removed",
      ],
      answer: 1,
      explain: "Platforms estimate the conversions they cannot see. Useful, but still an estimate.",
    },
  ],
};
