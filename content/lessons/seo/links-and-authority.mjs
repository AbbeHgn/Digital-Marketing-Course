export default {
  title: "Links, authority and digital PR",
  description:
    "What backlinks are, why they matter for SEO, how to tell good links from bad ones and safe, beginner-friendly ways to earn links through digital PR and great content.",
  minutes: 11,
  body: /* html */ `
<p class="lead">When another website links to yours, it is like a recommendation. Search engines count these recommendations, and they care a lot about who is doing the recommending. This lesson covers off-page SEO: how links and mentions build authority, and how to earn them without breaking the rules.</p>

<h2>What is a backlink?</h2>
<p>A <strong>backlink</strong> is a link from another website to yours. Google's original breakthrough (an algorithm called PageRank) was treating links as votes: a page with many links from trusted pages is probably important. Links are still one of the strongest ranking signals today, especially for competitive keywords.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>One link from a respected, relevant site (a national newspaper, a well-known industry blog, a university) is worth more than hundreds of links from random, low-quality sites. Quality and relevance beat quantity.</p>
</div>

<h2>What makes a link valuable?</h2>
<ul>
  <li><strong>Authority of the linking site:</strong> is it trusted and does it have links of its own? SEO tools estimate this with scores like Domain Rating (Ahrefs) or Authority Score (Semrush). These are third-party estimates, not Google numbers.</li>
  <li><strong>Relevance:</strong> a link to a bakery from a food blog makes sense. From a car parts site, less so.</li>
  <li><strong>Placement:</strong> a link inside the main text is worth more than one hidden in a footer.</li>
  <li><strong>Anchor text:</strong> the clickable words help Google understand what your page is about.</li>
  <li><strong>Follow or nofollow:</strong> sites can mark links as <code>nofollow</code>, <code>sponsored</code> or <code>ugc</code> (user generated content), which tells Google not to pass full ranking value. They still bring visitors and brand awareness.</li>
</ul>

<h2>Links you must not buy</h2>
<p>Buying links that pass ranking value, swapping links in bulk, or using automated tools to spam comments and forums all break Google's spam policies. The risk is a <strong>manual action</strong> (a penalty you can see in Search Console) or Google simply ignoring the links, which wastes your money. Paid placements are fine only if the link is marked <code>sponsored</code> or <code>nofollow</code>.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Cheap offers like "500 high-authority backlinks for 50 dollars" are almost always spam networks. Never use them on a client's site. A penalty can wipe out years of traffic.</p>
</div>

<h2>Safe ways to earn links</h2>
<h3>1. Create link-worthy content</h3>
<p>People link to things that are useful to reference: original data and surveys, free tools and calculators, ultimate guides, great infographics and local statistics. "We surveyed 500 Swedish cyclists about winter riding" can earn links from news sites for years.</p>

<h3>2. Digital PR</h3>
<p><strong>Digital PR</strong> means pitching stories to journalists and bloggers so they write about you and link to you. A good pitch has a news angle: new data, a surprising trend, an expert comment on something in the news. Journalists receive hundreds of emails, so keep pitches short and personal.</p>

<h3>3. Expert sourcing</h3>
<p>Journalists look for expert quotes through request services and on social media. Answering quickly and helpfully as an expert can earn mentions and links from big publications.</p>

<h3>4. Local and partner links</h3>
<p>For small businesses the easiest links come from real-world relationships: suppliers, partners, local news, sponsored local events and clubs, chambers of commerce and industry associations.</p>

<h3>5. Unlinked mentions and broken links</h3>
<ul>
  <li><strong>Unlinked mentions:</strong> find articles that mention the brand without linking and politely ask for a link.</li>
  <li><strong>Broken link building:</strong> find broken links on relevant sites, then suggest your similar page as a replacement.</li>
</ul>

<h2>Mentions matter beyond links</h2>
<p>Brand mentions, reviews and discussions on sites like Reddit and in news articles help people trust a brand, and AI assistants often lean on what many sources say about a brand when they build answers. Being talked about positively, in many places, is the goal. Links are one measurable part of that.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Use a free tool like Ahrefs Webmaster Tools (for your own site) or the free backlink checkers from SEO tools to see which sites link to your competitors. Those sites already link to businesses like yours, so they are your best outreach list.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Backlinks act as votes of trust. Relevant, authoritative links matter most.</li>
  <li>Buying links that pass ranking value breaks Google's rules and risks penalties.</li>
  <li>Earn links with useful content, original data, digital PR, expert quotes and local relationships.</li>
  <li>Brand mentions and reviews build trust with people, search engines and AI assistants.</li>
</ul>
`,
  quiz: [
    {
      q: "Which backlink is likely the most valuable for a vegan recipe blog?",
      options: [
        "A link from a large, respected food magazine",
        "500 links from random forum comments",
        "A link from an unrelated car parts directory",
        "A paid link package from an unknown seller",
      ],
      answer: 0,
      explain: "Relevance and authority beat quantity.",
    },
    {
      q: "What does a rel=\"sponsored\" attribute on a link signal?",
      options: [
        "The link is paid and should not pass full ranking value",
        "The link is broken",
        "The link is from Google",
        "The link is the most important on the page",
      ],
      answer: 0,
      explain: "Paid links should be marked sponsored or nofollow to follow Google's rules.",
    },
    {
      q: "What is digital PR?",
      options: [
        "Buying ads on news sites",
        "Pitching stories to journalists and bloggers to earn coverage and links",
        "Posting on your own social media",
        "Sending press releases to every email address you can find",
      ],
      answer: 1,
      explain: "Digital PR earns mentions and links through newsworthy stories and expert input.",
    },
    {
      q: "What is the risk of buying cheap bulk backlinks?",
      options: [
        "None, it is standard practice",
        "A manual action or the links being ignored, wasting money",
        "Your site will load slower",
        "Your ads will cost more",
      ],
      answer: 1,
      explain: "Link schemes break Google's spam policies.",
    },
  ],
};
