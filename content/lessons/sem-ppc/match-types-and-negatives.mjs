export default {
  title: "Keyword match types and negative keywords",
  description:
    "Broad, phrase and exact match explained with examples, how to use the search terms report and negative keywords to stop wasting money in Google Ads.",
  minutes: 11,
  body: /* html */ `
<p class="lead">A keyword in Google Ads is not the exact search people type. It is an instruction: "show my ad for searches like this". How wide "like this" goes depends on the <strong>match type</strong>. Getting match types and negative keywords right is one of the fastest ways to stop wasting budget.</p>

<h2>The three match types</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Match type</th><th>How you write it</th><th>Shows for</th><th>Example searches for <em>bike repair</em></th></tr></thead>
  <tbody>
    <tr><td><strong>Broad match</strong></td><td>bike repair</td><td>Searches related to the meaning of the keyword, including ones without the words</td><td>bike repair, fix my bicycle, bike shop near me, cycle mechanic, maybe even "bike tools"</td></tr>
    <tr><td><strong>Phrase match</strong></td><td>"bike repair"</td><td>Searches that include the meaning of the keyword, with words around it</td><td>bike repair uppsala, cheap bike repair, bicycle repair near me</td></tr>
    <tr><td><strong>Exact match</strong></td><td>[bike repair]</td><td>Searches with the same meaning and intent</td><td>bike repair, bicycle repair, repair bike</td></tr>
  </tbody>
</table>
</div>

<p>Since around 2021 even exact match is not literally exact. It includes close variants: plurals, misspellings and searches that mean the same thing. Phrase and broad match are wider still.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Wider match types bring more traffic and more surprises. Narrower match types bring less traffic and more control. Broad match works best when combined with smart bidding and good conversion tracking, because the algorithm can learn which of the many searches actually convert.</p>
</div>

<h2>Broad match and AI Max in 2026</h2>
<p>Google is steering advertisers towards broad match and <strong>AI Max for Search</strong>, a set of features that uses AI to match ads to more searches (even beyond your keywords), adapt your headlines and choose the best landing page on your site. From late 2026 Google started switching eligible Search campaigns to AI Max automatically. These features can find valuable searches you would never have thought of, but they also need watching.</p>
<p>A sensible approach for beginners:</p>
<ul>
  <li>Start with <strong>phrase and exact match</strong> on your most important keywords while you collect conversion data.</li>
  <li>Once the campaign has steady conversions (dozens per month), test broad match or AI Max in an experiment and compare cost per conversion.</li>
  <li>Check the search terms every week, whatever match types you use.</li>
</ul>

<h2>The search terms report</h2>
<p>The <strong>search terms report</strong> (under Insights and reports, or Keywords → Search terms) shows the <strong>actual searches</strong> that triggered your ads, with clicks, cost and conversions for each. It is the most important report for a beginner. Read it weekly and ask of each search: "Would someone searching this ever buy from us?"</p>

<h2>Negative keywords</h2>
<p><strong>Negative keywords</strong> tell Google which searches you do not want to show for. Example for the bike repair shop:</p>
<ul>
  <li><strong>free, diy, how to, youtube</strong>: people who want to fix it themselves</li>
  <li><strong>jobs, salary, course</strong>: people looking for work as a mechanic</li>
  <li><strong>car, motorcycle</strong>: the wrong kind of vehicle</li>
  <li><strong>stockholm, gothenburg</strong>: cities you do not serve, if your location setting is wide</li>
</ul>
<p>Negative keywords also have match types. A negative broad match keyword blocks searches containing all its words in any order. Negative phrase and exact block more precisely. Unlike positive keywords, negatives do <strong>not</strong> include close variants, so add plurals and misspellings yourself.</p>
<p>You can add negatives to a single ad group, a campaign, or a shared <strong>negative keyword list</strong> used across many campaigns.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Imagine you sell premium office chairs online. Write ten negative keywords before launch. Think about: cheap seekers, DIY, jobs, used/second-hand, other furniture, competitors' brand names you do not want to bid on. Compare with a friend's list.</p>
</div>

<h2>Real example of wasted spend</h2>
<p>A wedding photographer bid on broad match "wedding photography". After a month the search terms report showed 40% of the budget went on searches like "wedding photography poses", "wedding photography jobs" and "wedding photography course". Adding negatives (poses, jobs, course, ideas, tips) cut wasted clicks, and cost per enquiry fell from 900 kr to 520 kr in the next month.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Do not overdo negatives. Blocking "price" might stop people searching "wedding photography price uppsala", who are close to buying. Before adding a negative, check it would not block searches that converted.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Broad match is widest, phrase is in the middle, exact is narrowest. All include close variants.</li>
  <li>Broad match and AI Max work best with smart bidding and solid conversion tracking.</li>
  <li>Read the search terms report every week.</li>
  <li>Use negative keywords to block searches that will never convert.</li>
</ul>
`,
  quiz: [
    {
      q: "How is a phrase match keyword written?",
      options: ["bike repair", "\"bike repair\"", "[bike repair]", "+bike +repair"],
      answer: 1,
      explain: "Phrase match uses quotation marks. Exact uses square brackets.",
    },
    {
      q: "Which match type gives the most reach (and the least control)?",
      options: ["Exact match", "Phrase match", "Broad match", "Negative match"],
      answer: 2,
      explain: "Broad match shows for the widest range of related searches.",
    },
    {
      q: "Which report shows the real searches that triggered your ads?",
      options: ["Search terms report", "Auction insights", "Billing summary", "Change history"],
      answer: 0,
      explain: "The search terms report shows the actual queries and their results.",
    },
    {
      q: "A luxury furniture shop wants to avoid people looking for bargains. Which is a sensible negative keyword?",
      options: ["sofa", "free", "luxury", "delivery"],
      answer: 1,
      explain: "\"free\" signals people who are unlikely to buy premium furniture.",
    },
    {
      q: "Do negative keywords automatically include plurals and misspellings?",
      options: ["Yes, always", "No, you must add variants yourself", "Only on Mondays", "Only for exact match"],
      answer: 1,
      explain: "Negatives do not include close variants, so add them manually.",
    },
  ],
};
