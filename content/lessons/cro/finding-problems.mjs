export default {
  title: "Finding problems: funnels, heatmaps and session recordings",
  description:
    "CRO research methods for beginners: funnel analysis in GA4, heatmaps and session recordings with Microsoft Clarity, on-site surveys, user testing and turning findings into hypotheses.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Before you can fix a website, you need to know what is broken. CRO research combines numbers (what is happening and where) with observations and feedback (why it is happening). This lesson gives you a toolbox of research methods, most of them free.</p>

<h2>Quantitative vs qualitative research</h2>
<ul>
  <li><strong>Quantitative</strong> (numbers): analytics, funnels, form data. Tells you <em>where</em> and <em>how many</em>.</li>
  <li><strong>Qualitative</strong> (observations and words): recordings, surveys, interviews, user tests. Tells you <em>why</em>.</li>
</ul>
<p>You need both. Analytics might show that 70% of people leave on the shipping step. Recordings and surveys reveal that shipping costs are shown too late and are higher than expected.</p>

<h2>1. Funnel analysis</h2>
<p>Use a <strong>funnel exploration</strong> in GA4 (Module 4) to map the steps to conversion and see where people drop out:</p>
<div class="table-wrap">
<table>
  <thead><tr><th>Step</th><th>Users</th><th>Continue to next step</th></tr></thead>
  <tbody>
    <tr><td>Product page</td><td>10,000</td><td>12%</td></tr>
    <tr><td>Add to cart</td><td>1,200</td><td>55%</td></tr>
    <tr><td>Begin checkout</td><td>660</td><td>38%</td></tr>
    <tr><td>Purchase</td><td>250</td><td>–</td></tr>
  </tbody>
</table>
</div>
<p>Here the checkout step loses 62% of people. That is where to look first. Break the funnel down by device and traffic source to narrow it down further.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Fix leaks closest to the money first. A 10% improvement in a checkout step affects everyone who has already decided to buy. A 10% improvement on a blog post affects people who are far from buying.</p>
</div>

<h2>2. Heatmaps</h2>
<p>A <strong>heatmap</strong> shows, in colours, where people click, move and how far they scroll on a page. Common insights:</p>
<ul>
  <li>People click on things that are not links (an image they expect to zoom, a heading).</li>
  <li>Most people never scroll far enough to see the important information or the call to action.</li>
  <li>Nobody clicks the main button, but many click a menu item instead.</li>
</ul>

<h2>3. Session recordings</h2>
<p><strong>Session recordings</strong> are anonymised replays of real visits: you see the mouse or finger movements, scrolling and clicks. Watching 20 recordings of people who abandoned checkout teaches you more than hours of staring at reports. Look for:</p>
<ul>
  <li><strong>Rage clicks:</strong> clicking the same spot again and again (something seems broken or not clickable).</li>
  <li><strong>Dead clicks:</strong> clicks that do nothing.</li>
  <li><strong>U-turns</strong> and hesitation: going back and forth between pages, hovering over shipping info.</li>
  <li><strong>Error messages</strong> in forms.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p><strong>Microsoft Clarity</strong> is completely free with heatmaps, session recordings, rage-click and dead-click detection, and an AI summary of sessions. Hotjar and similar tools offer more survey and feedback features. Install one on any site you work on, respecting consent rules.</p>
</div>

<h2>4. On-site surveys and feedback</h2>
<p>Ask visitors directly with a short pop-up or exit survey. One open question is often enough:</p>
<ul>
  <li>"What is stopping you from booking today?"</li>
  <li>"Is there anything missing on this page?"</li>
  <li>For customers after purchase: "What almost stopped you from buying?" and "What convinced you?"</li>
</ul>
<p>Customer service emails, chat logs and reviews (yours and competitors') are also gold mines of real objections and the words customers use.</p>

<h2>5. User testing</h2>
<p>Give five people a task ("Find a gift under 300 kr and buy it") and watch them try, asking them to think aloud. Research by usability experts has shown that testing with about five users finds most of the major usability problems. Friends can help in a pinch, but people matching the target audience are better. Remote testing platforms make this easy.</p>

<h2>6. Technical and speed checks</h2>
<p>Test the site on different devices and browsers, check page speed (Module 2) and try every form. Broken things are the fastest wins in CRO.</p>

<h2>From findings to hypotheses</h2>
<p>Turn every finding into a clear <strong>hypothesis</strong>:</p>
<p><em>"Because recordings show mobile users hesitating on the shipping step, and surveys mention unexpected costs, we believe that showing shipping costs on the product page will increase checkout completion on mobile. We will measure checkout completion rate."</em></p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Recordings and heatmaps must respect privacy: tools should mask form fields and personal data, and in the EU they usually need consent. Configure masking before you start recording.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Combine numbers (where) and observations (why).</li>
  <li>Funnels show the biggest leaks; fix those closest to the money first.</li>
  <li>Heatmaps and recordings (free with Microsoft Clarity) show real behaviour.</li>
  <li>Surveys, reviews and five-person user tests reveal objections and usability problems.</li>
  <li>Turn findings into hypotheses: because we saw X, we believe Y will improve Z.</li>
</ul>
`,
  quiz: [
    {
      q: "Which type of research tells you WHY people leave?",
      options: ["Quantitative only", "Qualitative research like recordings, surveys and user tests", "Looking at ad spend", "Counting page views"],
      answer: 1,
      explain: "Numbers show where; qualitative research explains why.",
    },
    {
      q: "What is a rage click?",
      options: [
        "A very fast purchase",
        "Clicking the same spot repeatedly, often because something seems broken",
        "An angry review",
        "A click on an ad",
      ],
      answer: 1,
      explain: "Rage clicks signal frustration and possible bugs.",
    },
    {
      q: "Which free tool offers heatmaps and session recordings?",
      options: ["Microsoft Clarity", "Google Keyword Planner", "Canva", "Looker Studio"],
      answer: 0,
      explain: "Microsoft Clarity is free and widely used for CRO research.",
    },
    {
      q: "About how many users does a usability test need to find most major problems?",
      options: ["1", "About 5", "500", "10,000"],
      answer: 1,
      explain: "Around five users typically reveal most major usability issues.",
    },
    {
      q: "Where should you usually start fixing leaks?",
      options: ["The blog", "Steps closest to the purchase, like checkout", "The About page", "The footer"],
      answer: 1,
      explain: "Improvements near the money affect people who have already decided to buy.",
    },
  ],
};
