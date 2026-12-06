export default {
  title: "Exploring reports and building dashboards in Looker Studio",
  description:
    "Find answers in GA4 standard reports and Explorations (funnels, segments, free-form), then build a clear marketing dashboard in Looker Studio that managers actually read.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Having data is not the same as having answers. In this lesson you will learn how to find answers in GA4's reports and Explorations, and how to turn data into a dashboard in Looker Studio that a busy manager can understand in thirty seconds.</p>

<h2>Standard reports: the quick answers</h2>
<p>Standard reports in GA4 answer common questions fast. A few you will use every week:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Question</th><th>Report</th></tr></thead>
  <tbody>
    <tr><td>Which channels bring visitors and key events?</td><td>Acquisition → Traffic acquisition</td></tr>
    <tr><td>Which pages do people land on first, and do they engage?</td><td>Engagement → Landing page</td></tr>
    <tr><td>Which pages are most viewed?</td><td>Engagement → Pages and screens</td></tr>
    <tr><td>Which products sell the most?</td><td>Monetization → E-commerce purchases</td></tr>
    <tr><td>Which Google searches bring visitors?</td><td>Search Console reports (after linking Search Console)</td></tr>
  </tbody>
</table>
</div>
<p>Use the <strong>date comparison</strong> (compare to the previous period or the same period last year) and add a <strong>secondary dimension</strong> (the + button next to the first column) to slice data, for example Traffic acquisition with device category.</p>

<h2>Explorations: the deep answers</h2>
<p>The <strong>Explore</strong> section lets you build custom analyses. The three most useful templates:</p>
<ul>
  <li><strong>Free form:</strong> a flexible table or chart. Drag dimensions (like channel, device, country) and metrics (like sessions, key events, revenue) into rows, columns and values.</li>
  <li><strong>Funnel exploration:</strong> define steps (view product → add to cart → begin checkout → purchase) and see how many people drop out at each step. You can break it down by device to spot, say, a broken mobile checkout.</li>
  <li><strong>Path exploration:</strong> see what people do before or after a certain page or event.</li>
</ul>
<p><strong>Segments</strong> let you compare groups, for example "users who visited the pricing page" vs everyone else, or "mobile purchasers" vs "desktop purchasers".</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Insight comes from <strong>comparison</strong>. A number on its own (3.2% conversion rate) means little. Compared with last month, another channel, another device or a target, it becomes a story: "Mobile converts at 1.1% vs 4.0% on desktop, so the mobile checkout is costing us sales."</p>
</div>

<h2>Looker Studio: dashboards for everyone</h2>
<p><strong>Looker Studio</strong> (formerly Google Data Studio) is a free tool that turns data into shareable dashboards. It connects directly to GA4, Google Ads, Search Console, Google Sheets, BigQuery and, through partner connectors, to Meta, LinkedIn, TikTok and more. Dashboards update automatically, so nobody has to copy numbers into slides every month.</p>

<h3>Building your first dashboard</h3>
<ol>
  <li>Go to lookerstudio.google.com and create a blank report.</li>
  <li>Add a data source: choose Google Analytics and pick your property.</li>
  <li>Add a <strong>date range control</strong> at the top so viewers can change the period.</li>
  <li>Add <strong>scorecards</strong> for the headline KPIs (sessions, key events, revenue, conversion rate) with comparison to the previous period switched on.</li>
  <li>Add a <strong>time series chart</strong> of sessions and key events by day.</li>
  <li>Add a <strong>table</strong> of channels with sessions, key events and conversion rate.</li>
  <li>Add a <strong>table</strong> of top landing pages.</li>
  <li>Use the theme settings to match the brand's colours and add a logo and a clear title.</li>
</ol>

<h2>Dashboard design rules</h2>
<ul>
  <li><strong>Top to bottom, most to least important.</strong> Headline KPIs first, details later.</li>
  <li><strong>Fewer charts, more meaning.</strong> Five well-chosen charts beat twenty.</li>
  <li><strong>Always show a comparison</strong>: previous period, last year or target.</li>
  <li><strong>Use plain labels</strong>: "Leads" instead of "generate_lead (key event count)".</li>
  <li><strong>Pick the right chart</strong>: line charts for trends over time, bar charts to compare categories, scorecards for single numbers. Avoid 3D and pie charts with many slices.</li>
  <li><strong>Add a short text box with the takeaway</strong>: what happened, why, what next.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Looker Studio has a template gallery and many free community templates. Start from a template, then simplify it. Many agencies charge clients monthly for dashboards like these, so building a good one is a sellable skill.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>GA4 limits how many data requests tools like Looker Studio can make (API quotas). Very large dashboards with many GA4 charts can show "quota exceeded" errors. Keep dashboards focused, or extract data to Google Sheets or BigQuery for heavy use.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Connect Looker Studio to the free GA4 demo account and build a one-page dashboard with four scorecards, one trend chart and one channel table. It takes about 30 minutes and it is the start of this module's project.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Standard reports give quick answers; Explorations (free form, funnel, path, segments) give deeper ones.</li>
  <li>Insight comes from comparisons: time periods, channels, devices, targets.</li>
  <li>Looker Studio builds free, auto-updating dashboards from GA4, Ads, Search Console and more.</li>
  <li>Good dashboards are short, ordered by importance, labelled plainly and include a takeaway.</li>
</ul>
`,
  quiz: [
    {
      q: "Which GA4 tool shows where people drop out between product view and purchase?",
      options: ["Realtime report", "Funnel exploration", "Admin settings", "DebugView"],
      answer: 1,
      explain: "A funnel exploration shows how many users continue or drop off at each step.",
    },
    {
      q: "What makes a number like \"3.2% conversion rate\" meaningful?",
      options: ["Making the font bigger", "Comparing it with a previous period, segment or target", "Rounding it", "Putting it in a pie chart"],
      answer: 1,
      explain: "Comparisons turn numbers into insight.",
    },
    {
      q: "What is Looker Studio?",
      options: [
        "A paid video editor",
        "A free dashboard tool that connects to GA4, Google Ads and more",
        "A social media app",
        "Google's search engine for images",
      ],
      answer: 1,
      explain: "Looker Studio builds shareable, automatically updating reports.",
    },
    {
      q: "Which chart is best for showing sessions over the last 90 days?",
      options: ["Pie chart", "Line (time series) chart", "3D bar chart", "A single scorecard"],
      answer: 1,
      explain: "Line charts show trends over time best.",
    },
  ],
};
