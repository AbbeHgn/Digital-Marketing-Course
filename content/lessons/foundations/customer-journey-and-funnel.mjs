export default {
  title: "The customer journey and the marketing funnel",
  description:
    "Learn how people move from never having heard of a brand to buying and recommending it, and how marketers use the funnel to plan the right message for each stage.",
  minutes: 9,
  body: /* html */ `
<p class="lead">Nobody goes from "never heard of you" to "here is my credit card" in one step. People move through stages. If you understand those stages, you know which message, channel and goal fit each moment.</p>

<h2>The marketing funnel</h2>
<p>The funnel is the most common model marketers use to describe the customer journey. It is wide at the top (many people who have never heard of you) and narrow at the bottom (the few who buy). A simple version has four stages:</p>

<div class="funnel">
  <div class="funnel-step s1"><strong>Awareness</strong><span>"I have a problem" or "I have never heard of this brand"</span></div>
  <div class="funnel-step s2"><strong>Consideration</strong><span>"What are my options? Which one fits me?"</span></div>
  <div class="funnel-step s3"><strong>Conversion</strong><span>"I will buy this one" or "I will sign up"</span></div>
  <div class="funnel-step s4"><strong>Loyalty and advocacy</strong><span>"I love it, I will buy again and tell my friends"</span></div>
</div>

<p>You will also hear the shorthand <strong>TOFU, MOFU and BOFU</strong>: top, middle and bottom of the funnel.</p>

<h2>A real-life example</h2>
<p>Meet Sara. She just started running and her knees hurt.</p>
<ol>
  <li><strong>Awareness:</strong> she watches a short video on social media called "3 mistakes new runners make". It is made by a running shoe brand. She did not know the brand before.</li>
  <li><strong>Consideration:</strong> a week later she googles "best running shoes for beginners", reads a comparison article, and watches a review on YouTube. The same brand shows up twice.</li>
  <li><strong>Conversion:</strong> she visits the brand's website, sees free returns and good reviews, and buys. Maybe a retargeting ad with a 10% discount gave her the final push.</li>
  <li><strong>Loyalty:</strong> she gets a helpful email with a training plan, loves the shoes, buys a second pair six months later and recommends them to a friend.</li>
</ol>
<p>Notice how many channels were involved: social video, search, content, website, ads and email. That is why a digital marketer needs to understand the whole journey, not just one channel.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>Each stage needs a different message. Shouting "Buy now!" at someone who has never heard of you rarely works. Teaching or entertaining them first usually does.</p>
</div>

<h2>Matching goals, content and channels to each stage</h2>
<div class="table-wrap">
<table>
  <thead><tr><th>Stage</th><th>Goal</th><th>Typical content</th><th>Typical channels</th><th>What you measure</th></tr></thead>
  <tbody>
    <tr><td>Awareness</td><td>Get noticed by the right people</td><td>Short videos, helpful articles, entertaining posts</td><td>Social media, video ads, influencers, SEO for broad questions</td><td>Reach, impressions, video views</td></tr>
    <tr><td>Consideration</td><td>Become one of the options they compare</td><td>Comparisons, reviews, guides, webinars, case studies</td><td>Search (SEO and ads), email, retargeting</td><td>Clicks, time on site, sign-ups</td></tr>
    <tr><td>Conversion</td><td>Get the sale or lead</td><td>Product pages, offers, testimonials, free trials</td><td>Search ads, retargeting, email, landing pages</td><td>Conversions, conversion rate, cost per acquisition</td></tr>
    <tr><td>Loyalty</td><td>Repeat purchases and recommendations</td><td>Onboarding, tips, loyalty perks, referral programs</td><td>Email, SMS, app, community</td><td>Repeat purchase rate, customer lifetime value, reviews</td></tr>
  </tbody>
</table>
</div>

<h2>The journey is messy in real life</h2>
<p>The funnel is a simplification. Real people jump around: they read reviews, forget about you for a month, see a friend's post, come back through a Google search and buy on their phone. Some marketers draw it as a loop or a "messy middle" instead of a funnel. That is fine. The funnel is a <strong>planning tool</strong>, not a law of nature. Its job is to make sure you have something useful for people at every stage.</p>

<h2>Touchpoints</h2>
<p>Every moment someone interacts with a brand is a <strong>touchpoint</strong>: an ad, a search result, a review, a newsletter, a customer service chat. Good marketers list the touchpoints in the journey and ask: "Is this moment helping the customer move forward, or is it a dead end?"</p>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>Think about the last thing you bought online that cost more than a meal. Write down every touchpoint you remember, from the first time you heard of it to the purchase. Which stage did each one belong to? You will probably find at least five.</p>
</div>

<h2>B2C and B2B journeys</h2>
<p><strong>B2C</strong> (business to consumer) journeys, like Sara's shoes, can take minutes or weeks. <strong>B2B</strong> (business to business) journeys, like a company buying accounting software, often take months and involve several people: a user, a manager and someone who approves the budget. B2B marketing leans more on content, webinars, LinkedIn, email and sales teams. The funnel still applies, it is just longer.</p>

<h2>Summary</h2>
<ul>
  <li>People move through stages: awareness, consideration, conversion and loyalty.</li>
  <li>Each stage needs its own goal, message, channel and metric.</li>
  <li>Real journeys are messy. Use the funnel to plan, not to predict exactly.</li>
  <li>List the touchpoints and make each one move the customer forward.</li>
</ul>
`,
  quiz: [
    {
      q: "Which funnel stage is someone in when they google 'best running shoes for beginners'?",
      options: ["Awareness", "Consideration", "Loyalty", "Advocacy"],
      answer: 1,
      explain:
        "They already know they need shoes and are comparing options. That is consideration.",
    },
    {
      q: "What is the best goal for an awareness campaign?",
      options: [
        "Maximise sales today",
        "Get noticed by the right people",
        "Increase repeat purchases",
        "Collect reviews from customers",
      ],
      answer: 1,
      explain:
        "At the top of the funnel people do not know you yet. The job is to reach the right audience and be remembered.",
    },
    {
      q: "What is a touchpoint?",
      options: [
        "A button on a touchscreen",
        "Any moment someone interacts with a brand",
        "The last click before a purchase",
        "A type of Google Ads campaign",
      ],
      answer: 1,
      explain:
        "Ads, search results, reviews, emails and support chats are all touchpoints.",
    },
    {
      q: "Which metric fits the loyalty stage best?",
      options: ["Impressions", "Video views", "Repeat purchase rate", "Reach"],
      answer: 2,
      explain:
        "Loyalty is about customers coming back, so repeat purchases and lifetime value matter most.",
    },
    {
      q: "How do B2B journeys usually differ from B2C journeys?",
      options: [
        "They are shorter and impulsive",
        "They never use the internet",
        "They are longer and involve several decision makers",
        "They skip the consideration stage",
      ],
      answer: 2,
      explain:
        "Companies buying software or services often take months and need approval from several people.",
    },
  ],
};
