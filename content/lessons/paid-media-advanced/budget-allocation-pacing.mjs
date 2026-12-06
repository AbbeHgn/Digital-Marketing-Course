export default {
  title: "Budget allocation and pacing across campaigns and channels",
  description:
    "How senior media buyers split budgets across channels and campaigns: equal marginal returns, portfolio thinking, the 70/20/10 rule, Google Ads budget rules (2x daily, 30.4x monthly), total campaign budgets and seasonal pacing.",
  minutes: 15,
  body: /* html */ `
<p class="lead">Given a fixed budget, how do you split it between channels, campaigns and weeks? This is the question managers and clients ask most often, and the answer separates senior media buyers from juniors.</p>

<h2>The principle: equalise marginal returns</h2>
<p>From the last lesson: every channel has diminishing returns. So the best split is the one where the <strong>next krona earns about the same in every channel</strong>. If Search's next krona earns 1.2 kr and Social's earns 2.8 kr, move money from Search to Social until they meet. Try it:</p>
<div data-widget="budget-allocator"></div>
<p>Notice that the best split is far from "give the most to the channel with the best ROAS". Search starts with a fantastic return, but saturates quickly. Social starts slower but keeps scaling.</p>

<h2>A practical allocation process</h2>
<ol>
  <li><strong>Start from business goals:</strong> how much revenue or how many new customers, at what efficiency (target MER, blended CAC or POAS)?</li>
  <li><strong>Fund demand capture first, up to its efficient limit:</strong> brand and high-intent non-brand search, Shopping. These are cheap until they saturate.</li>
  <li><strong>Fund demand creation with the rest:</strong> paid social, video, CTV, creators. They fill the funnel that search later harvests.</li>
  <li><strong>Reserve a test budget:</strong> many teams use a 70/20/10 split: 70% proven channels, 20% scaling promising ones, 10% experiments.</li>
  <li><strong>Re-balance monthly</strong> using marginal returns from step tests, incrementality results and MMM where available.</li>
</ol>

<h2>Portfolio thinking inside a channel</h2>
<p>Inside Google Ads, budgets can be shared across campaigns with <strong>shared budgets</strong>, and targets across campaigns with <strong>portfolio bid strategies</strong>. On Meta, <strong>Advantage+ campaign budget</strong> lets Meta move budget between ad sets automatically toward the best opportunities. These features act like the allocator above, but only inside one platform and based on that platform's attribution. That is useful, but you still decide the split between platforms.</p>

<h2>Pacing: spending at the right speed</h2>
<p>Google Ads budgets have rules every expert should know:</p>
<ul>
  <li>The daily budget is an <strong>average</strong>. On a busy day Google may spend <strong>up to 2 times</strong> your daily budget.</li>
  <li>Over a month you will not be charged more than <strong>30.4 times</strong> your average daily budget (the average number of days in a month).</li>
  <li>Since June 2026, campaigns with day-of-week ad schedules also pace toward 30.4 times the daily budget per month, so they may spend more on the days they run.</li>
  <li><strong>Campaign total budgets</strong> let you set one budget for a fixed period of a few days to a few weeks, useful for sales and launches.</li>
</ul>
<p>Meta lets you choose between daily and lifetime budgets, and spends more on days with better opportunities within the limits. Most platforms pace unevenly by design: they spend more when conversions are cheaper.</p>

<h2>Seasonality and flighting</h2>
<p>Demand is not flat through the year. Experts plan with it:</p>
<ul>
  <li><strong>Build a seasonal curve</strong> from last year's weekly sales, search volume (Google Trends, Keyword Planner) and CPM trends.</li>
  <li><strong>Spend more when demand and conversion rates peak</strong>, even though prices are higher, as long as marginal returns stay above target.</li>
  <li><strong>Warm up before peaks:</strong> build audiences and test creative a few weeks before Black Friday so you are not learning during the most expensive week.</li>
  <li><strong>Use seasonality adjustments</strong> in Google Ads for short events (a few days) where you expect conversion rate to change a lot. For longer periods, adjust targets instead.</li>
  <li><strong>Flighting</strong> means alternating on and off periods (common for TV and awareness). <strong>Always-on</strong> keeps a steady base. Most digital performance budgets are always-on with seasonal weighting.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>The "use it or lose it" habit of spending leftover budget in the last week of a month or quarter usually buys the most expensive conversions of the period. Push for flexible budgets that follow returns, not the calendar.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A client has 300,000 kr for Q4. Last year 45% of Q4 sales came in the two weeks around Black Friday. They want to split the budget evenly across the 13 weeks. What do you propose?</p>
  <details><summary>Show an expert answer</summary>
  <p>Weight the budget to demand: for example about 15% in October for testing creative and building audiences, 45 to 50% in the Black Friday window, and the rest across the pre-Christmas weeks until shipping cut-off. Raise targets slightly during the peak if conversion rates rise, use seasonality adjustments for the key days, and keep a reserve to move into whichever channel shows the best marginal returns. After cut-off, shift to gift cards or post-Christmas sale messaging, or reduce spend.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Allocate so the marginal return of the next krona is similar in every channel.</li>
  <li>Fund demand capture to its efficient limit, then demand creation, plus a test budget.</li>
  <li>Use shared budgets, portfolio strategies and Advantage+ campaign budget inside platforms, but own the cross-platform split yourself.</li>
  <li>Know the pacing rules: up to 2x the daily budget on a day, at most 30.4x per month on Google.</li>
  <li>Weight budgets by seasonality and warm up before peaks.</li>
</ul>
`,
  quiz: [
    {
      q: "Search's next krona earns 1.1 kr, Social's next krona earns 2.6 kr. What should you do?",
      options: [
        "Move budget from Social to Search",
        "Move budget from Search to Social until the marginal returns are closer",
        "Split evenly",
        "Pause both",
      ],
      answer: 1,
      explain: "Money should flow to where the next krona earns the most until marginal returns equalise.",
    },
    {
      q: "Your Google Ads daily budget is 1,000 kr. What is the most you can be charged in a month?",
      options: ["1,000 kr", "2,000 kr", "30,400 kr", "60,000 kr"],
      answer: 2,
      explain: "The monthly charge is capped at 30.4 × the average daily budget.",
    },
    {
      q: "With a daily budget of 500 kr, what is the most Google may spend on a single busy day?",
      options: ["500 kr", "750 kr", "1,000 kr", "15,200 kr"],
      answer: 2,
      explain: "Google can spend up to 2 × the daily budget on a day, balanced over the month.",
    },
    {
      q: "What does a 70/20/10 budget split usually mean?",
      options: [
        "70% social, 20% search, 10% email",
        "70% proven activity, 20% scaling promising ideas, 10% experiments",
        "70% in Q4",
        "70% creative, 20% media, 10% tools",
      ],
      answer: 1,
      explain: "It keeps most money on what works while funding learning.",
    },
    {
      q: "Why should you warm up campaigns before Black Friday?",
      options: [
        "Ads are not allowed during Black Friday",
        "So creative is tested and algorithms have learned before the most expensive, highest-demand days",
        "To use up the budget early",
        "Because CPMs are higher in October",
      ],
      answer: 1,
      explain: "Learning during the peak wastes the most valuable days.",
    },
  ],
};
