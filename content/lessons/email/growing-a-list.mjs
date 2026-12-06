export default {
  title: "Growing a list legally with consent",
  description:
    "How to grow an email list the right way: GDPR consent, soft opt-in, double opt-in, signup forms, pop-ups and lead magnets that convert, and why you should never buy an email list.",
  minutes: 11,
  body: /* html */ `
<p class="lead">An email list is only as good as the people on it. A small list of people who truly want your emails beats a huge list of strangers. This lesson covers how to grow a list quickly and legally.</p>

<div class="callout warn">
  <p class="callout-title">Not legal advice</p>
  <p>Email marketing law differs between countries. This lesson gives a general overview. Check the rules in each market, and ask a legal professional when unsure.</p>
</div>

<h2>The legal basics</h2>
<h3>EU and UK: consent first</h3>
<p>In the EU and UK, the GDPR (data protection) and the ePrivacy rules (in Sweden through the Marketing Act, marknadsföringslagen) mean that, as a general rule, you need <strong>prior consent</strong> to send marketing emails to individuals. Valid consent is:</p>
<ul>
  <li><strong>Freely given:</strong> not forced, for example not a pre-ticked box.</li>
  <li><strong>Specific and informed:</strong> people know what they will get and from whom.</li>
  <li><strong>Unambiguous:</strong> an active action, like ticking a box or clicking "Subscribe".</li>
  <li><strong>Documented:</strong> you can prove when and how each person signed up.</li>
  <li><strong>Easy to withdraw:</strong> an unsubscribe link in every email.</li>
</ul>

<h3>The soft opt-in</h3>
<p>Many EU countries, including Sweden, and the UK allow a <strong>soft opt-in</strong>: you may email existing customers about your own <em>similar</em> products if you collected their email during a purchase, gave them a clear chance to say no at that time, and offer an easy opt-out in every email.</p>

<h3>The United States</h3>
<p>The US CAN-SPAM Act is an opt-out law: you may email without prior consent, but you must not mislead, must include a physical address and must honour unsubscribes quickly. Even so, emailing people without consent hurts deliverability and reputation, so most professionals use consent everywhere.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p><strong>Never buy or rent an email list.</strong> It is usually illegal under GDPR, the addresses are often old or are spam traps, and sending to them can get your domain blocked by Gmail and Outlook. Your list must be built, not bought.</p>
</div>

<h2>Single vs double opt-in</h2>
<ul>
  <li><strong>Single opt-in:</strong> people are added as soon as they submit the form. Faster growth, but more typos, fake addresses and bots.</li>
  <li><strong>Double opt-in:</strong> people get an email and must click a confirmation link. Slightly fewer subscribers, but a cleaner list, better deliverability and strong proof of consent. Recommended in the EU.</li>
</ul>

<h2>Where to collect emails</h2>
<ul>
  <li><strong>Website signup forms:</strong> in the footer, on the blog, on the about page.</li>
  <li><strong>Pop-ups and slide-ins:</strong> timed (after 20 to 30 seconds), scroll-based or exit-intent. They work but must not be annoying, especially on mobile.</li>
  <li><strong>Checkout:</strong> a clear, unticked consent box.</li>
  <li><strong>Landing pages for lead magnets.</strong></li>
  <li><strong>Social media:</strong> link in bio, lead forms in ads (Meta and LinkedIn lead ads).</li>
  <li><strong>In person:</strong> events, shops (QR code at the till), with proper consent.</li>
</ul>

<h2>Give people a reason to subscribe</h2>
<p>"Subscribe to our newsletter" is weak. Offer clear value:</p>
<ul>
  <li><strong>Lead magnets:</strong> a checklist, template, guide, mini-course or quiz result.</li>
  <li><strong>Discounts:</strong> "10% off your first order" works well for webshops (but can attract bargain hunters).</li>
  <li><strong>Exclusive access:</strong> early access to sales, members-only content.</li>
  <li><strong>A clear newsletter promise:</strong> "One 5-minute email every Friday with the best bike routes in Uppsala."</li>
</ul>

<h2>A good signup form</h2>
<ol>
  <li>A benefit-led headline: what they get, not "Newsletter".</li>
  <li>As few fields as possible: email only, or email plus first name.</li>
  <li>Clear consent text and a link to the privacy policy.</li>
  <li>A specific button: "Send me the checklist".</li>
  <li>Expectation setting: how often you send and what is in it.</li>
  <li>A thank-you page that confirms the next step ("Check your inbox to confirm").</li>
</ol>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Track list growth rate (new subscribers minus unsubscribes and bounces, divided by list size) every month, and the signup conversion rate of each form. A form converting at 0.5% vs one at 4% shows you where to focus.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>In the EU and UK you generally need prior, documented consent; the soft opt-in covers existing customers for similar products.</li>
  <li>Never buy lists. Use double opt-in for a clean list and proof of consent.</li>
  <li>Collect emails on the website, at checkout, through lead magnets, social and in person.</li>
  <li>Give a clear reason to subscribe and keep forms short and honest.</li>
</ul>
`,
  quiz: [
    {
      q: "Which is valid consent for marketing emails in the EU?",
      options: [
        "A pre-ticked box",
        "An unticked box the person actively ticks, with clear information",
        "Finding the email on a website",
        "Buying a list from a broker",
      ],
      answer: 1,
      explain: "Consent must be freely given, specific, informed and an active choice.",
    },
    {
      q: "What is double opt-in?",
      options: [
        "Sending every email twice",
        "Subscribers confirm their signup by clicking a link in an email",
        "Asking for two email addresses",
        "Two unsubscribe links",
      ],
      answer: 1,
      explain: "It gives a cleaner list and proof of consent.",
    },
    {
      q: "Why should you never buy an email list?",
      options: [
        "Lists are too cheap",
        "It is usually illegal in the EU and harms deliverability, and may contain spam traps",
        "Email tools do not allow imports",
        "Bought lists are too small",
      ],
      answer: 1,
      explain: "Bought lists break consent rules and damage your sender reputation.",
    },
    {
      q: "What is the soft opt-in?",
      options: [
        "Emailing anyone who visits your site",
        "Emailing existing customers about similar products if they were given a chance to opt out",
        "Emailing only on weekends",
        "Sending emails without an unsubscribe link",
      ],
      answer: 1,
      explain: "It is an exception for existing customers in many EU countries and the UK.",
    },
  ],
};
