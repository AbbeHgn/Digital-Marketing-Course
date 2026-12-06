export default {
  title: "How search engines work: crawling, indexing and ranking",
  description:
    "A beginner's guide to how Google finds, stores and ranks web pages. Learn crawling, indexing and ranking, what SEO is, and why it is the cheapest long-term traffic source.",
  minutes: 10,
  body: /* html */ `
<p class="lead">Every day billions of searches start with a question typed into Google. SEO (search engine optimization) is the work of making sure your pages show up when your future customers ask those questions. Before you can optimize anything, you need to know how a search engine actually works. It is simpler than it sounds.</p>

<h2>What SEO is, in one sentence</h2>
<p><strong>SEO is the work of earning free (organic) visits from search engines by making pages that are easy to find, easy to understand and genuinely the best answer.</strong> You do not pay Google for these clicks. That is the big difference from paid search (Module 3), where you pay for every click.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>SEO is slow but it compounds. An ad stops sending visitors the day you stop paying. A page that ranks well can bring visitors every day for years. That is why almost every business wants SEO skills on the team.</p>
</div>

<h2>The three jobs of a search engine</h2>
<p>Google (and Bing, and the AI assistants built on top of them) do three things, in order:</p>

<h3>1. Crawling: finding pages</h3>
<p>Google uses programs called <strong>crawlers</strong> (Google's is called <em>Googlebot</em>) that move around the web by following links, a bit like a person clicking every link on every page. When the crawler finds a new or updated page, it downloads it.</p>
<p>Crawlers find pages in two main ways: by following <strong>links</strong> from pages they already know, and by reading an <strong>XML sitemap</strong>, a file that lists the pages a website wants found. A page with no links pointing to it and no sitemap entry is like a shop with no door: hard to find.</p>

<h3>2. Indexing: understanding and storing</h3>
<p>After crawling, Google tries to understand what the page is about: the text, the headings, the images, the structure. If the page is useful and allowed, it is stored in the <strong>index</strong>, a giant library of web pages. Only indexed pages can appear in search results.</p>
<p>Pages may be left out of the index if they are blocked, duplicated elsewhere, very thin or low quality. Google Search Console (a free tool you will use in this module's project) tells you exactly which pages are indexed and why others are not.</p>

<h3>3. Ranking: choosing the best answers</h3>
<p>When someone searches, Google looks through its index and orders the results in a fraction of a second. It uses many signals. The most important groups are:</p>
<ul>
  <li><strong>Relevance:</strong> does the page match what the person is looking for?</li>
  <li><strong>Quality and helpfulness:</strong> is the content accurate, complete and written by someone who knows the topic?</li>
  <li><strong>Authority:</strong> do other trusted sites link to it and mention it?</li>
  <li><strong>Usability:</strong> does the page load fast and work well on a phone?</li>
  <li><strong>Context:</strong> where the searcher is, what language they use and what device they are on.</li>
</ul>

<h2>A quick example</h2>
<p>Imagine a bakery in Uppsala publishes a page called "Gluten-free birthday cakes in Uppsala".</p>
<ol>
  <li>Googlebot finds the page through a link on the bakery's homepage. <em>(Crawling)</em></li>
  <li>Google reads the page, sees it is about gluten-free cakes, made in Uppsala, with prices and photos, and stores it. <em>(Indexing)</em></li>
  <li>A parent nearby searches "gluten free cake uppsala". Google compares hundreds of pages and shows the bakery near the top because it is relevant, local, helpful and has good reviews. <em>(Ranking)</em></li>
</ol>

<h2>What a search results page looks like today</h2>
<p>The search engine results page (<strong>SERP</strong>) is no longer ten blue links. Depending on the search, you might see:</p>
<ul>
  <li><strong>Ads</strong> at the top and bottom (labelled "Sponsored").</li>
  <li>An <strong>AI Overview</strong>: an AI-written summary with links to its sources.</li>
  <li>A <strong>map pack</strong> with three local businesses.</li>
  <li><strong>Organic results</strong>: the classic links that SEO targets.</li>
  <li>Extra features such as "People also ask", images, videos, shopping results and featured snippets.</li>
</ul>
<p>Every one of these is a chance to be seen. Good SEO today is about appearing in as many of them as makes sense, not only the blue links.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Google has around 90% of the search market worldwide, so most SEO work focuses on Google. Bing matters too, partly because several AI assistants use Bing's index to find web pages. Pages that rank well on Google usually do well on Bing as well.</p>
</div>

<h2>The three pillars of SEO</h2>
<p>Almost all SEO work falls into one of three groups. The next lessons cover each one.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Pillar</th><th>What it covers</th><th>Search engine job it helps</th></tr></thead>
  <tbody>
    <tr><td><strong>Technical SEO</strong></td><td>Speed, mobile, sitemaps, crawl errors, site structure</td><td>Crawling and indexing</td></tr>
    <tr><td><strong>On-page SEO and content</strong></td><td>Keywords, titles, headings, helpful content</td><td>Indexing and relevance</td></tr>
    <tr><td><strong>Off-page SEO</strong></td><td>Links, mentions, reviews, reputation</td><td>Authority and trust</td></tr>
  </tbody>
</table>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Nobody can guarantee a number one ranking, and you can never pay Google for better organic positions. Anyone who promises "page one in a week" is either buying ads and calling it SEO, or using tricks that can get a site penalised.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>SEO earns free, long-lasting visits from search engines.</li>
  <li>Search engines crawl (find), index (store) and rank (order) pages.</li>
  <li>Ranking depends on relevance, quality, authority, usability and context.</li>
  <li>Modern results pages include ads, AI Overviews, maps and more, not just ten links.</li>
  <li>SEO work splits into technical, on-page and off-page.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the correct order of a search engine's work?",
      options: ["Ranking, crawling, indexing", "Crawling, indexing, ranking", "Indexing, ranking, crawling", "Crawling, ranking, indexing"],
      answer: 1,
      explain: "First pages are found (crawled), then understood and stored (indexed), then ordered for each search (ranked).",
    },
    {
      q: "What does an XML sitemap do?",
      options: [
        "It makes a website load faster",
        "It lists the pages a website wants search engines to find",
        "It pays Google for higher rankings",
        "It designs the menu of a website",
      ],
      answer: 1,
      explain: "A sitemap helps crawlers discover pages, especially new ones or pages with few links.",
    },
    {
      q: "Can you pay Google to rank higher in the organic results?",
      options: ["Yes, through Google Ads", "Yes, by buying a premium Search Console", "No, organic rankings cannot be bought", "Only for local businesses"],
      answer: 2,
      explain: "Paid ads appear in separate, labelled spots. Organic rankings are earned.",
    },
    {
      q: "Which SEO pillar is mostly about links and mentions from other websites?",
      options: ["Technical SEO", "On-page SEO", "Off-page SEO", "Local SEO"],
      answer: 2,
      explain: "Off-page SEO builds authority through links, mentions and reputation.",
    },
    {
      q: "Why do businesses value SEO even though it is slow?",
      options: [
        "Because it is required by law",
        "Because a well-ranking page can keep bringing free visitors for years",
        "Because it replaces the need for a website",
        "Because it works instantly after a payment",
      ],
      answer: 1,
      explain: "SEO compounds over time, unlike ads, which stop when the budget stops.",
    },
  ],
};
