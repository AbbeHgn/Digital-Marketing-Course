export default {
  title: "Disclosure rules and brand safety",
  description:
    "The rules on influencer and sponsored content disclosure in the EU, Sweden, UK and US, paid partnership labels, fake reviews and followers, plus brand safety and how to protect a brand on social media.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Hidden advertising is illegal in most countries. If someone is paid, gifted or otherwise rewarded to talk about a product, the audience must be able to see clearly that it is advertising. As a marketer, you are responsible for making sure the creators you work with follow the rules, not just the creator.</p>

<div class="callout warn">
  <p class="callout-title">Not legal advice</p>
  <p>This lesson gives a general overview. Rules differ between countries and change over time. Check the current guidance from the consumer authority in each market you work in, and ask a legal professional for specific cases.</p>
</div>

<h2>The basic principle everywhere</h2>
<p>Advertising must be <strong>recognisable as advertising</strong>. A material connection between a brand and a creator (payment, free products, discounts, affiliate commission, a family or employment relationship) must be disclosed <strong>clearly</strong>, <strong>upfront</strong> and in a way the audience will actually notice and understand.</p>

<h2>Rules in major markets</h2>
<ul>
  <li><strong>European Union:</strong> the Unfair Commercial Practices Directive bans hidden advertising. The European Commission runs an <strong>Influencer Legal Hub</strong> with practical guidance, and national authorities actively check influencer posts. The EU is also working on a Digital Fairness Act that is expected to add more specific rules for influencer marketing.</li>
  <li><strong>Sweden:</strong> the Swedish Consumer Agency (Konsumentverket) expects marketing to be labelled clearly at the start, typically with the word "reklam" (advertisement) or "annons", in the language the audience understands. Vague tags like "#samarbete" (collaboration) on their own, or labels hidden among many hashtags, may not be clear enough.</li>
  <li><strong>United Kingdom:</strong> the ASA and CMA expect "#ad" or "Ad" upfront on paid content, including gifted products and affiliate links.</li>
  <li><strong>United States:</strong> the FTC's Endorsement Guides require clear and conspicuous disclosure (for example "#ad", "Sponsored" or "Paid partnership"), and the FTC's rule against fake reviews and testimonials (in force since 2024) allows significant fines for fake or bought reviews.</li>
</ul>

<h2>How to disclose properly</h2>
<ul>
  <li>Use the platform's <strong>paid partnership</strong> or branded content label (Instagram, TikTok, YouTube and others have them). It helps but may not be enough alone in every country, so add a clear text label too.</li>
  <li>Put the label <strong>at the start</strong> of the caption, not after "more" or among 20 hashtags.</li>
  <li>In videos, <strong>say it and show it</strong>: an on-screen label plus a spoken mention ("This video is sponsored by...").</li>
  <li>In Stories, label <strong>every</strong> frame that contains advertising.</li>
  <li>Use clear words: "Ad", "Advertisement", "Reklam". Avoid vague terms like "sp", "spon", "collab" or "thanks to".</li>
  <li>Affiliate links and discount codes also count as a commercial connection.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The test is simple: would an ordinary follower immediately understand that this is advertising? If there is any doubt, the disclosure is not clear enough.</p>
</div>

<h2>Other rules to know</h2>
<ul>
  <li><strong>Claims must be true</strong> and provable: no "cures acne" without evidence. Health, finance, alcohol, gambling and products for children have extra rules.</li>
  <li><strong>Children:</strong> marketing aimed at children is strictly regulated, and many countries require extra care when creators are minors or the audience is young.</li>
  <li><strong>Fake engagement:</strong> buying followers, likes, comments or reviews is deceptive and against platform rules, and fake reviews are illegal in the EU, UK and US.</li>
  <li><strong>Competitions and giveaways</strong> need clear rules and must follow local lottery and competition laws.</li>
</ul>

<h2>Brand safety and suitability</h2>
<p><strong>Brand safety</strong> means keeping your brand away from harmful content (hate, violence, illegal content, misinformation). <strong>Brand suitability</strong> is more specific: content that may be fine in general but wrong for your brand (a children's brand next to horror content).</p>
<p>How to protect the brand:</p>
<ul>
  <li><strong>Vet creators carefully</strong> and include a morals clause in contracts (the right to end the deal if the creator behaves in ways that harm the brand).</li>
  <li><strong>Use platform controls</strong>: inventory filters, block lists and placement exclusions in Meta, TikTok and YouTube ads.</li>
  <li><strong>Moderate comments</strong> on your posts and hide hate and spam according to a published policy.</li>
  <li><strong>Monitor</strong> mentions and creator content after posting.</li>
  <li><strong>Have a crisis plan</strong> (previous lesson) for when a partner causes controversy.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Put disclosure requirements in the brief <em>and</em> the contract, check every post before and after it goes live, and keep screenshots. If a regulator asks, you can show you took responsibility.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Any paid, gifted or rewarded content must be clearly labelled as advertising, upfront.</li>
  <li>Use platform labels plus clear words like "Ad" or "Reklam", spoken and shown in video.</li>
  <li>Brands share responsibility for creators' disclosures and claims.</li>
  <li>Fake engagement and reviews are illegal or banned; protect the brand with vetting, controls, moderation and monitoring.</li>
</ul>
`,
  quiz: [
    {
      q: "A creator received free products and posts about them. Must the post be labelled as advertising?",
      options: [
        "No, it was free",
        "Yes, gifted products are a material connection that must be disclosed",
        "Only if they mention the price",
        "Only on YouTube",
      ],
      answer: 1,
      explain: "Payment, gifts, discounts and commissions all require disclosure.",
    },
    {
      q: "Where should the advertising label be placed in a caption?",
      options: [
        "At the very end among many hashtags",
        "At the start, clearly visible",
        "In a comment",
        "In the creator's bio only",
      ],
      answer: 1,
      explain: "Disclosure must be upfront and easy to notice.",
    },
    {
      q: "Which label is clearest for a Swedish audience?",
      options: ["#sp", "#collab", "Reklam", "#thanks"],
      answer: 2,
      explain: "Swedish guidance expects clear words like \"reklam\" or \"annons\".",
    },
    {
      q: "What is brand suitability?",
      options: [
        "Avoiding only illegal content",
        "Avoiding content that may be fine in general but wrong for your specific brand",
        "The size of a logo",
        "The colour palette",
      ],
      answer: 1,
      explain: "Suitability is about fit with your brand's values and audience.",
    },
    {
      q: "Who is responsible for correct disclosure in an influencer campaign?",
      options: ["Only the creator", "Only the platform", "Both the brand and the creator", "Nobody"],
      answer: 2,
      explain: "Brands share responsibility and should brief, check and document disclosures.",
    },
  ],
};
