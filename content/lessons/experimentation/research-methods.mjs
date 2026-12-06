export default {
  title: "Research methods: analytics, surveys, interviews and usability tests",
  description:
    "How CRO experts find what to test: the research toolkit of quantitative analytics, heatmaps and recordings, on-site and customer surveys, customer interviews, usability testing and jobs-to-be-done.",
  minutes: 14,
  body: /* html */ `
<p class="lead">The quality of your experiments depends on the quality of your ideas, and the best ideas come from research, not from opinions in a meeting. Expert optimisers spend more time understanding customers than building tests. This lesson gives you the research toolkit.</p>

<h2>Two kinds of research</h2>
<ul>
  <li><strong>Quantitative</strong> ("what" and "where"): numbers from analytics, funnels, heatmaps, surveys at scale. Shows where people drop off.</li>
  <li><strong>Qualitative</strong> ("why"): interviews, usability tests, open survey answers, recordings. Explains why they drop off.</li>
</ul>
<p>You need both. Analytics can tell you that 70% of mobile users leave the shipping step, but only talking to or watching users tells you it is because the delivery price appears too late and feels like a surprise.</p>

<h2>1. Analytics deep dive</h2>
<ul>
  <li><strong>Funnel exploration</strong> in GA4: product view → add to cart → checkout steps → purchase, split by device, channel and new vs returning.</li>
  <li><strong>Landing pages</strong> with high traffic and low conversion: biggest potential.</li>
  <li><strong>Site search:</strong> what people search for on your site, and searches with no results.</li>
  <li><strong>Error tracking:</strong> form validation errors, failed payments, 404s.</li>
  <li><strong>Speed by page and device</strong> (Module 14).</li>
</ul>

<h2>2. Behaviour tools</h2>
<p>Heatmaps, scroll maps and session recordings (for example Microsoft Clarity, which is free, Hotjar or Contentsquare) show where people click, how far they scroll and where they hesitate. Look for: rage clicks (repeated clicking in frustration), clicks on non-clickable elements, important content below where most people stop scrolling, and form fields where people pause or abandon. Watch recordings with a specific question in mind, otherwise they eat hours.</p>

<h2>3. Surveys</h2>
<ul>
  <li><strong>On-site exit or intent surveys:</strong> one short question to visitors, such as "What, if anything, is stopping you from buying today?" Open-ended answers reveal objections in customers' own words.</li>
  <li><strong>Post-purchase surveys:</strong> "What almost stopped you from buying?" and "Where did you first hear about us?" (also useful for measurement, Module 12).</li>
  <li><strong>Customer surveys by email:</strong> who your customers are, what problem they were solving, which alternatives they considered.</li>
</ul>
<p>Rules: ask one thing at a time, avoid leading questions, prefer open questions for discovery, and code the answers into themes (for example 31% mention delivery cost, 18% mention sizing uncertainty).</p>

<h2>4. Customer interviews</h2>
<p>Thirty minutes with five to ten recent customers (and, if possible, people who chose a competitor) can transform your understanding. A useful lens is <strong>jobs to be done</strong>: what "job" was the customer hiring the product to do? Ask about the real story:</p>
<ul>
  <li>"Take me back to when you first started looking. What was happening?"</li>
  <li>"What else did you try or consider?"</li>
  <li>"What nearly made you not buy?"</li>
  <li>"What happened after you bought? Did it do what you hoped?"</li>
</ul>
<p>Ask about past behaviour, not hypothetical future behaviour. "Would you use feature X?" gets polite yeses. "When did you last do X?" gets the truth.</p>

<h2>5. Usability testing</h2>
<p>Give real people a realistic task ("Find a waterproof jacket under 2,000 kr in your size and buy it") and watch them do it while thinking aloud. Usability research pioneer Jakob Nielsen's widely quoted rule of thumb is that around five users per round reveal most of the major usability problems. Remote tools (such as Maze, Lookback or UserTesting) or simply a video call with screen sharing work well. Do not help or explain: the confusion you see is the data.</p>

<h2>6. Competitor and heuristic review</h2>
<p>Walk through your funnel and competitors' funnels with an expert checklist: clarity of value proposition, relevance to the traffic source, friction, distraction, anxiety (trust and risk) and motivation. This is fast but based on opinion, so treat findings as hypotheses to validate with the other methods.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Look for the same problem showing up in several sources. If analytics shows drop-off at shipping, surveys mention delivery cost, and usability tests show surprise at the price, you have found a high-confidence problem worth testing.</p>
</div>

<h2>From research to hypothesis</h2>
<p>Turn each finding into a structured hypothesis:</p>
<p><code>Because we saw [evidence], we believe that [change] for [audience] will cause [effect on metric]. We will know when [primary metric] changes over [duration].</code></p>
<p>Example: "Because 31% of exit survey answers mention unexpected delivery costs and 64% of mobile users leave at the shipping step, we believe showing delivery costs and the free-delivery threshold on product pages for all visitors will increase checkout completion. We will measure purchase conversion rate over three full weeks."</p>

<div class="scenario">
  <p class="scenario-title">Practice scenario</p>
  <p>A furniture webshop has a strong add-to-cart rate but only 18% of carts are completed. The CEO wants to test a new green "Buy" button. What research would you do first?</p>
  <details><summary>Show an expert answer</summary>
  <p>The problem is after add-to-cart, not the button. Start with a funnel breakdown of checkout steps by device to see where carts are abandoned. Add a one-question exit survey on the cart and checkout ("What is stopping you from completing your order?"). Watch 30 recordings of abandoned checkouts. Run five usability tests on mobile checkout. Common findings for furniture: delivery price and dates shown late, no option to choose delivery time, unclear returns for bulky items, forced account creation, or missing payment options like Klarna or Swish. Then write hypotheses from the strongest repeated findings.</p>
  </details>
</div>

<h2>Summary</h2>
<ul>
  <li>Use quantitative research to find where problems are and qualitative research to learn why.</li>
  <li>Toolkit: analytics funnels, heatmaps and recordings, surveys, interviews, usability tests and expert reviews.</li>
  <li>Ask about real past behaviour, not hypothetical futures.</li>
  <li>Trust problems that appear in several sources, and write evidence-based hypotheses.</li>
</ul>
`,
  quiz: [
    {
      q: "Analytics shows many mobile users leave at the shipping step. What is the best next step to learn why?",
      options: [
        "Launch a random A/B test",
        "Use qualitative research: an exit survey, session recordings or usability tests on that step",
        "Raise ad spend",
        "Remove the shipping step",
      ],
      answer: 1,
      explain: "Quantitative data shows where. Qualitative research explains why.",
    },
    {
      q: "Which interview question is most likely to give reliable answers?",
      options: [
        "Would you buy this if it were cheaper?",
        "Take me back to when you last bought something like this. What happened?",
        "Do you like our website?",
        "Wouldn't you agree our product is great?",
      ],
      answer: 1,
      explain: "Questions about real past behaviour are more reliable than hypothetical or leading ones.",
    },
    {
      q: "Roughly how many users per round does the widely quoted Nielsen rule of thumb suggest for usability tests?",
      options: ["1", "About 5", "About 100", "1,000"],
      answer: 1,
      explain: "Around five users per round usually reveal most major usability problems.",
    },
    {
      q: "What is a 'rage click'?",
      options: [
        "A very fast purchase",
        "Repeated clicking on an element out of frustration, often because it does not work as expected",
        "A click on an ad",
        "A double-click to zoom",
      ],
      answer: 1,
      explain: "Rage clicks are a strong signal of frustration in recordings and heatmaps.",
    },
    {
      q: "When is a problem a high-confidence candidate for testing?",
      options: [
        "When the CEO dislikes the page",
        "When several research sources point to the same problem",
        "When a competitor changed their site",
        "When a heatmap is red",
      ],
      answer: 1,
      explain: "Triangulating research sources increases confidence that the problem is real.",
    },
  ],
};
