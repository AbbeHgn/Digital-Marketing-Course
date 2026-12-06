export default {
  title: "UTM tags and attribution: who gets credit for a sale",
  description:
    "How GA4 labels traffic with source, medium and channel groups, how to use UTM tags consistently, and attribution models explained: last click, data-driven and why channels disagree.",
  minutes: 12,
  body: /* html */ `
<p class="lead">A customer sees an Instagram ad on Monday, reads a blog post from Google on Wednesday, gets a newsletter on Friday and buys. Which channel gets the credit? This question, called <strong>attribution</strong>, causes more arguments in marketing teams than anything else. This lesson shows how GA4 labels traffic and how it shares credit.</p>

<h2>Source, medium and channel</h2>
<p>For every visit GA4 records where it came from:</p>
<ul>
  <li><strong>Source:</strong> the specific place, such as google, facebook.com, newsletter or chatgpt.com.</li>
  <li><strong>Medium:</strong> the type of traffic, such as organic, cpc (paid clicks), email, referral or social.</li>
  <li><strong>Campaign:</strong> the campaign name, if known.</li>
</ul>
<p>GA4 then groups source and medium into <strong>default channel groups</strong> like Organic Search, Paid Search, Organic Social, Paid Social, Email, Referral, Direct and Organic Video. These channel groups are what you see in most reports.</p>

<div class="table-wrap">
<table>
  <thead><tr><th>Source / medium</th><th>Default channel group</th></tr></thead>
  <tbody>
    <tr><td>google / organic</td><td>Organic Search</td></tr>
    <tr><td>google / cpc</td><td>Paid Search</td></tr>
    <tr><td>instagram / paid_social</td><td>Paid Social</td></tr>
    <tr><td>newsletter / email</td><td>Email</td></tr>
    <tr><td>(direct) / (none)</td><td>Direct</td></tr>
  </tbody>
</table>
</div>

<h2>UTM tags: label your own links</h2>
<p>GA4 detects Google Ads automatically (through auto-tagging) and search engines on its own. For everything else (emails, social posts, influencer links, QR codes, other ad platforms) you should add <strong>UTM parameters</strong>, as you learned in Module 1:</p>
<p><code>https://example.com/sale?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=spring_sale</code></p>

<div data-widget="utm-builder"></div>

<div class="callout key">
  <p class="callout-title">Key idea: write a UTM naming convention</p>
  <p>GA4 is case-sensitive: "Facebook", "facebook" and "fb" become three different sources. Agree on rules and keep a shared spreadsheet of every tagged link. Example rules: all lowercase, underscores instead of spaces, medium only from an approved list (email, paid_social, social, cpc, display, affiliate, qr), campaign as <em>yyyy_mm_name</em>.</p>
</div>
<p>Use mediums GA4 recognises so traffic lands in the right channel group. For example <em>email</em> goes to Email, <em>paid_social</em> or <em>cpc</em> with a social source goes to Paid Social. Never put UTMs on internal links within your own site: it starts a new session and wipes out the real source.</p>

<h2>What is "Direct" traffic?</h2>
<p><strong>Direct</strong> means GA4 does not know the source: someone typed the address, used a bookmark, or clicked a link in an app, PDF or private message that did not pass any information. Untagged email and social links often end up here. A large direct share usually means you need more UTMs.</p>

<h2>Attribution models</h2>
<p>An <strong>attribution model</strong> is a rule for sharing credit between the touchpoints before a conversion.</p>
<ul>
  <li><strong>Last click:</strong> 100% credit to the last channel before the conversion (ignoring direct visits). Simple, but it undervalues channels that start the journey, like social ads and YouTube.</li>
  <li><strong>First click:</strong> all credit to the first touch. Overvalues discovery channels.</li>
  <li><strong>Linear, time decay, position-based:</strong> rule-based ways of spreading credit. Google removed these from GA4 and Google Ads in 2023, but you will still see them in other tools and in interviews.</li>
  <li><strong>Data-driven attribution (DDA):</strong> the GA4 default. It uses machine learning to compare the paths of people who converted with those who did not and gives credit based on each touchpoint's actual effect.</li>
</ul>
<p>You can compare models in GA4 under <strong>Advertising → Attribution</strong>, and see typical journeys in the <strong>Conversion paths</strong> report.</p>

<h2>Why every platform claims the same sale</h2>
<p>Meta, Google Ads, TikTok and GA4 each count conversions with their own rules. Meta may count a sale if someone <em>saw</em> an ad and bought within a day (view-through), Google Ads counts clicks within its window, and GA4 shares credit across all channels it sees. Add them up and you often get more sales than the shop actually made.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Never add up conversions from different ad platforms to report total results. Use one neutral "source of truth" for totals (GA4 or the shop's own sales system), and use platform numbers to optimise inside each platform.</p>
</div>

<h2>Beyond click-based attribution</h2>
<p>Because of privacy limits and journeys that cross devices, many larger advertisers also use:</p>
<ul>
  <li><strong>Incrementality or lift tests:</strong> show ads to one group and hold back another, then compare. The honest way to see what ads really caused.</li>
  <li><strong>Marketing mix modelling (MMM):</strong> statistics on months or years of spend and sales to estimate each channel's effect. Free open-source tools like Google's Meridian and Meta's Robyn have made it more accessible.</li>
</ul>

<h2>Summary</h2>
<ul>
  <li>GA4 labels visits by source, medium and campaign, then groups them into channels.</li>
  <li>Tag every non-Google link with consistent, lowercase UTMs. Never on internal links.</li>
  <li>Data-driven attribution is the GA4 default. Last click undervalues early channels.</li>
  <li>Platforms over-claim. Use one source of truth for totals and lift tests for the real effect.</li>
</ul>
`,
  quiz: [
    {
      q: "What does the \"medium\" show in GA4?",
      options: ["The size of the screen", "The type of traffic, like organic, cpc or email", "The language of the visitor", "The number of pages viewed"],
      answer: 1,
      explain: "Medium is the type of traffic. Source is the specific place.",
    },
    {
      q: "Your team uses \"Facebook\", \"facebook\" and \"fb\" as utm_source. What happens in GA4?",
      options: [
        "GA4 merges them automatically",
        "They appear as three different sources",
        "GA4 deletes them",
        "Only the first one is counted",
      ],
      answer: 1,
      explain: "GA4 is case-sensitive, so use a naming convention.",
    },
    {
      q: "Which attribution model is the default in GA4?",
      options: ["First click", "Linear", "Data-driven", "Time decay"],
      answer: 2,
      explain: "GA4 uses data-driven attribution by default.",
    },
    {
      q: "Why should you never put UTM tags on links between pages of your own site?",
      options: [
        "They make pages load slower",
        "They start a new session and overwrite the visitor's real source",
        "Google bans them",
        "They are too long",
      ],
      answer: 1,
      explain: "Internal UTMs break attribution by replacing the original source.",
    },
    {
      q: "Meta reports 120 sales, Google Ads reports 90, but the shop made 150 sales in total. What is the right conclusion?",
      options: [
        "Ads brought 210 sales",
        "Platforms count with their own rules and over-claim, so use one source of truth for totals",
        "The shop's system is wrong",
        "Turn off all ads",
      ],
      answer: 1,
      explain: "Each platform claims credit independently, so their totals overlap.",
    },
  ],
};
