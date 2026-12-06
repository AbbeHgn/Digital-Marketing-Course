export default {
  title: "SEO in the age of AI Overviews and AI search",
  description:
    "How Google AI Overviews, AI Mode and assistants like ChatGPT change SEO in 2026, what zero-click search means, and how to get your brand cited in AI answers (GEO and AEO explained).",
  minutes: 12,
  body: /* html */ `
<p class="lead">Search has changed more since 2024 than in the ten years before. Google now answers many questions with AI, and millions of people ask ChatGPT, Gemini, Perplexity or Copilot instead of searching. Does that mean SEO is dead? No. But the job has grown. This lesson explains what changed and what to do about it.</p>

<h2>What changed</h2>
<ul>
  <li><strong>AI Overviews:</strong> an AI-written summary at the top of many Google results, with links to the sources it used. They appear most on question and comparison searches.</li>
  <li><strong>AI Mode:</strong> a chat-style Google search where you can ask follow-up questions. It also links to sources, and Google has started showing ads inside it.</li>
  <li><strong>AI assistants:</strong> ChatGPT, Gemini, Claude, Perplexity and Copilot can search the web and cite pages in their answers. Some have started showing ads too.</li>
</ul>

<h2>Zero-click searches</h2>
<p>A <strong>zero-click search</strong> is one where the person gets their answer on the results page and never visits a website. AI Overviews have made these more common. Industry studies have found that the click-through rate to organic results is clearly lower when an AI Overview appears than when it does not. For example, Seer Interactive's 2026 data showed organic CTR of around 2.4% on searches with an AI Overview versus around 3.8% without.</p>
<p>The same studies found something important: <strong>brands cited inside the AI answer get noticeably more clicks than brands that are not cited.</strong> So the new goal is not only to rank but to be one of the sources the AI uses.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Simple facts ("how many grams in a cup") are now answered by AI, so pages built only for those searches lose traffic. Content with real experience, opinions, original data, tools, products and services still earns clicks, because an AI summary cannot replace it.</p>
</div>

<h2>New names for an old job: GEO and AEO</h2>
<p>You will hear new terms like <strong>GEO</strong> (generative engine optimization), <strong>AEO</strong> (answer engine optimization) and <strong>LLM SEO</strong>. They all mean roughly the same thing: making your content easy for AI systems to find, trust and cite. Google itself says the same basics apply: AI features use the same index and quality systems as normal search. Good SEO is the foundation of good GEO.</p>

<h2>How to get cited in AI answers</h2>
<ol>
  <li><strong>Rank well in normal search.</strong> AI Overviews and many assistants pull from pages that already rank or are indexed by Google and Bing.</li>
  <li><strong>Answer clearly and early.</strong> Put a direct, two or three sentence answer near the top of the section, then the detail. AI systems quote passages that stand on their own.</li>
  <li><strong>Structure the page.</strong> Descriptive headings phrased like questions, lists, tables and short paragraphs make passages easy to extract.</li>
  <li><strong>Be the original source.</strong> Publish your own data, tests, prices, examples and expert opinions. AI systems prefer sources that add something unique.</li>
  <li><strong>Build brand mentions.</strong> Assistants form a view of a brand from what many sites say about it: reviews, Reddit threads, news, comparison articles and Wikipedia-style sources.</li>
  <li><strong>Keep facts consistent and up to date.</strong> Prices, opening hours and product details should match everywhere.</li>
  <li><strong>Let the crawlers in.</strong> Check that robots.txt does not accidentally block the search crawlers (Googlebot, Bingbot) and the AI search crawlers you want to appear in.</li>
</ol>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Mass-producing pages with AI to "flood" search is a spam tactic Google calls <strong>scaled content abuse</strong>. Using AI to help write is fine; publishing thousands of thin, unedited pages is not, and sites doing it have lost most of their traffic.</p>
</div>

<h2>Measuring SEO when clicks fall</h2>
<p>If AI answers reduce clicks, you need broader success measures:</p>
<ul>
  <li><strong>Impressions</strong> in Search Console (AI Overview and AI Mode appearances are included in the overall Search Console numbers).</li>
  <li><strong>Conversions from organic traffic</strong>, not just sessions. Visitors from AI answers often arrive better informed and convert well.</li>
  <li><strong>Branded searches</strong>: are more people searching your brand name?</li>
  <li><strong>AI visibility</strong>: ask the assistants questions your customers would ask and note whether your brand appears. Tools from Semrush, Ahrefs and others now track this automatically.</li>
  <li><strong>Referral traffic from AI tools</strong> in GA4 (look for sources like chatgpt.com, perplexity.ai or gemini.google.com).</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Run a monthly "AI check": ask ChatGPT, Gemini and Perplexity five questions a customer might ask, like "best bike repair shop in Uppsala". Screenshot the answers and track whether your brand and competitors appear. It is a simple report clients love.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>AI Overviews, AI Mode and AI assistants answer many questions directly, which reduces some clicks.</li>
  <li>Being cited in AI answers matters: cited brands get more clicks than uncited ones.</li>
  <li>GEO/AEO builds on SEO: rank well, answer clearly, structure content, offer original value, earn mentions.</li>
  <li>Measure impressions, conversions, branded search and AI visibility, not only clicks.</li>
</ul>
`,
  quiz: [
    {
      q: "What is a zero-click search?",
      options: [
        "A search with no results",
        "A search where the person gets the answer on the results page and does not visit a site",
        "A search that costs nothing for advertisers",
        "A search done by a robot",
      ],
      answer: 1,
      explain: "AI Overviews and other features answer many questions directly.",
    },
    {
      q: "According to 2026 studies, which brands get more clicks on searches with an AI Overview?",
      options: [
        "Brands that are cited as sources in the AI answer",
        "Brands that block Google",
        "Brands with the longest pages",
        "Brands that publish the most AI-generated pages",
      ],
      answer: 0,
      explain: "Being cited in the AI answer brings noticeably more clicks than not being cited.",
    },
    {
      q: "What does GEO stand for?",
      options: [
        "Google Engine Order",
        "Generative engine optimization",
        "Geographic email outreach",
        "General editorial operations",
      ],
      answer: 1,
      explain: "GEO means optimising content so AI systems find, trust and cite it.",
    },
    {
      q: "Which type of content is least likely to keep earning clicks in AI search?",
      options: [
        "Original research with new data",
        "A free calculator tool",
        "A page that only states a simple fact anyone can repeat",
        "A detailed review based on real testing",
      ],
      answer: 2,
      explain: "Simple facts are answered directly by AI. Unique value still earns clicks.",
    },
    {
      q: "What does Google call publishing huge numbers of thin pages made mainly to manipulate rankings?",
      options: ["Topic clusters", "Scaled content abuse", "Digital PR", "Structured data"],
      answer: 1,
      explain: "Scaled content abuse breaks Google's spam policies, whether done by AI or by people.",
    },
  ],
};
