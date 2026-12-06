export default {
  title: "Project: write a five-email welcome series",
  description:
    "Plan and write a complete five-email welcome series for a real brand: signup offer, flow map, subject lines, full email copy, calls to action and success metrics. A portfolio-ready email marketing project.",
  minutes: 14,
  project: true,
  body: /* html */ `
<p class="lead">The welcome series is the most valuable automation a brand can have, and writing one shows employers that you can combine strategy, copywriting and automation thinking. In this project you will plan and write a complete five-email welcome series for a real brand.</p>

<h2>Step 1: Choose a brand and research it</h2>
<p>Pick a real brand that collects emails (or should). Sign up for its newsletter and save the welcome emails you receive, if any. Note what is good and what is missing. Read its reviews to find what customers love and what worries them before buying.</p>

<h2>Step 2: Define the goal and the signup offer</h2>
<ul>
  <li><strong>Goal:</strong> for example "convert 8% of new subscribers into first-time buyers within 14 days" or "get 30% of new subscribers to book a free consultation".</li>
  <li><strong>Signup offer:</strong> what makes people subscribe? A discount, a lead magnet, a quiz, early access? Write the signup form headline and button text.</li>
</ul>

<h2>Step 3: Map the flow</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Email</th><th>Timing</th><th>Purpose</th><th>Main CTA</th></tr></thead>
  <tbody>
    <tr><td>1. Welcome + offer</td><td>Immediately</td><td>Deliver the promise, set expectations</td><td>Use your code / get the guide</td></tr>
    <tr><td>2. Our story</td><td>Day 2</td><td>Build connection and trust</td><td>Read the story / explore</td></tr>
    <tr><td>3. Best-sellers + proof</td><td>Day 4</td><td>Show popular products and reviews</td><td>Shop best-sellers</td></tr>
    <tr><td>4. Objections + FAQ</td><td>Day 7</td><td>Remove doubts (delivery, returns, fit)</td><td>Find your fit</td></tr>
    <tr><td>5. Last chance</td><td>Day 10</td><td>Reminder that the offer ends</td><td>Use your code before it expires</td></tr>
  </tbody>
</table>
</div>
<p>Add one branch: if someone buys during the series, they exit and move to a post-purchase flow.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Each email should do <strong>one job</strong> and move the subscriber one step closer to the goal. A welcome series is a conversation, not five copies of the same sales pitch.</p>
</div>

<h2>Step 4: Write each email</h2>
<p>For every email, write:</p>
<ol>
  <li>Three subject line options and one preview text.</li>
  <li>The full body copy (100 to 250 words is usually enough), with a clear hook, value and one main CTA.</li>
  <li>Notes on images or design (what the hero image shows).</li>
</ol>
<p>Use the brand's tone of voice, the customer's own words from reviews, and the persuasion principles from the CRO module.</p>

<h2>Step 5: Define success metrics</h2>
<p>List the metrics to judge the series: click rate per email, conversion rate of the whole series, revenue per recipient, unsubscribe rate per email, and the main goal. Add two ideas you would A/B test first.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Build the emails for real in a free MailerLite or Brevo account and send test emails to yourself. Screenshots of real, designed emails on a phone look far more professional in a portfolio than a text document.</p>
</div>

<h2>🛠️ Portfolio project: a five-email welcome series</h2>
<div class="project-box">
  <p><strong>Your task:</strong> plan and write a complete welcome series for a real brand.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>Brand summary, the series goal and the signup offer (with the signup form copy).</li>
    <li>A flow map with timing, purpose, CTA and the exit rule.</li>
    <li>All five emails: three subject line options, preview text, full body copy and design notes.</li>
    <li>Success metrics and two A/B test ideas.</li>
    <li>A short note on consent and unsubscribe handling.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> build the emails in a free email tool and include mobile screenshots. If you can, offer the series to a small business for free and report results after a month.</p>
</div>

<h2>Module complete</h2>
<p>Well done! You now know why email is so valuable, how to grow a list legally, write emails that get clicks, build automations, segment and personalise, and stay out of the spam folder. Next up: media planning and campaign coordination, where you bring all the channels together.</p>
`,
  quiz: [
    {
      q: "What should the first email in a welcome series do?",
      options: [
        "Ask for a review",
        "Deliver what was promised at signup and set expectations",
        "Announce a price increase",
        "Say goodbye",
      ],
      answer: 1,
      explain: "Keep the signup promise immediately to build trust.",
    },
    {
      q: "Someone buys after email 2. What should happen?",
      options: [
        "Keep sending the last-chance discount",
        "They exit the welcome series and move to a post-purchase flow",
        "Unsubscribe them",
        "Send all emails again",
      ],
      answer: 1,
      explain: "An exit rule prevents irrelevant emails.",
    },
    {
      q: "Why should each email in the series have one main job?",
      options: [
        "Email tools limit links",
        "Focused emails move subscribers step by step and get more clicks",
        "Because it is shorter to write",
        "It is a legal requirement",
      ],
      answer: 1,
      explain: "One goal per email keeps the message clear.",
    },
    {
      q: "Which metric best judges the whole welcome series for a webshop?",
      options: ["Open rate", "Revenue per recipient and conversion rate", "Number of images", "Subject line length"],
      answer: 1,
      explain: "Judge business results, not inflated opens.",
    },
  ],
};
