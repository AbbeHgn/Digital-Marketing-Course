// Builds the static site into _site/. No dependencies needed: run `node build.mjs`.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import site from "./site.config.mjs";
import course from "./content/course.mjs";
import tools from "./content/tools.mjs";
import { page, esc, u, newsletterForm } from "./src/layout.mjs";

const OUT = "_site";
const XP_PER_QUESTION = 10;
const XP_LESSON_BONUS = 25;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const urls = [];
function write(p, html, { sitemap = true } = {}) {
  const file = p.endsWith(".html") || p.endsWith(".xml") || p.endsWith(".txt") ? p : path.join(p, "index.html");
  const full = path.join(OUT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html);
  if (sitemap) urls.push(p);
}

// ---------- Load lessons ----------
for (const mod of course) {
  mod.url = `/course/${mod.slug}/`;
  if (mod.status !== "live") continue;
  mod.lessonData = [];
  for (const slug of mod.lessons) {
    const file = path.resolve(`content/lessons/${mod.slug}/${slug}.mjs`);
    const lesson = (await import(pathToFileURL(file).href)).default;
    lesson.slug = slug;
    lesson.id = `${mod.slug}/${slug}`;
    lesson.url = `/course/${mod.slug}/${slug}/`;
    mod.lessonData.push(lesson);
  }
}
const liveModules = course.filter((m) => m.status === "live");
const allLessons = liveModules.flatMap((m) => m.lessonData);
const totalOutline = course.reduce((n, m) => n + (m.lessonData ? m.lessonData.length : m.outline.length), 0);

// Data the browser needs for progress tracking.
const courseData = {
  xpPerQuestion: XP_PER_QUESTION,
  xpLessonBonus: XP_LESSON_BONUS,
  modules: liveModules.map((m) => ({
    slug: m.slug,
    number: m.number,
    title: m.title,
    url: u(m.url),
    lessons: m.lessonData.map((l) => ({ id: l.id, title: l.title, url: u(l.url) })),
  })),
};

// ---------- Levels ----------
// One continuous path: beginner -> intermediate -> expert, then the career finish line.
const LEVELS = [
  { key: "beginner", label: "Beginner", schema: "Beginner", blurb: "The foundations and the core channels every marketer uses: SEO, Google Ads, analytics and paid advertising." },
  { key: "intermediate", label: "Intermediate", schema: "Intermediate", blurb: "Specialist skills: conversion optimization, content, social, email, media planning and programmatic buying." },
  { key: "expert", label: "Expert", schema: "Advanced", blurb: "The hardest, highest-paid skills: measurement and attribution, advanced bidding and budgets, technical and AI search, experimentation and strategy." },
  { key: "career", label: "Career", schema: "Advanced", blurb: "Turn what you know into a job or clients." },
];
const levelOf = (m) => LEVELS.find((l) => l.key === m.level) || LEVELS[0];
const levelTag = (m) => `<span class="tag tag-level tag-${levelOf(m).key}">${levelOf(m).label}</span>`;
const modulesByLevel = LEVELS.map((lvl) => ({ ...lvl, modules: course.filter((m) => levelOf(m).key === lvl.key) })).filter((g) => g.modules.length);
const careerModule = course.find((m) => m.slug === "career");

// ---------- Shared pieces ----------
const progressBar = (attrs, label = "") =>
  `<div class="progress" ${attrs}><div class="progress-fill" style="width:0%"></div></div>${label}`;

function moduleCard(m) {
  const live = m.status === "live";
  const count = live ? m.lessonData.length : m.outline.length;
  return `<a class="module-card${live ? "" : " is-soon"}" href="${u(m.url)}">
  <div class="module-card-top">
    <span class="module-icon" aria-hidden="true">${m.icon}</span>
    <span class="module-num">Module ${m.number}</span>
    ${levelTag(m)}
    ${live ? `<span class="tag tag-live">Available</span>` : `<span class="tag">Coming soon</span>`}
  </div>
  <h3>${esc(m.title)}</h3>
  <p>${esc(m.summary)}</p>
  <div class="module-card-foot">
    <span class="muted small">${count} lessons</span>
    ${live ? progressBar(`data-module-progress="${m.slug}"`) : ""}
  </div>
</a>`;
}

