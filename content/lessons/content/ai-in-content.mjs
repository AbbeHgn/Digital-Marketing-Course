export default {
  title: "Using AI tools in content work without losing quality",
  description:
    "How marketers use AI tools like ChatGPT, Claude and Gemini for content in 2026: research, outlines, drafts, editing, images and video, with a quality workflow, prompting tips and the rules on disclosure and copyright.",
  minutes: 12,
  body: /* html */ `
<p class="lead">AI assistants like ChatGPT, Claude, Gemini and Copilot, plus AI features inside tools like Canva, Notion and HubSpot, are now part of everyday marketing work. Used well, they save hours. Used badly, they produce bland, inaccurate content that hurts the brand. This lesson shows you how to use AI as a skilled assistant, not a replacement for thinking.</p>

<h2>Where AI helps most</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Task</th><th>How AI helps</th><th>Human job</th></tr></thead>
  <tbody>
    <tr><td>Research and ideas</td><td>Brainstorm topics, angles, questions, headlines</td><td>Choose what fits the strategy and audience</td></tr>
    <tr><td>Outlines and briefs</td><td>Draft structures from your notes and keyword research</td><td>Add your unique angle and examples</td></tr>
    <tr><td>First drafts</td><td>Turn outlines and notes into rough text</td><td>Rewrite with real experience, voice and facts</td></tr>
    <tr><td>Editing</td><td>Shorten, simplify, fix grammar, adjust tone</td><td>Decide what stays; check meaning is not changed</td></tr>
    <tr><td>Repurposing</td><td>Turn a transcript into a blog post, posts, email</td><td>Adapt to each platform and check quality</td></tr>
    <tr><td>Images and video</td><td>Generate visuals, edit backgrounds, auto-captions, voice-overs</td><td>Check brand fit, rights and realism</td></tr>
    <tr><td>Analysis</td><td>Summarise survey answers, reviews, reports</td><td>Verify the conclusions against the data</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>AI is very good at producing <strong>average</strong> content quickly. Your value as a marketer is everything AI does not have: real experience, customer insight, original data, opinions, judgement and taste. Use AI to speed up the work, and put your effort into what makes the content worth reading.</p>
</div>

<h2>Prompting basics</h2>
<p>A good prompt is like a good brief. Include:</p>
<ul>
  <li><strong>Role and context:</strong> "You are helping a bike repair shop in Uppsala write for beginner commuters."</li>
  <li><strong>Task:</strong> "Write an outline for a guide on getting a bike ready for spring."</li>
  <li><strong>Inputs:</strong> paste your notes, the mechanic's tips, the keyword research, the brand's tone of voice guide.</li>
  <li><strong>Format and constraints:</strong> "H2 headings, max 1,200 words, plain English, no jargon, include a checklist."</li>
  <li><strong>Examples</strong> of what good looks like, if you have them.</li>
</ul>
<p>Then iterate: ask for alternatives, push back ("make it more specific", "cut 30%"), and ask the AI to critique its own draft against your brief.</p>

<h2>A quality workflow</h2>
<ol>
  <li><strong>Human strategy:</strong> topic, audience, angle and key points come from your strategy and research.</li>
  <li><strong>Gather unique input:</strong> interview an expert, use your own data, collect real examples.</li>
  <li><strong>AI-assisted drafting:</strong> outline and draft with AI, feeding in that unique input.</li>
  <li><strong>Human rewrite:</strong> add experience, stories and voice. Remove generic filler.</li>
  <li><strong>Fact-check everything:</strong> AI can "hallucinate", inventing facts, statistics, quotes and sources that sound real. Check every claim against a reliable source.</li>
  <li><strong>Edit and approve</strong> like any other content.</li>
</ol>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Never publish AI text unchecked. Invented statistics, wrong prices, outdated facts and made-up quotes can embarrass a brand or even create legal problems. Also, do not paste confidential company or customer data into AI tools unless your company has approved the tool for that use.</p>
</div>

<h2>AI content and Google</h2>
<p>Google says it rewards helpful content however it is produced, and it penalises low-value content made mainly to manipulate rankings, including <strong>scaled content abuse</strong> (mass-produced pages). In practice: AI-assisted content that is genuinely useful, accurate and original can rank; thousands of unedited AI pages will not.</p>

<h2>Disclosure, copyright and ethics</h2>
<ul>
  <li><strong>Transparency:</strong> the EU AI Act introduces transparency duties for certain AI-generated content, such as labelling deepfakes and AI-generated text published to inform the public on matters of public interest, with these obligations scheduled to apply from August 2026. Platforms like Meta, TikTok and YouTube also require labels on realistic AI-generated or altered media. When in doubt, disclose.</li>
  <li><strong>Copyright:</strong> rules on who owns AI-generated material differ between countries and are still developing. Avoid generating images "in the style of" living artists, and do not use real people's faces or voices without permission.</li>
  <li><strong>Brand voice:</strong> train AI on your tone guide and examples so content sounds like you, not like everyone else using the same tool.</li>
  <li><strong>Honesty:</strong> do not create fake reviews, fake testimonials or fake people. It is illegal in many countries.</li>
</ul>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Ask an AI assistant to write a 300-word blog intro about choosing running shoes. Then rewrite it yourself, adding one personal experience, one specific fact you have verified and a clearer call to action. Compare the two. Which would you rather read?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>AI speeds up ideas, outlines, drafts, editing, repurposing and visuals.</li>
  <li>Your value is experience, insight, original data, opinions and judgement.</li>
  <li>Prompt like a brief, iterate, and always rewrite and fact-check.</li>
  <li>Follow disclosure rules, respect copyright and privacy, and never fake reviews or people.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the main risk of publishing AI-generated text without checking?",
      options: [
        "It is always too short",
        "It may contain invented facts, statistics or quotes",
        "It cannot be indexed",
        "It uses too many images",
      ],
      answer: 1,
      explain: "AI can hallucinate. Fact-check every claim.",
    },
    {
      q: "What makes AI-assisted content valuable rather than average?",
      options: [
        "Publishing more pages",
        "Adding real experience, original data and a clear point of view",
        "Using longer prompts only",
        "Removing all headings",
      ],
      answer: 1,
      explain: "AI writes average content; human insight makes it worth reading.",
    },
    {
      q: "How does Google treat AI-assisted content?",
      options: [
        "It bans all AI content",
        "It rewards helpful content however it is made, but penalises mass-produced low-value pages",
        "It ranks AI content higher automatically",
        "It does not index text",
      ],
      answer: 1,
      explain: "Quality matters, not the tool. Scaled content abuse is penalised.",
    },
    {
      q: "Which is a good prompt ingredient?",
      options: ["Being as vague as possible", "Context, task, inputs, format and constraints", "Only one word", "Asking for 50 pages at once"],
      answer: 1,
      explain: "A prompt works best when written like a brief.",
    },
    {
      q: "Which use of AI is unethical and often illegal?",
      options: ["Summarising survey answers", "Generating fake customer reviews", "Fixing grammar", "Brainstorming headlines"],
      answer: 1,
      explain: "Fake reviews deceive consumers and break consumer protection laws.",
    },
  ],
};
