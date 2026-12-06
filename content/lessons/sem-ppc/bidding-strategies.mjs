export default {
  title: "Bidding strategies: manual CPC, Maximize Conversions, Target CPA and ROAS",
  description:
    "Google Ads bidding strategies explained simply: manual CPC, Maximize Clicks, Maximize Conversions, Target CPA, Maximize Conversion Value and Target ROAS, and how to pick the right one.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Your bidding strategy tells Google what you want and how much you are willing to pay for it. Choose well and Google's AI works for your goals. Choose badly and it will happily spend your budget on the wrong thing.</p>

<h2>Manual vs automated bidding</h2>
<ul>
  <li><strong>Manual CPC:</strong> you set a maximum cost per click for each keyword or ad group yourself. Full control, lots of work, and you cannot react to every search the way an algorithm can.</li>
  <li><strong>Smart Bidding:</strong> Google sets a bid for every single auction using signals you cannot see: device, location, time, browser, the exact search, past behaviour and more. It needs conversion tracking to work.</li>
</ul>
<p>Today most accounts use Smart Bidding. Understanding manual bidding still helps you understand what the algorithm is doing.</p>

<h2>The main strategies</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Strategy</th><th>What Google tries to do</th><th>Good for</th></tr></thead>
  <tbody>
    <tr><td><strong>Maximize Clicks</strong></td><td>Get as many clicks as possible within budget</td><td>New sites with no conversion data, traffic goals</td></tr>
    <tr><td><strong>Target Impression Share</strong></td><td>Show at the top for a share of searches</td><td>Brand campaigns, visibility goals</td></tr>
    <tr><td><strong>Maximize Conversions</strong></td><td>Get as many conversions as possible within budget</td><td>Lead generation, getting started with Smart Bidding</td></tr>
    <tr><td><strong>Maximize Conversions with a Target CPA</strong></td><td>Get conversions at or below a target cost per acquisition</td><td>Leads or sales of similar value, once you know your acceptable CPA</td></tr>
    <tr><td><strong>Maximize Conversion Value</strong></td><td>Get as much revenue (or value) as possible within budget</td><td>Webshops with different product prices</td></tr>
    <tr><td><strong>Maximize Conversion Value with a Target ROAS</strong></td><td>Get value at a target return on ad spend</td><td>Webshops with steady sales data and clear margins</td></tr>
  </tbody>
</table>
</div>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The algorithm optimises for exactly what you tell it to. If you count newsletter signups and purchases as the same conversion, it will chase cheap newsletter signups. <strong>Your conversion setup is your bidding strategy.</strong></p>
</div>

<h2>How to choose: a simple path</h2>
<ol>
  <li><strong>No conversion tracking yet?</strong> Fix that first. Meanwhile, Maximize Clicks with a maximum CPC limit, or manual CPC, on tightly targeted keywords.</li>
  <li><strong>Tracking works but few conversions?</strong> Maximize Conversions (or Maximize Conversion Value for shops).</li>
  <li><strong>Steady conversions (roughly 30 or more per month in the campaign)?</strong> Add a Target CPA or Target ROAS based on what the business can afford.</li>
</ol>

<h2>Setting a sensible target</h2>
<p>Work backwards from the business numbers you learned in Module 1:</p>
<ul>
  <li>A plumber earns on average 2,000 kr profit per job. One in two leads becomes a job. So a lead is worth 1,000 kr, and a target CPA of 400 to 600 kr leaves healthy profit.</li>
  <li>A webshop has a 40% gross margin. To break even on ads, ROAS must be at least 1 / 0.40 = 2.5 (250%). A target ROAS of 400% leaves room for profit.</li>
</ul>
<p>When you switch strategy or target, start close to your current actual results, then move gradually (10 to 20% at a time). An unrealistic target ("CPA 50 kr when you are paying 300 kr today") makes Google stop showing your ads.</p>

<h2>The learning period</h2>
<p>After a new Smart Bidding strategy starts, or after a big change, the campaign enters a <strong>learning</strong> phase while the algorithm gathers data. Results can wobble for about a week. Avoid many changes in a row: each one makes it harder to see what worked.</p>

<h2>Value-based bidding</h2>
<p>Not every conversion is worth the same. A lead for a 50,000 kr kitchen renovation is worth more than one for a 2,000 kr tap repair. Advanced advertisers give conversions different <strong>values</strong> (or import the real sales value from their CRM) so Google bids more for the valuable ones. Google is pushing hard in this direction, and it is a great topic to understand for job interviews.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Smart Bidding cannot fix bad inputs: broken tracking, a slow landing page, a weak offer or the wrong conversions. When results drop, check tracking and the website before blaming the algorithm.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Use <strong>Experiments</strong> (in the Campaigns menu) to test a new bid strategy against the old one on a share of traffic. It is the professional way to prove a change works, and it makes a great story for your portfolio.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Manual CPC gives control. Smart Bidding sets bids per auction and needs conversion data.</li>
  <li>Choose by data level: clicks first, then conversions, then targets (CPA or ROAS).</li>
  <li>Set targets from real business numbers, and change them gradually.</li>
  <li>What you count as a conversion decides what Google optimises for.</li>
</ul>
`,
  quiz: [
    {
      q: "A brand-new website has no conversion tracking yet. Which strategy makes most sense for now?",
      options: ["Target ROAS", "Target CPA", "Maximize Clicks with a max CPC limit, while tracking is set up", "Maximize Conversion Value"],
      answer: 2,
      explain: "Conversion-based strategies need conversion data. Fix tracking first.",
    },
    {
      q: "A webshop's products have very different prices. Which strategy fits best once data exists?",
      options: ["Maximize Clicks", "Target Impression Share", "Maximize Conversion Value with a Target ROAS", "Manual CPC only"],
      answer: 2,
      explain: "Value-based strategies bid more for higher-value sales.",
    },
    {
      q: "A shop has a 25% margin. What is its break-even ROAS?",
      options: ["1.25", "2.5", "4", "25"],
      answer: 2,
      explain: "Break-even ROAS = 1 / margin = 1 / 0.25 = 4 (400%).",
    },
    {
      q: "You count newsletter signups and purchases as the same conversion with Maximize Conversions. What will likely happen?",
      options: [
        "Google will focus on purchases",
        "Google will chase the cheaper signups",
        "Nothing changes",
        "The campaign will stop",
      ],
      answer: 1,
      explain: "The algorithm optimises for the easiest conversions you tell it to count.",
    },
    {
      q: "You want to lower your Target CPA. What is the safest approach?",
      options: [
        "Cut it in half overnight",
        "Lower it gradually, around 10 to 20% at a time",
        "Change it every day",
        "Remove conversion tracking",
      ],
      answer: 1,
      explain: "Big jumps can stop ads from showing. Change gradually and give it time.",
    },
  ],
};
