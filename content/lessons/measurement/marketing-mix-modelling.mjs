export default {
  title: "Marketing mix modelling (MMM): adstock, saturation and budget optimisation",
  description:
    "Marketing mix modelling explained for non-statisticians: how MMM works, adstock and saturation, diminishing returns, Google Meridian and Meta Robyn, and how to use MMM to set budgets.",
  minutes: 17,
  body: /* html */ `
<p class="lead">Marketing mix modelling is how large brands decide how to split budgets worth millions. It used to be a slow, expensive service from consultants. Today free open-source tools like Google's Meridian and Meta's Robyn have made it available to much smaller companies, and understanding it is a real career advantage.</p>

<h2>What MMM does, in one paragraph</h2>
<p>MMM looks at your <strong>total sales over time</strong> (usually weekly, for two or more years) next to everything that could explain them: spend in each marketing channel, prices, promotions, seasons, holidays, the economy, competitor activity. Using statistics, it estimates how much of the sales each factor explains. The result answers questions like: "How many extra sales did each 100,000 kr in TV bring?" and "Where should the next 1 million kr go?"</p>
<p>Because it uses aggregated data, not individual clicks, MMM <strong>does not need cookies or user tracking</strong>. That makes it privacy-friendly and lets it measure offline channels like TV, radio, print and billboards next to digital ones.</p>

<h2>The base and the uplift</h2>
<p>MMM splits sales into two parts:</p>
<ul>
  <li><strong>Base sales:</strong> what you would sell with no marketing at all, thanks to brand strength, word of mouth, repeat customers and distribution.</li>
  <li><strong>Incremental sales</strong> (or contribution) from each marketing channel on top of the base.</li>
</ul>
<p>Many companies are surprised by how large the base is. That is normal for established brands, and it is a reminder that marketing works over the long term too: today's base was partly built by past marketing.</p>

<h2>Concept 1: adstock (the echo of advertising)</h2>
<p>An ad seen today can lead to a purchase next week. <strong>Adstock</strong> describes how the effect of advertising carries over and fades. A TV campaign might have a long echo, with effects lasting several weeks. A paid search click has almost no echo: people search when they are ready to buy.</p>
<p>A simple way to picture it: if a channel has a "decay" of 0.5, half of this week's effect carries into next week, a quarter into the week after, and so on. Without adstock, a model would think a TV campaign only worked in the weeks it aired, and would undervalue it.</p>

<h2>Concept 2: saturation (diminishing returns)</h2>
<p>The first 10,000 kr in a channel reaches your best prospects. The next 10,000 kr reaches people who are a little less interested, and you start showing ads to the same people again. At some point, extra money brings very little extra.</p>
<p>MMM estimates a <strong>response curve</strong> for each channel. This is the single most useful idea for budgeting, so try it:</p>
<div data-widget="response-curve"></div>
<p>Notice two different ROAS numbers:</p>
<ul>
  <li><strong>Average ROAS</strong> = total revenue from the channel ÷ total spend. This is what dashboards show.</li>
  <li><strong>Marginal ROAS</strong> = the revenue from the <em>next</em> krona. This is what matters for deciding whether to spend more.</li>
</ul>
<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>A channel can have a great average ROAS and a terrible marginal ROAS at the same time. Budget should move until the marginal returns of all channels are roughly equal: put the next krona wherever it earns the most.</p>
</div>

<h2>How the model is built, without the maths</h2>
<ol>
  <li><strong>Collect data:</strong> weekly sales (or revenue, or leads) and weekly spend or impressions per channel for ideally two to three years, plus prices, promotions, holidays and other drivers. Data by region makes models much stronger.</li>
  <li><strong>Transform media:</strong> apply adstock and saturation to each channel's spend.</li>
  <li><strong>Fit the model:</strong> a regression finds the combination of base, channel effects and other factors that best explains the sales history.</li>
  <li><strong>Validate:</strong> check that it predicts weeks it has not seen, and that results make business sense.</li>
  <li><strong>Calibrate:</strong> compare channel results to incrementality tests, and feed test results in as "priors" (starting beliefs) so the model agrees with real experiments.</li>
  <li><strong>Optimise:</strong> use the response curves to simulate budget scenarios.</li>
</ol>

<h2>Bayesian MMM and the modern tools</h2>
<p>Modern MMMs are usually <strong>Bayesian</strong>. In plain words, the model starts with sensible beliefs (for example "TV's effect probably lasts a few weeks" or "our geo test showed Meta's iROAS is around 1.8") and updates them with your data. It reports results as ranges with uncertainty, which is more honest than single numbers.</p>
<ul>
  <li><strong>Google Meridian:</strong> open-source Bayesian MMM, generally available since January 2025. It supports regional (geo-level) data, reach and frequency data, and priors from experiments. In February 2026 Google added a code-free <strong>Scenario Planner</strong> for exploring budget scenarios.</li>
  <li><strong>Meta Robyn:</strong> open-source MMM package from Meta, popular for its automated model selection and budget allocator.</li>
  <li><strong>PyMC-Marketing</strong> and commercial MMM platforms are other common options.</li>
</ul>
<p>You do not need to code a model to be valuable. Most marketers work <em>with</em> MMM results from analysts or agencies. Your skill is asking the right questions and turning results into decisions.</p>

<h2>Questions to ask about any MMM</h2>
<ul class="check-list">
  <li>How many weeks of data, and is it by region? (Few data points means wide uncertainty.)</li>
  <li>Has it been calibrated with at least one experiment?</li>
  <li>How well does it predict periods it was not trained on?</li>
  <li>Do the results make sense? (If it says billboards drive 60% of sales for an online-only brand, something is wrong.)</li>
  <li>How wide are the ranges for each channel? A channel with "ROAS 0.5 to 6" is not well measured.</li>
  <li>Does it include price, promotions and seasonality? Missing drivers get wrongly credited to media.</li>
</ul>

<h2>Limits to remember</h2>
<ul>
  <li>MMM works at the channel level. It cannot tell you which ad or keyword is best: use attribution and platform tests for that.</li>
  <li>If two channels always move together (you always raise search and social at the same time), the model cannot tell them apart. Varying spend on purpose, or running experiments, fixes this.</li>
  <li>It describes the past. If your product, prices or the market change a lot, update it.</li>
  <li>Small companies with few channels and little history may get more value from simple geo tests first.</li>
</ul>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>Your MMM shows: paid search average ROAS 6.0, marginal ROAS 0.9. Meta average ROAS 2.5, marginal ROAS 2.1. Your break-even ROAS is 1.8. The CFO wants to cut Meta and move money to search "because search is more than twice as efficient". What do you recommend?</p>
  <details><summary>Show an expert answer</summary>
  <p>Search's high average comes from its first, cheapest clicks. At the current level, the next krona in search returns only 0.9 kr, below break-even, so search is already over-funded. The next krona in Meta returns 2.1 kr, above break-even. Recommend the opposite of the CFO's idea: trim search until its marginal ROAS rises toward break-even, and move that money to Meta, then re-check the curves. Show the CFO the response curves to explain average versus marginal returns.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>MMM explains total sales over time with spend per channel plus other factors, without tracking individuals.</li>
  <li>Adstock models the delayed effect of ads. Saturation models diminishing returns.</li>
  <li>Budget decisions should use <strong>marginal</strong> ROAS, not average ROAS.</li>
  <li>Modern MMMs are Bayesian, calibrated with experiments. Google Meridian and Meta Robyn are free and open source.</li>
  <li>MMM is for big-picture budget decisions. Pair it with attribution for daily optimisation and experiments for proof.</li>
</ul>
`,
  quiz: [
    {
      q: "Why can marketing mix modelling measure TV and billboards when attribution cannot?",
      options: [
        "MMM uses special TV cookies",
        "MMM uses aggregated data over time, such as weekly spend and sales, instead of tracking individual clicks",
        "MMM only measures digital channels",
        "Billboards have tracking pixels",
      ],
      answer: 1,
      explain: "MMM compares patterns in spend and sales over time, so it needs no individual tracking.",
    },
    {
      q: "What does adstock describe?",
      options: [
        "The price of ad inventory",
        "How the effect of advertising carries over into later weeks and fades",
        "The number of ads in stock",
        "A type of ad blocker",
      ],
      answer: 1,
      explain: "Adstock captures the delayed, decaying effect of ads, which is especially long for channels like TV.",
    },
    {
      q: "A channel has an average ROAS of 5 and a marginal ROAS of 0.8. What does this mean?",
      options: [
        "The channel is underfunded",
        "The channel is profitable overall, but the next krona returns only 0.8 kr, so extra spend loses money",
        "The model is broken",
        "You should double the budget",
      ],
      answer: 1,
      explain: "Early spend was efficient. At the current level, additional spend returns less than it costs.",
    },
    {
      q: "What is the rule of thumb for splitting budget using MMM response curves?",
      options: [
        "Give the most money to the channel with the highest average ROAS",
        "Shift money until the marginal returns of the channels are roughly equal",
        "Split evenly across all channels",
        "Spend only on the cheapest channel",
      ],
      answer: 1,
      explain: "Each next krona should go where it earns the most, which equalises marginal returns.",
    },
    {
      q: "What does 'calibrating' an MMM mean?",
      options: [
        "Changing the colours of the report",
        "Using incrementality test results to check and guide the model's channel estimates",
        "Deleting old data",
        "Running the model every day",
      ],
      answer: 1,
      explain: "Experiments give real-world anchors. Bayesian MMMs like Meridian can use them as priors.",
    },
    {
      q: "You always increase search and social spend in the same weeks. What problem does this cause for MMM?",
      options: [
        "None",
        "The model cannot separate their effects because they always move together",
        "Search will be ignored",
        "The model will refuse to run",
      ],
      answer: 1,
      explain: "When inputs move together, the model cannot tell which one caused the change. Vary spend independently or run tests.",
    },
  ],
};
