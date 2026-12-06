export default {
  title: "Capstone part 2: channel plan, budget and forecast",
  description:
    "Capstone project, part 2 of 3: turn the strategy into a channel plan with creative concepts, a monthly budget that respects marginal returns and seasonality, and a driver-based forecast with three scenarios.",
  minutes: 45,
  project: true,
  body: /* html */ `
<p class="lead">In part 1 you decided where to play and how to win. Now you decide how the money and the work are spent. This part draws on everything from the channel modules and from Modules 13 and 16.</p>

<h2>Step 1: Channel roles</h2>
<p>For each channel you plan to use, write one line stating its <strong>role</strong> (create demand, capture demand, convert, retain, or learn), its <strong>main KPI</strong>, and the <strong>evidence</strong> for including it (from your research, benchmarks or tests). Drop channels with no clear role. A typical plan has four to seven channels, not fifteen.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Channel</th><th>Role</th><th>Main KPI</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Example: YouTube + CTV</td><td>Create demand among category buyers</td><td>Share of search, brand lift, iROAS from geo test</td><td>95% of buyers are not in market today; branded search has stalled</td></tr>
    <tr><td>Example: Non-brand search + Shopping</td><td>Capture demand</td><td>POAS, marginal ROAS, impression share</td><td>Lost IS (budget) 30%: room to grow efficiently</td></tr>
    <tr><td>Example: Email + SMS flows</td><td>Retain and grow LTV</td><td>Repeat rate, revenue per subscriber (holdout-tested)</td><td>55% returning customers; flows cheap and incremental</td></tr>
  </tbody>
</table>
</div>

<h2>Step 2: Messaging and creative plan</h2>
<ul>
  <li>Map three to five <strong>creative concepts</strong> to your category entry points and segments, each with a format (video, static, creator, carousel) and the channel it is for.</li>
  <li>Define the <strong>distinctive assets</strong> every piece must carry.</li>
  <li>Plan a <strong>testing cadence</strong>: how many new concepts per month, how winners are scaled, how fatigue is handled (Module 13).</li>
  <li>Write the <strong>landing experience</strong> for each main campaign: which page, what must be improved first (Module 15).</li>
</ul>

<h2>Step 3: Budget</h2>
<ol>
  <li>Set the <strong>total</strong> with objective-and-task: how many customers or how much revenue, at what CAC or MER, cross-checked against unit economics (payback, LTV:CAC) and a percentage-of-revenue sanity check.</li>
  <li>Split by <strong>brand vs activation</strong> according to part 1.</li>
  <li>Split activation by channel using <strong>marginal-return</strong> thinking: fund demand capture to its efficient limit first, then demand creation, plus a 10% test budget.</li>
  <li>Spread it across <strong>months</strong> by seasonality, with warm-up before peaks and a reserve you can move.</li>
  <li>State the <strong>triggers</strong>: what you will cut or scale if CAC or MER crosses agreed lines.</li>
</ol>

<h2>Step 4: Forecast</h2>
<p>Build a spreadsheet with one row per month and columns for each channel: spend, sessions (or impressions), conversion rate, orders or customers, average order value or contract value, revenue, contribution. Then:</p>
<ul>
  <li>Start from last year's monthly pattern and trend.</li>
  <li>Apply diminishing returns to channels you scale (for example each 20% budget increase brings 12 to 15% more conversions).</li>
  <li>Include planned CRO gains and retention programmes with modest, dated effects.</li>
  <li>Produce <strong>conservative, expected and ambitious</strong> scenarios, and show new-customer CAC, MER and contribution after marketing for each.</li>
</ul>
<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>A forecast where revenue grows 50% but CAC stays flat is almost always wrong. Make the marginal cost of growth visible. Leaders trust the plan more when its costs are honest.</p>
</div>

<h2>Step 5: Operations and risks</h2>
<p>One page: what the plan needs from product, tech, customer service, stock and finance; the top five risks and how you will reduce each; and the decisions you need from leadership.</p>

<h2>Deliverable for part 2</h2>
<p>The channel role table, the creative plan, a budget by channel and month, the forecast spreadsheet with three scenarios, and the operations and risks page. Add them to your part 1 document.</p>
`,
  quiz: [
    {
      q: "What should every channel in the plan have?",
      options: [
        "The same budget",
        "A clear role, a main KPI and evidence for including it",
        "A dedicated agency",
        "A separate website",
      ],
      answer: 1,
      explain: "Channels without a role or evidence dilute the plan.",
    },
    {
      q: "In which order should activation budget be allocated?",
      options: [
        "Demand creation first, then capture",
        "Demand capture to its efficient limit first, then demand creation, with a test reserve",
        "Evenly across all channels",
        "Whatever the agency suggests",
      ],
      answer: 1,
      explain: "Capturing existing demand is usually cheapest until it saturates.",
    },
    {
      q: "A forecast shows revenue +50% with CAC unchanged. What is the problem?",
      options: [
        "Nothing, that is the goal",
        "It ignores diminishing returns: scaling almost always raises marginal CAC",
        "Revenue should grow faster",
        "CAC should fall",
      ],
      answer: 1,
      explain: "Make the rising marginal cost of growth explicit.",
    },
    {
      q: "Why spread the budget unevenly across months?",
      options: [
        "To confuse competitors",
        "To follow seasonality, warm up before peaks and keep a flexible reserve",
        "Because platforms require it",
        "To spend less overall",
      ],
      answer: 1,
      explain: "Demand is seasonal, and preparation before peaks pays off.",
    },
    {
      q: "What are budget 'triggers'?",
      options: [
        "Ads that start on a date",
        "Pre-agreed rules for cutting or scaling spend when KPIs cross set lines",
        "Payment reminders",
        "A kind of bid strategy",
      ],
      answer: 1,
      explain: "Triggers make the plan adaptable and build leadership trust.",
    },
  ],
};
