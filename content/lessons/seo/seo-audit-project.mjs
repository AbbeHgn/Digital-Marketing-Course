export default {
  title: "Project: audit a real website with Google Search Console",
  description:
    "A step-by-step SEO audit for beginners using free tools: Google Search Console, PageSpeed Insights and a crawler. Find quick wins and turn them into a portfolio-ready SEO audit.",
  minutes: 15,
  project: true,
  body: /* html */ `
<p class="lead">Time to use everything from this module on a real website. An SEO audit is one of the most common tasks in junior marketing jobs and freelance work, and a clear audit is an excellent portfolio piece. You will learn how Google Search Console works, then follow a simple audit process.</p>

<h2>Google Search Console in ten minutes</h2>
<p><strong>Google Search Console</strong> (GSC) is a free tool from Google that shows how a website performs in Google Search. You need to be the owner (or be given access by the owner) to see a site's data. To add your own site, go to search.google.com/search-console, add a property and verify it, usually by adding a DNS record or connecting Google Analytics.</p>
<p>The reports you will use most:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Report</th><th>What it shows</th><th>What to look for</th></tr></thead>
  <tbody>
    <tr><td><strong>Performance</strong></td><td>Clicks, impressions, CTR and average position for each search query and page</td><td>Keywords with many impressions but low CTR, and pages ranking in positions 5 to 20</td></tr>
    <tr><td><strong>Pages (Indexing)</strong></td><td>Which pages are indexed and why others are not</td><td>Important pages marked "not indexed"</td></tr>
    <tr><td><strong>Sitemaps</strong></td><td>Whether your sitemap was read</td><td>Errors or a missing sitemap</td></tr>
    <tr><td><strong>Core Web Vitals</strong></td><td>Real-user speed data, mobile and desktop</td><td>URLs rated "Poor"</td></tr>
    <tr><td><strong>URL Inspection</strong></td><td>Details for one URL: indexed, mobile-friendly, last crawl</td><td>Test new or changed pages</td></tr>
    <tr><td><strong>Manual actions</strong></td><td>Penalties from Google's team</td><td>Hopefully: "No issues detected"</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">The quick-win trick</p>
  <p>In the Performance report, turn on all four metrics and filter for queries with <strong>average position between 5 and 20</strong>. These are pages Google already likes, sitting just below the best spots. Improving their content, title and internal links is often the fastest way to more traffic.</p>
</div>

<h2>What if you do not own a website?</h2>
<p>You have three options, from best to good:</p>
<ol>
  <li>Ask a small business (a friend's shop, a local club, a non-profit) to give you access. Offer a free audit in return. This is how many freelancers get their first client.</li>
  <li>Start your own small site or blog (a free WordPress, Wix or Google Sites site is enough) and audit that after a few weeks.</li>
  <li>Audit any public website using tools that do not need access: PageSpeed Insights, a crawler like Screaming Frog (free up to 500 URLs), the free versions of Semrush or Ahrefs, and your own manual checks in Google.</li>
</ol>

<h2>The audit process</h2>
<h3>1. Indexing health</h3>
<ul>
  <li>Search <code>site:example.com</code> in Google for a rough count of indexed pages.</li>
  <li>Check robots.txt, the sitemap and (with access) the Pages report.</li>
</ul>
<h3>2. Technical checks</h3>
<ul>
  <li>Run PageSpeed Insights on the homepage and one key page. Note LCP, INP and CLS on mobile.</li>
  <li>Crawl the site and list broken links (404s), redirect chains, missing or duplicate titles and meta descriptions.</li>
  <li>Check HTTPS and test the site on a phone.</li>
</ul>
<h3>3. On-page review of three key pages</h3>
<p>For the homepage and two important pages: is the main keyword clear? Is the title tag strong and the right length? Is there one H1? Do images have alt text? Is there helpful content that matches intent?</p>
<h3>4. Keyword opportunities</h3>
<p>Use GSC (or an SEO tool) to find five keywords the site could rank better for, and two topics it does not cover yet but should.</p>
<h3>5. Local and off-page</h3>
<p>Check the Google Business Profile (if local), the number of reviews compared to competitors and roughly how many sites link to it.</p>
<h3>6. AI visibility</h3>
<p>Ask two AI assistants a question a customer might ask. Is the business mentioned? Who is?</p>

<h2>Prioritise: impact vs effort</h2>
<p>An audit with 80 problems and no priorities is useless to a business owner. Sort every finding into a simple table and recommend the top five actions.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Issue</th><th>Impact</th><th>Effort</th><th>Priority</th></tr></thead>
  <tbody>
    <tr><td>Service page not indexed (noindex tag left on)</td><td>High</td><td>Low</td><td>Fix now</td></tr>
    <tr><td>Homepage title is just "Home"</td><td>High</td><td>Low</td><td>Fix now</td></tr>
    <tr><td>Images 3 MB each, LCP 6 s on mobile</td><td>Medium</td><td>Medium</td><td>Next month</td></tr>
    <tr><td>No blog content for informational searches</td><td>Medium</td><td>High</td><td>Plan for the quarter</td></tr>
  </tbody>
</table>
</div>

<h2>🛠️ Portfolio project: write an SEO audit</h2>
<div class="project-box">
  <p><strong>Your task:</strong> audit a real website (ideally one you can get Search Console access to) and write a short SEO audit report.</p>
  <p><strong>Include:</strong></p>
  <ol>
    <li>A one-paragraph summary: the site's overall SEO health and the three most important findings.</li>
    <li>Technical findings with screenshots (PageSpeed Insights, crawl results, indexing).</li>
    <li>On-page review of three pages, with a rewritten title tag and meta description for each.</li>
    <li>Five keyword opportunities with estimated volume and intent.</li>
    <li>A local and off-page snapshot compared with one competitor.</li>
    <li>A prioritised action list (impact vs effort) with the top five recommendations.</li>
  </ol>
  <p><strong>Make it portfolio-ready:</strong> keep it to five to eight pages or slides, explain each problem in plain language ("Google cannot see this page because..."), and if the owner applies a fix, record the before and after numbers. Real results are gold in interviews.</p>
</div>

<h2>Module complete</h2>
<p>Well done! You now know how search engines work, how to research keywords, optimise pages, check technical health, earn links, win local search and adapt to AI search. Next up: paid search and Google Ads, where you will learn to buy the top spots when SEO is not enough or not fast enough.</p>
`,
  quiz: [
    {
      q: "Which Search Console report shows clicks, impressions, CTR and average position for each query?",
      options: ["Manual actions", "Performance", "Sitemaps", "URL Inspection"],
      answer: 1,
      explain: "The Performance report shows how you appear and get clicked for each search.",
    },
    {
      q: "Why are keywords ranking in positions 5 to 20 often quick wins?",
      options: [
        "Because Google already rates the page fairly well and a small improvement can move it up",
        "Because they have no competition",
        "Because they cost nothing in Google Ads",
        "Because Google will soon remove them",
      ],
      answer: 0,
      explain: "Pages close to the top can often climb with better content, titles and internal links.",
    },
    {
      q: "A business owner receives an audit listing 80 problems with no order. What is missing?",
      options: ["More screenshots", "Prioritisation by impact and effort", "A longer introduction", "More technical terms"],
      answer: 1,
      explain: "Clients need to know what to fix first.",
    },
    {
      q: "Which is a fair way to get Search Console data for your portfolio if you do not own a site?",
      options: [
        "Guess the numbers",
        "Offer a small business a free audit in return for access",
        "Copy another agency's report",
        "Hack into a competitor's account",
      ],
      answer: 1,
      explain: "A free audit for a real business gives you real data and possibly your first reference.",
    },
  ],
};