// ---------- Home ----------
const faqs = [
  ["Is this course really free?", "Yes. All lessons, quizzes and projects are free. Create a free account to save your progress across devices. We may add an optional premium track with extra projects and a certificate later, but the core course stays free."],
  ["Do I need any experience?", "No. The course starts from zero and builds up step by step to expert level. If you can use a web browser and a spreadsheet, you can start today."],
  ["How far does the course go?", "All the way to expert. After the beginner and intermediate levels, the expert level covers what senior marketers are paid for: attribution and incrementality testing, marketing mix modelling, advanced bidding and budgeting, technical and AI search, experimentation statistics and strategy."],
  ["How long does it take?", "Each lesson takes about 10 to 15 minutes. At a few lessons per week, you can finish the whole course in a few months while working or studying."],
  ["Can this get me a job?", "Skills plus proof gets jobs. That is why every module ends with a portfolio project, and why the Career path page shows you which free certifications to earn and how to apply."],
  ["Do I need an account?", "No. You can read every lesson and take every quiz without one, and your progress is saved in your browser. An account keeps your progress safe and synced across devices."],
];

write("/", page({
  path: "/",
  bodyClass: "home",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: `${site.name}: Digital Marketing from Beginner to Expert`,
      description: site.description,
      provider: { "@type": "Organization", name: site.name, sameAs: site.url },
      isAccessibleForFree: true,
      educationalLevel: "Beginner to Advanced",
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
  body: `
<section class="hero">
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="eyebrow">Digital marketing course · beginner to expert</p>
      <h1>Become a digital marketer.<br><span class="accent">Start from zero. Finish as an expert.</span></h1>
      <p class="hero-sub">One clear path from beginner to intermediate to expert. Learn SEO, Google Ads, analytics, CRO, content, social, programmatic, then the expert skills: attribution, incrementality, advanced bidding, technical SEO and strategy. Short lessons, quizzes, simulators and real portfolio projects.</p>
      <div class="hero-cta">
        <a class="btn btn-primary btn-large" href="${u(allLessons[0].url)}" data-continue-link>Start learning free</a>
        <a class="btn btn-ghost btn-large" href="${u("/course/")}">See the full course</a>
      </div>
      <p class="muted small">No credit card. No experience needed. ${totalOutline}+ lessons across ${course.length} modules.</p>
    </div>
    <div class="hero-panel" aria-hidden="true">
      <div class="terminal">
        <div class="terminal-bar"><span></span><span></span><span></span><em>campaign_report.txt</em></div>
        <pre><span class="c-muted"># Spring campaign, week 3</span>
impressions   <span class="c-num">184,320</span>
clicks        <span class="c-num">3,912</span>    CTR  <span class="c-ok">2.1%</span>
conversions   <span class="c-num">147</span>      CVR  <span class="c-ok">3.8%</span>
cost          <span class="c-num">9,860 kr</span>
CPA           <span class="c-num">67 kr</span>    <span class="c-ok">▼ 18%</span>
ROAS          <span class="c-acc">5.2x</span>     <span class="c-ok">▲ 0.9</span>

<span class="c-muted">&gt;</span> next_step: <span class="c-acc">scale_best_ad_set()</span><span class="cursor">▍</span></pre>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2 class="section-title">How it works</h2>
    <div class="steps">
      <div class="step"><span class="step-num">1</span><h3>Read a short lesson</h3><p>Plain English, real examples, no jargon without an explanation.</p></div>
      <div class="step"><span class="step-num">2</span><h3>Pass the quiz</h3><p>Check your understanding and earn XP for every correct answer.</p></div>
      <div class="step"><span class="step-num">3</span><h3>Build a project</h3><p>Every module ends with a portfolio project you can show employers.</p></div>
      <div class="step"><span class="step-num">4</span><h3>Land the job</h3><p>Follow the career path: certifications, portfolio, CV and interviews.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">The curriculum</h2>
      <a href="${u("/course/")}" class="link-arrow">Full course map →</a>
    </div>
    ${modulesByLevel.map((g) => `
    <div class="level-head"><h3><span class="tag tag-level tag-${g.key}">${g.label}</span></h3><p class="muted">${esc(g.blurb)}</p></div>
    <div class="module-grid">
      ${g.modules.map(moduleCard).join("\n")}
    </div>`).join("\n")}
  </div>
</section>

<section class="section">
  <div class="container two-col">
    <div>
      <h2 class="section-title">Why digital marketing?</h2>
      <ul class="check-list">
        <li><strong>Every company needs it.</strong> Shops, startups, agencies, schools and non-profits all need people who can bring in customers online.</li>
        <li><strong>You can start without a degree.</strong> Employers care about skills and results. A strong portfolio and free certifications open doors.</li>
        <li><strong>It is creative and analytical.</strong> Write ads in the morning, read the data in the afternoon.</li>
        <li><strong>It works from anywhere.</strong> Many marketing roles are remote or hybrid, and freelancing is common.</li>
      </ul>
    </div>
    <div class="card cta-card">
      <h3>Get new lessons in your inbox</h3>
      <p class="muted">New modules are added regularly. Join the newsletter and get each one when it is published, plus practical tips for your first marketing job.</p>
      ${newsletterForm("home")}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container narrow">
    <h2 class="section-title">Questions</h2>
    ${faqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
  </div>
</section>
`,
}));

