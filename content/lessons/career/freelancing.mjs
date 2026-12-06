export default {
  title: "Freelancing and your first clients",
  description:
    "How to start freelancing in digital marketing as a beginner: choosing a service, finding your first clients, pricing, proposals, contracts, client onboarding and avoiding common freelance mistakes.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Freelancing can be a way to earn while you learn, build a portfolio with real clients and maybe grow into your own business. It also means finding clients, setting prices and handling admin yourself. This lesson gives you a realistic starting path.</p>

<h2>Is freelancing right for you now?</h2>
<p>Freelancing works best when you can deliver a clear result on your own. Many people start <strong>alongside</strong> a job or studies, with one or two small clients, rather than jumping in full-time. Agencies and in-house teams teach skills faster in the beginning, so freelancing and employment are not either-or.</p>

<h2>Step 1: Pick a specific service</h2>
<p>"I do digital marketing" is hard to buy. A specific offer is easy to understand:</p>
<ul>
  <li>"Google Business Profile setup and review strategy for local restaurants."</li>
  <li>"Google Ads setup and first month of management for local service businesses."</li>
  <li>"Monthly GA4 and Looker Studio reporting for small webshops."</li>
  <li>"Welcome and abandoned cart email flows for Shopify stores."</li>
  <li>"Short-form video for cafés: 8 videos a month."</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Specialise in a <strong>service</strong>, an <strong>industry</strong> or both. "Email flows for Shopify beauty brands" is easier to sell, faster to deliver and easier to get referrals for than "general marketing help".</p>
</div>

<h2>Step 2: Find your first clients</h2>
<ul>
  <li><strong>Your network:</strong> friends, family, former employers, local businesses you use. Most first clients come from people who already know you.</li>
  <li><strong>Offer a free or low-cost audit:</strong> the SEO or CRO audit from this course is a perfect door-opener. Show them problems and how you would fix them.</li>
  <li><strong>Local outreach:</strong> look for businesses with obvious gaps (no Google Business Profile, terrible reviews unanswered, no website on mobile) and send a short, personal message with one specific idea.</li>
  <li><strong>Freelance platforms:</strong> Upwork, Fiverr and local platforms. Competitive, but useful for first reviews.</li>
  <li><strong>Agencies:</strong> many agencies hire freelancers for overflow work.</li>
  <li><strong>LinkedIn:</strong> post about what you learn and the results you get. Clients often come from content.</li>
</ul>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not spam. Mass-sending the same message to hundreds of businesses (especially by email to private individuals) can break marketing laws and damages your reputation. A few thoughtful, personal messages work far better.</p>
</div>

<h2>Step 3: Pricing</h2>
<p>Common pricing models:</p>
<ul>
  <li><strong>Hourly:</strong> simple to start but rewards slowness and caps your income.</li>
  <li><strong>Per project:</strong> a fixed price for a defined deliverable (an audit, a campaign setup).</li>
  <li><strong>Monthly retainer:</strong> a fixed monthly fee for ongoing work (ads management, reporting). Gives you stable income.</li>
  <li><strong>Performance-based:</strong> risky for beginners because results depend on many things you do not control.</li>
</ul>
<p>To find a price: research what others charge in your market, estimate your hours, and remember that as a freelancer you pay your own taxes, pension, holidays, equipment and software. Beginners usually charge less, then raise prices with every few clients and every good case study.</p>

<h2>Step 4: Proposal and contract</h2>
<p>A short <strong>proposal</strong> includes: the client's goal in their words, what you will do (scope), what you will deliver and when, what you need from them (access, approvals), the price and payment terms, and how you will measure success.</p>
<p>Then a simple <strong>contract</strong> or written agreement: scope, price, payment dates, how extra work is handled, who owns the work and accounts, confidentiality and how either side can end the agreement.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Always set up ad accounts, analytics and tools <strong>in the client's name</strong>, with you added as a user. The client should own their data and accounts. It builds trust and avoids messy situations if the collaboration ends.</p>
</div>

<h2>Step 5: Onboarding and delivery</h2>
<ol>
  <li>Kick-off call: goals, audience, past results, competitors, brand guidelines.</li>
  <li>Get access to accounts (Google Ads, GA4, Search Console, Meta, website, email tool).</li>
  <li>Agree on how you will report (for example a monthly report and a short call).</li>
  <li>Deliver a quick early win in the first weeks to build trust.</li>
  <li>Ask for a testimonial and permission to use the work as a case study when results come in.</li>
</ol>

<h2>The business side</h2>
<p>Rules differ by country: in Sweden you can register a sole trader business (enskild firma) and F-tax with the Swedish Tax Agency, or invoice through umbrella companies that handle the admin for a fee. Other countries have similar options. Keep records of income and expenses from day one, and check the rules for your situation.</p>

<h2>Summary</h2>
<ul>
  <li>Start with a specific service for a specific type of client, ideally alongside a job or studies.</li>
  <li>First clients usually come from your network, free audits, personal local outreach and content.</li>
  <li>Choose project or retainer pricing, include all your costs and raise prices as you gain proof.</li>
  <li>Use clear proposals and contracts, set up accounts in the client's name and ask for testimonials.</li>
</ul>
`,
  quiz: [
    {
      q: "Which freelance offer is easiest for a client to understand and buy?",
      options: [
        "\"I do digital marketing\"",
        "\"Google Ads setup and first-month management for local service businesses\"",
        "\"I am passionate about marketing\"",
        "\"Anything online\"",
      ],
      answer: 1,
      explain: "Specific offers are easier to sell and deliver.",
    },
    {
      q: "Where do most first freelance clients come from?",
      options: ["Random cold spam", "People who already know you and your network", "Billboards", "TV ads"],
      answer: 1,
      explain: "Trust from your network is the fastest path to the first client.",
    },
    {
      q: "In whose name should a client's ad and analytics accounts be set up?",
      options: ["The freelancer's", "The client's, with the freelancer added as a user", "Nobody's", "A friend's"],
      answer: 1,
      explain: "Clients should own their accounts and data.",
    },
    {
      q: "What is a monthly retainer?",
      options: [
        "A one-off payment for a logo",
        "A fixed monthly fee for ongoing work",
        "A tax refund",
        "A performance bonus only",
      ],
      answer: 1,
      explain: "Retainers give stable income for ongoing services.",
    },
  ],
};
