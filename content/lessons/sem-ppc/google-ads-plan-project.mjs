export default {
  title: "Project: plan a Google Ads campaign for a local business",
  description:
    "Plan a complete Google Ads search campaign step by step: goals, budget maths, keyword research, campaign structure, ads, assets and tracking. Ends with a portfolio-ready campaign plan.",
  minutes: 15,
  project: true,
  body: /* html */ `
<p class="lead">You now know how the auction works, how to structure an account, choose keywords, write ads, bid and optimise. In this project you will put it all together into a complete campaign plan for a real local business. Planning before spending money is exactly what a good PPC specialist does.</p>

<h2>Step 1: Understand the business</h2>
<p>Pick a real local business (a hair salon, a physiotherapist, a driving school, a bike shop). Find out, or estimate:</p>
<ul>
  <li>What is their most profitable service?</li>
  <li>What is a customer worth (first purchase and over time)?</li>
  <li>Which area do they serve?</li>
  <li>When are they open and when can they answer the phone?</li>
  <li>What makes them different from competitors?</li>
</ul>

<h2>Step 2: Set the goal and budget with maths</h2>
<p>Work backwards, like you did in Module 1. Example for a driving school:</p>
<ul>
  <li>Goal: 20 new students per month from Google Ads.</li>
  <li>About 1 in 3 enquiries becomes a student, so we need 60 enquiries.</li>
  <li>The website converts about 6% of visitors into enquiries, so we need 60 / 0.06 = 1,000 clicks.</li>
  <li>Keyword Planner suggests clicks cost about 12 kr. Budget: 1,000 × 12 = 12,000 kr per month, roughly 400 kr per day.</li>
  <li>Cost per student: 12,000 / 20 = 600 kr. A student package is worth about 8,000 kr, so this is very profitable.</li>
</ul>

<div data-widget="metrics-calculator"></div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Always show your assumptions (conversion rate, CPC, close rate). They will be wrong at first, and that is fine. The plan tells you what to measure, and the first month of real data replaces the guesses.</p>
</div>

<h2>Step 3: Keyword research</h2>
<p>Use Google suggestions and Keyword Planner (in Google Ads under Tools → Planning) to build a list of 20 to 40 keywords. Group them into 2 to 4 ad groups by theme. Note volume, estimated CPC and intent. Then write 15 or more negative keywords.</p>

<h2>Step 4: Campaign structure and settings</h2>
<p>Draw the structure (campaigns and ad groups), then list the key settings:</p>
<ul>
  <li>Campaign type, networks (Search only, no Display), locations and location option.</li>
  <li>Daily budget and bidding strategy, with your reason (for example "Maximize Conversions, then add Target CPA of 200 kr per enquiry after 30 conversions").</li>
  <li>Ad schedule and language.</li>
  <li>Match types for each keyword group.</li>
</ul>

<h2>Step 5: Ads and assets</h2>
<p>For each ad group write one responsive search ad: at least 10 headlines and 4 descriptions. Add four sitelinks, four callouts, one structured snippet, plus call and location assets.</p>

<h2>Step 6: Landing page and tracking</h2>
<ul>
  <li>Choose the best landing page for each ad group. Note one improvement you would suggest for each page.</li>
  <li>List the conversions to track (form submit, phone call from ads, calls from the website, booking) and which one is the primary goal.</li>
</ul>

<h2>Step 7: Measurement and optimisation plan</h2>
<p>Write the KPI (for example cost per enquiry), the target, and what you will check in week 1, week 2 and month 1. Include what you will test first.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Look up the business's competitors in the Google Ads Transparency Center and search their keywords. Include two or three competitor ads in your plan with notes on how your ads will stand out. It shows clients you did your homework.</p>
</div>

<h2>🛠️ Portfolio project: a Google Ads campaign plan</h2>
<div class="project-box">
  <p><strong>Your task:</strong> create a launch-ready Google Ads search campaign plan for a real local business.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>Business summary, goal and the budget calculation with assumptions.</li>
    <li>Keyword list in ad groups with match types, volume, CPC estimates and a negative keyword list.</li>
    <li>Account structure diagram and key campaign settings with reasons.</li>
    <li>One complete responsive search ad per ad group, plus assets.</li>
    <li>Landing page choice and one suggested improvement per page.</li>
    <li>Conversion tracking plan and a first-month optimisation plan.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> present it as a short slide deck or a clean spreadsheet plus a one-page summary. If the business lets you run it, even with a small budget like 1,500 kr, report the real results after a month. That turns a plan into a case study.</p>
</div>

<h2>Module complete</h2>
<p>Great work! You can now plan, build and optimise Google Ads campaigns. Next up is the skill that makes every other channel better: web analytics with Google Analytics 4. You will learn to measure what really happens after the click.</p>
`,
  quiz: [
    {
      q: "You need 30 customers. 1 in 2 leads becomes a customer and the site converts 5% of clicks into leads. How many clicks do you need?",
      options: ["60", "300", "600", "1,200"],
      answer: 3,
      explain: "30 customers need 60 leads. 60 / 0.05 = 1,200 clicks.",
    },
    {
      q: "Why should you show your assumptions in a campaign plan?",
      options: [
        "To make the plan longer",
        "Because they will be replaced by real data, and they show what to measure",
        "Because Google requires it",
        "To hide the budget",
      ],
      answer: 1,
      explain: "Assumptions make the plan testable and easy to update with real results.",
    },
    {
      q: "Which network setting is usually best for a first local Search campaign?",
      options: ["Search and Display", "Search only (Display unticked)", "Display only", "YouTube only"],
      answer: 1,
      explain: "Text ads on the Display network rarely perform. Keep Search separate.",
    },
    {
      q: "Where can you see the ads competitors are running on Google?",
      options: ["Google Ads Transparency Center", "Google Maps", "Search Console", "Google Docs"],
      answer: 0,
      explain: "The Transparency Center shows ads by advertiser across Google and YouTube.",
    },
  ],
};
