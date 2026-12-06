export default {
  title: "Reporting and post-campaign learnings",
  description:
    "How to report on a finished campaign: results against objectives, channel performance, incrementality and lift tests, marketing mix modelling basics, and how to run a learnings session that improves the next campaign.",
  minutes: 11,
  body: /* html */ `
<p class="lead">When a campaign ends, the most valuable work begins: understanding what really happened and what to do differently next time. Teams that learn systematically get better every campaign. Teams that skip this step repeat the same mistakes.</p>

<h2>The post-campaign report</h2>
<p>A strong post-campaign report (sometimes called a wrap report) follows a clear structure:</p>
<ol>
  <li><strong>Summary:</strong> did we reach the objectives? The three most important results and learnings.</li>
  <li><strong>Results vs objectives:</strong> each KPI from the brief, with target, actual and difference.</li>
  <li><strong>Delivery:</strong> budget spent, reach, frequency and impressions per channel vs plan.</li>
  <li><strong>Channel and creative performance:</strong> what worked best and worst, with cost per result.</li>
  <li><strong>Audience insights:</strong> which segments, regions or devices performed differently.</li>
  <li><strong>Business impact:</strong> sales, leads, brand lift, branded search, compared with a baseline.</li>
  <li><strong>Learnings and recommendations:</strong> what to keep, stop and start.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>A report is not a data dump. Every chart should answer a question from the brief. If a number does not help a decision, leave it in the appendix.</p>
</div>

<h2>Results vs a baseline</h2>
<p>"We got 1,200 sales during the campaign" means little unless you know how many you would have got anyway. Compare against a <strong>baseline</strong>: the same period last year, the weeks before the campaign, or a region without the campaign. The difference is a better estimate of the campaign's effect.</p>

<h2>Incrementality: what did the campaign really cause?</h2>
<p><strong>Incrementality</strong> is the extra result caused by the campaign, beyond what would have happened without it. Ways to measure it:</p>
<ul>
  <li><strong>Lift tests (holdout tests):</strong> the platform splits the audience into a group that sees ads and a control group that does not, then compares conversions. Meta, Google and others offer conversion lift studies.</li>
  <li><strong>Geo experiments:</strong> run the campaign in some cities or regions and not in similar ones, then compare sales. Works across all channels, including offline sales.</li>
  <li><strong>Brand lift surveys:</strong> compare awareness and consideration between exposed and unexposed people.</li>
</ul>

<h2>Marketing mix modelling (MMM)</h2>
<p><strong>Marketing mix modelling</strong> uses statistics on two to three years of weekly data (spend per channel, sales, prices, seasonality, competitors, weather and more) to estimate how much each channel contributed and where the next kronor should go. It needs no cookies or user tracking. Open-source tools like Google's <strong>Meridian</strong> and Meta's <strong>Robyn</strong> have made it accessible to more companies, though it still needs analytical skill and good data.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Modern measurement uses a "triangulation" approach: platform attribution for daily optimisation, lift tests to check what is truly incremental, and MMM for budget allocation across channels. Understanding these three at a basic level makes you stand out in interviews.</p>
</div>

<h2>The learnings session</h2>
<p>After the report, run a short meeting with everyone involved (a "retrospective" or "post-mortem"):</p>
<ul>
  <li><strong>What went well?</strong> Keep doing it.</li>
  <li><strong>What did not go well?</strong> Why, and how do we prevent it?</li>
  <li><strong>What surprised us?</strong> Often the most valuable insights.</li>
  <li><strong>What will we test next time?</strong> Turn learnings into concrete hypotheses.</li>
</ul>
<p>Keep the tone blame-free and focus on the process. Write the learnings in a shared <strong>learnings log</strong> so the next campaign starts smarter.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not just add up conversions reported by each platform: they overlap and over-claim (Module 4). Use one source of truth for totals, and be clear about which numbers are platform-reported, which are measured in GA4 or the CRM, and which are estimates.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Think of a project you did (school, work, a hobby event). Write a five-line retrospective: what went well, what did not, what surprised you, and what you would test next time. It is the same skill, applied to marketing.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Report results against objectives, delivery vs plan, channel and creative performance, and business impact.</li>
  <li>Compare against a baseline and measure incrementality with lift tests, geo experiments and brand lift.</li>
  <li>MMM estimates channel contribution from historical data without tracking individuals.</li>
  <li>Run a blame-free learnings session and keep a learnings log.</li>
</ul>
`,
  quiz: [
    {
      q: "What is incrementality?",
      options: [
        "The total number of conversions reported",
        "The extra result caused by the campaign beyond what would have happened anyway",
        "The increase in budget",
        "The number of channels used",
      ],
      answer: 1,
      explain: "Incrementality measures what the campaign actually caused.",
    },
    {
      q: "How does a geo experiment work?",
      options: [
        "Ads are shown only on maps",
        "The campaign runs in some regions but not in similar ones, and results are compared",
        "It measures website speed in different countries",
        "It translates ads",
      ],
      answer: 1,
      explain: "Comparing similar regions with and without ads estimates the effect.",
    },
    {
      q: "What does marketing mix modelling use?",
      options: [
        "Cookies on every user",
        "Statistics on historical spend, sales and other factors",
        "Only social media likes",
        "Customer interviews only",
      ],
      answer: 1,
      explain: "MMM models channel contribution from aggregated historical data.",
    },
    {
      q: "What should a learnings session focus on?",
      options: [
        "Finding someone to blame",
        "What went well, what did not, surprises and what to test next, without blame",
        "Celebrating only",
        "Choosing next year's logo",
      ],
      answer: 1,
      explain: "Blame-free retrospectives produce honest, useful learnings.",
    },
  ],
};