// ---------- Course map ----------
write("/course/", page({
  title: "Digital Marketing Course: Full Curriculum",
  description: `The full digital marketing course from beginner to expert: ${course.length} modules from foundations to SEO, Google Ads, GA4 analytics, CRO, content, social, media planning, programmatic and your first job.`,
  path: "/course/",
  body: `
<section class="page-head">
  <div class="container">
    <p class="eyebrow">Course map</p>
    <h1>Your path to becoming a digital marketer</h1>
    <p class="lead">${course.length} modules in one path: beginner, then intermediate, then expert, then your career launch. Work through them in order, or jump to what you need.</p>
    <div class="overall-progress card">
      <div><strong data-overall-text>0 of ${allLessons.length} lessons complete</strong><span class="muted small"> · progress saves automatically</span></div>
      ${progressBar('data-overall-progress')}
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    ${modulesByLevel.map((g) => `
    <div class="level-head level-head-map"><h2><span class="tag tag-level tag-${g.key}">${g.label}</span> ${g.key === "career" ? "Finish line" : `${g.label} level`}</h2><p class="muted">${esc(g.blurb)}</p></div>
    <ol class="roadmap">
      ${g.modules.map((m) => {
        const live = m.status === "live";
        const items = live
          ? m.lessonData.map((l) => `<li data-lesson-item="${l.id}"><a href="${u(l.url)}"><span class="check" aria-hidden="true"></span>${esc(l.title)}</a></li>`).join("")
          : m.outline.map((t) => `<li class="is-soon"><span class="check" aria-hidden="true"></span>${esc(t)}</li>`).join("");
        return `<li class="roadmap-item${live ? "" : " is-soon"}">
        <div class="roadmap-marker">${m.icon}</div>
        <div class="roadmap-body card">
          <div class="module-card-top"><span class="module-num">Module ${m.number}</span>${levelTag(m)}${live ? `<span class="tag tag-live">Available</span>` : `<span class="tag">Coming soon</span>`}</div>
          <h2><a href="${u(m.url)}">${esc(m.title)}</a></h2>
          <p class="muted">${esc(m.summary)}</p>
          ${live ? progressBar(`data-module-progress="${m.slug}"`) : ""}
          <ul class="lesson-list">${items}</ul>
        </div>
      </li>`;
      }).join("\n")}
    </ol>`).join("\n")}
  </div>
</section>`,
}));

