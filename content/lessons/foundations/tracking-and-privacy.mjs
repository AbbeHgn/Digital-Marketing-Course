export default {
  title: "Tracking basics: cookies, UTMs and privacy",
  description:
    "How marketers know which ad or post brought a visitor: tracking pixels, cookies, UTM links and attribution, plus the privacy rules (like GDPR and consent) every marketer must follow.",
  minutes: 11,
  body: /* html */ `
<p class="lead">In the last lesson you learned the formulas. But how does an ad platform know that someone who clicked an ad on Tuesday bought something on Thursday? This lesson explains the tracking behind the numbers, and the privacy rules that come with it.</p>

<h2>How tracking works, simply</h2>
<p>When someone visits a website, small pieces of code (called <strong>tags</strong> or <strong>pixels</strong>) can record what they do: which page they saw, whether they added something to the cart, whether they bought. Common examples:</p>
<ul>
  <li><strong>Google Analytics 4 (GA4)</strong> records visits and actions on your own site.</li>
  <li><strong>The Google tag</strong> tells Google Ads when a click turned into a conversion.</li>
  <li><strong>The Meta Pixel</strong> and <strong>TikTok Pixel</strong> do the same for social ads.</li>
  <li><strong>Google Tag Manager</strong> is a free tool to install and manage all these tags in one place, without editing the website's code each time.</li>
</ul>
<p>To remember a visitor between pages and visits, these tools use <strong>cookies</strong>: small text files stored in the browser.</p>

<h2>First-party and third-party cookies</h2>
<ul>
  <li><strong>First-party cookies</strong> are set by the website you are on. They remember your shopping cart, your login and your visits to that site.</li>
  <li><strong>Third-party cookies</strong> are set by other companies (like ad networks) on many sites, so they can follow you across the web.</li>
</ul>
<p>Browsers like Safari and Firefox block third-party cookies by default, and people increasingly decline tracking. The direction for the whole industry is clear: rely more on <strong>first-party data</strong>, meaning information people give you directly, like email sign-ups and purchases on your own site.</p>

<h2>UTM links: tagging your traffic</h2>
<p>Analytics tools can often guess where a visitor came from, but not always. A <strong>UTM link</strong> removes the guessing. You add small labels to the end of a link:</p>
<pre><code>https://example.com/spring-sale?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=spring_sale</code></pre>
<ul>
  <li><code>utm_source</code>: who sent the traffic (newsletter, facebook, google).</li>
  <li><code>utm_medium</code>: the type of channel (email, cpc, social, referral).</li>
  <li><code>utm_campaign</code>: the campaign name (spring_sale).</li>
  <li>Optional: <code>utm_content</code> to tell two ads or links apart, and <code>utm_term</code> for keywords.</li>
</ul>
<p>Now GA4 can report exactly how many visits and sales the spring newsletter produced. Google Ads usually tags its own links automatically, but you should add UTMs to emails, social posts, influencer links and anything else you share.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Agree on a naming standard and stick to it. Always lowercase, use underscores instead of spaces, and keep a shared spreadsheet of links. "Facebook", "facebook" and "fb" show up as three different sources in your reports.</p>
</div>

<div data-widget="utm-builder"></div>

<h2>Attribution: who gets the credit?</h2>
<p>Remember Sara from the funnel lesson? She saw a social video, clicked a search ad, read an email and then bought. Which channel gets the credit for the sale? That question is called <strong>attribution</strong>.</p>
<ul>
  <li><strong>Last click:</strong> all credit to the final click before the sale (here, the email). Simple, but unfair to awareness channels.</li>
  <li><strong>First click:</strong> all credit to the first touch (the social video).</li>
  <li><strong>Data-driven:</strong> software estimates how much each touch contributed. GA4 and Google Ads use this by default when there is enough data.</li>
</ul>
<p>No model is perfect. The practical lesson: <strong>do not cut a channel just because it rarely gets the last click</strong>. It may be what starts most journeys.</p>

<h2>Privacy rules every marketer must know</h2>
<p>Tracking people comes with legal responsibility. If you work in or market to Europe, the most important rules are:</p>
<ul>
  <li><strong>GDPR</strong> (General Data Protection Regulation): personal data must be collected for a clear purpose, kept safe and only used with a legal basis, often consent.</li>
  <li><strong>ePrivacy rules</strong> (the "cookie law"): non-essential cookies, including analytics and advertising cookies, need the visitor's consent before they are set. That is why you see cookie banners.</li>
  <li><strong>Consent for email</strong>: you generally need permission before sending marketing emails, and every email must have an easy unsubscribe link.</li>
</ul>
<p>Other regions have their own laws, like CCPA/CPRA in California. Google also requires advertisers who target users in the European Economic Area to send consent signals through <strong>Consent Mode</strong>, otherwise features like remarketing are limited.</p>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>This lesson is an introduction, not legal advice. When you set up tracking for a real business, use a proper consent tool and check the current rules for the countries you target.</p>
</div>

<h2>Privacy is also good marketing</h2>
<p>Respecting people's data builds trust, and trust converts. Be clear about what you collect, give people something valuable in exchange for their email, and never buy email lists. Brands that earn first-party data honestly will win as tracking gets harder.</p>

<h2>Summary</h2>
<ul>
  <li>Tags and pixels record actions. Cookies remember visitors. Tag Manager keeps it organised.</li>
  <li>Use UTM links on everything you share, with a consistent naming standard.</li>
  <li>Attribution decides which channel gets credit. Be careful with last-click thinking.</li>
  <li>Follow privacy laws: consent for non-essential cookies and marketing emails. Build first-party data.</li>
</ul>
`,
  quiz: [
    {
      q: "What is the job of a UTM parameter like utm_source=newsletter?",
      options: [
        "It makes the page load faster",
        "It tells your analytics tool where the visit came from",
        "It blocks cookies",
        "It improves your Google ranking",
      ],
      answer: 1,
      explain:
        "UTM tags label a link so GA4 can attribute the visit to the right source, medium and campaign.",
    },
    {
      q: "Which is an example of first-party data?",
      options: [
        "A list of emails bought from another company",
        "Third-party cookies from an ad network",
        "Email addresses customers gave you when they signed up on your site",
        "Guesses about people's age from a random website",
      ],
      answer: 2,
      explain:
        "First-party data is collected directly from your own audience, with their knowledge.",
    },
    {
      q: "A customer saw a TikTok video, clicked a Google ad, then bought after opening an email. In a last-click model, who gets the credit?",
      options: ["TikTok", "Google Ads", "The email", "All three equally"],
      answer: 2,
      explain: "Last click gives all credit to the final touch before the sale, here the email.",
    },
    {
      q: "Under European rules, what do you generally need before setting advertising cookies?",
      options: [
        "Nothing, cookies are always allowed",
        "The visitor's consent",
        "A paid Google account",
        "Permission from the website host",
      ],
      answer: 1,
      explain:
        "Non-essential cookies, including analytics and ads cookies, need consent. That is why cookie banners exist.",
    },
    {
      q: "What is Google Tag Manager used for?",
      options: [
        "Writing ad copy",
        "Installing and managing tracking tags in one place",
        "Designing logos",
        "Sending newsletters",
      ],
      answer: 1,
      explain:
        "Tag Manager lets you add GA4, ad pixels and other tags without editing the website code every time.",
    },
  ],
};
