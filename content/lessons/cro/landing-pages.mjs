export default {
  title: "Landing page anatomy and copywriting basics",
  description:
    "How to build a high-converting landing page: message match, headline, value proposition, hero section, benefits, social proof, call to action and copywriting basics for beginners.",
  minutes: 12,
  body: /* html */ `
<p class="lead">A <strong>landing page</strong> is the page someone arrives on after clicking an ad, email or link. Its only job is to get them to take one action. Great landing pages can convert several times better than sending people to a generic homepage. This lesson shows you the anatomy of a page that works.</p>

<h2>Message match</h2>
<p>The first rule: the landing page must continue the conversation the ad started. If the ad says "Winter bike service from 495 kr", the page headline should say the same thing, with the same offer and similar visuals. When people land on a page that does not match, they feel lost and leave. This is called <strong>message match</strong>, and it also improves Google Ads Quality Score.</p>

<h2>The anatomy of a landing page</h2>
<h3>1. Above the fold (the hero section)</h3>
<p>The part visible without scrolling must answer three questions in about five seconds: <strong>What is this? What do I get? What should I do?</strong></p>
<ul>
  <li><strong>Headline:</strong> the main benefit, clear and specific. "Get your bike back serviced the same day."</li>
  <li><strong>Subheadline:</strong> adds detail. "Full service from 495 kr in central Uppsala. Book online in 60 seconds."</li>
  <li><strong>Hero image or video:</strong> shows the product or the result, ideally real photos.</li>
  <li><strong>Call to action (CTA) button:</strong> one clear action. "Book a service time".</li>
  <li><strong>Trust signal:</strong> star rating, customer count or a recognisable logo.</li>
</ul>

<h3>2. Benefits, not just features</h3>
<p>A <strong>feature</strong> is what something is. A <strong>benefit</strong> is what it does for the customer.</p>
<ul>
  <li>Feature: "Waterproof Gore-Tex membrane." → Benefit: "Dry feet on the wettest autumn runs."</li>
  <li>Feature: "Same-day service." → Benefit: "Ride to work tomorrow as usual."</li>
</ul>
<p>Use three to five benefits, each with a short heading and a sentence or icon.</p>

<h3>3. Social proof</h3>
<p>Reviews with names and photos, ratings, customer logos, case studies, numbers ("12,000 bikes serviced"), press mentions and certifications.</p>

<h3>4. How it works</h3>
<p>Three simple steps reduce uncertainty: "1. Book online. 2. Drop off your bike. 3. Pick it up the same evening."</p>

<h3>5. Objection handling and FAQ</h3>
<p>Answer the doubts your research found: price, delivery, returns, guarantees, "is it right for me?". An FAQ section works well.</p>

<h3>6. Repeat the call to action</h3>
<p>Repeat the CTA after key sections and at the bottom, so it is always close when someone is ready.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>One page, one goal. Every extra link, menu or offer is a door out. Dedicated campaign landing pages often remove the main navigation entirely so the visitor focuses on the single action.</p>
</div>

<h2>Copywriting basics</h2>
<ul>
  <li><strong>Clarity beats cleverness.</strong> A clever headline that needs explaining loses to a clear one.</li>
  <li><strong>Write to one person</strong>, using "you". "You get" instead of "customers receive".</li>
  <li><strong>Use the customer's words.</strong> Copy phrases from reviews, surveys and support emails.</li>
  <li><strong>Be specific.</strong> "Saves you 4 hours a week" beats "saves time".</li>
  <li><strong>Make it scannable:</strong> short paragraphs, bullet points, clear headings, bold key phrases.</li>
  <li><strong>Strong CTAs</strong> describe what happens: "Get my free quote" beats "Submit".</li>
</ul>

<h3>Classic copywriting formulas</h3>
<ul>
  <li><strong>AIDA:</strong> Attention, Interest, Desire, Action. The structure of most landing pages.</li>
  <li><strong>PAS:</strong> Problem, Agitate (show why the problem hurts), Solution. Great for ads and emails.</li>
  <li><strong>Before-After-Bridge:</strong> life before, life after, and your product as the bridge.</li>
</ul>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Take any company's landing page and do the five-second test: look at it for five seconds, close it, and write down what it offers and what you were supposed to do. If you cannot, the hero section needs work. Ask a friend to do the same.</p>
</div>

<h2>Tools to build landing pages</h2>
<p>Most website builders (WordPress with page builders, Webflow, Shopify, Wix, Squarespace) can build landing pages. Dedicated tools like Unbounce, Leadpages, Instapage and the landing page features in email tools such as MailerLite make it fast to create and test pages without a developer.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Write the page before you design it. Start with the headline, benefits, proof and CTA in a plain document. Design comes after the message is right.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Match the landing page to the ad's promise.</li>
  <li>Above the fold: clear headline, subheadline, visual, one CTA, a trust signal.</li>
  <li>Sell benefits, add social proof, explain how it works, answer objections, repeat the CTA.</li>
  <li>Clear, specific, customer-focused copy beats clever copy.</li>
</ul>
`,
  quiz: [
    {
      q: "What is message match?",
      options: [
        "Using the same font on every page",
        "Making the landing page continue the promise and wording of the ad",
        "Sending the same email twice",
        "Matching your logo to a competitor's",
      ],
      answer: 1,
      explain: "People should feel they arrived exactly where the ad promised.",
    },
    {
      q: "Which is a benefit rather than a feature?",
      options: ["10,000 mAh battery", "Your phone lasts all weekend without charging", "Made of aluminium", "Weighs 180 grams"],
      answer: 1,
      explain: "A benefit describes what the feature does for the customer.",
    },
    {
      q: "Which call-to-action text is strongest?",
      options: ["Submit", "Click", "Get my free quote", "Next"],
      answer: 2,
      explain: "It describes the value and what happens next.",
    },
    {
      q: "What does PAS stand for in copywriting?",
      options: ["Price, Advert, Sale", "Problem, Agitate, Solution", "Plan, Act, Share", "Product, Audience, Strategy"],
      answer: 1,
      explain: "PAS presents a problem, shows why it hurts, then offers the solution.",
    },
    {
      q: "Why do campaign landing pages often remove the main menu?",
      options: [
        "To save server space",
        "To keep the visitor focused on one action",
        "Because menus are illegal",
        "To improve SEO",
      ],
      answer: 1,
      explain: "One page, one goal. Every extra link is a way out.",
    },
  ],
};
