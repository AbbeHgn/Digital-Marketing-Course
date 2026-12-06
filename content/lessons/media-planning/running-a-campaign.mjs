export default {
  title: "Running a campaign: timelines, roles and stakeholders",
  description:
    "How multi-channel campaigns are coordinated: campaign timelines and launch checklists, roles in a marketing team and agency, RACI, stakeholder communication, project tools and avoiding common launch mistakes.",
  minutes: 11,
  body: /* html */ `
<p class="lead">A campaign with five channels, three agencies, a product launch and a legal review is a project with many moving parts. Campaign coordination (often the job of a campaign manager, project manager or account manager) makes sure everything is ready, consistent and on time. This lesson covers how that works in practice.</p>

<h2>Who is involved</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Role</th><th>Main job</th></tr></thead>
  <tbody>
    <tr><td>Marketing manager / brand manager (client side)</td><td>Owns the goal and budget, approves work</td></tr>
    <tr><td>Campaign or project manager</td><td>Plans timelines, coordinates people, tracks progress</td></tr>
    <tr><td>Account manager (agency)</td><td>Main contact between agency and client</td></tr>
    <tr><td>Strategist / planner</td><td>Insight, audience and strategy</td></tr>
    <tr><td>Creative team (copywriter, designer, video producer)</td><td>Makes the ads and content</td></tr>
    <tr><td>Media planner and buyer / channel specialists</td><td>Plans and buys media; runs search, social, programmatic</td></tr>
    <tr><td>Web and tracking (developer, analytics)</td><td>Landing pages, tags, tracking, testing</td></tr>
    <tr><td>Legal, sales, customer service, product</td><td>Review claims, prepare for demand, answer questions</td></tr>
  </tbody>
</table>
</div>

<h2>RACI: who does what</h2>
<p>A <strong>RACI</strong> chart clarifies roles for each task:</p>
<ul>
  <li><strong>R – Responsible:</strong> does the work.</li>
  <li><strong>A – Accountable:</strong> owns the result and gives final approval (only one person).</li>
  <li><strong>C – Consulted:</strong> gives input before decisions.</li>
  <li><strong>I – Informed:</strong> kept up to date.</li>
</ul>
<p>Example: for "final ad copy", the copywriter is R, the marketing manager is A, legal is C and customer service is I.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Most campaign problems are not about ideas. They are about unclear ownership, late approvals and surprises. A clear timeline and a clear "who approves what" prevent most of them.</p>
</div>

<h2>A typical campaign timeline</h2>
<p>Work backwards from the launch date. A medium-sized digital campaign might look like this:</p>
<ol>
  <li><strong>Week 1:</strong> brief, kick-off meeting, agree objectives and KPIs.</li>
  <li><strong>Week 2 to 3:</strong> strategy and media plan; creative concepts presented and one chosen.</li>
  <li><strong>Week 4 to 5:</strong> production of ads, landing pages and emails; tracking plan set up.</li>
  <li><strong>Week 6:</strong> reviews and approvals (brand, legal), final changes.</li>
  <li><strong>Week 7:</strong> set up campaigns in platforms, QA (quality assurance), test tracking, prepare customer service.</li>
  <li><strong>Launch</strong>, then daily checks in the first days, weekly optimisation.</li>
  <li><strong>After the end:</strong> report and learnings meeting.</li>
</ol>
<p>Build in buffer time: approvals and platform ad reviews often take longer than planned.</p>

<h2>Pre-launch QA checklist</h2>
<ul>
  <li>All ads approved and in every required size and format.</li>
  <li>Every link works and has the correct UTM tags.</li>
  <li>Landing pages load fast on mobile, forms work, prices and offers match the ads.</li>
  <li>Tracking tested: key events fire in GA4 and ad platforms (use Preview and test conversions).</li>
  <li>Budgets, dates, locations, languages and audiences double-checked in every platform.</li>
  <li>Discount codes active and tested.</li>
  <li>Customer service briefed and stock or capacity ready for demand.</li>
  <li>Disclosure labels on creator content; legal text present.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>The classic launch disasters: the landing page is still password-protected, the discount code does not work, the budget was set as a total instead of daily (or the reverse), and tracking was never tested. A ten-minute QA checklist prevents all of them.</p>
</div>

<h2>Working with stakeholders</h2>
<ul>
  <li><strong>Agree on how and when you report</strong> (for example a weekly email with five bullet points and a dashboard link).</li>
  <li><strong>Collect feedback in one place</strong> and ask stakeholders to agree among themselves before sending it, so the team gets one consolidated round, not five conflicting ones.</li>
  <li><strong>Share bad news early</strong>, with a plan.</li>
  <li><strong>Document decisions</strong> in writing after meetings.</li>
</ul>

<h2>Tools</h2>
<p>Teams coordinate campaigns in project tools like Asana, Monday.com, Trello, ClickUp, Notion or Jira; share files in Google Drive, SharePoint or Dropbox; review creative in tools like Figma or Frame.io; and talk in Slack or Teams. Learn at least one project tool well: they appear in many job ads.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Keep a simple "campaign one-pager" pinned in the project tool: objective, KPIs, launch date, budget, channels, owner and links to the brief, plan, creative and dashboard. When anyone asks "where is...?", the answer is always there.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Campaigns involve many roles; RACI clarifies who does, owns, advises and is informed.</li>
  <li>Plan timelines backwards from launch and include buffer for approvals.</li>
  <li>Run a QA checklist before launch: links, UTMs, pages, tracking, budgets, codes, customer service.</li>
  <li>Communicate in a set rhythm, consolidate feedback, share bad news early and document decisions.</li>
</ul>
`,
  quiz: [
    {
      q: "In RACI, what does the A stand for?",
      options: ["Assistant", "Accountable: owns the result and gives final approval", "Advertiser", "Analyst"],
      answer: 1,
      explain: "There should be exactly one accountable person per task.",
    },
    {
      q: "How should you plan a campaign timeline?",
      options: [
        "Start whenever and hope",
        "Work backwards from the launch date and add buffer for approvals",
        "Launch first, plan later",
        "Only plan the last week",
      ],
      answer: 1,
      explain: "Backwards planning shows the real deadlines for each step.",
    },
    {
      q: "Which is part of a pre-launch QA checklist?",
      options: [
        "Testing that tracking and discount codes work",
        "Changing the logo",
        "Doubling the budget",
        "Deleting old campaigns",
      ],
      answer: 0,
      explain: "QA catches broken links, tracking and codes before money is spent.",
    },
    {
      q: "Five stakeholders send conflicting feedback. What is the best practice?",
      options: [
        "Implement all of it",
        "Ask them to agree and send one consolidated round of feedback",
        "Ignore all feedback",
        "Choose the shortest comment",
      ],
      answer: 1,
      explain: "Consolidated feedback saves time and avoids contradictions.",
    },
  ],
};