// ---------- Module pages ----------
for (const m of course) {
  const live = m.status === "live";
  const idx = course.indexOf(m);
  const next = course[idx + 1];
  write(m.url, page({
    title: `Module ${m.number}: ${m.title}`,
    description: m.summary,
    path: m.url,
    body: `
<section class="page-head">
  <div class="container narrow">
    <p class="eyebrow"><a href="${u("/course/")}">Course</a> / Module ${m.number} · ${levelOf(m).label}</p>
    <h1><span aria-hidden="true">${m.icon}</span> ${esc(m.title)}</h1>
    <p class="lead">${esc(m.summary)}</p>
    ${live ? `<div class="overall-progress card"><div><strong data-module-text="${m.slug}">0 of ${m.lessonData.length} lessons complete</strong></div>${progressBar(`data-module-progress="${m.slug}"`)}</div>` : ""}
  </div>
</section>
<section class="section">
  <div class="container narrow">
    ${live ? `
    <ol class="lesson-cards">
      ${m.lessonData.map((l, i) => `<li data-lesson-item="${l.id}">
        <a class="lesson-card card" href="${u(l.url)}">
          <span class="lesson-index">${i + 1}</span>
          <span class="lesson-card-body"><strong>${esc(l.title)}</strong><span class="muted small">${l.minutes} min read · ${l.quiz.length} quiz questions${l.project ? " · 🛠️ portfolio project" : ""}</span></span>
          <span class="check" aria-hidden="true"></span>
        </a></li>`).join("\n")}
    </ol>
    <p><a class="btn btn-primary" href="${u(m.lessonData[0].url)}" data-module-continue="${m.slug}">Start module</a></p>
    ` : `
    <div class="card soon-card">
      <h2>Coming soon</h2>
      <p>This module is being written. Here is what it will cover:</p>
      <ol class="outline-list">${m.outline.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
      <p class="muted">Want to know when it is ready? Join the newsletter and we will email you.</p>
      ${newsletterForm(`module-${m.slug}`)}
    </div>
    <p class="muted">While you wait: <a href="${u(course[0].url)}">start with Module 1</a> or read the <a href="${u("/career/")}">career path</a>.</p>
    `}
    ${next ? `<p class="next-module muted">Next module: <a href="${u(next.url)}">${esc(next.title)}</a></p>` : ""}
  </div>
</section>`,
  }));
}

// ---------- Lesson pages ----------
for (const m of liveModules) {
  m.lessonData.forEach((l, i) => {
    const prev = m.lessonData[i - 1];
    const next = m.lessonData[i + 1];
    const nextModule = course[course.indexOf(m) + 1];
    const quizJson = JSON.stringify(l.quiz).replace(/</g, "\\u003c");
    const gated = !site.freeModules.includes(m.slug);
    write(l.url, page({
      title: l.title,
      description: l.description,
      path: l.url,
      bodyClass: "lesson-page",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: l.title,
        description: l.description,
        learningResourceType: "Lesson",
        educationalLevel: levelOf(m).schema,
        isAccessibleForFree: !gated,
        ...(gated ? { hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".gated-content" } } : {}),
        inLanguage: "en",
        timeRequired: `PT${l.minutes}M`,
        isPartOf: { "@type": "Course", name: `${site.name}: ${m.title}` },
      },
      body: `
<div class="container lesson-layout">
  <aside class="lesson-sidebar" aria-label="Lessons in this module">
    <a class="muted small" href="${u(m.url)}">← Module ${m.number}</a>
    <p class="sidebar-title">${esc(m.title)}</p>
    ${progressBar(`data-module-progress="${m.slug}"`)}
    <ol class="sidebar-lessons">
      ${m.lessonData.map((x) => `<li data-lesson-item="${x.id}" class="${x.id === l.id ? "is-current" : ""}"><a href="${u(x.url)}"><span class="check" aria-hidden="true"></span>${esc(x.title)}</a></li>`).join("")}
    </ol>
  </aside>
  <article class="lesson" data-lesson-id="${l.id}"${gated ? " data-gated" : ""}>
    <p class="eyebrow">${levelOf(m).label} · Module ${m.number} · Lesson ${i + 1} of ${m.lessonData.length} · ${l.minutes} min</p>
    <h1>${esc(l.title)}</h1>
    <div class="lesson-done-banner" data-done-banner hidden>✓ You have completed this lesson</div>
    <div class="prose${gated ? " gated-content" : ""}">${l.body}</div>
    ${gated ? `<div class="gate card" data-gate hidden>
      <p class="gate-icon" aria-hidden="true">🔓</p>
      <h2>Keep reading for free</h2>
      <p class="muted">Module 1 is open to everyone. To unlock this lesson and all other modules, join the free newsletter. You will also get an email when new lessons come out.</p>
      ${newsletterForm(`gate-${m.slug}`)}
      <p class="muted small">Already subscribed? Enter the same email to unlock again. Have an account? <a href="${u("/account/")}">Sign in</a>.</p>
    </div>` : ""}

    <section class="quiz card" data-quiz aria-labelledby="quiz-title">
      <div class="quiz-head">
        <h2 id="quiz-title">Check your understanding</h2>
        <span class="tag">${l.quiz.length} questions · up to ${l.quiz.length * XP_PER_QUESTION + XP_LESSON_BONUS} XP</span>
      </div>
      <p class="muted small">Get at least ${Math.ceil(l.quiz.length * 0.75)} of ${l.quiz.length} right to complete the lesson.</p>
      <script type="application/json" data-quiz-json>${quizJson}</script>
      <div data-quiz-body><noscript>Turn on JavaScript to take the quiz.</noscript></div>
    </section>

    <nav class="lesson-nav" aria-label="Lesson navigation">
      ${prev ? `<a class="btn btn-ghost" href="${u(prev.url)}">← ${esc(prev.title)}</a>` : `<span></span>`}
      ${next ? `<a class="btn btn-primary" href="${u(next.url)}">Next: ${esc(next.title)} →</a>` : nextModule ? `<a class="btn btn-primary" href="${u(nextModule.url)}">Next module: ${esc(nextModule.title)} →</a>` : ""}
    </nav>

    <div class="card cta-card lesson-cta">
      <h3>Enjoying the course?</h3>
      <p class="muted">Get an email when new modules are published.</p>
      ${newsletterForm(`lesson-${m.slug}`, true)}
    </div>
  </article>
</div>`,
    }));
  });
}

