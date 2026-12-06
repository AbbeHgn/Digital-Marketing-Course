export default {
  title: "Persuasion principles: trust, social proof, urgency and clarity",
  description:
    "The psychology of conversion explained simply: Cialdini's principles of persuasion, social proof, trust signals, honest urgency and scarcity, reducing friction and avoiding dark patterns.",
  minutes: 11,
  body: /* html */ `
<p class="lead">People do not decide like calculators. They rely on mental shortcuts: what others do, who they trust, how easy something feels. Understanding these shortcuts helps you build pages that make good decisions easier. Used honestly, this is good marketing. Used to trick people, it is illegal in many places and destroys trust.</p>

<h2>Clarity first</h2>
<p>The most powerful persuasion principle is simply <strong>being clear</strong>. Confused visitors do not buy. Before adding any persuasion tactic, make sure the page clearly says what it is, who it is for, what it costs and what happens next.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Conversion happens when <strong>motivation</strong> is higher than <strong>friction and anxiety</strong>. You can raise motivation (benefits, proof, offers) or lower friction (fewer steps, clearer design) and anxiety (guarantees, trust). Lowering friction is often the easier win.</p>
</div>

<h2>Cialdini's principles of persuasion</h2>
<p>Psychologist Robert Cialdini described principles that influence decisions. Here they are with honest website examples:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Principle</th><th>Meaning</th><th>Honest example</th></tr></thead>
  <tbody>
    <tr><td><strong>Social proof</strong></td><td>We follow what others like us do</td><td>"4.8★ from 2,300 reviews", customer photos, "Most popular" label</td></tr>
    <tr><td><strong>Authority</strong></td><td>We trust experts</td><td>Certified mechanics, expert quotes, press mentions</td></tr>
    <tr><td><strong>Liking</strong></td><td>We buy from people we like and relate to</td><td>Real team photos, founder story, friendly tone</td></tr>
    <tr><td><strong>Reciprocity</strong></td><td>We want to return favours</td><td>A genuinely useful free guide, tool or sample</td></tr>
    <tr><td><strong>Commitment and consistency</strong></td><td>Small yeses lead to bigger ones</td><td>A short quiz before the offer, a free trial</td></tr>
    <tr><td><strong>Scarcity</strong></td><td>Limited things feel more valuable</td><td>"Only 3 left in stock" (when true)</td></tr>
    <tr><td><strong>Unity</strong></td><td>We favour people who share our identity</td><td>"Made by runners, for runners", community features</td></tr>
  </tbody>
</table>
</div>

<h2>Trust signals</h2>
<p>Especially for unknown brands, visitors ask "Is this real? Is it safe?" Help them:</p>
<ul>
  <li>Reviews from independent platforms (Trustpilot, Google reviews).</li>
  <li>Clear contact details, company information, physical address.</li>
  <li>Secure payment logos and familiar payment options (in the Nordics Klarna and Swish are expected; elsewhere PayPal, Apple Pay and others).</li>
  <li>Clear return policy, guarantees and delivery times.</li>
  <li>Professional design without errors and a working HTTPS padlock.</li>
</ul>

<h2>Urgency and scarcity, honestly</h2>
<p>Real deadlines and limits help people decide: a sale that really ends on Sunday, an event with limited seats, a product with low stock. Fake ones (a countdown that resets on every visit, "only 2 left" that never changes) are <strong>dark patterns</strong>.</p>

<div class="callout warn">
  <p class="callout-title">Watch out: dark patterns</p>
  <p>Fake urgency, fake reviews, hidden costs added at checkout, pre-ticked add-ons, making cancellation much harder than signing up, and "confirmshaming" ("No thanks, I don't like saving money") are deceptive design. The EU's consumer protection rules and Digital Services Act, the UK's consumer law and the US FTC all act against such practices, and fines can be large. They also kill trust and repeat purchases.</p>
</div>

<h2>Reducing friction</h2>
<ul>
  <li>Fewer form fields and fewer steps.</li>
  <li>Guest checkout without forcing account creation.</li>
  <li>Show the total price including shipping early.</li>
  <li>Smart defaults: pre-select the most common option where it helps the user.</li>
  <li>Clear error messages that say how to fix the problem.</li>
</ul>

<h2>Reducing anxiety</h2>
<ul>
  <li>Money-back guarantees and free returns.</li>
  <li>"No credit card required" for free trials.</li>
  <li>"Cancel anytime" for subscriptions (and make it true).</li>
  <li>Answering "what happens next?" near the button: "You'll get a confirmation email right away."</li>
</ul>

<h2>Pricing psychology</h2>
<ul>
  <li><strong>Anchoring:</strong> showing a higher-priced option first makes the middle option feel reasonable.</li>
  <li><strong>Decoy and "most popular":</strong> highlighting a recommended plan helps people choose.</li>
  <li><strong>Framing:</strong> "Less than 10 kr a day" can feel easier than "299 kr a month". Use carefully and honestly.</li>
  <li><strong>Free shipping thresholds</strong> raise average order value.</li>
</ul>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Visit a webshop you like and list every persuasion principle and trust signal you can find on the product page and in checkout. Then find one thing that adds friction or anxiety, and suggest a fix.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Clarity is the first and strongest persuasion tool.</li>
  <li>Raise motivation, lower friction and anxiety.</li>
  <li>Use social proof, authority, liking, reciprocity, commitment, scarcity and unity honestly.</li>
  <li>Dark patterns are deceptive, often illegal and bad for business.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the most important persuasion principle to get right first?",
      options: ["Scarcity", "Clarity", "Countdown timers", "Pop-ups"],
      answer: 1,
      explain: "Confused visitors do not buy. Clarity comes first.",
    },
    {
      q: "\"4.8★ from 2,300 reviews\" is an example of which principle?",
      options: ["Reciprocity", "Social proof", "Scarcity", "Commitment"],
      answer: 1,
      explain: "Showing what many others think and do is social proof.",
    },
    {
      q: "Which is a dark pattern?",
      options: [
        "A real sale that ends on Sunday",
        "A countdown timer that resets every time you visit",
        "A free returns policy",
        "Showing shipping costs early",
      ],
      answer: 1,
      explain: "Fake urgency deceives customers and breaks consumer law in many places.",
    },
    {
      q: "Which change reduces friction in a checkout?",
      options: ["Forcing account creation", "Allowing guest checkout", "Adding more form fields", "Hiding the total price"],
      answer: 1,
      explain: "Guest checkout removes a common barrier.",
    },
    {
      q: "Conversion happens when...",
      options: [
        "The page has the most colours",
        "Motivation is higher than friction and anxiety",
        "The page is very long",
        "There are many pop-ups",
      ],
      answer: 1,
      explain: "Raise motivation or lower friction and anxiety to convert more people.",
    },
  ],
};
