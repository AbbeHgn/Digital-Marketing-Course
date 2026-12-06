export default {
  title: "Content calendars and repurposing one idea into ten",
  description:
    "How to plan content with an editorial calendar, set a realistic publishing rhythm, run a simple content workflow and repurpose one piece of content into many formats across channels.",
  minutes: 11,
  body: /* html */ `
<p class="lead">The difference between brands that succeed with content and those that give up after three months is usually not talent. It is planning and consistency. This lesson shows you how to plan content with a calendar and how to get ten pieces out of one good idea.</p>

<h2>The content calendar</h2>
<p>A <strong>content calendar</strong> (or editorial calendar) is a shared plan of what will be published, when, where and by whom. It can be a simple spreadsheet, a Notion or Trello board, or a tool like Asana, Airtable or the planners in Buffer, Later or Hootsuite.</p>
<p>Typical columns:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Date</th><th>Title / topic</th><th>Pillar</th><th>Format</th><th>Channel</th><th>Funnel stage</th><th>Owner</th><th>Status</th><th>CTA</th></tr></thead>
  <tbody>
    <tr><td>3 Mar</td><td>How to fix a flat tyre</td><td>Maintenance</td><td>Video + guide</td><td>YouTube, blog</td><td>TOFU</td><td>Sara</td><td>Editing</td><td>Download checklist</td></tr>
    <tr><td>10 Mar</td><td>E-bike vs regular bike costs</td><td>Choosing a bike</td><td>Article</td><td>Blog, newsletter</td><td>MOFU</td><td>Ali</td><td>Draft</td><td>Book a test ride</td></tr>
  </tbody>
</table>
</div>

<h2>Planning the calendar</h2>
<ol>
  <li><strong>Mark key dates first:</strong> holidays, seasons, product launches, sales (Black Friday), industry events and relevant awareness days. A bike shop plans for spring tune-ups and winter tyres.</li>
  <li><strong>Balance pillars and funnel stages</strong> so you do not post only top-of-funnel tips or only sales posts.</li>
  <li><strong>Mix planned and reactive content:</strong> plan most of it, leave room for trends and news.</li>
  <li><strong>Plan in batches</strong>: one planning session per month, one production day per week or fortnight.</li>
</ol>

<h2>How often to publish?</h2>
<p>As often as you can do <strong>well</strong> and <strong>keep doing</strong>. One great article per week beats five weak ones, and a consistent weekly newsletter beats a daily one that stops after a month. Social platforms reward regular posting, but quality and relevance matter more than volume.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Consistency builds audiences, and audiences take time. Most content strategies need six to twelve months before the results are clear. Plan a pace you can sustain for a year.</p>
</div>

<h2>A simple content workflow</h2>
<p><strong>Idea → Brief → Draft → Edit → Design/visuals → Approve → Publish → Distribute → Measure → Update</strong></p>
<p>A short <strong>content brief</strong> before writing saves hours: the topic, target keyword, audience, search intent, key points to cover, examples, internal links, CTA and deadline. Briefs are also how you work with freelancers and AI tools.</p>

<h2>Repurposing: one idea, many pieces</h2>
<p><strong>Repurposing</strong> means turning one piece of content into many formats for different channels. It multiplies your output without multiplying your research. Example: one 15-minute YouTube video on "Getting your bike ready for spring" becomes:</p>
<ol>
  <li>A blog post with the video embedded (SEO).</li>
  <li>Three to five short vertical clips for TikTok, Reels and Shorts.</li>
  <li>An Instagram or LinkedIn carousel: "The 7-step spring bike check".</li>
  <li>A printable checklist PDF as a lead magnet.</li>
  <li>The main topic of the next newsletter.</li>
  <li>A quote graphic with the mechanic's best tip.</li>
  <li>A Google Business Profile post.</li>
  <li>An FAQ section on the service page.</li>
  <li>An audio version or podcast segment.</li>
  <li>Answers to questions on Reddit or forums (where allowed and genuinely helpful).</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Repurpose <strong>proven</strong> content. Check analytics for your best-performing piece of the last year and turn it into new formats. A hit in one format often succeeds in others.</p>
</div>

<h2>Updating old content</h2>
<p>Updating and improving existing articles is often faster than writing new ones and can bring big SEO gains. Every quarter, review your top 20 pages: refresh facts and years, improve the answer, add new examples, fix broken links and strengthen internal links.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Repurposing does not mean copy-pasting the same text everywhere. Adapt each piece to the platform: vertical and fast for TikTok, professional insight for LinkedIn, scannable for the blog, personal for the newsletter.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>A content calendar plans what, when, where and who, starting with key dates.</li>
  <li>Publish at a pace you can sustain for at least a year.</li>
  <li>Use a workflow and briefs to make production smooth.</li>
  <li>Repurpose one strong idea into many platform-specific pieces, and update old winners.</li>
</ul>
`,
  quiz: [
    {
      q: "What should you add to a content calendar first?",
      options: ["Random ideas", "Key dates like seasons, launches and holidays", "Competitors' posts", "Only sales posts"],
      answer: 1,
      explain: "Key dates shape the rest of the plan.",
    },
    {
      q: "What is repurposing?",
      options: [
        "Deleting old content",
        "Turning one piece of content into many formats for different channels",
        "Copying competitors' posts",
        "Buying content",
      ],
      answer: 1,
      explain: "One strong idea can become videos, posts, carousels, emails and more.",
    },
    {
      q: "Which publishing pace is best?",
      options: [
        "As often as possible, even if quality drops",
        "The pace you can do well and sustain for a long time",
        "Once a year",
        "Only when competitors post",
      ],
      answer: 1,
      explain: "Consistency and quality beat bursts of volume.",
    },
    {
      q: "What is a content brief?",
      options: [
        "A short summary of the topic, audience, keyword, key points and CTA before writing",
        "A very short blog post",
        "A legal contract",
        "A social media bio",
      ],
      answer: 0,
      explain: "Briefs make writing faster and align writers, freelancers and AI tools.",
    },
  ],
};
