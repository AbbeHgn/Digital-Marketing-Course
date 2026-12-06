export default {
  title: "Local SEO and Google Business Profile",
  description:
    "How local SEO works: set up and optimise a Google Business Profile, get more reviews, keep your name, address and phone consistent and show up in the Google map pack and Maps.",
  minutes: 11,
  body: /* html */ `
<p class="lead">When someone searches "pizza near me" or "dentist Malmö", Google shows a map with three businesses before any normal results. That box is called the <strong>local pack</strong>, and for cafés, gyms, plumbers, clinics and shops it is often the most valuable spot on the internet. Local SEO is how you get there.</p>

<h2>Who needs local SEO?</h2>
<p>Any business that serves customers in a specific area: businesses with a physical location (restaurants, shops, salons) and service-area businesses that travel to customers (electricians, cleaners, removal firms). Many local searches end in a call, a visit or a booking the same day, so these searches are very valuable.</p>

<h2>The three local ranking factors</h2>
<p>Google says local results are based mainly on:</p>
<ol>
  <li><strong>Relevance:</strong> how well the business profile matches the search.</li>
  <li><strong>Distance:</strong> how far the business is from the searcher or the location in the search.</li>
  <li><strong>Prominence:</strong> how well known and well regarded the business is: reviews, links, mentions and general reputation.</li>
</ol>
<p>You cannot change distance, but you can improve relevance and prominence.</p>

<h2>Step 1: Claim and complete your Google Business Profile</h2>
<p><strong>Google Business Profile</strong> (formerly Google My Business) is a free listing that controls how a business appears in the local pack and on Google Maps. To set it up:</p>
<ol>
  <li>Go to google.com/business and sign in with a Google account.</li>
  <li>Search for the business. Claim it if it exists, or create it.</li>
  <li>Verify ownership. Google offers different methods, often a video recording of the location or a code.</li>
  <li>Fill in <strong>everything</strong>: the right primary category (the most important choice), extra categories, opening hours, phone, website, services or menu, attributes (for example wheelchair access) and a short description.</li>
  <li>Upload real photos: outside (so people recognise it), inside, team and products. Profiles with good photos get more clicks and direction requests.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The <strong>primary category</strong> is the strongest relevance signal in your profile. A business listed as "Café" will struggle to rank for "bakery". Look at which category the top competitors use.</p>
</div>

<h2>Step 2: Reviews</h2>
<p>Reviews affect both rankings and whether people choose you. Focus on:</p>
<ul>
  <li><strong>Getting more:</strong> ask every happy customer. Make it easy with a short link or QR code on receipts, tables and follow-up emails.</li>
  <li><strong>Replying to all of them:</strong> thank people for positive reviews and answer negative ones calmly, offering to fix the problem. Future customers read the replies.</li>
  <li><strong>Staying honest:</strong> never buy reviews, write fake ones or offer rewards only for positive reviews. It breaks Google's policies and consumer protection laws in many countries, including in the EU.</li>
</ul>

<h2>Step 3: NAP consistency and citations</h2>
<p><strong>NAP</strong> stands for Name, Address, Phone number. It should be exactly the same everywhere: your website, Google, Apple Maps (Apple Business Connect), Bing Places, Facebook, industry directories and local directories (for example Eniro or Hitta in Sweden). These listings are called <strong>citations</strong>. Inconsistent details confuse both customers and search engines.</p>

<h2>Step 4: Local pages on your website</h2>
<ul>
  <li>Show your NAP and an embedded map on the contact page.</li>
  <li>If you serve several towns, create a genuinely useful page for each (with local photos, projects and reviews), not copies with the town name swapped.</li>
  <li>Add LocalBusiness structured data (most SEO plugins do this).</li>
</ul>

<h2>Step 5: Keep the profile alive</h2>
<p>Post updates and offers, add new photos, answer questions and keep holiday hours correct. An active, accurate profile helps customers and signals that the business is open and cared for.</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Search "[your favourite type of shop] near me" on your phone. Look at the three businesses in the local pack. Compare them: number of reviews, average rating, photos, categories, replies to reviews. What does the number one business do better than number three?</p>
</div>

<h2>Measuring local SEO</h2>
<p>Your Google Business Profile shows performance data: how many people saw the profile, searched for you, called, asked for directions or clicked to your website. Add UTM tags to the website link in the profile (you learned UTMs in Module 1) so those visits are labelled correctly in Google Analytics.</p>

<h2>Summary</h2>
<ul>
  <li>Local results depend on relevance, distance and prominence.</li>
  <li>A complete Google Business Profile with the right primary category and real photos is the foundation.</li>
  <li>Ask for reviews and reply to all of them. Never fake or buy reviews.</li>
  <li>Keep name, address and phone identical across the web.</li>
</ul>
`,
  quiz: [
    {
      q: "What are Google's three main local ranking factors?",
      options: [
        "Price, speed and colour",
        "Relevance, distance and prominence",
        "Followers, likes and shares",
        "Budget, bids and Quality Score",
      ],
      answer: 1,
      explain: "Google ranks local results on relevance, distance and prominence.",
    },
    {
      q: "What does NAP stand for in local SEO?",
      options: ["Name, Address, Phone", "New Ads Platform", "Network Access Point", "Name, Age, Profession"],
      answer: 0,
      explain: "Keep the business name, address and phone identical everywhere.",
    },
    {
      q: "A customer leaves an angry review. What is the best response?",
      options: [
        "Delete your Google Business Profile",
        "Ignore it",
        "Reply calmly, apologise where fair and offer to fix the problem",
        "Ask friends to write fake positive reviews",
      ],
      answer: 2,
      explain: "Future customers read replies. A calm, helpful answer builds trust.",
    },
    {
      q: "Which profile setting is the strongest relevance signal?",
      options: ["The cover photo", "The primary category", "The opening hours", "The description length"],
      answer: 1,
      explain: "The primary category tells Google what kind of business you are.",
    },
  ],
};
