export default {
  title: "Connected TV, digital audio and digital out-of-home",
  description:
    "Programmatic beyond the browser: connected TV and streaming ads (Netflix, Prime Video, YouTube on TV, FAST channels), digital audio and podcast ads, and programmatic digital out-of-home, with buying and measurement tips.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Programmatic is no longer just banners on websites. The fastest-growing areas are the big screen in the living room, the audio in people's ears and the digital screens on the street. They combine the impact of traditional media with the buying and targeting tools of digital.</p>

<h2>Connected TV (CTV)</h2>
<p><strong>Connected TV</strong> means TV content streamed over the internet to a TV screen, through smart TVs, streaming sticks and boxes or game consoles. Related terms:</p>
<ul>
  <li><strong>OTT</strong> (over-the-top): streaming video delivered over the internet on any device, not just TVs.</li>
  <li><strong>AVOD</strong> (ad-supported video on demand): streaming with ads, like the ad tiers of Netflix, Disney+, HBO Max and Prime Video (which made ads the default in many countries), and broadcasters' own streaming services (in Sweden, for example, TV4 Play).</li>
  <li><strong>FAST</strong> (free ad-supported streaming TV): free linear-style channels, like Pluto TV, Samsung TV Plus and Rakuten TV.</li>
  <li><strong>YouTube on TV screens:</strong> a large and growing share of YouTube viewing happens on TVs.</li>
</ul>

<h3>Why advertisers love CTV</h3>
<ul>
  <li>Big screen, sound on, full attention and mostly non-skippable ads: high completion rates.</li>
  <li>Reach audiences who no longer watch linear TV, especially younger viewers.</li>
  <li>Digital buying: target by household data, location, content and time, and buy programmatically.</li>
  <li>Better measurement than linear TV: completion, reach, frequency, and links to web visits and sales.</li>
</ul>

<h3>Challenges</h3>
<ul>
  <li>Higher CPMs than online video.</li>
  <li>Fragmentation: audiences spread across many apps and services.</li>
  <li>Frequency control across services can be hard, so the same ad may repeat too often.</li>
  <li>Fraud risk from fake CTV apps and devices; buy through trusted deals and verification.</li>
</ul>
<p>CTV is often bought through programmatic guaranteed and PMP deals with streaming services, or via DSPs such as The Trade Desk, DV360 and Amazon DSP (which has Prime Video inventory).</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>On CTV, nobody clicks. Measure it like TV plus: reach, frequency and completion rate, and then its effect on website visits, branded search and sales (through household matching, lift studies or geo tests).</p>
</div>

<h2>Digital audio</h2>
<p>Audio reaches people during moments when screens cannot: commuting, working out, cooking, working.</p>
<ul>
  <li><strong>Music streaming:</strong> ads on the free tiers of services like Spotify, bought through the platform's own ad tools or programmatically.</li>
  <li><strong>Podcasts:</strong> host-read ads (personal, trusted, usually sold directly) and dynamically inserted ads (added automatically by targeting, bought programmatically).</li>
  <li><strong>Digital radio and online radio streams.</strong></li>
</ul>
<p>Audio tips: mention the brand early and often, write for the ear (short sentences, no long URLs), use a simple call to action and consider a companion display banner where available. Measure with reach, listen-through rate, brand lift, promo codes and podcast-specific attribution.</p>

<h2>Digital out-of-home (DOOH)</h2>
<p><strong>DOOH</strong> means digital screens in public places: billboards, train stations, airports, malls, bus shelters, gyms and shops. With <strong>programmatic DOOH</strong> you can buy screens through a DSP and trigger ads based on:</p>
<ul>
  <li><strong>Location:</strong> screens near your stores.</li>
  <li><strong>Time:</strong> breakfast products in the morning, takeaway in the evening.</li>
  <li><strong>Weather:</strong> umbrellas when it rains, ice cream when it is above 22 °C.</li>
  <li><strong>Events and data:</strong> live sports scores, traffic, countdowns.</li>
</ul>
<p>DOOH is unskippable and builds fame. Measurement uses estimated audience counts (from mobility data), brand lift, and footfall or sales studies in exposed vs unexposed areas.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>CTV, audio and DOOH work best as part of a <strong>cross-channel</strong> plan: a CTV ad in the evening, a podcast ad on the commute next morning, a DOOH screen near the store, then a social ad and a search ad when the person is ready. Plan the same idea across screens.</p>
</div>

<div class="callout try">
  <p class="callout-title">Try it</p>
  <p>For one day, count every ad you notice on TV or streaming, in audio and on screens in public places. Which brands appeared in more than one place? Did seeing them several times change your attention?</p>
</div>

<h2>Summary</h2>
<ul>
  <li>CTV brings TV-style impact with digital buying and better measurement; watch CPMs, fragmentation, frequency and fraud.</li>
  <li>Digital audio (music, podcasts) reaches people away from screens; write for the ear.</li>
  <li>Programmatic DOOH triggers ads by location, time, weather and data.</li>
  <li>Measure these channels with reach, completion, brand lift and sales effects, not clicks.</li>
</ul>
`,
  quiz: [
    {
      q: "What is connected TV (CTV)?",
      options: [
        "TV antennas",
        "Streaming TV content over the internet to a TV screen",
        "Cable TV only",
        "Watching TV on a phone only",
      ],
      answer: 1,
      explain: "CTV is internet-streamed content on TV screens.",
    },
    {
      q: "What does FAST stand for?",
      options: [
        "Fast Ad Serving Technology",
        "Free ad-supported streaming TV",
        "Full Audience Size Targeting",
        "Frequency And Spend Tracking",
      ],
      answer: 1,
      explain: "FAST channels are free, linear-style streaming channels with ads.",
    },
    {
      q: "Why should you not judge CTV ads by clicks?",
      options: [
        "Clicks are too expensive",
        "People rarely or cannot click on a TV ad, so measure reach, completion and effect on visits and sales",
        "CTV ads are invisible",
        "Clicks are illegal on TV",
      ],
      answer: 1,
      explain: "CTV is measured more like TV, plus digital effects.",
    },
    {
      q: "Which is an example of programmatic DOOH triggering?",
      options: [
        "Showing umbrella ads on screens when it rains",
        "Sending an email newsletter",
        "Boosting an Instagram post",
        "Writing a blog post",
      ],
      answer: 0,
      explain: "DOOH can be triggered by weather, time, location and live data.",
    },
  ],
};