// ---------- Career path ----------
write("/career/", page({
  title: "How to Become a Digital Marketer: Career Path and First Job",
  description: "A step-by-step career path for beginners: digital marketing roles, free certifications, portfolio project ideas, freelancing and how to land your first job.",
  path: "/career/",
  body: `
<section class="page-head">
  <div class="container narrow">
    <p class="eyebrow">Career path</p>
    <h1>From beginner to your first digital marketing job</h1>
    <p class="lead">Traditional programmes include internships so students get real experience. You can build the same proof on your own: skills, certifications and a portfolio of real projects. Here is the roadmap.</p>
  </div>
</section>
<section class="section">
  <div class="container narrow prose">
    <h2>The roadmap</h2>
    <ol class="career-steps">
      <li><strong>Learn the foundations</strong> (Module 1). Understand the funnel, the channels and the metrics.</li>
      <li><strong>Learn the core channels</strong>: SEO, Google Ads, GA4 analytics and paid social. These appear in most job ads.</li>
      <li><strong>Earn two or three free certifications</strong> to show employers you know the tools.</li>
      <li><strong>Build a portfolio</strong> with three to five real projects. Real businesses beat made-up ones.</li>
      <li><strong>Get real experience</strong>: help a local business, a non-profit, a friend's shop or your own side project.</li>
      <li><strong>Apply smartly</strong>: tailor your CV, show your portfolio, and prepare for case tasks.</li>
    </ol>
    <p>Module ${careerModule.number} of the course, <a href="${u(course.find((m) => m.slug === "career").url)}">Career Launch: Portfolio and First Job</a>, walks through each step in depth.</p>

    <h2>Roles you can aim for</h2>
    <div class="grid-cards">
      <div class="mini-card"><strong>Digital Marketing Coordinator / Assistant</strong><span>A common first job. You help run campaigns across many channels and learn fast.</span></div>
      <div class="mini-card"><strong>SEO Specialist</strong><span>Improves rankings and organic traffic through content, technical fixes and links.</span></div>
      <div class="mini-card"><strong>PPC / Paid Search Specialist</strong><span>Runs Google Ads and Microsoft Ads campaigns and manages budgets.</span></div>
      <div class="mini-card"><strong>Paid Social Specialist</strong><span>Plans and optimises ads on Meta, TikTok, LinkedIn and Snapchat.</span></div>
      <div class="mini-card"><strong>Content Marketer</strong><span>Plans and creates articles, videos and newsletters that attract and convert.</span></div>
      <div class="mini-card"><strong>Web Analyst / CRO Specialist</strong><span>Sets up tracking, finds problems in the data and runs A/B tests.</span></div>
      <div class="mini-card"><strong>Programmatic Trader</strong><span>Buys display, video and CTV ads through DSPs, often at an agency.</span></div>
      <div class="mini-card"><strong>Digital Marketing Manager</strong><span>Owns the strategy, budget and channel mix. Usually after a few years of experience.</span></div>
    </div>

    <h2>Free certifications worth getting</h2>
    <p>These are free or have free learning paths, and employers recognise them. Check each provider's site for the current exams.</p>
    <ul>
      <li><a href="https://skillshop.withgoogle.com/" rel="noopener" target="_blank">Google Skillshop</a>: Google Ads certifications (Search, Display, Video, Shopping and more) and the Google Analytics certification.</li>
      <li><a href="https://academy.hubspot.com/" rel="noopener" target="_blank">HubSpot Academy</a>: inbound marketing, content marketing, email marketing and SEO courses with certificates.</li>
      <li><a href="https://www.semrush.com/academy/" rel="noopener" target="_blank">Semrush Academy</a>: SEO and content courses.</li>
      <li><a href="https://www.facebook.com/business/learn" rel="noopener" target="_blank">Meta Blueprint</a>: free courses on Facebook and Instagram advertising (the official certification exams cost money).</li>
      <li><a href="https://learn.microsoft.com/en-us/advertising/" rel="noopener" target="_blank">Microsoft Advertising Learning Lab</a>: search advertising certification.</li>
    </ul>

    <h2>Portfolio project ideas</h2>
    <p>Each module in this course ends with a project. Together they make a strong portfolio. More ideas:</p>
    <div class="grid-cards">
      <div class="mini-card"><strong>Marketing plan</strong><span>A one-page plan for a real local business (Module 1).</span></div>
      <div class="mini-card"><strong>SEO audit</strong><span>Audit a small business website with Search Console and free tools, with prioritised fixes.</span></div>
      <div class="mini-card"><strong>Google Ads campaign plan</strong><span>Keywords, ad groups, ad copy and budget for a local service business.</span></div>
      <div class="mini-card"><strong>GA4 report</strong><span>A Looker Studio dashboard built on the Google Merchandise Store demo account.</span></div>
      <div class="mini-card"><strong>Ad teardown</strong><span>Analyse a brand's ads from the Meta Ad Library and suggest improvements.</span></div>
      <div class="mini-card"><strong>CRO audit</strong><span>Review a landing page and write three A/B test hypotheses.</span></div>
      <div class="mini-card"><strong>Content plan</strong><span>A one-month content calendar with three finished pieces.</span></div>
      <div class="mini-card"><strong>Your own project</strong><span>Grow a blog, TikTok account or tiny webshop and report real numbers. Nothing impresses more.</span></div>
    </div>
    <div class="callout tip">
      <p class="callout-title">Pro tip</p>
      <p>For each project, write a short case study: the goal, what you did, the results (even small ones) and what you learned. Put them on a simple portfolio site or a public Notion or Google Drive folder, and link it from your CV and LinkedIn.</p>
    </div>

    <h2>Getting real experience</h2>
    <ul>
      <li><strong>Offer help to a local business</strong> for free or a small fee in exchange for a reference and permission to share results.</li>
      <li><strong>Volunteer for a non-profit.</strong> Google Ad Grants gives eligible non-profits free search advertising, and many need someone to manage it.</li>
      <li><strong>Look for internships and trainee roles</strong> at agencies. Agencies are a great place to learn many channels quickly.</li>
      <li><strong>Freelance small tasks</strong> on platforms like Upwork or Fiverr once you have a few portfolio pieces.</li>
    </ul>

    <h2>Applying for jobs</h2>
    <ul>
      <li>Mirror the words in the job ad (tools, channels, KPIs) in your CV, where they are true.</li>
      <li>Put numbers on everything: "Grew Instagram followers from 200 to 1,400 in three months" beats "managed social media".</li>
      <li>Expect a case task: "How would you spend 50,000 kr to launch this product?" Use the one-page plan from Module 1.</li>
      <li>Keep learning in public: share what you are learning on LinkedIn. Recruiters notice.</li>
    </ul>
  </div>
</section>
<section class="section section-alt">
  <div class="container narrow">
    <div class="card cta-card">
      <h2>Ready to start?</h2>
      <p class="muted">Module 1 takes about an hour and ends with your first portfolio project.</p>
      <a class="btn btn-primary" href="${u(course[0].url)}">Start Module 1</a>
    </div>
  </div>
</section>`,
}));

