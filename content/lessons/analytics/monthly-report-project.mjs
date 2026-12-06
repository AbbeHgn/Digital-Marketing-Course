export default {
  title: "Project: build a monthly marketing report",
  description:
    "Create a professional monthly marketing report with GA4 and Looker Studio: choose KPIs, show trends and comparisons, explain what happened and recommend next steps. A portfolio-ready analytics project.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">Reporting is part of almost every marketing job. A great report does not just show numbers; it tells the reader what happened, why, and what to do next. In this project you will build a monthly marketing report you can show in interviews.</p>

<h2>Who reads reports, and what they want</h2>
<ul>
  <li><strong>The CEO or business owner:</strong> are we growing? Is marketing worth the money? One page, plain words.</li>
  <li><strong>The marketing manager:</strong> which channels and campaigns work, where to move budget.</li>
  <li><strong>The specialist (you):</strong> details to optimise, like keywords, ads and pages.</li>
</ul>
<p>A good report starts with the first reader and lets the others dig deeper.</p>

<h2>The structure of a strong monthly report</h2>
<ol>
  <li><strong>Executive summary</strong> (three to five sentences): the most important result, the biggest change and the main recommendation.</li>
  <li><strong>KPI overview:</strong> the one to three KPIs from the marketing plan, with this month, last month, the same month last year and the target.</li>
  <li><strong>Channel performance:</strong> sessions, key events, conversion rate, cost and CPA or ROAS per channel.</li>
  <li><strong>What worked and what did not:</strong> top campaigns, pages or content, and the weakest ones, with likely reasons.</li>
  <li><strong>Insights:</strong> two or three things you learned from the data.</li>
  <li><strong>Next steps:</strong> concrete actions for next month, each with an owner and an expected effect.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea: "What, so what, now what"</p>
  <p>For every chart, write three short lines. <strong>What</strong> happened ("Organic sessions fell 18%"). <strong>So what</strong>, meaning why it matters and why it happened ("Mainly because the blog post on winter tyres dropped from position 2 to 7, which cost about 40 leads"). <strong>Now what</strong> ("Update the post with 2026 prices and add internal links this week").</p>
</div>

<h2>Example: an executive summary</h2>
<p><em>"November brought 312 leads, 14% above target and 22% more than October, at a cost per lead of 186 kr (target 200 kr). Growth came mainly from Google Ads, where the new 'winter service' campaign delivered 96 leads at 142 kr each. Organic search fell 8% after a ranking drop on our most popular guide. Recommendation: move 5,000 kr from the weakest Meta campaign to the winter service campaign, and refresh the guide."</em></p>

<h2>Data sources you can use</h2>
<ul>
  <li><strong>GA4:</strong> traffic, engagement and key events by channel.</li>
  <li><strong>Google Ads and other ad platforms:</strong> cost, clicks and platform conversions.</li>
  <li><strong>Search Console:</strong> organic impressions, clicks and top queries.</li>
  <li><strong>Email tool, CRM or shop system:</strong> email results, real sales and revenue.</li>
</ul>
<p>Blend sources in Looker Studio, or for platforms without a free connector, export the numbers to Google Sheets and connect the sheet.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Use annotations. When you launch a campaign, change the website or a big holiday happens, note it in a "notes" table or text box. Six months later, nobody remembers why traffic jumped on 14 March, unless you wrote it down.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not hide bad news. A report that only shows wins loses trust fast. Explain drops honestly, with a plan. Managers value people who spot problems early.</p>
</div>

<h2>🛠️ Portfolio project: a monthly marketing report</h2>
<div class="project-box">
  <p><strong>Your task:</strong> build a monthly marketing report for a real website. Use your own site, a site you got access to in the SEO project, or the free GA4 demo account (Google Merchandise Store).</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>A Looker Studio dashboard with a date control, three to five KPI scorecards with comparisons, a trend chart, a channel table and a landing page table.</li>
    <li>A short measurement plan: business goal, KPIs and the key events behind them.</li>
    <li>An executive summary of three to five sentences.</li>
    <li>Three insights written as "what, so what, now what".</li>
    <li>Three recommended actions for next month.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> share the Looker Studio report with view access (or export a PDF) and include a one-page write-up. If you used the demo account, say so clearly. Employers care about how you think, not whose data it is.</p>
</div>

<h2>Module complete</h2>
<p>Excellent! You can now set up GA4 and Google Tag Manager, track key events, use UTMs, understand attribution, measure with consent and build reports that lead to decisions. Next up: the wider world of digital advertising, from social media ads to YouTube and retail media, and the different ways you pay for them.</p>
`,
  quiz: [
    {
      q: "What should come first in a monthly marketing report?",
      options: ["Every chart you can make", "A short executive summary", "Raw data exports", "The list of tools used"],
      answer: 1,
      explain: "Busy readers need the main result and recommendation first.",
    },
    {
      q: "What does the \"so what\" part of a report insight explain?",
      options: [
        "The colour of the chart",
        "Why the change matters and what caused it",
        "The date of the report",
        "Who made the report",
      ],
      answer: 1,
      explain: "What happened, so what (why it matters and why), now what (the action).",
    },
    {
      q: "Organic traffic fell sharply this month. What is the best way to report it?",
      options: [
        "Leave it out",
        "Explain the drop honestly with the likely cause and a plan",
        "Blame Google",
        "Only show paid results",
      ],
      answer: 1,
      explain: "Honest reporting with a plan builds trust.",
    },
    {
      q: "Why add annotations about launches and website changes?",
      options: [
        "To make the report longer",
        "So that future readers understand why numbers changed",
        "Because GA4 requires them",
        "To hide mistakes",
      ],
      answer: 1,
      explain: "Annotations explain spikes and drops months later.",
    },
  ],
};
