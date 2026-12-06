export default {
  title: "Keyword research and search intent",
  description:
    "Learn keyword research step by step: find what your customers search for, understand search intent, judge search volume and difficulty, and pick the right keywords with free tools.",
  minutes: 13,
  body: /* html */ `
<p class="lead">Keyword research is finding the exact words your future customers type into Google. Get this right and everything else in SEO (and in paid search) becomes easier. Get it wrong and you can write perfect pages that nobody ever looks for.</p>

<h2>What is a keyword?</h2>
<p>A <strong>keyword</strong> is a word or phrase people search for, like "running shoes" or "how to clean white sneakers". In SEO we usually talk about keywords as topics: one page can rank for hundreds of similar searches.</p>
<p>Keywords are often grouped by length:</p>
<ul>
  <li><strong>Head terms</strong>: short and broad, like "shoes". Huge volume, huge competition, unclear intent.</li>
  <li><strong>Long-tail keywords</strong>: longer and more specific, like "waterproof trail running shoes for women". Less volume each, but easier to rank for and much more likely to convert. Most searches are long-tail.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Beginners chase big keywords. Professionals start with long-tail keywords they can actually win, then move up. Ten pages that each bring 50 visits from specific searches beat one page stuck on page five for a famous keyword.</p>
</div>

<h2>Search intent: the most important concept in SEO</h2>
<p><strong>Search intent</strong> is the reason behind a search. Google ranks the pages that best match it. There are four main types:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Intent</th><th>The person wants to...</th><th>Example</th><th>Best page type</th></tr></thead>
  <tbody>
    <tr><td><strong>Informational</strong></td><td>Learn something</td><td>"how to start composting"</td><td>Guide, how-to, video</td></tr>
    <tr><td><strong>Navigational</strong></td><td>Go to a specific site</td><td>"ikea login"</td><td>The brand's own page</td></tr>
    <tr><td><strong>Commercial</strong></td><td>Compare before buying</td><td>"best compost bin 2026"</td><td>Comparison, review, list</td></tr>
    <tr><td><strong>Transactional</strong></td><td>Buy or act now</td><td>"buy compost bin 300 litre"</td><td>Product or category page</td></tr>
  </tbody>
</table>
</div>
<p>The easiest way to check intent: <strong>search the keyword yourself and look at what ranks.</strong> If the top ten are all buying guides, a product page will struggle. If they are all shops, a blog post will struggle. Google is showing you what it believes searchers want.</p>

<h2>The keyword research process, step by step</h2>
<h3>Step 1: Brainstorm seed topics</h3>
<p>Write down what the business sells and the problems it solves. For a bike repair shop: bike repair, bike service, puncture, brakes, e-bike service, bike storage for winter.</p>

<h3>Step 2: Expand with tools</h3>
<p>Put each seed into a few tools to find real searches:</p>
<ul>
  <li><strong>Google itself:</strong> autocomplete suggestions, "People also ask" and "Related searches" at the bottom of the page. Free and surprisingly powerful.</li>
  <li><strong>Google Search Console:</strong> if the site exists, it shows the searches you already appear for.</li>
  <li><strong>Google Ads Keyword Planner:</strong> free with a Google Ads account, gives volume ranges and estimated click costs.</li>
  <li><strong>Semrush, Ahrefs or similar:</strong> paid tools (with free plans or trials) that show volume, difficulty and what competitors rank for. Most agencies use one of them.</li>
  <li><strong>AnswerThePublic and forums like Reddit:</strong> show the questions real people ask in their own words.</li>
</ul>

<h3>Step 3: Judge each keyword</h3>
<p>For every keyword, look at four things:</p>
<ol>
  <li><strong>Search volume:</strong> roughly how many searches per month. Treat this as an estimate, not a fact. Tools often disagree.</li>
  <li><strong>Keyword difficulty:</strong> a score (usually 0 to 100) estimating how hard it is to reach the top ten, mostly based on the links of the pages already ranking.</li>
  <li><strong>Intent:</strong> does it match a page the business can offer?</li>
  <li><strong>Business value:</strong> would a visitor from this search ever become a customer? "bike repair near me" is worth more to a repair shop than "history of the bicycle".</li>
</ol>

<h3>Step 4: Group keywords into topics and pages</h3>
<p>Many keywords mean the same thing: "bike service price", "how much does a bike service cost", "bike tune up cost". These belong on <strong>one page</strong>. Writing a separate page for each causes your own pages to compete against each other (called <strong>keyword cannibalization</strong>).</p>

<h3>Step 5: Build a keyword map</h3>
<p>A <strong>keyword map</strong> is a simple spreadsheet that assigns one main keyword (plus close variants) to each page. It becomes your SEO to-do list.</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Page</th><th>Main keyword</th><th>Variants</th><th>Intent</th><th>Monthly volume (est.)</th></tr></thead>
  <tbody>
    <tr><td>/bike-service/</td><td>bike service uppsala</td><td>bike repair uppsala, cykelservice</td><td>Transactional</td><td>320</td></tr>
    <tr><td>/blog/fix-a-puncture/</td><td>how to fix a bike puncture</td><td>bike flat tyre repair</td><td>Informational</td><td>1,900</td></tr>
    <tr><td>/blog/best-winter-tyres/</td><td>best winter bike tyres</td><td>studded bike tyres review</td><td>Commercial</td><td>480</td></tr>
  </tbody>
</table>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Pick a hobby you know well. Type it into Google followed by each letter of the alphabet ("yoga a", "yoga b"...) and write down ten interesting suggestions. Then search three of them and note the intent you see in the top results. You just did keyword research.</p>
</div>

<h2>Keywords in the age of AI search</h2>
<p>People now type longer, more conversational questions, both into Google and into AI assistants. That is good news for beginners: long, specific questions are exactly where small sites can win. Answer real questions clearly and completely and you have a chance to be ranked and cited by AI answers. You will learn more in the AI search lesson.</p>

<h2>Summary</h2>
<ul>
  <li>Keywords are the words customers search for. Long-tail keywords are easier and convert better.</li>
  <li>Search intent (informational, navigational, commercial, transactional) decides what kind of page can rank.</li>
  <li>Use Google suggestions, Search Console, Keyword Planner and an SEO tool to find keywords.</li>
  <li>Judge volume, difficulty, intent and business value, then group keywords so each page has one clear topic.</li>
</ul>
`,
  quiz: [
    {
      q: "Which is a long-tail keyword?",
      options: ["shoes", "running", "waterproof trail running shoes for women", "nike"],
      answer: 2,
      explain: "Long-tail keywords are longer and more specific, with lower volume but clearer intent.",
    },
    {
      q: "Someone searches \"best robot vacuum 2026\". What is the main intent?",
      options: ["Navigational", "Informational", "Commercial", "Transactional"],
      answer: 2,
      explain: "They are comparing options before buying, which is commercial intent.",
    },
    {
      q: "What is the quickest way to check the intent behind a keyword?",
      options: [
        "Ask a friend",
        "Search it on Google and look at what kind of pages rank",
        "Check how many letters it has",
        "Look at its keyword difficulty score",
      ],
      answer: 1,
      explain: "The current top results show what Google believes searchers want.",
    },
    {
      q: "What is keyword cannibalization?",
      options: [
        "When a competitor copies your keywords",
        "When several of your own pages target the same keyword and compete with each other",
        "When a keyword has no search volume",
        "When Google removes a keyword",
      ],
      answer: 1,
      explain: "Group similar keywords on one page so your pages do not split the signals.",
    },
    {
      q: "Which tool is free and shows the searches your existing site already appears for?",
      options: ["Semrush", "Google Search Console", "Canva", "Meta Ads Manager"],
      answer: 1,
      explain: "Search Console's Performance report lists the queries that show your pages.",
    },
  ],
};