// ---------- Tools ----------
write("/tools/", page({
  title: "Best Digital Marketing Tools for Beginners",
  description: "The digital marketing tools beginners should learn first, most of them free: analytics, SEO, advertising, email, design and social media.",
  path: "/tools/",
  body: `
<section class="page-head">
  <div class="container narrow">
    <p class="eyebrow">Toolbox</p>
    <h1>Digital marketing tools for beginners</h1>
    <p class="lead">You do not need expensive software to learn. Most of these tools are free, and they are the same ones professionals use every day.</p>
    <p class="muted small">Disclosure: some links on this page may be affiliate links, marked with ★. If you sign up through them we may earn a commission at no extra cost to you. It helps keep the course free.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    ${tools.map((cat) => `
    <h2 class="section-title">${esc(cat.category)}</h2>
    <div class="tool-grid">
      ${cat.items.map((t) => `<a class="tool-card card" href="${esc(t.url)}" target="_blank" rel="noopener${t.affiliate ? " sponsored" : ""}">
        <strong>${esc(t.name)}${t.affiliate ? " ★" : ""}</strong>
        <span class="tag">${esc(t.free)}</span>
        <p class="muted">${esc(t.text)}</p>
      </a>`).join("")}
    </div>`).join("\n")}
  </div>
</section>`,
}));

