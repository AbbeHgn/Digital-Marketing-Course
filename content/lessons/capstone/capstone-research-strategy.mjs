export default {
  title: "Capstone part 1: research and strategy",
  description:
    "Capstone project, part 1 of 3: research a mock business and its market, write the diagnosis, choose target segments and positioning, and produce a one-page strategy that the rest of the growth plan will build on.",
  minutes: 40,
  project: true,
  body: /* html */ `
<p class="lead">The capstone is the piece of work that proves you can do the whole job. Over three parts you will build a complete growth plan for a mock business: from research and strategy, through channels, budget and forecast, to measurement and a final presentation. Done well, it is the strongest item in your portfolio and the best preparation for a senior interview case.</p>

<h2>Choose your business</h2>
<p>Pick one of these mock briefs, or use a real business you know well (with permission if you plan to publish the work):</p>
<div class="grid-cards">
  <div class="mini-card"><strong>Option A: Nordvik Outdoor</strong><span>The outdoor-clothing webshop from Module 12. 3 million kr a month, 450,000 kr marketing, strong seasonality, 55% returning customers. Goal: grow to 4.5 million kr a month in 18 months at a stable contribution margin.</span></div>
  <div class="mini-card"><strong>Option B: Planera (B2B SaaS)</strong><span>Project-planning software for construction firms in the Nordics. 1,200 paying companies, 2,900 kr per month per company, 1.1% monthly churn, 18-month payback today. Goal: double new customers per month within 12 months without payback exceeding 15 months.</span></div>
  <div class="mini-card"><strong>Option C: Lundgrens Kaffe</strong><span>A regional roastery with two cafés and a new subscription. 8% of revenue online. Goal: reach 2,000 active subscribers (from 300) in 12 months with a marketing budget of 600,000 kr.</span></div>
</div>
<p>Whichever you pick, invent the missing details sensibly and write your assumptions down. Interviewers care more about how you reason with incomplete information than about the numbers themselves.</p>

<h2>Step 1: Market and customer research (the diagnosis)</h2>
<p>Produce a two-page diagnosis covering:</p>
<ol>
  <li><strong>Customers:</strong> who buys and why, by segment (needs, behaviour, value). Use at least two research methods from Module 15: for example read 50 reviews of similar brands, run a short survey among friends who fit the audience, interview two people, or analyse search demand with Keyword Planner and Google Trends.</li>
  <li><strong>Category entry points:</strong> list 8 to 12 situations that trigger a purchase in this category.</li>
  <li><strong>Competitors:</strong> three main alternatives, their positioning, prices, channels and visible ad activity (Meta Ad Library, Google Ads Transparency Center), and your estimate of share of search.</li>
  <li><strong>The company:</strong> unit economics (contribution per order or per customer, CAC, LTV, payback), strengths, weaknesses, current channel mix and what the current data can and cannot tell you.</li>
  <li><strong>Context:</strong> relevant trends such as AI search, privacy rules, economic conditions and seasonality.</li>
  <li><strong>The main challenge:</strong> one paragraph. What is the single biggest thing standing between the business and its goal?</li>
</ol>

<h2>Step 2: Strategic choices</h2>
<ul>
  <li><strong>Where to play:</strong> the one or two segments you will focus product and message on, and the markets and product lines you will prioritise. Say what you will <em>not</em> focus on.</li>
  <li><strong>How to win:</strong> a positioning statement using the template from Module 16, and the three proof points behind it.</li>
  <li><strong>Guiding policy:</strong> the overall approach to the main challenge, in two sentences.</li>
  <li><strong>Brand and activation balance:</strong> your intended split and why it fits this business's stage and category.</li>
</ul>

<h2>Step 3: The one-page strategy</h2>
<p>Fill in the one-page template from Module 16: diagnosis, goal, where we play, how we win, three to five key actions, what we stop doing, and how we will measure it (north-star metric and supporting KPIs). This page is the anchor for parts 2 and 3.</p>

<div class="callout tip">
  <p class="callout-title">Quality checks</p>
  <ul>
    <li>Could a competitor have written the same strategy? If yes, it is not specific enough.</li>
    <li>Does every key action connect to the guiding policy?</li>
    <li>Is the north-star metric something leadership would recognise as business value?</li>
    <li>Are your assumptions listed, with the ones that matter most marked?</li>
  </ul>
</div>

<h2>Deliverable for part 1</h2>
<p>A document of 4 to 6 pages: the diagnosis, the strategic choices and the one-page strategy. Keep it. Parts 2 and 3 add to it.</p>
`,
  quiz: [
    {
      q: "What should the diagnosis end with?",
      options: [
        "A list of all competitors",
        "One paragraph naming the single biggest challenge between the business and its goal",
        "A logo proposal",
        "A channel budget",
      ],
      answer: 1,
      explain: "A sharp diagnosis of the main challenge is the foundation of good strategy.",
    },
    {
      q: "Why list category entry points in the research phase?",
      options: [
        "They are required by Google",
        "They reveal the buying situations your content, ads and SEO should connect the brand to",
        "They replace the budget",
        "They are only for retail",
      ],
      answer: 1,
      explain: "Being linked to more buying situations makes the brand come to mind more often.",
    },
    {
      q: "A strategy says 'offer great products and excellent service to all customers'. What is wrong with it?",
      options: [
        "It is too specific",
        "Any competitor could say the same, and it makes no choices about where to play or how to win",
        "It is too short",
        "Nothing",
      ],
      answer: 1,
      explain: "Strategy requires specific, differentiating choices.",
    },
    {
      q: "Why write down assumptions when data is missing?",
      options: [
        "To make the document longer",
        "So readers can judge the reasoning, and so you know which assumptions to test first",
        "Because assumptions are always right",
        "To avoid research",
      ],
      answer: 1,
      explain: "Transparent assumptions make a plan credible and improvable.",
    },
    {
      q: "Which research method pair gives both the 'what' and the 'why'?",
      options: [
        "Two different analytics dashboards",
        "Search demand analysis plus customer interviews",
        "Two competitor websites",
        "Two ad platforms' reports",
      ],
      answer: 1,
      explain: "Quantitative data shows what happens, qualitative research explains why.",
    },
  ],
};
