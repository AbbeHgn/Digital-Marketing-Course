export default {
  title: "Your first marketing plan (portfolio project)",
  description:
    "Put everything together: define a target audience and persona, write a value proposition, pick channels for each funnel stage, set KPIs and a budget. Ends with your first portfolio project.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">Time to use everything from this module. In this lesson you will learn a simple one-page planning method, then write a real plan. That plan becomes the first piece in your marketing portfolio, which is what employers want to see.</p>

<h2>The one-page marketing plan</h2>
<p>Professional plans can run to fifty slides, but they all answer the same six questions. Answer them in order:</p>
<ol>
  <li><strong>Goal:</strong> what business result do we want, by when?</li>
  <li><strong>Audience:</strong> who exactly are we trying to reach?</li>
  <li><strong>Message:</strong> why should they choose us?</li>
  <li><strong>Channels:</strong> where will we reach them at each stage of the funnel?</li>
  <li><strong>Budget and timeline:</strong> how much, and when?</li>
  <li><strong>Measurement:</strong> which KPIs tell us if it worked?</li>
</ol>

<h2>Step 1: Start with the goal</h2>
<p>Use the SMART method from the metrics lesson. Example for a local bakery that wants to sell more birthday cakes: <em>"Get 40 online cake orders per month by the end of March, at a cost per order below 80 kr."</em></p>

<h2>Step 2: Define the audience and a persona</h2>
<p>"Everyone" is not an audience. Describe the people most likely to buy. Think about:</p>
<ul>
  <li><strong>Demographics:</strong> age, location, life stage, income.</li>
  <li><strong>Needs and problems:</strong> what are they trying to achieve or avoid?</li>
  <li><strong>Behaviour:</strong> where do they spend time online, how do they search and decide?</li>
</ul>
<p>Then create a <strong>persona</strong>: a short, realistic profile of one typical customer.</p>
<div class="persona">
  <p class="persona-name">Busy parent Emma, 36</p>
  <p>Lives in the city, works full time, two kids. Wants a beautiful birthday cake without stress. Orders most things on her phone in the evening. Searches Google for "birthday cake order [city]" and gets ideas on Instagram and Pinterest. Worries: will it arrive on time, does it suit allergies?</p>
</div>
<p>Base personas on real information when you can: talk to customers, read reviews, look at analytics. A persona built only on guesses can lead you in the wrong direction.</p>

<h2>Step 3: Write the value proposition</h2>
<p>A <strong>value proposition</strong> is one or two sentences explaining why your target customer should choose you over the alternatives. A simple template:</p>
<div class="callout key">
  <p class="callout-title">Template</p>
  <p>For <em>[audience]</em> who <em>[need or problem]</em>, <em>[brand]</em> offers <em>[solution]</em> that <em>[main benefit]</em>, unlike <em>[alternative]</em>.</p>
</div>
<p>Example: <em>"For busy parents who want a stunning birthday cake without the stress, Sunny Bakery offers custom cakes you can order in two minutes on your phone, delivered on time with clear allergy labels, unlike supermarket cakes that all look the same."</em></p>

<h2>Step 4: Pick channels for each funnel stage</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Stage</th><th>Channel</th><th>Idea</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Instagram and TikTok (organic plus a small paid budget)</td><td>Short videos of cakes being decorated, targeted to parents in the city</td></tr>
    <tr><td>Consideration</td><td>Google Business Profile and SEO</td><td>Photos, reviews and opening hours, plus a page answering "birthday cake order [city]"</td></tr>
    <tr><td>Conversion</td><td>Google search ads and the website</td><td>Ads on high-intent searches leading to a simple order page</td></tr>
    <tr><td>Loyalty</td><td>Email</td><td>A reminder email eleven months later: "Time to plan the next birthday?"</td></tr>
  </tbody>
</table>
</div>

<h2>Step 5: Budget and timeline</h2>
<p>Beginners often ask "how much should we spend?" A practical approach: work backwards from the goal. If the target cost per order is 80 kr and the goal is 40 orders, the monthly ad budget is roughly <strong>40 × 80 = 3,200 kr</strong>. Start a bit lower to test, then scale what works. Put the plan on a simple timeline: setup in week 1, launch in week 2, review every Friday, bigger review at the end of the month.</p>

<h2>Step 6: Decide how you will measure it</h2>
<ul>
  <li><strong>Main KPI:</strong> online cake orders and cost per order.</li>
  <li><strong>Supporting metrics:</strong> website visits from each channel (using UTM links), conversion rate on the order page, new reviews.</li>
  <li><strong>Tracking setup:</strong> GA4 with a "purchase" event, the Google Ads conversion tag, and a consent banner.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>A plan is a hypothesis, not a promise. Write down what you expect to happen. When the results come in, compare. That habit is exactly what makes a marketer better every month.</p>
</div>

<h2>🛠️ Portfolio project: write a one-page marketing plan</h2>
<div class="project-box">
  <p><strong>Your task:</strong> choose a real small business near you (a café, a gym, a hairdresser, a webshop) or a friend's project. Write a one-page marketing plan for it.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>One SMART goal.</li>
    <li>One persona with needs, worries and where they spend time online.</li>
    <li>A value proposition using the template.</li>
    <li>A channel for each funnel stage, with one concrete idea per channel.</li>
    <li>A monthly budget worked out backwards from your goal.</li>
    <li>Your main KPI and two supporting metrics, plus how you would track them.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> design it as a clean one-page PDF (Canva and Google Docs both have free templates). Add a short note on what you would test first. Save it, because you will build on this plan in later modules.</p>
</div>

<h2>Module complete</h2>
<p>Congratulations! You now understand what digital marketing is, how customers move through the funnel, how owned, earned and paid media work together, which numbers to watch, how tracking and privacy work, and how to plan a campaign. Next up: SEO, where you will learn how to get found on Google for free.</p>
`,
  quiz: [
    {
      q: "What should be the first step of a marketing plan?",
      options: ["Choose the channels", "Design the ads", "Set the business goal", "Pick a budget"],
      answer: 2,
      explain: "Everything else (audience, channels, budget, KPIs) follows from the goal.",
    },
    {
      q: "What is a persona?",
      options: [
        "A fake social media account",
        "A short, realistic profile of a typical customer",
        "The brand's logo and colours",
        "A list of all website visitors",
      ],
      answer: 1,
      explain: "A persona helps you write messages and pick channels for real people.",
    },
    {
      q: "Your goal is 50 sales per month and the target CPA is 120 kr. Roughly what monthly ad budget do you need?",
      options: ["600 kr", "2,400 kr", "6,000 kr", "60,000 kr"],
      answer: 2,
      explain: "Work backwards: 50 × 120 = 6,000 kr.",
    },
    {
      q: "What does a value proposition explain?",
      options: [
        "How much the company is worth",
        "Why the target customer should choose you over alternatives",
        "The company's legal structure",
        "The ad budget for the year",
      ],
      answer: 1,
      explain: "It states the audience, their need, your solution and why you are different.",
    },
  ],
};