// ---------- Account ----------
write("/account/", page({
  title: "Your account",
  description: "Sign in to save your course progress and XP across devices.",
  path: "/account/",
  body: `
<section class="section">
  <div class="container account-wrap">
    <div class="card account-card" data-account-root>
      <div data-view="not-configured" hidden>
        <h1>Accounts are almost ready</h1>
        <p class="muted">Accounts have not been connected yet. Your progress is still saved in this browser, so keep learning! Site owner: see the README for the five-minute Supabase setup.</p>
        <a class="btn btn-primary" href="${u("/course/")}">Go to the course</a>
      </div>

      <div data-view="signed-out" hidden>
        <div class="tabs" role="tablist">
          <button class="tab is-active" role="tab" data-tab="signin">Sign in</button>
          <button class="tab" role="tab" data-tab="signup">Create account</button>
        </div>
        <form data-form="signin" class="stack">
          <h1>Welcome back</h1>
          <label>Email<input type="email" name="email" required autocomplete="email"></label>
          <label>Password<input type="password" name="password" required autocomplete="current-password" minlength="8"></label>
          <button class="btn btn-primary" type="submit">Sign in</button>
          <button class="link-button small" type="button" data-forgot>Forgot your password?</button>
        </form>
        <form data-form="signup" class="stack" hidden>
          <h1>Create your free account</h1>
          <p class="muted small">Save your progress and XP and pick up on any device.</p>
          <label>Name<input type="text" name="name" required autocomplete="name" maxlength="60"></label>
          <label>Email<input type="email" name="email" required autocomplete="email"></label>
          <label>Password<input type="password" name="password" required autocomplete="new-password" minlength="8"><span class="muted small">At least 8 characters</span></label>
          <label class="check-label"><input type="checkbox" name="newsletter" checked> Email me when new lessons are published</label>
          <button class="btn btn-primary" type="submit">Create account</button>
          <p class="muted small">By creating an account you agree to our <a href="${u("/privacy/")}">privacy policy</a>.</p>
        </form>
      </div>

      <div data-view="reset" hidden>
        <form data-form="new-password" class="stack">
          <h1>Choose a new password</h1>
          <label>New password<input type="password" name="password" required autocomplete="new-password" minlength="8"></label>
          <button class="btn btn-primary" type="submit">Save password</button>
        </form>
      </div>

      <div data-view="signed-in" hidden>
        <div class="profile-head">
          <div class="avatar" data-avatar>?</div>
          <div>
            <h1 data-profile-name>Hi!</h1>
            <p class="muted small" data-profile-email></p>
          </div>
        </div>
        <div class="stats-row">
          <div class="stat"><span class="stat-num" data-xp>0</span><span class="muted small">XP</span></div>
          <div class="stat"><span class="stat-num" data-level>1</span><span class="muted small">Level</span></div>
          <div class="stat"><span class="stat-num" data-lessons-done>0</span><span class="muted small">Lessons done</span></div>
        </div>
        <h2>Your progress</h2>
        <div data-progress-list></div>
        <div class="account-actions">
          <a class="btn btn-primary" href="${u("/course/")}" data-continue-link>Continue learning</a>
          <button class="btn btn-ghost" data-signout>Sign out</button>
        </div>
      </div>

      <p class="form-message" data-message role="status" aria-live="polite"></p>
    </div>
  </div>
</section>`,
}), { sitemap: false });

