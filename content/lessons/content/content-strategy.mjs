export default {
  title: "Content strategy: audience, topics and the content funnel",
  description:
    "What content marketing is and how to build a content strategy: define the audience and goals, find content pillars and topics, map content to the funnel and measure what works.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Content marketing means creating useful, interesting content (articles, videos, guides, podcasts, newsletters, tools) that attracts the right people and builds trust, so that when they are ready to buy, they think of you. Most brands produce content. Few have a strategy. This lesson shows you how to build one.</p>

<h2>Why content marketing works</h2>
<ul>
  <li>It <strong>attracts</strong> people through search, social and AI assistants without paying for every view.</li>
  <li>It <strong>builds trust</strong>: people buy from brands that have already helped them.</li>
  <li>It <strong>compounds</strong>: a great guide can bring visitors for years.</li>
  <li>It <strong>feeds every other channel</strong>: SEO needs pages, social needs posts, email needs something worth sending, ads need creative and landing pages.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Good content sits where <strong>what your audience cares about</strong> overlaps with <strong>what your business can credibly talk about</strong>. Content only about your products is advertising. Content unrelated to your business is a hobby. Find the overlap.</p>
</div>

<h2>Step 1: Goals</h2>
<p>Connect content to business goals, just like in Module 1. Examples: grow organic traffic to the blog by 50% in a year, get 500 newsletter signups per month, reduce support questions with help guides, or generate 40 demo requests per month from content.</p>

<h2>Step 2: Audience</h2>
<p>Go back to your persona and add content-specific questions:</p>
<ul>
  <li>What questions do they ask before, during and after buying?</li>
  <li>What problems keep them up at night?</li>
  <li>Where do they consume content: Google, YouTube, TikTok, LinkedIn, podcasts, newsletters?</li>
  <li>What format do they prefer: quick videos, deep guides, checklists?</li>
</ul>
<p>Sources of answers: customer service, sales teams, reviews, Reddit and forums, "People also ask" in Google, keyword research (Module 2) and simply asking customers.</p>

<h2>Step 3: Content pillars</h2>
<p><strong>Content pillars</strong> are three to five big themes your brand will own. For a bike repair shop: <em>bike maintenance</em>, <em>commuting by bike</em>, <em>choosing the right bike</em> and <em>cycling in winter</em>. Every piece of content belongs to a pillar, which keeps you focused and builds topical authority for SEO.</p>

<h2>Step 4: The content funnel</h2>
<p>Different content serves different stages of the customer journey:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Stage</th><th>The reader thinks</th><th>Content types</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Top (TOFU)</strong> – awareness</td><td>"I have a problem or interest"</td><td>How-to guides, short videos, social posts, entertaining content</td><td>"How to fix a flat tyre in 10 minutes"</td></tr>
    <tr><td><strong>Middle (MOFU)</strong> – consideration</td><td>"What are my options?"</td><td>Comparisons, buyer's guides, case studies, webinars, newsletters</td><td>"E-bike vs regular bike for commuting: the real costs"</td></tr>
    <tr><td><strong>Bottom (BOFU)</strong> – decision</td><td>"Why should I choose you?"</td><td>Product pages, demos, testimonials, pricing pages, FAQs</td><td>"What's included in our 495 kr service"</td></tr>
    <tr><td><strong>After purchase</strong> – loyalty</td><td>"How do I get the most out of it?"</td><td>Onboarding, help guides, community, exclusive tips</td><td>"Your 5-minute monthly bike check"</td></tr>
  </tbody>
</table>
</div>

<h2>Step 5: Find your angle</h2>
<p>The internet has a lot of content, and AI can now generate average content instantly. To stand out you need something others do not have:</p>
<ul>
  <li><strong>First-hand experience</strong>: "We serviced 3,000 bikes last year. These are the 5 most common problems."</li>
  <li><strong>Original data</strong>: surveys, tests, your own numbers.</li>
  <li><strong>A clear point of view</strong>: an opinion, a method, a framework.</li>
  <li><strong>Better format</strong>: a calculator, checklist, template or video when everyone else has text.</li>
  <li><strong>A personality</strong>: a recognisable voice or face.</li>
</ul>

<h2>Step 6: Measure</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Goal</th><th>Metrics</th></tr></thead>
  <tbody>
    <tr><td>Reach</td><td>Organic impressions and sessions, views, followers</td></tr>
    <tr><td>Engagement</td><td>Engagement rate, average engagement time, scroll depth, shares, comments</td></tr>
    <tr><td>Conversion</td><td>Newsletter signups, leads and sales from content (assisted conversions in GA4)</td></tr>
    <tr><td>Retention</td><td>Returning visitors, email open and click rates</td></tr>
  </tbody>
</table>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Write a one-page content strategy before producing anything: goals, audience, pillars, channels, formats, publishing frequency and KPIs. It prevents the most common content problem: lots of random posts that add up to nothing.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Content marketing attracts and builds trust with useful content, and feeds every other channel.</li>
  <li>Start with goals and audience questions, then define three to five content pillars.</li>
  <li>Map content to the funnel: awareness, consideration, decision and loyalty.</li>
  <li>Stand out with experience, original data, opinions, better formats and personality.</li>
</ul>
`,
  quiz: [
    {
      q: "What are content pillars?",
      options: [
        "The columns of a website",
        "Three to five main themes a brand creates content about",
        "The most expensive posts",
        "Paid ads",
      ],
      answer: 1,
      explain: "Pillars keep content focused and build topical authority.",
    },
    {
      q: "Which piece of content fits the middle of the funnel (consideration)?",
      options: ["A funny meme", "\"E-bike vs regular bike: the real costs compared\"", "An order confirmation", "A job advert"],
      answer: 1,
      explain: "Comparisons help people weighing their options.",
    },
    {
      q: "What helps content stand out now that AI can generate average content instantly?",
      options: ["Writing longer", "First-hand experience, original data and a clear point of view", "Using more keywords", "Posting at night"],
      answer: 1,
      explain: "Unique value is hard to copy and earns trust.",
    },
    {
      q: "Content that is only about your products, with no help for the reader, is mostly...",
      options: ["Advertising", "A content pillar", "Thought leadership", "SEO"],
      answer: 0,
      explain: "Content marketing must help or interest the audience, not just promote.",
    },
  ],
};
