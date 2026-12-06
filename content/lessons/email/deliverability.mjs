export default {
  title: "Deliverability: staying out of the spam folder",
  description:
    "Email deliverability explained for beginners: SPF, DKIM and DMARC, Gmail, Yahoo and Microsoft bulk sender rules, spam complaint limits, one-click unsubscribe, list hygiene and how to warm up a new domain.",
  minutes: 12,
  body: /* html */ `
<p class="lead">The best email in the world is worthless if it lands in the spam folder. <strong>Deliverability</strong> is the ability to reach the inbox. In 2024 and 2025 Gmail, Yahoo and Microsoft made their rules much stricter, so every marketer now needs to understand the basics.</p>

<h2>How inbox providers decide</h2>
<p>Gmail, Outlook, Yahoo and Apple Mail decide where your email goes based on:</p>
<ul>
  <li><strong>Authentication:</strong> can they verify the email really comes from you?</li>
  <li><strong>Sender reputation:</strong> the history of your sending domain and IP address.</li>
  <li><strong>Engagement:</strong> do recipients open, click, reply, move it out of spam, or delete it and mark it as spam?</li>
  <li><strong>Content and list quality:</strong> spammy patterns, broken links, sending to invalid addresses.</li>
</ul>

<h2>Authentication: SPF, DKIM and DMARC</h2>
<p>These are records added to your domain's DNS settings (your email tool shows you exactly what to add, and your web host or IT person can help):</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Record</th><th>What it does, simply</th></tr></thead>
  <tbody>
    <tr><td><strong>SPF</strong></td><td>Lists which servers are allowed to send email for your domain</td></tr>
    <tr><td><strong>DKIM</strong></td><td>Adds a digital signature proving the email was not changed and comes from your domain</td></tr>
    <tr><td><strong>DMARC</strong></td><td>Tells inbox providers what to do if SPF or DKIM fail (nothing, spam folder or reject) and sends you reports</td></tr>
  </tbody>
</table>
</div>
<p>Send from your <strong>own domain</strong> (news@yourbrand.se), not a free address like a Gmail account, and make sure the "From" domain matches the authenticated domain.</p>

<h2>The bulk sender rules</h2>
<p>Since 2024 Gmail and Yahoo, and since May 2025 Microsoft (Outlook.com, Hotmail, Live), require senders of large volumes (roughly 5,000 or more emails a day to their users) to:</p>
<ul>
  <li>Authenticate with <strong>SPF and DKIM</strong> and publish a <strong>DMARC</strong> record.</li>
  <li>Offer <strong>one-click unsubscribe</strong> in marketing emails (a header that shows an unsubscribe button in the inbox) and process unsubscribes within two days.</li>
  <li>Keep the <strong>spam complaint rate</strong> low: Google asks senders to stay below 0.1% and never reach 0.3%.</li>
</ul>
<p>Enforcement has become stricter over time, and non-compliant emails can now be rejected outright. Even small senders should follow these rules: they are simply best practice, and most email tools make them easy.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>A spam complaint rate of 0.3% means just <strong>3 complaints per 1,000 emails</strong>. The fastest way to keep complaints low is to send only to people who want your emails, make unsubscribing easy and send what you promised at signup.</p>
</div>

<h2>List hygiene</h2>
<ul>
  <li><strong>Remove hard bounces</strong> (addresses that do not exist) immediately. Email tools do this automatically.</li>
  <li><strong>Sunset inactive subscribers:</strong> run a re-engagement campaign for people who have not clicked in six months or so, then stop emailing those who do not respond.</li>
  <li><strong>Use double opt-in</strong> or validation to block typos and fake signups.</li>
  <li><strong>Never import bought or scraped lists</strong>: they contain spam traps (addresses used to catch spammers).</li>
</ul>

<h2>Warming up a new domain or tool</h2>
<p>A new sending domain has no reputation. If you suddenly send 50,000 emails, providers get suspicious. <strong>Warm up</strong> by starting with your most engaged subscribers and increasing volume gradually over a few weeks.</p>

<h2>Content tips</h2>
<ul>
  <li>Balance text and images; avoid emails that are a single big image.</li>
  <li>Avoid link shorteners and too many links; make sure all links work.</li>
  <li>Avoid spam-style subject lines (ALL CAPS, "FREE!!!", fake "RE:").</li>
  <li>Keep a consistent sender name and sending rhythm.</li>
</ul>

<h2>Monitoring</h2>
<p>Watch bounce rate, spam complaint rate and unsubscribe rate after every send. Free tools such as <strong>Google Postmaster Tools</strong> show your spam rate and reputation at Gmail, and Microsoft offers similar data through SNDS. A sudden drop in clicks across all segments can be a sign that emails are going to spam.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Knowing SPF, DKIM and DMARC puts you ahead of many marketers. If you can check a company's setup with a free online DMARC checker and explain what is missing, you have a useful, practical skill for interviews.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Inbox placement depends on authentication, reputation, engagement and content.</li>
  <li>Set up SPF, DKIM and DMARC and send from your own domain.</li>
  <li>Follow bulk sender rules: one-click unsubscribe and spam complaints well under 0.3% (aim for under 0.1%).</li>
  <li>Keep the list clean, warm up new domains and monitor with Google Postmaster Tools.</li>
</ul>
`,
  quiz: [
    {
      q: "What does DKIM do?",
      options: [
        "Designs the email",
        "Adds a digital signature proving the email comes from your domain and was not changed",
        "Counts opens",
        "Sends emails faster",
      ],
      answer: 1,
      explain: "DKIM is a signature that verifies the sender and the content.",
    },
    {
      q: "What spam complaint rate does Google ask bulk senders to stay below?",
      options: ["5%", "1%", "0.1%, and never reach 0.3%", "There is no limit"],
      answer: 2,
      explain: "That is just 1 to 3 complaints per 1,000 emails.",
    },
    {
      q: "What should you do with subscribers who have not clicked anything in a long time?",
      options: [
        "Email them more often",
        "Try a re-engagement campaign, then stop emailing those who do not respond",
        "Sell their addresses",
        "Ignore it",
      ],
      answer: 1,
      explain: "Inactive subscribers hurt engagement signals and reputation.",
    },
    {
      q: "Why warm up a new sending domain?",
      options: [
        "To make the emails warmer in tone",
        "Because sudden high volume from a domain with no reputation looks suspicious",
        "Because the law requires it",
        "To test the colours",
      ],
      answer: 1,
      explain: "Increase volume gradually, starting with engaged subscribers.",
    },
    {
      q: "Which free tool shows your spam rate and reputation at Gmail?",
      options: ["Google Postmaster Tools", "Google Trends", "Looker Studio", "Search Console"],
      answer: 0,
      explain: "Postmaster Tools shows Gmail-specific deliverability data.",
    },
  ],
};