// ---------- About & privacy ----------
write("/about/", page({
  title: "About",
  description: `About ${site.name}, a free digital marketing course for beginners.`,
  path: "/about/",
  body: `
<section class="page-head"><div class="container narrow">
  <p class="eyebrow">About</p>
  <h1>Digital marketing, explained for real beginners</h1>
</div></section>
<section class="section"><div class="container narrow prose">
  <p>${esc(site.name)} is a free online course for anyone who wants to become a digital marketer. The curriculum follows what professional digital marketing programmes teach: SEO, SEM and PPC, Google Ads and Analytics, digital advertising channels and buying models, conversion optimization and web analytics, content and influencer marketing, media planning and campaign coordination, and programmatic advertising.</p>
  <p>Instead of internships, every module ends with a portfolio project, so you finish with proof of your skills, not just a certificate.</p>
  <h2>Our approach</h2>
  <ul>
    <li><strong>Plain English.</strong> Every term is explained the first time it appears.</li>
    <li><strong>Learn by doing.</strong> Quizzes, calculators and real projects in every module.</li>
    <li><strong>Up to date.</strong> Lessons are reviewed as platforms and rules change.</li>
    <li><strong>Free core course.</strong> The lessons stay free. Optional extras may come later.</li>
  </ul>
  <p>Found a mistake or have an idea for a lesson? We would love to hear from you.</p>
</div></section>`,
}));

write("/privacy/", page({
  title: "Privacy policy",
  description: `How ${site.name} handles your data.`,
  path: "/privacy/",
  body: `
<section class="page-head"><div class="container narrow">
  <p class="eyebrow">Privacy</p>
  <h1>Privacy policy</h1>
  <p class="muted">Last updated ${new Date().toISOString().slice(0, 10)}</p>
</div></section>
<section class="section"><div class="container narrow prose">
  <p>We collect as little data as possible. This page explains what we store and why.</p>
  <h2>Without an account</h2>
  <p>Your lesson progress and XP are saved in your own browser (local storage). It never leaves your device. We do not use advertising cookies or third-party tracking.</p>
  <h2>With an account</h2>
  <p>If you create an account we store your name, email address, and which lessons you completed with your quiz scores, so you can continue on any device. Accounts and data are hosted by our database provider, Supabase. You can ask us to delete your account and data at any time.</p>
  <h2>Newsletter</h2>
  <p>If you subscribe, we store your email address and the date you signed up, only to send you new lessons and course news. Every email includes an unsubscribe link, and you can ask us to delete your address at any time.</p>
  <h2>Links to other sites</h2>
  <p>Some links to tools may be affiliate links. When you click them, the other site may use its own cookies under its own privacy policy.</p>
  <h2>Your rights</h2>
  <p>Under GDPR you have the right to access, correct and delete your personal data. Contact us and we will help.</p>
</div></section>`,
}));

// ---------- 404, robots, sitemap, data ----------
write("/404.html", page({
  title: "Page not found",
  path: "/404.html",
  body: `<section class="section"><div class="container narrow center">
  <p class="eyebrow">404</p>
  <h1>This page took a wrong turn in the funnel</h1>
  <p class="muted">The page you were looking for does not exist.</p>
  <a class="btn btn-primary" href="${u("/course/")}">Back to the course</a>
</div></section>`,
}), { sitemap: false });

write("/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}${site.basePath}/sitemap.xml\n`, { sitemap: false });
const today = new Date().toISOString().slice(0, 10);
write("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${site.url}${site.basePath}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`, { sitemap: false });

// ---------- Static assets ----------
fs.cpSync("assets", path.join(OUT, "assets"), { recursive: true });
fs.writeFileSync(path.join(OUT, "assets/js/course-data.js"), `export default ${JSON.stringify(courseData)};\n`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

console.log(`Built ${urls.length} pages + account and 404 into ${OUT}/ (base path "${site.basePath || "/"}")`);
