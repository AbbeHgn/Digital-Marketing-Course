export default {
  title: "Writing subject lines and emails that get clicks",
  description:
    "How to write marketing emails people open and click: subject lines, preview text, sender name, email structure, copy, design for mobile, calls to action and A/B testing emails.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Your email competes with dozens of others in the inbox. Three things decide whether it gets opened: the <strong>sender name</strong>, the <strong>subject line</strong> and the <strong>preview text</strong>. Then the content decides whether people click. This lesson covers both.</p>

<h2>The inbox view</h2>
<p>In most inboxes people see:</p>
<ol>
  <li><strong>Sender name:</strong> who it is from. Use a recognisable name: the brand, or a person at the brand ("Sara at Cykelverkstan"). Keep it consistent.</li>
  <li><strong>Subject line:</strong> the headline.</li>
  <li><strong>Preview text</strong> (preheader): the grey line after the subject. If you do not set it, the email tool shows the first text in the email, often "View in browser". Always write it.</li>
</ol>

<h2>Subject lines that work</h2>
<ul>
  <li><strong>Be clear about the value:</strong> "Your spring bike checklist (5 minutes)".</li>
  <li><strong>Be specific:</strong> "3 routes under 20 km for this weekend" beats "Weekend inspiration".</li>
  <li><strong>Create curiosity, honestly:</strong> "The mistake 80% of new cyclists make".</li>
  <li><strong>Personalise when it adds meaning:</strong> "Anna, your bike is due for a service". A first name alone has a small effect; relevant personalisation has a big one.</li>
  <li><strong>Use urgency only when real:</strong> "Last day: 20% off winter tyres".</li>
  <li><strong>Keep it short:</strong> many phones show about 30 to 40 characters. Put the important words first.</li>
  <li><strong>Use emojis carefully</strong>: one can stand out; several look spammy.</li>
</ul>
<p>Avoid spam-style tricks: ALL CAPS, many exclamation marks, "RE:" or "FWD:" when it is not a reply, and misleading promises.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The subject line's only job is to get the right people to open. The email's job is to get them to click. The landing page's job is to convert. Do not try to make one part do everything.</p>
</div>

<h2>Email structure</h2>
<p>Most effective marketing emails follow a simple shape:</p>
<ol>
  <li><strong>Hook:</strong> a headline or first line that continues the subject line's promise.</li>
  <li><strong>Value:</strong> the content, offer or story, kept short.</li>
  <li><strong>One main call to action</strong>, as a clear button, visible without much scrolling.</li>
  <li><strong>Supporting links</strong> if needed (secondary products, more articles).</li>
  <li><strong>Footer:</strong> company details, why they get this email, unsubscribe link, preference centre.</li>
</ol>

<h2>Writing the copy</h2>
<ul>
  <li><strong>Write like a person</strong> writing to one friend. Plain-text-style emails from a real person often get more replies and clicks than heavy designs, especially in B2B and newsletters.</li>
  <li><strong>Lead with the reader's benefit</strong>, not "We are excited to announce".</li>
  <li><strong>Keep it scannable:</strong> short paragraphs, bold key points, bullet lists.</li>
  <li><strong>One email, one goal.</strong> Ten equally important links means none gets clicked.</li>
  <li><strong>Use the PAS or AIDA formulas</strong> from the CRO module for promotional emails.</li>
</ul>

<h2>Design for mobile</h2>
<p>Most marketing emails are opened on phones. So:</p>
<ul>
  <li>Use a single-column layout and a readable font size (at least 14 to 16 px).</li>
  <li>Make buttons big enough to tap, with plenty of space around them.</li>
  <li>Do not put important text only inside images: many email apps block images by default, and screen readers cannot read them. Use alt text.</li>
  <li>Check dark mode: logos and colours can look different.</li>
  <li>Always send a test to yourself and check on a phone, in Gmail and in Outlook before sending.</li>
</ul>

<h2>A/B testing emails</h2>
<p>Most email tools can split-test subject lines, sender names, content and send times automatically: send two versions to a small part of the list, then send the winner to the rest. Because open rates are inflated (Apple Mail Privacy Protection), choose the winner by <strong>clicks or revenue</strong> where possible.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Write ten subject lines and preview texts for an email announcing a bakery's new sourdough subscription. Then pick the three best and explain why. Use different angles: benefit, curiosity, offer, story, personalisation.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Ask a question at the end of newsletters ("Hit reply and tell me your favourite route") and reply to the answers. Replies build relationships and also signal to inbox providers that people want your emails, which helps deliverability.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Sender name, subject line and preview text decide the open. Always write the preview text.</li>
  <li>Clear, specific, honest subject lines beat clever or spammy ones.</li>
  <li>Structure: hook, value, one main CTA, footer. Write like a person.</li>
  <li>Design for mobile and images off, test before sending and A/B test by clicks or revenue.</li>
</ul>
`,
  quiz: [
    {
      q: "What is preview text (preheader)?",
      options: [
        "The email's footer",
        "The short line shown after the subject line in the inbox",
        "The sender's address",
        "The unsubscribe link",
      ],
      answer: 1,
      explain: "If you do not set it, the inbox shows whatever text comes first.",
    },
    {
      q: "Which subject line is strongest?",
      options: ["Newsletter #47", "AMAZING NEWS!!!", "3 routes under 20 km for this weekend", "RE: your order"],
      answer: 2,
      explain: "It is specific, clear and promises value without tricks.",
    },
    {
      q: "Why should important text not be only inside images?",
      options: [
        "Images are too colourful",
        "Many email apps block images by default and screen readers cannot read them",
        "Images are illegal in emails",
        "Images make emails cheaper",
      ],
      answer: 1,
      explain: "Use real text plus alt text for images.",
    },
    {
      q: "How should you pick the winner of an email A/B test?",
      options: ["By opens only", "By clicks or revenue where possible", "By which looks nicer", "By the longest subject line"],
      answer: 1,
      explain: "Opens are inflated by privacy features, so clicks and revenue are more reliable.",
    },
  ],
};
