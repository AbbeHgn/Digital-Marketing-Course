export default {
  title: "Owned, earned and paid media: your channel map",
  description:
    "Understand the three types of media every marketer works with, the strengths of each, and how they work together in a real campaign.",
  minutes: 8,
  body: /* html */ `
<p class="lead">There are dozens of digital channels, and new ones appear every year. Instead of memorising them all, professionals sort them into three buckets: <strong>owned</strong>, <strong>earned</strong> and <strong>paid</strong> media. Once you know the buckets, any new platform is easy to place.</p>

<h2>Owned media: the channels you control</h2>
<p>Owned media are channels the brand controls completely.</p>
<ul>
  <li>Your website and blog</li>
  <li>Your email list and newsletter</li>
  <li>Your app</li>
  <li>Your social media profiles (you control what you post, but not the platform's rules or reach)</li>
</ul>
<p><strong>Strength:</strong> it is cheap to use once it exists, and you set the rules. <strong>Weakness:</strong> it takes time to build an audience. A brand new website has no visitors and a new newsletter has no subscribers.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Your website and email list are the only things truly yours. Social platforms can change their algorithm overnight and your reach can drop. That is why smart marketers always try to move followers onto an email list.</p>
</div>

<h2>Earned media: attention you did not pay for</h2>
<p>Earned media is publicity that others give you because you deserved it.</p>
<ul>
  <li>Organic rankings in Google (you earn them with SEO)</li>
  <li>Customer reviews and ratings</li>
  <li>Shares, mentions and word of mouth on social media</li>
  <li>News articles and blog posts that mention you</li>
  <li>Creators who talk about you without being paid</li>
</ul>
<p><strong>Strength:</strong> it is the most trusted form of media, because it comes from someone other than the brand. <strong>Weakness:</strong> you cannot control it or switch it on when you need it.</p>

<h2>Paid media: attention you buy</h2>
<p>Paid media is any placement you pay for.</p>
<ul>
  <li>Search ads (Google Ads, Microsoft Advertising)</li>
  <li>Social ads (Meta, TikTok, LinkedIn, Snapchat, Pinterest)</li>
  <li>Display and video ads across websites and YouTube</li>
  <li>Programmatic ads bought automatically across many sites</li>
  <li>Paid influencer partnerships and sponsored content</li>
</ul>
<p><strong>Strength:</strong> it is fast and scalable. You can reach thousands of exactly the right people tomorrow. <strong>Weakness:</strong> it stops the moment you stop paying, and it gets expensive if you do it badly.</p>

<h2>How the three work together</h2>
<p>The magic happens when the three types feed each other. Here is a typical example for a small online shop:</p>
<ol>
  <li><strong>Paid</strong> social ads bring new visitors to the shop (owned).</li>
  <li>The website offers a 10% discount for joining the newsletter, so visitors become email subscribers (owned).</li>
  <li>Happy customers leave reviews and post about their purchase (earned).</li>
  <li>The shop uses those reviews in its ads (paid), which makes the ads more convincing and cheaper.</li>
  <li>Helpful blog posts start ranking on Google (earned), so the shop needs to buy fewer ads over time.</li>
</ol>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Paid media is like renting attention, owned media is like owning a house, and earned media is your reputation in the neighbourhood. Healthy brands invest in all three.</p>
</div>

<h2>Where shared and hybrid channels fit</h2>
<p>Some people add a fourth bucket, <strong>shared media</strong>, for social media because it mixes owned (your posts), earned (other people's shares) and paid (boosted posts). You might also see the <strong>PESO model</strong>: Paid, Earned, Shared, Owned. Do not worry about the exact labels. The important skill is asking, for any channel: "Do we control it, earn it or pay for it?"</p>

<h2>Choosing channels as a beginner</h2>
<p>New marketers often want to be everywhere. That spreads a small budget too thin. A better approach:</p>
<ol>
  <li>Find out where your target customers already spend time.</li>
  <li>Pick one or two channels that fit the goal and the budget.</li>
  <li>Get those working and measured.</li>
  <li>Only then add the next channel.</li>
</ol>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Pick a brand you like. Find one example of its owned, earned and paid media. Hint: look at its website, search its name plus "review", and check the ad libraries that Meta and Google make public, where you can see the ads any brand is running.</p>
</div>

<h2>Summary</h2>
<ul>
  <li><strong>Owned:</strong> you control it (website, email, app). Cheap to use, slow to grow.</li>
  <li><strong>Earned:</strong> others give it to you (reviews, SEO rankings, shares, press). Most trusted, hardest to control.</li>
  <li><strong>Paid:</strong> you buy it (ads, sponsorships). Fast and scalable, stops when the money stops.</li>
  <li>The best strategies use paid to kick-start, owned to keep and earned to multiply.</li>
</ul>
`,
  quiz: [
    {
      q: "A customer writes a glowing review of your product on their blog without being paid. Which type of media is that?",
      options: ["Owned", "Earned", "Paid", "Programmatic"],
      answer: 1,
      explain: "You did not pay for it and you do not control it. You earned it.",
    },
    {
      q: "What is the main weakness of paid media?",
      options: [
        "It cannot be targeted",
        "It is impossible to measure",
        "It stops working when you stop paying",
        "It takes years to build",
      ],
      answer: 2,
      explain:
        "Paid media is fast and scalable, but the traffic disappears when the budget does.",
    },
    {
      q: "Why do marketers try to move social media followers onto an email list?",
      options: [
        "Emails are always free to send to anyone",
        "The email list is owned, so platform algorithm changes cannot take it away",
        "Social media is illegal for marketing",
        "Email has no rules about consent",
      ],
      answer: 1,
      explain:
        "Social reach depends on the platform. Your email list is yours, as long as people consented to join it.",
    },
    {
      q: "Your blog posts start ranking high on Google for free. Which type of media is that traffic?",
      options: ["Paid", "Owned only", "Earned", "Shared only"],
      answer: 2,
      explain:
        "The blog itself is owned, but organic rankings are earned by making the best content. The traffic from rankings is earned media.",
    },
  ],
};
