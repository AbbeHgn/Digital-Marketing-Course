export default {
  title: "Forms, checkout and mobile UX",
  description:
    "Practical CRO for forms, checkouts and mobile: reduce form fields, fix cart abandonment, design a frictionless checkout, mobile UX rules and accessibility basics that also lift conversions.",
  minutes: 11,
  body: /* html */ `
<p class="lead">Forms and checkouts are where money changes hands, and where many people give up. Studies of online shopping regularly find that around 70% of carts are abandoned. Some of that is normal browsing, but a lot of it is caused by fixable problems. This lesson covers the most common ones, plus the mobile experience, where most visits now happen.</p>

<h2>Why people abandon carts</h2>
<p>Research by organisations such as the Baymard Institute consistently lists these top reasons:</p>
<ul>
  <li><strong>Extra costs</strong> (shipping, fees, taxes) shown too late.</li>
  <li><strong>Being forced to create an account.</strong></li>
  <li><strong>Slow delivery</strong> or unclear delivery times.</li>
  <li><strong>Not trusting the site</strong> with card details.</li>
  <li><strong>A long or complicated checkout.</strong></li>
  <li><strong>Unclear total cost</strong> up front.</li>
  <li><strong>Website errors or crashes.</strong></li>
  <li><strong>Unsatisfactory return policy.</strong></li>
  <li><strong>Missing payment methods.</strong></li>
</ul>

<h2>Checkout best practices</h2>
<ol>
  <li><strong>Show total costs early</strong>, ideally on the product page or in the cart ("Free delivery over 499 kr").</li>
  <li><strong>Offer guest checkout.</strong> Offer account creation after the purchase ("Save your details for next time?").</li>
  <li><strong>Offer the payment methods people expect</strong> in that market: cards, Apple Pay and Google Pay everywhere; Klarna and Swish in Sweden; PayPal widely; express checkouts like Shop Pay.</li>
  <li><strong>Keep the steps few and visible</strong> with a progress indicator.</li>
  <li><strong>Remove distractions</strong>: hide the main menu and promo banners in checkout.</li>
  <li><strong>Reassure near the pay button</strong>: secure payment, returns, delivery date, customer service contact.</li>
  <li><strong>Save the cart</strong> so people can come back, and use <strong>cart abandonment emails</strong> (Module 9) for those who gave their email.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Every field, click and decision in checkout costs some customers. Your job is to remove everything that is not essential, and to answer every doubt before the customer has to ask.</p>
</div>

<h2>Form best practices</h2>
<ul>
  <li><strong>Ask only for what you need now.</strong> A lead form with 3 fields often gets far more submissions than one with 10. If sales really needs more information, ask later.</li>
  <li><strong>Labels above fields</strong>, not only placeholder text that disappears when typing.</li>
  <li><strong>Use the right input types</strong> so phones show the right keyboard (numbers for phone numbers, @ for email).</li>
  <li><strong>Autofill and address lookup</strong> save time and typing errors.</li>
  <li><strong>Inline validation:</strong> show errors right next to the field, explain how to fix them, and never delete what the person typed.</li>
  <li><strong>Mark optional fields</strong> instead of filling the form with asterisks.</li>
  <li><strong>Clear button text</strong> that says what happens: "Get my free quote".</li>
</ul>

<h2>Mobile UX</h2>
<p>For many businesses more than half of visits come from phones. Yet mobile often converts worse, partly because of habits (browsing on the phone, buying on the laptop) and partly because of poor design. Check:</p>
<ul>
  <li><strong>Speed:</strong> mobile networks are slower. Compress images and remove heavy scripts (Core Web Vitals, Module 2).</li>
  <li><strong>Thumb-friendly design:</strong> large tap targets (at least about 44 to 48 pixels), the main button within easy thumb reach, sticky "Add to cart" buttons on long product pages.</li>
  <li><strong>Readable text</strong> without zooming (16 px or more for body text).</li>
  <li><strong>No intrusive pop-ups</strong> covering the content on arrival. Google also discourages them.</li>
  <li><strong>Click-to-call</strong> and maps for local businesses.</li>
  <li><strong>Mobile wallets</strong> like Apple Pay and Google Pay make payment one tap.</li>
</ul>

<h2>Accessibility helps everyone</h2>
<p>Accessibility means making a site usable for people with disabilities: good colour contrast, alt text, keyboard navigation, clear labels and readable fonts. It is the right thing to do, and in the EU the <strong>European Accessibility Act</strong> has applied to many e-commerce and digital services since June 2025. Accessible sites are usually easier for everyone, which also helps conversions.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>On your phone, buy something cheap (or go as far as possible without paying) on two webshops. Time it and count the taps and fields. Write down three things that slowed you down and how you would fix them.</p>
</div>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Track form interactions to find the exact problem field. Microsoft Clarity recordings or form analytics in tools like Hotjar show which field people stop at. Often one confusing field (like "Company VAT number") causes most of the drop-off.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Unexpected costs, forced accounts and long checkouts are top reasons for abandoned carts.</li>
  <li>Show costs early, allow guest checkout, offer expected payment methods, reassure and reduce steps.</li>
  <li>Keep forms short, labelled, validated inline and mobile-friendly.</li>
  <li>Mobile needs speed, big tap targets, readable text and one-tap payments. Accessibility helps everyone.</li>
</ul>
`,
  quiz: [
    {
      q: "Which is one of the most common reasons for cart abandonment?",
      options: ["Too many product photos", "Unexpected extra costs shown late", "A fast website", "Free returns"],
      answer: 1,
      explain: "Surprise shipping costs and fees are a top reason people leave.",
    },
    {
      q: "What should you do about account creation in checkout?",
      options: [
        "Force everyone to create an account first",
        "Offer guest checkout and suggest an account after purchase",
        "Remove the checkout",
        "Ask for an account twice",
      ],
      answer: 1,
      explain: "Forced registration is a major barrier.",
    },
    {
      q: "Why use the correct input type for a phone number field?",
      options: [
        "It changes the colour",
        "Phones show a number keyboard, making typing easier",
        "It is required by Google Ads",
        "It hides the field",
      ],
      answer: 1,
      explain: "Right input types reduce effort and errors on mobile.",
    },
    {
      q: "A lead form has 11 fields and few submissions. What is a good first test?",
      options: ["Add more fields", "Reduce it to the essential 3 to 4 fields", "Make the button smaller", "Remove the submit button"],
      answer: 1,
      explain: "Fewer fields usually means more completions.",
    },
  ],
};
