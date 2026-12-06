// Printable cheat sheets. Each has a slug (URL), title, icon, description and an HTML body.
// Keep bodies scannable: short checklists, tables and formulas, no long paragraphs.
export default [
  {
    slug: "metrics-and-formulas",
    icon: "🧮",
    title: "Metrics and formulas",
    description: "Every number a digital marketer is expected to calculate, with the formula and what a good value looks like.",
    body: `
<h2>Traffic and engagement</h2>
<table class="sheet-table">
<tr><th>Metric</th><th>Formula</th><th>Use it for</th></tr>
<tr><td>Click-through rate (CTR)</td><td>Clicks ÷ Impressions × 100</td><td>How appealing an ad or result is</td></tr>
<tr><td>Conversion rate (CVR)</td><td>Conversions ÷ Visits (or clicks) × 100</td><td>How well a page or funnel turns visitors into customers</td></tr>
<tr><td>Engagement rate (GA4)</td><td>Engaged sessions ÷ Sessions × 100</td><td>Replaces bounce rate; engaged = 10 s+, 2+ pages or a key event</td></tr>
<tr><td>Frequency</td><td>Impressions ÷ Reach</td><td>Ad fatigue checks; watch when results fall as frequency rises</td></tr>
</table>
<h2>Cost and return</h2>
<table class="sheet-table">
<tr><th>Metric</th><th>Formula</th><th>Notes</th></tr>
<tr><td>CPM</td><td>Spend ÷ Impressions × 1,000</td><td>Price of a thousand impressions</td></tr>
<tr><td>CPC</td><td>Spend ÷ Clicks</td><td></td></tr>
<tr><td>CPA (cost per acquisition)</td><td>Spend ÷ Conversions</td><td>Define "conversion" before comparing</td></tr>
<tr><td>ROAS</td><td>Revenue from ads ÷ Ad spend</td><td>Revenue, not profit</td></tr>
<tr><td>Break-even ROAS</td><td>1 ÷ Contribution margin</td><td>40% margin → 2.5; 28% margin → 3.57</td></tr>
<tr><td>POAS</td><td>Gross profit from ads ÷ Ad spend</td><td>Above 1 = profitable before overheads</td></tr>
<tr><td>MER (marketing efficiency ratio)</td><td>Total revenue ÷ Total marketing spend</td><td>Blended; attribution cannot inflate it</td></tr>
<tr><td>Marginal ROAS</td><td>Extra revenue ÷ Extra spend (between two spend levels)</td><td>Decides whether to spend more</td></tr>
<tr><td>Blended CAC</td><td>All marketing + sales cost ÷ New customers</td><td>Paid CAC uses paid spend only</td></tr>
</table>
<h2>Customer value</h2>
<table class="sheet-table">
<tr><th>Metric</th><th>Formula</th><th>Notes</th></tr>
<tr><td>Average order value (AOV)</td><td>Revenue ÷ Orders</td><td></td></tr>
<tr><td>Contribution margin per order</td><td>AOV − product cost − shipping − fees − returns</td><td>What marketing is paid from</td></tr>
<tr><td>LTV (simple)</td><td>Margin per order × Orders per year × Years retained</td><td>Use cohorts for the real curve</td></tr>
<tr><td>LTV (subscription)</td><td>Monthly margin ÷ Monthly churn</td><td>5% churn → 20-month average life</td></tr>
<tr><td>LTV : CAC</td><td>LTV ÷ CAC</td><td>3 : 1 is the common target; depends on payback</td></tr>
<tr><td>CAC payback (months)</td><td>CAC ÷ Monthly margin per customer</td><td>Under 12 months is comfortable for most</td></tr>
<tr><td>Churn rate</td><td>Customers lost in period ÷ Customers at start × 100</td><td></td></tr>
</table>
<h2>Testing</h2>
<table class="sheet-table">
<tr><th>Term</th><th>Rule of thumb</th></tr>
<tr><td>Minimum detectable effect (MDE)</td><td>The smallest lift worth detecting. Smaller MDE = far more traffic needed (halving MDE ≈ 4× sample)</td></tr>
<tr><td>Significance (alpha)</td><td>0.05 standard. Means 1 in 20 "winners" is noise when there is no true effect</td></tr>
<tr><td>Power</td><td>80% standard. Below it, you miss real wins</td></tr>
<tr><td>Sample size per variant (approx.)</td><td>16 × p(1−p) ÷ (p × MDE)², p = baseline rate, MDE as a relative lift</td></tr>
<tr><td>Run time</td><td>Whole weeks (at least 1, ideally 2+), never stop at first significance</td></tr>
</table>
<h2>Quick mental maths</h2>
<ul class="checklist">
<li>ROAS 4 with 25% margin is break-even, not a win.</li>
<li>A 10% better conversion rate at the same spend is a 10% lower CPA.</li>
<li>Doubling spend almost never doubles sales. Expect 30 to 70% more, then check marginal ROAS.</li>
<li>Payback and margin matter more than ROAS when comparing channels.</li>
</ul>`,
  },
  {
    slug: "seo-checklist",
    icon: "🔎",
    title: "SEO checklist",
    description: "On-page, technical and content checks for a page or a whole site, in the order an SEO would run them.",
    body: `
<h2>Before you write</h2>
<ul class="checklist">
<li>One primary search intent per page (learn, compare, buy, find). Check what already ranks: the results tell you the intent.</li>
<li>Entity and topic clear: who or what is this page about, and what question does it answer completely?</li>
<li>Would this page exist if search engines did not? If not, rethink it.</li>
</ul>
<h2>On the page</h2>
<ul class="checklist">
<li>Title tag: main topic first, under about 60 characters, unique on the site.</li>
<li>Meta description: a real summary with a reason to click (Google may rewrite it).</li>
<li>One H1 that matches the title's meaning; H2s that mirror the sub-questions people ask.</li>
<li>Answer the main question in the first 100 words. Then go deeper.</li>
<li>Show experience: first-hand detail, data, named authors, dates, sources (E-E-A-T).</li>
<li>Images: descriptive file names, alt text, modern formats (WebP or AVIF), sized attributes.</li>
<li>Internal links to and from related pages with descriptive anchor text.</li>
<li>Structured data (JSON-LD) that matches visible content: Article, Product, FAQ where eligible, Organization, BreadcrumbList.</li>
</ul>
<h2>Technical</h2>
<ul class="checklist">
<li>Page returns 200, is in the XML sitemap, is not blocked by robots.txt and has no noindex.</li>
<li>Self-referencing canonical; duplicates (parameters, filters, http/https, trailing slash) point to one URL.</li>
<li>Core Web Vitals pass at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (check CrUX in Search Console, not only lab tests).</li>
<li>Content visible in the raw HTML or rendered reliably; test with the URL Inspection tool.</li>
<li>Mobile first: same content and links on mobile as desktop.</li>
<li>Redirects: 301 to the final URL, no chains, no loops.</li>
<li>hreflang for language or country versions, with return links and x-default.</li>
<li>Faceted navigation controlled (canonical, noindex or robots rules) so crawl budget is not wasted.</li>
</ul>
<h2>Authority and AI search</h2>
<ul class="checklist">
<li>Earn links and mentions from relevant, trusted sites: original data, tools, expert quotes, digital PR.</li>
<li>Consistent brand facts everywhere (name, address, descriptions): entities are built from many sources.</li>
<li>Make facts quotable: clear statements, tables, definitions, named sources. AI Overviews and AI Mode cite pages that answer sub-questions (query fan-out).</li>
<li>Measure AI visibility: track branded search, citations in AI answers, and Search Console performance for AI features where available.</li>
<li>llms.txt is not used by Google; normal crawlability is what matters.</li>
</ul>
<h2>Monthly routine</h2>
<ul class="checklist">
<li>Search Console: coverage errors, pages dropping out of the index, manual actions, CWV status.</li>
<li>Top pages: clicks, impressions, position, CTR; refresh pages that slipped.</li>
<li>Log files (large sites): where is Googlebot spending its crawl?</li>
<li>Competitor gaps: topics they rank for that you do not.</li>
</ul>`,
  },
  {
    slug: "google-ads-checklist",
    icon: "📣",
    title: "Google Ads account checklist",
    description: "Setup, structure and weekly optimisation for Search, Performance Max and Demand Gen.",
    body: `
<h2>Account foundations</h2>
<ul class="checklist">
<li>Conversion tracking verified: primary actions (purchase, lead) vs secondary (observe only). Enhanced conversions on. Consent mode set up for EU visitors.</li>
<li>Conversion values reflect profit or lead quality where possible; import offline conversions (CRM stages, qualified leads) for B2B.</li>
<li>Google Analytics 4 linked, auto-tagging on, and the account's time zone and currency correct.</li>
<li>Billing, access roles and change history reviewed. Brand exclusions, negative keyword lists and placement exclusions shared at account level.</li>
</ul>
<h2>Search campaigns</h2>
<ul class="checklist">
<li>Structure by intent and economics, not by match type: brand, generic, competitor, with separate budgets where margins differ.</li>
<li>Smart Bidding (tCPA or tROAS) once a campaign has roughly 30+ conversions in 30 days; Maximize Conversions or Value while learning.</li>
<li>Broad match only with Smart Bidding and a strong negative list; review the search terms report weekly.</li>
<li>Responsive search ads with 10+ unique headlines, pinning only where the message must appear. Ad strength "Good" or better.</li>
<li>All relevant assets: sitelinks, callouts, structured snippets, images, call and location where they fit.</li>
<li>AI Max for Search: test with brand and URL exclusions on, and check the search term and landing page reports for drift.</li>
</ul>
<h2>Performance Max</h2>
<ul class="checklist">
<li>Clean feed (Merchant Center) with correct titles, GTINs, prices and availability.</li>
<li>Asset groups by product category or audience theme, each with full creative (5+ images, logos, video; Google will auto-generate video otherwise).</li>
<li>Brand exclusions on if you run a separate brand Search campaign. Campaign-level negative keywords applied.</li>
<li>Audience signals and search themes from your best customers and converting terms.</li>
<li>Review: asset group performance, placement reports, channel distribution, and new-customer vs existing split.</li>
</ul>
<h2>Weekly optimisation routine</h2>
<ul class="checklist">
<li>Search terms: add negatives, spot new intents.</li>
<li>Budgets: lost impression share (budget) on profitable campaigns? Raise. Lost IS (rank) on weak ones? Improve quality or bids.</li>
<li>Bid targets: move tROAS or tCPA in steps of 10 to 20% at most, then wait at least a week.</li>
<li>Quality Score components: expected CTR, ad relevance, landing page experience. Fix the lowest.</li>
<li>Recommendations tab: judge each one; do not auto-apply without review.</li>
<li>Pacing: Google can spend up to 2× the average daily budget in a day but no more than 30.4× in a month. Plan for campaign total budgets on fixed-length promotions.</li>
</ul>
<h2>Before a big change</h2>
<ul class="checklist">
<li>Will it restart learning? Large budget or target shifts, new conversion actions and structure changes do.</li>
<li>Can you test it? Use Experiments (drafts and custom experiments) for bid strategies and landing pages.</li>
<li>Have you written down the hypothesis and the date so you can judge it later?</li>
</ul>`,
  },
  {
    slug: "meta-ads-checklist",
    icon: "📱",
    title: "Meta Ads checklist",
    description: "Facebook and Instagram advertising: setup, learning phase, creative testing and scaling rules.",
    body: `
<h2>Setup</h2>
<ul class="checklist">
<li>Pixel plus Conversions API (server-side) with event deduplication; event match quality checked.</li>
<li>Domain verified; priority events configured; data sharing settings reviewed.</li>
<li>Attribution setting known for every report: default is 7-day click, 1-day engaged view (engage-through) and 1-day view. From March 2026 "click" counts link clicks only. Use Incremental attribution to see what Meta estimates it caused.</li>
<li>Product catalog connected and healthy for Advantage+ sales campaigns.</li>
</ul>
<h2>Structure</h2>
<ul class="checklist">
<li>Fewer, bigger ad sets: the learning phase needs about 50 optimisation events in 7 days per ad set.</li>
<li>Advantage+ audiences and placements as the default; use exclusions (existing customers) when you want new customers.</li>
<li>Optimise for the event you actually want, as far down the funnel as volume allows.</li>
<li>Separate prospecting from retargeting only when you need different budgets or messages; be honest about retargeting's low incrementality.</li>
</ul>
<h2>Creative</h2>
<ul class="checklist">
<li>Creative is the main targeting lever. Test concepts (angles) before variations (colours, text).</li>
<li>Formats per placement: 9:16 video for Reels and Stories, 4:5 or 1:1 for feeds. Design for sound off, hook in the first 2 seconds.</li>
<li>Mix: UGC-style, product demo, social proof, problem-solution, founder story, offer.</li>
<li>Refresh when frequency climbs and CTR and CVR fall together (fatigue). Keep winning concepts and iterate on them.</li>
<li>Advantage+ creative enhancements: check what is switched on; turn off any that break brand rules.</li>
</ul>
<h2>Reading results</h2>
<ul class="checklist">
<li>Compare with your own analytics and total revenue (MER). Meta's numbers include view-through and engage-through conversions.</li>
<li>Judge over at least 7 days and full weeks; results shift for days after changes.</li>
<li>Breakdowns: placement, age, region, creative. Cut only clear, consistent losers.</li>
<li>Run a conversion lift or geo test at least once a year to calibrate.</li>
</ul>
<h2>Scaling</h2>
<ul class="checklist">
<li>Raise budgets 20% or less at a time, not more often than every few days, to stay out of learning.</li>
<li>Scale horizontally with new creative concepts and new audiences, not only bigger budgets.</li>
<li>Watch marginal CPA, not the average. If the last budget increase did not add sales, pull back.</li>
<li>Use cost caps or ROAS floors once you know your break-even; expect lower delivery.</li>
</ul>`,
  },
  {
    slug: "measurement-setup",
    icon: "📊",
    title: "Measurement setup checklist",
    description: "GA4, tagging, consent, conversion imports and the testing calendar that make numbers trustworthy.",
    body: `
<h2>Tagging</h2>
<ul class="checklist">
<li>One Google tag (or Tag Manager container) on every page, firing once. Check with Tag Assistant.</li>
<li>Consent mode v2 implemented through your consent banner: ad_storage, analytics_storage, ad_user_data, ad_personalization. Advanced mode (cookieless pings) only after legal review.</li>
<li>Consider server-side tagging or Google tag gateway for durability against browser tracking limits.</li>
<li>UTM convention written down: lowercase, fixed vocabulary for source and medium, campaign names that match the ad platforms.</li>
</ul>
<h2>GA4</h2>
<ul class="checklist">
<li>Data retention set to 14 months. Internal traffic and unwanted referrals excluded. Google Signals decision made.</li>
<li>Key events defined and matching the business: purchase (with value and currency), generate_lead, sign_up. Not scroll or page views.</li>
<li>E-commerce events (view_item, add_to_cart, begin_checkout, purchase) with items arrays validated in DebugView.</li>
<li>Attribution: default reports are data-driven; compare with last click and first click in the model comparison report. Lookback windows: 30 or 90 days acquisition, 90 days other.</li>
<li>Google Ads link with auto-tagging; export to BigQuery before you need it.</li>
</ul>
<h2>Ad platform conversions</h2>
<ul class="checklist">
<li>Enhanced conversions (Google) and Conversions API (Meta) with hashed first-party data.</li>
<li>Offline conversion import for leads that become sales; value rules for lead quality.</li>
<li>Know each platform's attribution window and whether view-through is counted before comparing CPAs.</li>
</ul>
<h2>The measurement stack</h2>
<table class="sheet-table">
<tr><th>Question</th><th>Tool</th><th>Cadence</th></tr>
<tr><td>What happened today or this week?</td><td>Platform reports, GA4 (attribution)</td><td>Daily or weekly</td></tr>
<tr><td>Did the ads actually cause the sales?</td><td>Incrementality tests: geo, conversion lift, holdout</td><td>Quarterly for the biggest channels</td></tr>
<tr><td>How should next year's budget be split?</td><td>Marketing mix modelling (e.g. Meridian)</td><td>Quarterly or annual refresh</td></tr>
<tr><td>Is the business getting more efficient?</td><td>MER, blended CAC, payback, cohorts</td><td>Monthly</td></tr>
</table>
<h2>Sanity checks</h2>
<ul class="checklist">
<li>Sum of platform-reported conversions vs real orders: a ratio well above 1 means heavy double counting.</li>
<li>Any channel whose reported ROAS jumps when you change windows is being flattered by the window.</li>
<li>Consent rate and modelled share known, so you can explain data gaps.</li>
<li>A one-page measurement plan exists: objective, KPI, data source, owner, review date.</li>
</ul>`,
  },
  {
    slug: "cro-and-testing",
    icon: "🧪",
    title: "CRO and experimentation checklist",
    description: "From research to a trustworthy test result: hygiene rules, prioritisation and what to test first.",
    body: `
<h2>Research first</h2>
<ul class="checklist">
<li>Quantitative: funnel drop-offs in GA4, device and browser splits, site search terms, form field errors.</li>
<li>Qualitative: session recordings, heatmaps, on-site polls ("What stopped you today?"), customer interviews, support tickets, reviews.</li>
<li>Heuristic walk-through: clarity, relevance, friction, anxiety, distraction, urgency on each key page.</li>
<li>Write hypotheses: "Because we saw [evidence], we believe [change] will [outcome] for [who]. We will know when [metric]."</li>
</ul>
<h2>Prioritise</h2>
<ul class="checklist">
<li>Score ideas (for example PIE or ICE: potential or impact, confidence, ease). Favour high-traffic, high-value pages.</li>
<li>Bigger changes on pages with less traffic (you can only detect big effects there); small refinements where traffic is huge.</li>
<li>One primary metric per test, chosen before launch, plus guardrails (revenue per visitor, refunds, speed).</li>
</ul>
<h2>Test hygiene</h2>
<ul class="checklist">
<li>Calculate sample size before launch (baseline rate, MDE, 95% confidence, 80% power). Do not start a test you cannot finish.</li>
<li>Run full weeks; include at least one full business cycle. Do not peek and stop early at the first green number.</li>
<li>Check for sample ratio mismatch (traffic split far from plan) before reading results.</li>
<li>Exclude bots and internal traffic; test the variant on every device and browser first.</li>
<li>Segment after the test only as a source of new hypotheses, not to declare a win in one segment.</li>
<li>Expect the winner's curse: a real lift is often smaller than the test showed.</li>
<li>Document every test: hypothesis, screenshots, dates, result, decision, learnings.</li>
</ul>
<h2>Usually worth testing</h2>
<ul class="checklist">
<li>Value proposition and headline clarity above the fold.</li>
<li>Price presentation, shipping thresholds, bundles and anchoring (within the 30-day lowest price rule for discounts in the EU).</li>
<li>Form length, field order, guest checkout, payment methods, trust signals near the action.</li>
<li>Page speed: fix it, do not test it.</li>
</ul>
<h2>Never do</h2>
<ul class="checklist">
<li>Fake countdowns, invented scarcity, pre-ticked add-ons, hidden costs, hard-to-cancel flows. They are dark patterns and increasingly illegal in the EU.</li>
<li>Call something a win without statistical evidence and a business-relevant effect size.</li>
</ul>`,
  },
  {
    slug: "email-marketing",
    icon: "✉️",
    title: "Email marketing checklist",
    description: "Deliverability, list building, the automated flows every business needs and how to read email metrics.",
    body: `
<h2>Deliverability</h2>
<ul class="checklist">
<li>SPF, DKIM and DMARC set up on your sending domain (required by Gmail and Yahoo for bulk senders).</li>
<li>One-click unsubscribe (list-unsubscribe header) and a visible unsubscribe link in every message.</li>
<li>Spam complaint rate under 0.1% (stay under 0.3% at all times); remove hard bounces immediately.</li>
<li>Warm up new domains or IPs gradually. Send to engaged subscribers first.</li>
<li>Sunset policy: stop emailing people who have not opened or clicked in 6 to 12 months, after a re-engagement attempt.</li>
</ul>
<h2>Consent and law</h2>
<ul class="checklist">
<li>Clear opt-in (no pre-ticked boxes). Keep a record of when and how each person consented.</li>
<li>Existing-customer exception for similar products in many EU countries; still offer opt-out at collection.</li>
<li>Sender identity and postal address in the footer. Honour unsubscribes fast.</li>
</ul>
<h2>Flows to build first</h2>
<table class="sheet-table">
<tr><th>Flow</th><th>Trigger</th><th>Why it matters</th></tr>
<tr><td>Welcome series (3 to 5 emails)</td><td>New subscriber</td><td>Highest engagement you will ever get; set expectations, tell the story, first offer</td></tr>
<tr><td>Abandoned cart or checkout</td><td>Cart started, no purchase in 1 to 4 hours</td><td>Recovers a meaningful share of lost orders</td></tr>
<tr><td>Browse abandonment</td><td>Viewed product, no cart</td><td>Softer nudge, lower volume caps</td></tr>
<tr><td>Post-purchase</td><td>Order placed or delivered</td><td>Reduce anxiety, teach usage, ask for a review, cross-sell</td></tr>
<tr><td>Win-back</td><td>No purchase in X days (based on your repurchase cycle)</td><td>Cheaper than acquiring a new customer</td></tr>
<tr><td>Lead nurture (B2B)</td><td>Content download or demo request</td><td>Moves leads towards sales conversations</td></tr>
</table>
<h2>Each email</h2>
<ul class="checklist">
<li>One goal, one main call to action. Subject line under about 50 characters; preview text that adds to it.</li>
<li>Mobile first: single column, readable at 16 px, buttons big enough for thumbs.</li>
<li>Plain-text version, alt text on images, no image-only emails.</li>
<li>Personalise with real data (name, last product, location); segment by behaviour, not only demographics.</li>
<li>Test send to yourself; check links, UTMs and rendering in Gmail, Outlook and Apple Mail.</li>
</ul>
<h2>Reading metrics</h2>
<ul class="checklist">
<li>Open rate is inflated by Apple Mail Privacy Protection. Trend it, but decide on clicks, conversions and revenue per recipient.</li>
<li>Click-to-open rate judges the content; click rate judges the subject line plus content.</li>
<li>Measure flows with a holdout group to see the real incremental revenue.</li>
<li>List growth rate minus churn (unsubscribes, bounces, complaints) is the health number.</li>
</ul>`,
  },
  {
    slug: "campaign-launch",
    icon: "🚀",
    title: "Campaign launch checklist",
    description: "The media planning and coordination steps before, during and after a multi-channel campaign.",
    body: `
<h2>Brief (before anything is built)</h2>
<ul class="checklist">
<li>Business objective and one primary KPI with a target number and a date.</li>
<li>Audience: who, what they currently think, what we want them to think and do.</li>
<li>Single-minded message and proof. Mandatory elements (brand assets, legal lines).</li>
<li>Budget, flight dates, markets, languages, channels and the reason for each channel.</li>
<li>Measurement plan: how success will be judged (attribution, lift test, MMM, sales data), and what "stop" looks like.</li>
</ul>
<h2>Plan</h2>
<ul class="checklist">
<li>Reach and frequency targets per channel; avoid buying the same people five times in retargeting.</li>
<li>Budget split with a rationale (response curves, past marginal returns, 60/40 brand vs activation as a starting point for established brands).</li>
<li>Phasing: teaser, launch burst, sustain. Align with stock, sales capacity and seasonality.</li>
<li>Creative matrix: formats and sizes per placement, versions per audience and market, deadlines.</li>
<li>Naming convention and UTM scheme agreed with everyone who builds anything.</li>
</ul>
<h2>Build and QA</h2>
<ul class="checklist">
<li>Landing pages live, fast, mobile-checked and tagged. Forms tested end to end into the CRM.</li>
<li>Every ad: correct link, UTMs, pixel firing, right audience, right market, right language, spelling, legal text, dates.</li>
<li>Budgets and bid caps double-checked (daily vs lifetime, currency, zeros).</li>
<li>Brand safety and placement exclusions applied. Frequency caps set where available.</li>
<li>Stakeholders have the schedule and know who approves what by when.</li>
</ul>
<h2>Live</h2>
<ul class="checklist">
<li>Day 1: delivery check (spend, impressions, clicks, conversions firing). Fix broken things, do not optimise yet.</li>
<li>Days 3 to 7: pacing vs plan, early creative signals, search terms and placements.</li>
<li>Weekly: KPI vs target, budget reallocation towards marginal winners, creative refresh plan, a short written update.</li>
<li>Do not change too many things at once; note every change with a date.</li>
</ul>
<h2>Wrap-up</h2>
<ul class="checklist">
<li>Results against the target, incremental where measured, with costs including production and fees.</li>
<li>What worked, what did not, what to test next time. Three bullets each.</li>
<li>Archive creative, settings and learnings somewhere the next person will find them.</li>
</ul>`,
  },
  {
    slug: "bidding-and-budgets",
    icon: "💸",
    title: "Bidding and budget quick reference",
    description: "Break-even maths, marginal returns, bid strategy choice and platform pacing rules in one place.",
    body: `
<h2>Know your numbers first</h2>
<table class="sheet-table">
<tr><th>Number</th><th>How</th><th>Example</th></tr>
<tr><td>Contribution margin</td><td>(Price − variable costs) ÷ Price</td><td>(1,000 − 720) ÷ 1,000 = 28%</td></tr>
<tr><td>Break-even ROAS</td><td>1 ÷ margin</td><td>1 ÷ 0.28 = 3.57</td></tr>
<tr><td>Target ROAS for a profit goal</td><td>1 ÷ (margin − desired profit share)</td><td>1 ÷ (0.28 − 0.08) = 5.0</td></tr>
<tr><td>Max CPA (one-off purchase)</td><td>Margin per order × share you will give to ads</td><td>280 kr × 70% = 196 kr</td></tr>
<tr><td>Max CPA (repeat customers)</td><td>LTV margin × share, within your payback limit</td><td>900 kr LTV margin, 6-month payback → ~450 kr</td></tr>
</table>
<h2>Choose a bid strategy</h2>
<table class="sheet-table">
<tr><th>Situation</th><th>Google Ads</th><th>Meta</th></tr>
<tr><td>New, little data</td><td>Maximize Conversions (no target) with a sensible budget</td><td>Highest volume, broad audience</td></tr>
<tr><td>Steady volume, known CPA goal</td><td>Target CPA</td><td>Cost per result goal</td></tr>
<tr><td>E-commerce with different margins</td><td>Target ROAS with real or profit-based values</td><td>ROAS goal (value optimisation)</td></tr>
<tr><td>Hard profitability floor</td><td>tROAS at break-even or above; expect lower volume</td><td>Bid cap or cost cap</td></tr>
<tr><td>Fixed-length promotion</td><td>Campaign total budget</td><td>Lifetime budget with schedule</td></tr>
</table>
<h2>Marginal thinking</h2>
<ul class="checklist">
<li>Average ROAS tells you the past; marginal ROAS tells you what the next krona earns.</li>
<li>Estimate it by comparing two periods or two budget levels: (Revenue₂ − Revenue₁) ÷ (Spend₂ − Spend₁).</li>
<li>Spend more where marginal return is highest until it falls to your break-even across channels.</li>
<li>Response curves flatten: the first 10,000 kr in a channel is rarely as good as the fifth.</li>
</ul>
<h2>Pacing rules worth memorising</h2>
<ul class="checklist">
<li>Google Ads can spend up to 2× your average daily budget on a given day, but no more than 30.4× in a calendar month (billing cycle).</li>
<li>From June 2026, Google paces to the days a campaign is scheduled to run, so ad schedules change daily spend.</li>
<li>Meta: budget changes above about 20% and major edits reset learning; roughly 50 events in 7 days to exit it.</li>
<li>Move targets gradually (10 to 20% steps), then give the algorithm a week.</li>
</ul>
<h2>Diagnosing a sudden drop</h2>
<ul class="checklist">
<li>Tracking broke? Check conversions firing and consent banner changes first.</li>
<li>Learning reset? Look at the change history.</li>
<li>Competition or seasonality? Auction insights, impression share, CPM and CPC trends.</li>
<li>Creative fatigue? Frequency up, CTR down.</li>
<li>Landing page or site issue? Conversion rate by device, site speed, stock, prices.</li>
</ul>`,
  },
  {
    slug: "strategy-one-pager",
    icon: "🧭",
    title: "Strategy one-pager",
    description: "The frameworks for diagnosing a business and writing a marketing strategy that leadership will back.",
    body: `
<h2>Strategy in three parts</h2>
<ol class="checklist">
<li><strong>Diagnosis:</strong> what is really going on (market, customers, competitors, numbers). Where is growth actually coming from or leaking?</li>
<li><strong>Guiding policy:</strong> the few choices you make and the many you say no to (who, what, where to play, how to win).</li>
<li><strong>Coherent actions:</strong> the plan, budget, channels and measurements that follow from those choices.</li>
</ol>
<h2>Diagnosis checklist</h2>
<ul class="checklist">
<li>Growth maths: customers × frequency × order value × margin. Which lever is weakest?</li>
<li>Penetration vs loyalty: most brands grow by getting more buyers, not by making existing buyers much more loyal.</li>
<li>Mental and physical availability: are we thought of at the right moments (category entry points) and easy to buy?</li>
<li>95:5 in B2B (and most categories): only a small share of buyers are in market now. Reach the rest with brand.</li>
<li>Share of search vs market share: a cheap lead indicator of where you are heading.</li>
<li>Unit economics by channel and segment: CAC, payback, LTV, contribution margin.</li>
</ul>
<h2>STP in practice</h2>
<ul class="checklist">
<li>Segment by needs and behaviour, not only by age and gender.</li>
<li>Target the segments where you can win profitably at scale; name who you are not for.</li>
<li>Position with one clear idea backed by proof; keep distinctive brand assets consistent everywhere.</li>
</ul>
<h2>Brand vs performance</h2>
<ul class="checklist">
<li>Binet and Field starting point: ~60% brand building, ~40% activation for established brands (B2B closer to 46/54). Adjust for stage and category.</li>
<li>Brand effects take months; measure with share of search, brand lift, MMM and base sales, not last-click ROAS.</li>
<li>Over-investing in activation shows up as rising CAC and flat base sales.</li>
</ul>
<h2>Writing the plan</h2>
<ul class="checklist">
<li>One page: objective, diagnosis in three bullets, the strategic choices, budget split with reasoning, KPIs with targets, risks and what would make you change course.</li>
<li>Forecast with ranges, not one number. Show the assumptions.</li>
<li>Pre-agree the measurement: which tests and models will judge the plan, and when.</li>
</ul>
<h2>Presenting to leadership</h2>
<ul class="checklist">
<li>Lead with the decision you need and the business outcome, not the channel metrics.</li>
<li>Translate: ROAS → profit; traffic → customers; brand lift → future demand.</li>
<li>Anticipate the three hardest questions and answer them in the appendix.</li>
</ul>`,
  },
  {
    slug: "benchmarks-2026",
    icon: "📏",
    title: "Thresholds and defaults to remember (2026)",
    description: "Platform defaults, limits and thresholds that come up constantly in day-to-day work and in interviews.",
    body: `
<h2>Google</h2>
<table class="sheet-table">
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Core Web Vitals "good"</td><td>LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1, at the 75th percentile of real visits</td></tr>
<tr><td>GA4 attribution models</td><td>Data-driven (default), last click, and Google paid channels last click</td></tr>
<tr><td>GA4 lookback windows</td><td>Acquisition key events 30 days (default) or 7; other key events 30, 60 or 90 (default) days</td></tr>
<tr><td>Google Ads daily overspend</td><td>Up to 2× average daily budget in a day; ≤ 30.4× per month</td></tr>
<tr><td>Smart Bidding comfort zone</td><td>About 30+ conversions in 30 days (more for tROAS)</td></tr>
<tr><td>Incrementality experiments (Google Ads)</td><td>Minimum spend requirement lowered to about $5,000 in late 2025</td></tr>
<tr><td>Title tag display</td><td>Roughly 50 to 60 characters before truncation</td></tr>
<tr><td>Search Console data</td><td>16 months of performance history</td></tr>
<tr><td>Privacy Sandbox</td><td>Ad APIs retired October 2025; Chrome keeps third-party cookies with user choice</td></tr>
</table>
<h2>Meta</h2>
<table class="sheet-table">
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Default attribution</td><td>7-day click · 1-day engaged view · 1-day view; "click" = link clicks only from March 2026</td></tr>
<tr><td>Learning phase exit</td><td>About 50 optimisation events in 7 days per ad set</td></tr>
<tr><td>Safe budget change</td><td>Up to about 20% at a time</td></tr>
<tr><td>Vertical video</td><td>9:16 for Reels and Stories; 4:5 for feed</td></tr>
<tr><td>Text in images</td><td>No hard 20% rule anymore, but less text still performs better</td></tr>
</table>
<h2>Email</h2>
<table class="sheet-table">
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Bulk sender requirements (Gmail, Yahoo)</td><td>SPF + DKIM + DMARC, one-click unsubscribe, spam rate under 0.3% (aim under 0.1%)</td></tr>
<tr><td>Unsubscribe processing</td><td>Within 2 days</td></tr>
</table>
<h2>Statistics</h2>
<table class="sheet-table">
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Significance level</td><td>α = 0.05 (95% confidence)</td></tr>
<tr><td>Power</td><td>80%</td></tr>
<tr><td>Minimum test length</td><td>1 full week, preferably 2 or more, fixed in advance</td></tr>
</table>
<h2>Strategy</h2>
<table class="sheet-table">
<tr><th>Item</th><th>Value</th></tr>
<tr><td>Brand vs activation (Binet &amp; Field)</td><td>~60/40 for established brands; B2B ~46/54</td></tr>
<tr><td>In-market buyers (95:5 rule)</td><td>Roughly 5% of a category's buyers are in market at any time</td></tr>
<tr><td>LTV : CAC target</td><td>3 : 1 common; payback under 12 months</td></tr>
<tr><td>Viewability standard (MRC)</td><td>50% of pixels for 1 s (display) or 2 s (video)</td></tr>
<tr><td>EU discount claims (Omnibus)</td><td>"Was" price = lowest price of the previous 30 days</td></tr>
</table>
<p class="muted small">Platforms change these numbers. Check the official help pages before you quote one in a client meeting.</p>`,
  },
  {
    slug: "interview-prep",
    icon: "🎤",
    title: "Interview prep: 30 questions and strong answers",
    description: "The questions digital marketing candidates get asked, from junior to senior, with the structure of an answer that impresses.",
    body: `
<p class="muted">Use the STAR shape for experience questions: Situation, Task, Action, Result (with a number). For knowledge questions, answer in two sentences, then offer an example.</p>
<h2>About you</h2>
<ol class="qa">
<li><strong>Tell me about yourself.</strong> Two minutes: who you are, why marketing, what you have built (your portfolio projects from this course count), what you want next. End on why this role.</li>
<li><strong>Why digital marketing?</strong> Show curiosity and evidence: something you tested, a result you measured, a campaign you admired and why.</li>
<li><strong>What marketing have you done that we can look at?</strong> Have a portfolio link ready: the SEO audit, the Google Ads plan, the measurement plan, the capstone growth plan.</li>
<li><strong>How do you keep up to date?</strong> Name real sources: platform release notes, Search Central blog, Think with Google, Meta business updates, a few practitioners, and your own tests.</li>
<li><strong>What is a marketing mistake you made and what did you learn?</strong> Pick a real one, own it, explain the fix and the system you put in place.</li>
</ol>
<h2>Fundamentals</h2>
<ol class="qa" start="6">
<li><strong>Explain the difference between SEO and SEM.</strong> SEO earns unpaid rankings through relevance, authority and technical health. SEM buys placement in search results. They share keyword and intent research.</li>
<li><strong>What is the difference between ROAS and ROI?</strong> ROAS is revenue divided by ad spend. ROI is profit divided by total cost. A ROAS of 3 can be a loss if margins are thin.</li>
<li><strong>How would you define a good conversion rate?</strong> It depends on traffic source, device and offer. Compare with the page's own history and segments, not a generic benchmark.</li>
<li><strong>What is a customer journey, and why does it matter for channel choice?</strong> Different channels work at different stages. Measure each by its job, not by last click alone.</li>
<li><strong>What is a UTM and how would you set a convention?</strong> Parameters that label a visit's source, medium and campaign. Lowercase, fixed vocabulary, documented, and matching platform campaign names.</li>
</ol>
<h2>Channels</h2>
<ol class="qa" start="11">
<li><strong>You have 20,000 kr a month for a new webshop. How would you spend it?</strong> Diagnose first (margin, AOV, existing demand). Likely split: capture existing intent (Search or Shopping, brand), one social prospecting channel with 3 to 5 creative concepts, email flows from day one. Reserve 10 to 20% for tests. Define the KPI and when you will review.</li>
<li><strong>Performance Max is reporting ROAS 8. Is that good?</strong> Ask what it includes: brand searches, existing customers, view-through. Check incremental lift with brand exclusions and a holdout or geo test, and compare MER.</li>
<li><strong>Our Meta CPA doubled last week. What do you check?</strong> Tracking and consent changes, learning resets in change history, frequency and creative fatigue, audience saturation, competition (CPM), landing page and stock issues, seasonality.</li>
<li><strong>How do you choose between broad, phrase and exact match?</strong> Broad with Smart Bidding and strong negatives to discover; exact and phrase for control where economics are tight.</li>
<li><strong>What makes a landing page convert?</strong> Message match with the ad, one clear action, proof and trust close to the action, speed, mobile usability, minimal friction in forms and checkout.</li>
<li><strong>How would you approach SEO for a site with 50,000 product pages?</strong> Crawl and index control (facets, canonicals, sitemaps, log files), template-level on-page fixes, internal linking, Core Web Vitals, structured data, then content for category pages.</li>
<li><strong>What is programmatic advertising, in plain words?</strong> Buying ad space automatically through real-time auctions using software (DSPs) connected to publishers' sell-side platforms, with targeting, frequency and brand safety controls.</li>
<li><strong>How do you work with influencers so it pays off?</strong> Pick for audience fit and engagement quality over follower count, brief clearly, track with codes and links, prefer usage rights so content can run as ads, measure incrementality where budgets are large.</li>
</ol>
<h2>Measurement and analysis</h2>
<ol class="qa" start="19">
<li><strong>What is attribution and what are its limits?</strong> Rules for crediting touchpoints. Limits: it only sees tracked touches, it cannot tell causation, and windows and view-through assumptions change the answer.</li>
<li><strong>How would you prove that a campaign actually caused sales?</strong> An incrementality test: geo split, conversion lift or a holdout group. For long-term budget splits, marketing mix modelling.</li>
<li><strong>GA4 and Google Ads show different conversion numbers. Why?</strong> Different attribution models, windows, counting (view-through, cross-device), consent and modelling, and time zones. Explain which number to use for what.</li>
<li><strong>Explain statistical significance to a non-technical manager.</strong> "If there were truly no difference, how surprised should we be by this result? Significant means very surprised. It does not mean the effect is big or that it will last."</li>
<li><strong>How would you build a measurement plan?</strong> Business objectives → KPIs → data sources → tagging requirements → reports → testing calendar → owners and review dates.</li>
<li><strong>What is LTV and how would you estimate it with limited data?</strong> Future profit from a customer. Start with margin per order × orders per year × expected lifetime from cohorts; for subscriptions, monthly margin ÷ churn. State the assumptions.</li>
</ol>
<h2>Strategy and leadership</h2>
<ol class="qa" start="25">
<li><strong>Sales are down 15% year on year. Where do you start?</strong> Split the drop: traffic vs conversion vs order value vs new vs returning. Then by channel and device. Check tracking before concluding anything. Form hypotheses and test the biggest.</li>
<li><strong>The CEO wants to cut brand spend to fund performance. What do you say?</strong> Explain the short-term boost and the long-term cost (brand effects take months to decay, CAC rises as the pool of in-market buyers shrinks). Propose a measured reduction with share of search and MMM tracking, or a geo test.</li>
<li><strong>How do you present results to leadership?</strong> Decision first, business outcome next, channel metrics last. One page, ranges on forecasts, clear asks.</li>
<li><strong>How do you prioritise when everything is urgent?</strong> Impact on the primary KPI × confidence ÷ effort. Say what you will not do and why.</li>
<li><strong>How do you handle a disagreement with a designer or developer?</strong> Share the evidence and the goal, ask for theirs, test when possible, and agree on who decides.</li>
<li><strong>Do you have questions for us?</strong> Ask about how success is measured, what tools and data you would have, the biggest marketing challenge this year, and how the team learns.</li>
</ol>
<h2>Bring to the interview</h2>
<ul class="checklist">
<li>Your portfolio link and two projects you can walk through in three minutes each.</li>
<li>One observation about the company's marketing (a search, an ad, a landing page) with a respectful suggestion.</li>
<li>Numbers you can quote from your own work, even from course projects.</li>
</ul>`,
  },
];
