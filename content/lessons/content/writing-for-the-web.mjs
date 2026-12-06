export default {
  title: "Writing for the web: headlines, structure and readability",
  description:
    "Learn to write web content people actually read: headline formulas, the inverted pyramid, scannable structure, plain language, tone of voice and an editing checklist for beginners.",
  minutes: 12,
  body: /* html */ `
<p class="lead">People do not read web pages the way they read books. They scan, jump, skim headings and leave the moment something feels slow or confusing. Writing for the web means writing for that behaviour, without losing substance. These skills apply to every format: articles, emails, ads, landing pages and video scripts.</p>

<h2>Headlines</h2>
<p>The headline decides whether anyone reads the rest. On Google, in a feed or in an inbox, it competes with dozens of others. A good headline is <strong>clear, specific and promises value</strong>.</p>
<h3>Headline formulas that work</h3>
<ul>
  <li><strong>How to [get result] [without pain]:</strong> "How to Fix a Flat Tyre Without Special Tools"</li>
  <li><strong>Number + benefit:</strong> "7 Easy Houseplants That Survive Dark Apartments"</li>
  <li><strong>Question:</strong> "Is an E-Bike Worth It for a 10 km Commute?"</li>
  <li><strong>Guide or definitive:</strong> "The Beginner's Guide to Google Analytics 4 (2026)"</li>
  <li><strong>Tested / data:</strong> "We Tested 12 Bike Locks. Only 3 Stopped a Thief."</li>
  <li><strong>Mistakes:</strong> "5 Budget Mistakes That Waste Your Ad Money"</li>
</ul>
<p>For SEO, include the main keyword naturally. For social, emotion and curiosity matter more. Never write clickbait that the content does not deliver: it destroys trust and engagement.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Write <strong>several headlines</strong> for every piece, many professionals write ten or more, and pick the best. The first idea is rarely the strongest.</p>
</div>

<h2>The inverted pyramid</h2>
<p>Journalists put the most important information first, then details, then background. Do the same: answer the main question in the first paragraph. Readers who need more keep reading; readers in a hurry still get the answer. AI systems that quote content also favour pages that answer clearly up front.</p>

<h2>Structure for scanners</h2>
<ul>
  <li><strong>Descriptive subheadings</strong> every few paragraphs. A reader should understand the article by reading only the headings.</li>
  <li><strong>Short paragraphs</strong>: one idea each, often two to four sentences.</li>
  <li><strong>Bullet and numbered lists</strong> for steps, options and features.</li>
  <li><strong>Bold</strong> the key phrases (not whole paragraphs).</li>
  <li><strong>Tables</strong> for comparisons; images, screenshots and examples to break up text.</li>
  <li><strong>A summary or key takeaways</strong> at the start or end of long pieces.</li>
</ul>

<h2>Plain language</h2>
<ul>
  <li><strong>Short words and sentences.</strong> "Use" instead of "utilise". Aim for an average of around 15 to 20 words per sentence.</li>
  <li><strong>Active voice:</strong> "We fixed the bike" instead of "The bike was fixed by us".</li>
  <li><strong>Explain jargon</strong> the first time, or avoid it. Write for a smart friend who is new to the topic.</li>
  <li><strong>Be concrete</strong>: examples, numbers and stories beat abstract claims.</li>
  <li><strong>Cut ruthlessly</strong>: remove filler words like "very", "really", "in order to", "it is important to note that".</li>
</ul>
<p>Free tools like Hemingway Editor and the readability checks in Grammarly or Yoast highlight long sentences and passive voice.</p>

<h2>Tone of voice</h2>
<p>A brand's <strong>tone of voice</strong> is its personality in words. Is it friendly or formal? Playful or serious? Expert or approachable? Write down three to four tone words with "this, not that" examples, for example "Friendly, not silly" or "Expert, not academic". Consistency makes a brand recognisable across channels and writers.</p>

<h2>Calls to action in content</h2>
<p>Every piece of content should have a next step that fits the reader's stage: read a related guide, download a checklist, subscribe to the newsletter, book a demo. A blog post with no call to action is a dead end.</p>

<h2>Editing checklist</h2>
<ol>
  <li>Does the headline promise a clear benefit, and does the content deliver it?</li>
  <li>Is the main answer in the first paragraph?</li>
  <li>Can I understand the piece by reading only the headings?</li>
  <li>Did I cut every unnecessary word?</li>
  <li>Are facts, numbers and dates correct and sourced?</li>
  <li>Is there a clear, relevant call to action?</li>
  <li>Did I read it aloud? Awkward sentences are easier to hear than to see.</li>
</ol>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Take a long paragraph from any company website. Rewrite it with half the words, in active voice, with a bullet list if it fits. Compare the two versions with a friend: which is easier to understand?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Write clear, specific headlines that promise value. Write many and pick the best.</li>
  <li>Put the answer first (inverted pyramid), then details.</li>
  <li>Structure for scanning: descriptive headings, short paragraphs, lists, bold key phrases.</li>
  <li>Use plain, active, concrete language and a consistent tone of voice.</li>
  <li>End with a relevant call to action and edit with a checklist.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the inverted pyramid?",
      options: [
        "A design style for logos",
        "Putting the most important information first, then details and background",
        "Writing the conclusion first and never giving the answer",
        "A type of chart",
      ],
      answer: 1,
      explain: "Answer the main question early, then add details.",
    },
    {
      q: "Which sentence uses active voice?",
      options: ["The report was written by Anna.", "Anna wrote the report.", "The report has been written.", "Writing of the report was done."],
      answer: 1,
      explain: "In active voice the subject does the action.",
    },
    {
      q: "Which headline is strongest for a how-to article?",
      options: ["Bikes", "Some Thoughts on Tyres", "How to Fix a Flat Tyre in 10 Minutes Without Special Tools", "Read This Now!!!"],
      answer: 2,
      explain: "It is specific, clear and promises a concrete benefit.",
    },
    {
      q: "Why use descriptive subheadings?",
      options: [
        "To make the page longer",
        "So scanners can understand and navigate the content quickly",
        "Because Google requires exactly ten",
        "To hide information",
      ],
      answer: 1,
      explain: "Most readers scan headings before deciding to read.",
    },
  ],
};
