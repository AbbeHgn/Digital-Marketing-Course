export default {
  title: "Writing a campaign brief",
  description:
    "How to write a clear campaign brief that agencies, designers and media teams can act on: the sections every brief needs, a single-minded proposition, a worked example and common mistakes.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Almost every campaign starts with a <strong>brief</strong>: a short document that explains the problem, the goal, the audience and what is needed. A great brief inspires great work. A vague brief wastes weeks of everyone's time. Learning to write one is a core skill for anyone who coordinates campaigns.</p>

<h2>Types of briefs</h2>
<ul>
  <li><strong>Client or business brief:</strong> from the company to the agency or marketing team. What we need and why.</li>
  <li><strong>Creative brief:</strong> for the people making the ads, focused on the message and the idea.</li>
  <li><strong>Media brief:</strong> for the media planners, focused on audience, budget, timing and KPIs.</li>
</ul>
<p>Often these are one document with sections, especially in smaller teams.</p>

<h2>The sections of a strong brief</h2>
<ol>
  <li><strong>Background:</strong> the brand, the product and the situation in a few sentences. What has happened, what has been tried?</li>
  <li><strong>The problem or opportunity:</strong> what must this campaign solve? ("Awareness is high but few people think of us for everyday coffee.")</li>
  <li><strong>Objectives and KPIs:</strong> the goal ladder from the first lesson, with numbers and time frame.</li>
  <li><strong>Target audience:</strong> who they are, what they think and feel now, and what we want them to think, feel and do after.</li>
  <li><strong>Single-minded proposition:</strong> the one thing we want people to take away (see below).</li>
  <li><strong>Reasons to believe:</strong> facts and proof that support the proposition.</li>
  <li><strong>Tone of voice:</strong> how it should feel.</li>
  <li><strong>Mandatories:</strong> must-haves such as logo use, legal text, product shots, disclosure rules.</li>
  <li><strong>Deliverables and channels:</strong> what is needed (formats, sizes, lengths) and where it will run.</li>
  <li><strong>Budget:</strong> media and production budgets.</li>
  <li><strong>Timeline:</strong> key dates for feedback, approval and launch.</li>
  <li><strong>Measurement:</strong> how success will be judged and reported.</li>
  <li><strong>Stakeholders and approvals:</strong> who decides.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea: the single-minded proposition</p>
  <p>The proposition is <strong>one</strong> sentence describing the one thing the audience should take away. Not three things. A campaign that tries to say "tasty, healthy, sustainable, cheap and local" says nothing memorable. Choose one and use the others as reasons to believe.</p>
</div>

<h2>An example (short version)</h2>
<div class="persona">
  <p class="persona-name">Brief: Cykelverkstan spring campaign</p>
  <p><strong>Problem:</strong> Every April the workshop is overbooked for two weeks and empty in March. <strong>Objective:</strong> 250 service bookings in March (vs 90 last year) at under 120 kr per booking. <strong>Audience:</strong> Uppsala commuters aged 25 to 55 who ride all year and dread the April queue. <strong>Proposition:</strong> "Beat the spring rush: book in March, ride worry-free all season." <strong>Reasons to believe:</strong> same-day service in March, 4.9★ from 600 reviews, free safety check. <strong>Tone:</strong> friendly, practical, a bit cheeky. <strong>Channels:</strong> Meta and Google Search, Google Business Profile posts, email to past customers. <strong>Budget:</strong> 25,000 kr media, 5,000 kr production. <strong>Timeline:</strong> creative by 15 Feb, live 25 Feb to 31 March. <strong>Measurement:</strong> bookings by source (UTMs), cost per booking, weekly report.</p>
</div>

<h2>Common brief mistakes</h2>
<ul>
  <li><strong>Too long:</strong> a brief should be one to two pages. If it needs 20, the thinking is not done.</li>
  <li><strong>No clear problem</strong>, only a list of wishes.</li>
  <li><strong>Many messages</strong> instead of one proposition.</li>
  <li><strong>Vague audience:</strong> "everyone aged 18 to 65".</li>
  <li><strong>No measurable objective</strong>, so nobody knows if it worked.</li>
  <li><strong>Hidden mandatories</strong> revealed late ("Oh, the CEO must be in the ad"), which forces costly rework.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Brief in person or on a call, not only by email. Walk the team through it, answer questions and agree on what "great" looks like. Then send the written brief so everyone has the same reference.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Take a real ad campaign you have seen recently. Reverse-engineer its brief: what was the problem, the audience, the single-minded proposition and the reasons to believe? Does the campaign stick to one message?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>A brief explains the problem, goal, audience and what is needed, in one to two pages.</li>
  <li>Key sections: background, problem, objectives, audience, proposition, reasons to believe, tone, mandatories, deliverables, budget, timeline, measurement and approvals.</li>
  <li>The single-minded proposition is one clear takeaway.</li>
  <li>Avoid long, vague, multi-message briefs and late surprises.</li>
</ul>
`,
  quiz: [
    {
      q: "What is a single-minded proposition?",
      options: [
        "A list of all product features",
        "The one thing the audience should take away from the campaign",
        "The campaign budget",
        "The legal disclaimer",
      ],
      answer: 1,
      explain: "One clear message beats many unclear ones.",
    },
    {
      q: "Which belongs under \"mandatories\" in a brief?",
      options: ["The CEO's favourite colour", "Required logo use, legal text and disclosure rules", "Competitors' budgets", "The weather forecast"],
      answer: 1,
      explain: "Mandatories are must-haves the creative team needs to know upfront.",
    },
    {
      q: "Which is a common brief mistake?",
      options: [
        "Having a measurable objective",
        "Trying to communicate five different messages at once",
        "Defining the audience clearly",
        "Including a timeline",
      ],
      answer: 1,
      explain: "Too many messages make the campaign forgettable.",
    },
    {
      q: "How long should a typical brief be?",
      options: ["One to two pages", "At least 20 pages", "One word", "As long as possible"],
      answer: 0,
      explain: "Short briefs force clear thinking.",
    },
  ],
};
