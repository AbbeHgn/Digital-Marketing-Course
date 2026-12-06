export default {
  title: "The ad tech stack: DSPs, SSPs, ad exchanges and ad servers",
  description:
    "The programmatic ad tech ecosystem explained simply: DSPs, SSPs, ad exchanges, ad servers, header bidding, data platforms and clean rooms, with examples like The Trade Desk, DV360 and Google Ad Manager.",
  minutes: 12,
  body: /* html */ `
<p class="lead">The programmatic world is famous for its confusing diagrams full of logos, often called the "LUMAscape". Underneath, it is simpler than it looks: buyers on one side, sellers on the other, and marketplaces and tools in between. This lesson walks through each piece.</p>

<h2>The basic chain</h2>
<p><strong>Advertiser → (agency) → DSP → ad exchange / SSP → publisher → the person seeing the ad</strong></p>

<h2>The buy side</h2>
<h3>Demand-side platform (DSP)</h3>
<p>A <strong>DSP</strong> is the software advertisers and agencies use to buy impressions. In a DSP you set budgets, targeting, bids, frequency caps and brand safety rules, upload creatives and read reports. The DSP connects to many exchanges and evaluates billions of ad opportunities a day, bidding on the ones that fit.</p>
<p>Well-known DSPs: <strong>The Trade Desk</strong> (the largest independent DSP), <strong>Google Display &amp; Video 360</strong> (DV360), <strong>Amazon DSP</strong>, plus others like StackAdapt, Yahoo DSP and Adform (popular in the Nordics and Europe).</p>

<h3>Advertiser ad server</h3>
<p>An <strong>advertiser ad server</strong> (such as Google's Campaign Manager 360) hosts the creatives, counts impressions and clicks independently of the media seller, and tracks conversions across all campaigns. It is the advertiser's own record of delivery.</p>

<h2>The sell side</h2>
<h3>Supply-side platform (SSP)</h3>
<p>An <strong>SSP</strong> is the software publishers use to sell their ad space to many buyers at once and get the best price. It sets floor prices (minimum prices), manages deals and controls which advertisers are allowed. Examples: Google Ad Manager (including its AdX exchange), Magnite, PubMatic, Index Exchange, OpenX and Equativ.</p>

<h3>Ad exchange</h3>
<p>An <strong>ad exchange</strong> is the marketplace where the auction actually happens, connecting DSPs and SSPs. Today most SSPs include their own exchange, so the terms are often used together.</p>

<h3>Publisher ad server</h3>
<p>The publisher's ad server (Google Ad Manager is the most common) decides which ad to show in each slot: a directly sold campaign, a programmatic deal or the open auction winner.</p>

<h3>Header bidding</h3>
<p><strong>Header bidding</strong> lets publishers offer each impression to several SSPs at the same time before calling their ad server, instead of one after the other. It increased competition and publisher revenue. <strong>Prebid</strong> is the widely used open-source header bidding solution.</p>

<div class="callout key">
  <p class="callout-title">Key idea</p>
  <p>The buyer uses a <strong>DSP</strong>, the seller uses an <strong>SSP</strong>, and they meet in an <strong>exchange</strong>. Everything else (data, verification, ad servers) supports those three.</p>
</div>

<h2>Data and identity</h2>
<ul>
  <li><strong>CDP</strong> (customer data platform): a company's own system for collecting and unifying first-party customer data, which can feed audiences to DSPs.</li>
  <li><strong>DMP</strong> (data management platform): older systems built around third-party cookies, now much less important.</li>
  <li><strong>Data clean rooms:</strong> secure environments where two companies (for example a brand and a retailer or publisher) can match their data for targeting and measurement without sharing raw personal data.</li>
  <li><strong>Identity solutions:</strong> alternatives to third-party cookies, such as Unified ID 2.0 (based on hashed, consented email addresses) and LiveRamp's RampID.</li>
</ul>

<h2>Verification</h2>
<p>Independent companies such as <strong>Integral Ad Science (IAS)</strong> and <strong>DoubleVerify</strong> check whether ads were viewable, shown to humans rather than bots, and placed in brand-safe content. More in a later lesson.</p>

<h2>Google's role and the 2026 antitrust ruling</h2>
<p>Google is unusually present on both sides: DV360 on the buy side, AdX and Google Ad Manager on the sell side. In 2025 a US federal court found that Google had illegally monopolised parts of the publisher ad tech market. In September 2026 the court decided on remedies: Google was not forced to sell its AdX exchange, but must follow behavioural rules on interoperability, data sharing and non-discrimination under court supervision. The details will shape the market in the coming years, so it is worth following the news.</p>

<h2>Fees in the supply chain</h2>
<p>Every layer takes a cut: agency fee, DSP fee, data costs, verification costs, SSP fee. <strong>Supply path optimisation (SPO)</strong> means buying through fewer, more direct routes to publishers to cut fees and improve quality. Tools like <strong>ads.txt</strong> and <strong>sellers.json</strong> (industry standards from IAB Tech Lab) let buyers check who is authorised to sell a publisher's inventory.</p>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Visit any big news site and add "/ads.txt" to the domain (for example example.com/ads.txt). You will see the list of companies authorised to sell its ad space. It is a quick, real look at the ad tech supply chain.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>DSPs (buyers) and SSPs (sellers) meet in ad exchanges; ad servers deliver and count ads.</li>
  <li>Header bidding (Prebid) lets publishers run auctions across many SSPs at once.</li>
  <li>CDPs, clean rooms and identity solutions handle data; IAS and DoubleVerify verify quality.</li>
  <li>Each layer takes fees; supply path optimisation, ads.txt and sellers.json improve efficiency and transparency.</li>
</ul>
`,
  quiz: [
    {
      q: "Which platform do publishers use to sell their ad space to many buyers?",
      options: ["DSP", "SSP", "CRM", "CMS"],
      answer: 1,
      explain: "SSP = supply-side platform.",
    },
    {
      q: "Which of these is a demand-side platform?",
      options: ["The Trade Desk", "Prebid", "ads.txt", "WordPress"],
      answer: 0,
      explain: "The Trade Desk is the largest independent DSP.",
    },
    {
      q: "What is header bidding?",
      options: [
        "Bidding on headlines",
        "Offering each impression to several SSPs at the same time before the ad server decides",
        "A type of search ad",
        "Paying for the top of a newsletter",
      ],
      answer: 1,
      explain: "It increases competition for publishers' inventory.",
    },
    {
      q: "What does ads.txt help with?",
      options: [
        "Writing ad copy",
        "Showing which companies are authorised to sell a publisher's inventory",
        "Blocking all ads",
        "Counting video views",
      ],
      answer: 1,
      explain: "It helps buyers avoid unauthorised resellers and fraud.",
    },
    {
      q: "What is a data clean room?",
      options: [
        "An office cleaning service",
        "A secure environment where companies match data without sharing raw personal data",
        "A database of clean websites",
        "A spam filter",
      ],
      answer: 1,
      explain: "Clean rooms enable privacy-safe data collaboration.",
    },
  ],
};
