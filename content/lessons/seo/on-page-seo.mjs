export default {
  title: "On-page SEO: titles, headings, content and internal links",
  description:
    "Learn on-page SEO for beginners: how to write title tags and meta descriptions, structure headings, create helpful content that shows E-E-A-T, optimise images and use internal links.",
  minutes: 13,
  body: /* html */ `
<p class="lead">On-page SEO is everything you control on the page itself: the words, the structure, the title that shows in Google and the links to your other pages. It is the part of SEO you can start improving today, even on a brand-new site.</p>

<h2>Start with the content, not the tricks</h2>
<p>Google's ranking systems are built to reward <strong>helpful, people-first content</strong>: pages written to genuinely help a reader, not to stuff in keywords. Before touching any tag, ask:</p>
<ul>
  <li>Does this page fully answer what the searcher wanted (remember intent)?</li>
  <li>Is it better than what already ranks: clearer, more complete, more up to date, more original?</li>
  <li>Would someone trust it? Does it show who wrote it and why they know the topic?</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea: E-E-A-T</p>
  <p>Google's quality guidelines talk about <strong>Experience, Expertise, Authoritativeness and Trustworthiness</strong>. In plain words: show that a real person with real experience wrote this, back up claims, and be honest. Original photos, your own test results, author bios and clear contact details all help.</p>
</div>

<h2>The title tag</h2>
<p>The <strong>title tag</strong> is the clickable headline in Google results and the text in the browser tab. It is the single most important on-page element.</p>
<ul>
  <li>Put the main keyword near the start, naturally.</li>
  <li>Keep it around <strong>50 to 60 characters</strong> so it is not cut off (Google actually measures in pixels, about 600 px).</li>
  <li>Make it a reason to click: a benefit, a number, the year for time-sensitive topics.</li>
  <li>Every page needs a unique title.</li>
</ul>
<p>Weak: <em>"Home | Cykelverkstan"</em><br>Strong: <em>"Bike Service in Uppsala from 495 kr | Cykelverkstan"</em></p>

<h2>The meta description</h2>
<p>The <strong>meta description</strong> is the short text under the title in results. It does not directly affect rankings, but it affects whether people click. Aim for about <strong>140 to 160 characters</strong>, include the keyword (Google bolds matching words) and end with a reason to act. Google sometimes rewrites it, which is normal.</p>

<div data-widget="serp-preview"></div>

<h2>Headings and structure</h2>
<p>Headings help both readers and search engines understand the page.</p>
<ul>
  <li>Use one <strong>H1</strong> per page: the main headline, containing the main topic.</li>
  <li>Use <strong>H2</strong> headings for main sections and <strong>H3</strong> for sub-points, like a table of contents.</li>
  <li>Write short paragraphs, use lists and tables, and answer the main question early. Many readers skim, and so do AI systems that quote pages.</li>
</ul>

<h2>Using keywords naturally</h2>
<p>Use the main keyword in the title, the H1, the first paragraph and the URL. After that, write naturally and use related words. Search engines understand synonyms and topics, so a page about "bike service" should also mention brakes, gears, chains and prices because a complete answer would. Repeating the exact keyword again and again (<strong>keyword stuffing</strong>) makes the page worse and can hurt rankings.</p>

<h2>URLs</h2>
<p>Keep URLs short, readable and descriptive: <code>/bike-service/</code> beats <code>/page?id=4471&amp;cat=9</code>. Use hyphens between words and avoid changing URLs once a page ranks (if you must, set up a 301 redirect, covered in the next lesson).</p>

<h2>Images</h2>
<ul>
  <li>Compress images so they load fast (modern formats like WebP or AVIF help).</li>
  <li>Give files descriptive names: <code>gluten-free-birthday-cake.jpg</code>, not <code>IMG_2041.jpg</code>.</li>
  <li>Write <strong>alt text</strong>: a short description of the image. It helps blind users with screen readers and helps Google understand the image.</li>
</ul>

<h2>Internal links</h2>
<p><strong>Internal links</strong> are links from one page on your site to another. They help Google find pages, show which pages are most important, and keep readers moving. Tips:</p>
<ul>
  <li>Link from strong pages (like the homepage or popular posts) to the pages you want to rank.</li>
  <li>Use descriptive <strong>anchor text</strong> (the clickable words): "see our <em>bike service prices</em>" rather than "click here".</li>
  <li>Group content into <strong>topic clusters</strong>: one broad pillar page (for example "Bike maintenance guide") linking to detailed posts (puncture repair, chain cleaning, brake adjustment), which all link back.</li>
</ul>

<h2>Structured data</h2>
<p><strong>Structured data</strong> (also called schema markup) is extra code that labels information on the page: this is a recipe, this is a product with a price, this is a local business with opening hours. It can make your result richer, with stars, prices or event dates. You do not need to write it by hand: most website platforms and SEO plugins (like Yoast or Rank Math for WordPress) add it for you.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Look at the page ranking number one for your keyword. List what it covers. Then make sure your page covers all of that plus something extra only you can offer: your own photos, a price table, a checklist, a short video or a real customer example.</p>
</div>

<h2>On-page checklist</h2>
<ol>
  <li>Matches search intent and fully answers the question</li>
  <li>Main keyword in title tag, H1, first paragraph and URL</li>
  <li>Title about 50 to 60 characters, meta description about 140 to 160</li>
  <li>Clear H2/H3 structure, short paragraphs</li>
  <li>Compressed images with alt text</li>
  <li>Three or more internal links to and from related pages</li>
  <li>Author, date and sources shown where it matters</li>
</ol>

<h2>Summary</h2>
<ul>
  <li>Helpful, trustworthy content comes first. Tags only help good content get noticed.</li>
  <li>The title tag drives rankings and clicks. The meta description drives clicks.</li>
  <li>Structure pages with one H1 and clear H2s, use keywords naturally and never stuff them.</li>
  <li>Internal links and topic clusters show Google what matters on your site.</li>
</ul>
`,
  quiz: [
    {
      q: "Which on-page element is usually the most important for both rankings and clicks?",
      options: ["The footer", "The title tag", "The font size", "The page's background colour"],
      answer: 1,
      explain: "The title tag is the headline in search results and a strong relevance signal.",
    },
    {
      q: "Roughly how long should a title tag be to avoid being cut off?",
      options: ["10 to 20 characters", "50 to 60 characters", "150 to 160 characters", "As long as possible"],
      answer: 1,
      explain: "Around 50 to 60 characters (about 600 pixels) usually shows in full.",
    },
    {
      q: "What does E-E-A-T stand for?",
      options: [
        "Easy, Effective, Accurate, Timely",
        "Experience, Expertise, Authoritativeness, Trustworthiness",
        "Engagement, Exposure, Audience, Traffic",
        "Email, Events, Ads, Tracking",
      ],
      answer: 1,
      explain: "It describes the qualities Google's quality guidelines look for in content.",
    },
    {
      q: "Which anchor text is best for an internal link?",
      options: ["click here", "read more", "bike service prices", "link"],
      answer: 2,
      explain: "Descriptive anchor text tells readers and Google what the linked page is about.",
    },
    {
      q: "What is alt text?",
      options: [
        "An alternative title for the page",
        "A short text description of an image",
        "A backup copy of the website",
        "A type of paid ad",
      ],
      answer: 1,
      explain: "Alt text describes images for screen readers and search engines.",
    },
  ],
};
