export default {
  title: "Visibility in AI Overviews, AI Mode and chat assistants",
  description:
    "How AI search works in 2026 and how to earn visibility in Google AI Overviews, AI Mode, ChatGPT search, Perplexity and Copilot: query fan-out, what Google says helps (and what does not), measuring AI traffic and the new Search Console controls.",
  minutes: 17,
  body: /* html */ `
<p class="lead">Search is changing faster than at any time since Google began. AI Overviews answer many questions directly on the results page, AI Mode lets people have a conversation with Google, and millions ask ChatGPT, Gemini, Perplexity or Copilot instead of searching. This lesson separates what is proven from the hype, so you can advise clients calmly.</p>

<h2>How AI search answers are built</h2>
<p>Most AI search features use <strong>retrieval-augmented generation</strong>: the system searches an index for relevant pages, reads them, and writes an answer with links to its sources. Google describes a technique called <strong>query fan-out</strong>: the model breaks a question into many related searches at once. "How do I get rid of weeds in my lawn?" might fan out into searches about herbicides, chemical-free methods and prevention, and the answer is assembled from the best results for each.</p>
<p>Two consequences:</p>
<ul>
  <li><strong>You must be in the index and rank well for the sub-questions.</strong> Google says its AI features are built on its core ranking and quality systems, so classic SEO is the foundation.</li>
  <li><strong>Being cited matters more than position one.</strong> A page can be the source the AI quotes even if it is not the top blue link.</li>
</ul>

<h2>What it does to clicks</h2>
<p>The evidence is clear that AI answers reduce clicks on many queries, especially simple informational ones. Studies by Ahrefs, Seer Interactive and others have found large drops in organic click-through rate when an AI Overview appears. Seer's 2026 update (53 brands, billions of impressions) also found that being <strong>cited</strong> in the AI Overview earned roughly twice the organic clicks per impression of not being cited, though still fewer than when no AI Overview appeared.</p>
<p>What that means for strategy:</p>
<ul>
  <li>Simple "what is" content is losing traffic value. Content with original data, experience, tools, opinions and depth is more resilient.</li>
  <li>Measure success by more than clicks: citations, brand searches, assisted conversions and leads.</li>
  <li>Commercial and transactional searches still drive many clicks. Product, category and local pages matter as much as ever.</li>
</ul>

<h2>What Google says helps, and what does not</h2>
<p>Google published a guide to optimising for its generative AI features (last updated December 2026). Its message: optimising for AI features <em>is</em> SEO, and "AEO" or "GEO" are names for the same work.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Helps</th><th>Google says does not help</th></tr></thead>
  <tbody>
    <tr><td>Original, non-commodity content with first-hand experience and unique viewpoints</td><td><code>llms.txt</code> files or special "AI markup" (Google Search does not use them)</td></tr>
    <tr><td>Accurate, up-to-date facts</td><td>Splitting content into tiny "chunks" for AI</td></tr>
    <tr><td>Clear structure with descriptive headings</td><td>Writing in special phrasing for AI or stuffing long-tail keywords</td></tr>
    <tr><td>Helpful images and video</td><td>Creating many pages for every fan-out variation (risks the scaled content abuse policy)</td></tr>
    <tr><td>Indexable, crawlable pages eligible for snippets</td><td>Chasing inauthentic mentions across the web</td></tr>
    <tr><td>Merchant Center feeds and Google Business Profiles for products and local businesses</td><td>Expecting structured data to be required for AI (it still helps rich results)</td></tr>
  </tbody>
</table>
</div>
<p>Other AI systems (ChatGPT, Perplexity, Claude, Copilot) use their own crawlers and search partners, often including Bing's index. Being crawlable by them (check your robots.txt and firewall do not block their search crawlers), indexed in Bing (use Bing Webmaster Tools) and mentioned on trusted sites helps across all of them.</p>

<h2>Practical playbook</h2>
<ol>
  <li><strong>Get the technical basics right:</strong> indexable pages, content in HTML (not only JavaScript), fast pages, clean structured data.</li>
  <li><strong>Answer clearly, then go deeper:</strong> a direct answer near the top of a section, followed by detail, examples and evidence. Good for people and machines.</li>
  <li><strong>Add what AI cannot generate:</strong> original research, test results, photos, customer data, expert quotes, prices and real experience.</li>
  <li><strong>Cover the topic, not just the keyword:</strong> think about the follow-up questions a fan-out would ask, and answer them on the page or on well-linked related pages.</li>
  <li><strong>Build your brand as an entity</strong> (previous lessons): consistent facts, reviews, press and expert mentions.</li>
  <li><strong>Keep commercial data fresh:</strong> Merchant Center feeds, Google Business Profile, opening hours, prices.</li>
</ol>

<h2>Measuring AI visibility</h2>
<ul>
  <li><strong>Search Console:</strong> since mid-2026, Google has rolled out reporting on how your pages appear in generative AI features, plus insights on query groups and impression share in AI responses. Clicks from AI Overviews and AI Mode are included in Search Console data.</li>
  <li><strong>GA4:</strong> visits from chat assistants show up as referrals from domains such as chatgpt.com, perplexity.ai, gemini.google.com and copilot.microsoft.com. Create a custom channel group "AI assistants" to track them.</li>
  <li><strong>Prompt tracking tools:</strong> many SEO platforms now sample answers from AI assistants for a list of prompts and report how often your brand is mentioned or cited. Useful as a trend, but answers vary by user and change often, so do not over-trust exact numbers.</li>
  <li><strong>Brand search volume</strong> and direct traffic: people often see a brand in an AI answer and search for it later.</li>
</ul>

<h2>Controls for site owners</h2>
<ul>
  <li><strong>Search Console AI toggle:</strong> since June 2026 Google has offered a setting to opt a site out of appearing in, and grounding, generative AI search features like AI Overviews and AI Mode. Opted-out sites get no traffic from those features. Google says it is not used as a ranking signal for regular results. For most businesses, staying in is the better choice.</li>
  <li><strong>nosnippet and max-snippet</strong> robots rules limit how much text Google can show, including in AI features.</li>
  <li><strong>Google-Extended</strong> (a robots.txt token) controls use of your content for training and grounding Google's Gemini models outside Search. It does not affect your rankings in Search.</li>
  <li>Other AI companies document their own crawler names (for example separate crawlers for search and for model training). Many sites allow the search crawlers and decide separately about training crawlers.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>There is no secret trick for AI search. The brands that win are those with genuinely useful, original content, strong technical foundations and a clear, trusted reputation across the web. Be wary of anyone selling guaranteed AI rankings.</p>
</div>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A personal finance blog lost 40% of organic clicks in a year, though rankings are mostly stable. Most of its traffic came from "what is" articles like "What is an index fund?". The owner wants to add llms.txt and FAQ markup to "get into the AI answers". What do you advise?</p>
  <details><summary>Show an expert answer</summary>
  <p>Stable rankings with falling clicks is the typical AI Overview effect on simple definitional queries. llms.txt and FAQ markup will not help in Google (Google does not use llms.txt, and FAQ rich results are limited to government and health sites). Instead: check Search Console's AI reporting to see where the site is cited; refresh key articles with original value (calculators, real portfolio examples, fee comparisons with current Swedish data, expert commentary); build depth on follow-up questions; strengthen author credentials; and grow owned channels like an email newsletter so the audience is not fully dependent on search. Track brand searches and newsletter signups, not only clicks.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>AI search retrieves pages and writes answers with citations, often using query fan-out.</li>
  <li>AI answers reduce clicks on many informational queries, but being cited earns more clicks than not being cited.</li>
  <li>Google says optimising for AI features is SEO: original, accurate, well-structured, crawlable content. llms.txt and special markup do not help in Google.</li>
  <li>Measure with Search Console's AI reporting, AI referrals in GA4, prompt tracking trends and brand search.</li>
  <li>Know the controls: Search Console's AI toggle, snippet rules and Google-Extended.</li>
</ul>
`,
  quiz: [
    {
      q: "What is 'query fan-out'?",
      options: [
        "Showing ads to more people",
        "The AI splitting a question into many related searches and combining the results into one answer",
        "A type of backlink",
        "A Search Console report",
      ],
      answer: 1,
      explain: "Fan-out lets AI features pull in results for several sub-questions at once.",
    },
    {
      q: "According to Google, does adding an llms.txt file help visibility in Google's AI features?",
      options: ["Yes, it is required", "No, Google Search does not use it", "Only for AI Mode", "Only for shops"],
      answer: 1,
      explain: "Google says Search does not use llms.txt or special AI markup.",
    },
    {
      q: "What did Seer Interactive's 2026 study find about being cited in an AI Overview?",
      options: [
        "Citation has no effect",
        "Cited brands earned roughly twice the organic clicks per impression of non-cited brands, though less than with no AI Overview",
        "Cited brands get more clicks than with no AI Overview",
        "Citations reduce paid clicks to zero",
      ],
      answer: 1,
      explain: "Being cited helps a lot compared with not being cited, but AI Overviews still reduce clicks overall.",
    },
    {
      q: "How can you track visits from ChatGPT and Perplexity in GA4?",
      options: [
        "You cannot",
        "Look at referral traffic from their domains and group them in a custom channel group",
        "Only through Google Ads",
        "Through the Change of address tool",
      ],
      answer: 1,
      explain: "Chat assistants send referral traffic from their own domains.",
    },
    {
      q: "What does the Google-Extended robots.txt token control?",
      options: [
        "Whether your site ranks in Google Search",
        "Use of your content for Gemini model training and grounding outside Search, without affecting Search rankings",
        "Crawl speed",
        "Ad personalisation",
      ],
      answer: 1,
      explain: "Google-Extended is separate from Search indexing and ranking.",
    },
    {
      q: "Which type of content is most resilient to AI answers?",
      options: [
        "Short definitions of common terms",
        "Original data, tools, first-hand experience and expert depth",
        "Pages stuffed with long-tail keywords",
        "Thousands of auto-generated variations",
      ],
      answer: 1,
      explain: "AI can summarise commodity content easily. Original value is harder to replace and more likely to be cited.",
    },
  ],
};
