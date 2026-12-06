export default {
  title: "Project: technical SEO audit with a prioritised roadmap",
  description:
    "Portfolio project: run an expert technical SEO audit of a real website covering crawling, indexing, rendering, Core Web Vitals, structured data, international setup and AI search readiness, and deliver a prioritised roadmap.",
  minutes: 35,
  project: true,
  body: /* html */ `
<p class="lead">In Module 2 you did a beginner SEO audit. Now you do the version agencies charge tens of thousands of kronor for: a technical audit that finds the problems holding a site back and ranks the fixes by business impact.</p>

<h2>Choose a site</h2>
<p>Pick a real website with at least a few hundred pages, ideally a webshop or a multi-language company site. If you have access to its Search Console (your employer, a client, a friend's business), even better. If not, you can still do most of the audit with public tools.</p>

<h2>Tools you can use for free</h2>
<ul>
  <li><strong>Screaming Frog SEO Spider</strong> (free up to 500 URLs) for crawling, status codes, canonicals, hreflang and JavaScript rendering.</li>
  <li><strong>Google Search Console</strong> (if you have access): Page indexing, Core Web Vitals, Crawl stats, URL Inspection, AI performance reporting.</li>
  <li><strong>PageSpeed Insights</strong> for field and lab performance data.</li>
  <li><strong>Rich Results Test</strong> and the Schema Markup Validator.</li>
  <li><strong>Bing Webmaster Tools</strong> (free) for a second search engine's view.</li>
  <li><strong>Your browser:</strong> view source vs inspect element to check rendering, and the robots.txt file at /robots.txt.</li>
</ul>

<h2>Audit checklist</h2>
<ol>
  <li><strong>Crawling:</strong> robots.txt rules, XML sitemaps (only indexable, canonical URLs?), crawl depth of important pages, orphan pages, broken links, redirect chains.</li>
  <li><strong>Indexing:</strong> canonical tags, duplicate content, parameter and filter URLs, noindex usage, number of indexed pages vs pages that should be indexed.</li>
  <li><strong>Rendering:</strong> are content and links in the initial HTML? Compare a crawl with and without JavaScript.</li>
  <li><strong>Page experience:</strong> Core Web Vitals field data for main templates (home, category, product, article), with the failing metric and likely cause. Use the grader in the Core Web Vitals lesson.</li>
  <li><strong>Structured data:</strong> which types are used, errors, missing opportunities (Product, Organization, Breadcrumb).</li>
  <li><strong>International</strong> (if relevant): URL structure, hreflang codes and return links, self-canonicals, IP redirects.</li>
  <li><strong>AI search readiness:</strong> content in HTML, AI crawlers not blocked by mistake, entity signals (About page, Organization markup, consistent profiles), and whether key pages offer original value.</li>
</ol>

<h2>Prioritise like an expert</h2>
<p>For each issue, score <strong>impact</strong> (how much traffic or revenue it affects), <strong>effort</strong> (developer time) and <strong>confidence</strong> (how sure you are it matters). Group into:</p>
<ul>
  <li><strong>Critical:</strong> things blocking indexing of important pages, sitewide errors.</li>
  <li><strong>High:</strong> issues on templates that carry most traffic or revenue.</li>
  <li><strong>Medium and low:</strong> clean-up and nice-to-haves.</li>
</ul>
<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Developers fix what they understand. For each high-priority issue, write a ticket: the problem, example URLs, why it matters in business terms, the exact fix, and how to test it is done. That single habit makes your audits get implemented.</p>
</div>

<h2>Deliverable</h2>
<ul>
  <li>An executive summary (one page): health overview, top five issues, estimated impact.</li>
  <li>A findings table: issue, evidence, affected URLs, priority, recommended fix.</li>
  <li>A 90-day roadmap: what to fix in which order, and how you will measure success.</li>
  <li>Three developer-ready tickets for the most important fixes.</li>
</ul>

<h2>Make it portfolio-ready</h2>
<p>If the site is not your client's, anonymise it or ask permission before publishing. In interviews, walk through one issue from discovery to business impact to fix. That story shows technical depth, prioritisation and communication, the three things hiring managers look for in senior SEOs.</p>
`,
  quiz: [
    {
      q: "Your crawl finds the XML sitemap lists 4,000 URLs that redirect or are canonicalised elsewhere. Why is this a problem?",
      options: [
        "It is not a problem",
        "Sitemaps should list only indexable, canonical URLs. Wrong entries send mixed signals and waste crawling",
        "Sitemaps must be under 100 URLs",
        "Redirects are illegal",
      ],
      answer: 1,
      explain: "Clean sitemaps help Google find and trust your preferred URLs.",
    },
    {
      q: "How do you quickly check if important content depends on JavaScript rendering?",
      options: [
        "Look at the logo",
        "Compare the page source (raw HTML) with the rendered page, or crawl with JavaScript rendering on and off",
        "Check the meta keywords tag",
        "Count the images",
      ],
      answer: 1,
      explain: "If the text and links are missing from the raw HTML, the page depends on rendering.",
    },
    {
      q: "Which issue is most likely 'critical' priority?",
      options: [
        "A few missing alt texts",
        "Product pages accidentally carrying a noindex tag",
        "A slightly long title on one blog post",
        "An old image format on the About page",
      ],
      answer: 1,
      explain: "Blocking indexing of revenue pages is the highest-impact problem.",
    },
    {
      q: "What makes an audit recommendation most likely to be implemented by developers?",
      options: [
        "Writing it in capital letters",
        "A clear ticket: problem, example URLs, business reason, exact fix and how to test it",
        "A long list of every tiny issue",
        "Sending it without explanation",
      ],
      answer: 1,
      explain: "Clear, testable tickets get prioritised and done.",
    },
    {
      q: "What three factors help you prioritise audit findings?",
      options: ["Colour, font and size", "Impact, effort and confidence", "Age, length and keywords", "Budget, CTR and CPM"],
      answer: 1,
      explain: "Score each issue on impact, effort and confidence to build the roadmap.",
    },
  ],
};
