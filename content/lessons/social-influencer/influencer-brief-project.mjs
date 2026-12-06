export default {
  title: "Project: design an influencer campaign brief",
  description:
    "Plan an influencer marketing campaign from start to finish: goal, audience, creator shortlist, creative brief, budget and payment, disclosure, tracking and reporting. A portfolio-ready project for beginners.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">In this project you will plan a complete influencer campaign for a real brand: who to work with, what to ask for, how much to pay and how to measure it. Influencer marketing is one of the fastest-growing marketing jobs, and a strong campaign brief is exactly what agencies and brands ask candidates to produce.</p>

<h2>Step 1: Choose the brand and goal</h2>
<p>Pick a real small or medium-sized brand with a product that suits creators (food, beauty, fitness, outdoor, home, games, apps, local experiences). Write a SMART goal, for example: <em>"Get 400 first-time orders in May with a cost per order under 150 kr, through 6 to 8 micro creators on Instagram and TikTok."</em></p>

<h2>Step 2: Define the audience and platform</h2>
<p>Describe the target audience and which platforms they use. Choose one or two main platforms and the formats (Reels, TikToks, Stories, YouTube integrations).</p>

<h2>Step 3: Build a creator shortlist</h2>
<p>Find 10 real creators that could fit. For each, record:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Creator</th><th>Platform</th><th>Followers</th><th>Avg. views or engagement</th><th>Audience fit</th><th>Content style</th><th>Red flags</th></tr></thead>
  <tbody>
    <tr><td>@example_handle</td><td>TikTok</td><td>24,000</td><td>8,000 avg. views</td><td>Swedish, 20 to 30, fitness</td><td>Funny, honest reviews</td><td>None found</td></tr>
  </tbody>
</table>
</div>
<p>Use only public information. Do not contact creators for this exercise unless the brand has actually asked you to.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Explain <strong>why</strong> each creator is on the list. "Her audience is 70% Swedish women aged 25 to 35 who comment about meal prep, and her sponsored posts perform as well as her normal posts" shows real vetting skill.</p>
</div>

<h2>Step 4: Write the creative brief</h2>
<p>Use the structure from the influencer lesson: background, goal, audience, two or three key messages, do's and don'ts, deliverables, timeline, disclosure requirements, usage rights. Add two or three content ideas as inspiration, not scripts.</p>

<h2>Step 5: Budget and payment</h2>
<p>Propose a budget split and payment model (flat fee, hybrid or affiliate) and justify it. Include product costs, shipping, creator fees, usage rights for paid ads, and a budget to boost the best-performing posts as partnership ads.</p>

<h2>Step 6: Compliance</h2>
<p>Write the disclosure rules for the market (for example "Reklam" upfront plus the paid partnership label in Sweden), the claims creators may and may not make, and your approval process.</p>

<h2>Step 7: Tracking and reporting</h2>
<p>Define UTM links and discount codes per creator, the metrics you will collect and when, and a one-page report template with cost per result per creator and lessons learned.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Add a simple timeline graphic: outreach week 1, contracts week 2, product shipping week 3, drafts week 4, publishing weeks 5 and 6, report week 8. It shows you understand that influencer campaigns take longer than people expect.</p>
</div>

<h2>🛠️ Portfolio project: an influencer campaign brief</h2>
<div class="project-box">
  <p><strong>Your task:</strong> create a complete influencer campaign plan and creator brief for a real brand.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>Brand summary, SMART goal, audience and chosen platforms.</li>
    <li>A shortlist of 10 creators with vetting notes and your top 5 picks with reasons.</li>
    <li>The creator brief: messages, do's and don'ts, deliverables, timeline, usage rights.</li>
    <li>Budget, payment model and expected results (with your CPM, CTR and conversion assumptions).</li>
    <li>Disclosure and compliance rules.</li>
    <li>Tracking plan (UTMs, codes) and a reporting template.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> design it as a clean PDF or slide deck. If you can, run a tiny version for real: gift a product to two nano creators for a local business, with proper disclosure, and report the results.</p>
</div>

<h2>Module complete</h2>
<p>Excellent! You now understand the social platforms, organic strategy, community management, short-form video, influencer marketing, disclosure rules and measurement. Next up: email marketing and automation, the channel you own and one of the most profitable in digital marketing.</p>
`,
  quiz: [
    {
      q: "Which is the best reason to include a creator in your shortlist?",
      options: [
        "They have the most followers",
        "Their audience matches the target customer and their engagement is genuine",
        "They are famous",
        "They posted yesterday",
      ],
      answer: 1,
      explain: "Audience fit and real engagement are what matter.",
    },
    {
      q: "Which costs should an influencer budget include?",
      options: [
        "Only creator fees",
        "Creator fees, products, shipping, usage rights and boosting budget",
        "Only shipping",
        "Nothing, creators work for free",
      ],
      answer: 1,
      explain: "A realistic budget includes all costs.",
    },
    {
      q: "How should you handle creator contact in a practice project?",
      options: [
        "Message every creator to ask for prices",
        "Use only public information unless the brand has asked you to contact creators",
        "Pretend to represent the brand",
        "Buy their followers",
      ],
      answer: 1,
      explain: "Never pretend to represent a brand that has not hired you.",
    },
    {
      q: "Why add a timeline to an influencer campaign plan?",
      options: [
        "Because influencer campaigns often take longer than expected, with outreach, contracts, shipping and approvals",
        "Because creators post instantly",
        "It is required by law",
        "To make the plan look longer",
      ],
      answer: 0,
      explain: "Planning time for each step avoids missed launch dates.",
    },
  ],
};
