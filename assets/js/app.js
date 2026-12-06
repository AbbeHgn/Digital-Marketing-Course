import config from "./config.js";
import course from "./course-data.js";

const BASE = window.GP_BASE || "";
const STORE_KEY = "gp_progress_v1";
const PASS_RATIO = 0.75;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const allLessons = course.modules.flatMap((m) => m.lessons);

/* ======================= Progress store ======================= */
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY));
    if (data && data.lessons) return data;
  } catch {}
  return { lessons: {} };
}
let progress = load();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch {}
}
const isDone = (id) => !!progress.lessons[id]?.completedAt;
const totalXp = () => Object.values(progress.lessons).reduce((n, l) => n + (l.xp || 0), 0);
const levelFor = (xp) => Math.floor(Math.sqrt(xp / 50)) + 1;

// Keep the better of two records for the same lesson.
function better(a, b) {
  if (!a) return b;
  if (!b) return a;
  return (b.xp || 0) > (a.xp || 0) ? { ...b, completedAt: b.completedAt || a.completedAt } : { ...a, completedAt: a.completedAt || b.completedAt };
}

/* ======================= Supabase ======================= */
let sb = null;
let sbFailed = false;
let user = null;
const accountsOn = !!(config.supabaseUrl && config.supabaseKey);

async function initSupabase() {
  if (!accountsOn) return;
  try {
    // Supabase's browser library is stored in /assets/vendor so the site needs no third-party CDN.
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = BASE + "/assets/vendor/supabase-js-2.120.0.umd.js";
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    sb = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);
  } catch (e) {
    console.warn("Could not load Supabase", e);
    sbFailed = true;
    return;
  }
  const { data } = await sb.auth.getSession();
  user = data.session?.user || null;
  if (user) await syncFromServer();
  sb.auth.onAuthStateChange(async (event, session) => {
    const prev = user;
    user = session?.user || null;
    if (event === "PASSWORD_RECOVERY") showView("reset");
    if (user && !prev) await syncFromServer();
    if (!user && prev) { progress = { lessons: {} }; save(); }
    renderAll();
  });
}

async function syncFromServer() {
  if (!sb || !user) return;
  const { data, error } = await sb.from("progress").select("lesson_id, score, total, xp, completed_at");
  if (error) { console.warn(error); return; }
  const remote = {};
  for (const r of data) remote[r.lesson_id] = { score: r.score, total: r.total, xp: r.xp, completedAt: r.completed_at };
  const merged = {};
  const toUpload = [];
  for (const id of new Set([...Object.keys(remote), ...Object.keys(progress.lessons)])) {
    merged[id] = better(remote[id], progress.lessons[id]);
    if (merged[id] !== remote[id]) toUpload.push(id);
  }
  progress = { lessons: merged };
  save();
  for (const id of toUpload) await pushLesson(id);
}

async function pushLesson(id) {
  if (!sb || !user) return;
  const l = progress.lessons[id];
  const { error } = await sb.from("progress").upsert({
    user_id: user.id, lesson_id: id, score: l.score, total: l.total, xp: l.xp,
    completed_at: l.completedAt || null, updated_at: new Date().toISOString(),
  });
  if (error) console.warn("Progress sync failed", error);
}

async function recordQuiz(id, score, total) {
  const passed = score >= Math.ceil(total * PASS_RATIO);
  const xp = score * course.xpPerQuestion + (passed ? course.xpLessonBonus : 0);
  const before = progress.lessons[id];
  const rec = { score, total, xp, completedAt: passed ? new Date().toISOString() : null };
  const best = better(before, rec);
  const gained = Math.max(0, (best.xp || 0) - (before?.xp || 0));
  progress.lessons[id] = best;
  save();
  renderAll();
  if (gained) bumpXp();
  pushLesson(id);
  return { passed, gained, xp };
}

/* ======================= Rendering ======================= */
function nextLesson() {
  return allLessons.find((l) => !isDone(l.id)) || allLessons[allLessons.length - 1];
}

function renderAll() {
  const xp = totalXp();
  $$("[data-xp]").forEach((el) => (el.textContent = xp));
  $$("[data-level]").forEach((el) => (el.textContent = levelFor(xp)));
  $$("[data-lessons-done]").forEach((el) => (el.textContent = allLessons.filter((l) => isDone(l.id)).length));

  $$("[data-lesson-item]").forEach((el) => el.classList.toggle("is-done", isDone(el.dataset.lessonItem)));

  for (const m of course.modules) {
    const done = m.lessons.filter((l) => isDone(l.id)).length;
    const pct = m.lessons.length ? (done / m.lessons.length) * 100 : 0;
    $$(`[data-module-progress="${m.slug}"] .progress-fill`).forEach((el) => (el.style.width = pct + "%"));
    $$(`[data-module-text="${m.slug}"]`).forEach((el) => (el.textContent = `${done} of ${m.lessons.length} lessons complete`));
    const next = m.lessons.find((l) => !isDone(l.id));
    $$(`[data-module-continue="${m.slug}"]`).forEach((el) => {
      if (done === 0) return;
      el.textContent = next ? "Continue module" : "Review module";
      el.href = (next || m.lessons[0]).url;
    });
  }
  const doneAll = allLessons.filter((l) => isDone(l.id)).length;
  $$("[data-overall-progress] .progress-fill").forEach((el) => (el.style.width = (doneAll / allLessons.length) * 100 + "%"));
  $$("[data-overall-text]").forEach((el) => (el.textContent = `${doneAll} of ${allLessons.length} lessons complete`));
  if (doneAll > 0) $$("[data-continue-link]").forEach((el) => { el.href = nextLesson().url; el.textContent = "Continue learning"; });

  const lessonEl = $("[data-lesson-id]");
  if (lessonEl) $("[data-done-banner]").hidden = !isDone(lessonEl.dataset.lessonId);

  $$("[data-account-link]").forEach((el) => {
    el.textContent = user ? displayName().split(" ")[0] || "Account" : "Sign in";
  });
  renderAccount();
  renderGate();
}

function bumpXp() {
  $$("[data-xp-badge]").forEach((el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
}

function floatXp(target, amount) {
  const r = target.getBoundingClientRect();
  const f = document.createElement("div");
  f.className = "xp-float";
  f.textContent = `+${amount} XP`;
  f.style.left = r.right - 70 + "px";
  f.style.top = r.top + "px";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

/* ======================= Quiz ======================= */
function initQuiz() {
  const root = $("[data-quiz]");
  if (!root) return;
  const lessonId = $("[data-lesson-id]").dataset.lessonId;
  const questions = JSON.parse($("[data-quiz-json]", root).textContent);
  const body = $("[data-quiz-body]", root);

  function start() {
    let answered = 0;
    let correct = 0;
    body.innerHTML = "";
    questions.forEach((q, qi) => {
      const wrap = document.createElement("div");
      wrap.className = "quiz-q";
      wrap.innerHTML = `<p class="quiz-q-title"><span class="qn">${qi + 1}.</span></p><div class="quiz-options" role="group"></div>`;
      wrap.querySelector(".quiz-q-title").append(q.q);
      const opts = wrap.querySelector(".quiz-options");
      q.options.forEach((text, oi) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-option";
        b.innerHTML = `<span class="key">${"ABCD"[oi]}</span><span></span>`;
        b.lastChild.textContent = text;
        b.addEventListener("click", () => {
          const ok = oi === q.answer;
          $$(".quiz-option", opts).forEach((x, xi) => {
            x.disabled = true;
            if (xi === q.answer) x.classList.add("correct");
          });
          if (!ok) b.classList.add("wrong");
          const ex = document.createElement("p");
          ex.className = "quiz-explain " + (ok ? "ok" : "err");
          ex.innerHTML = `<b>${ok ? "Correct!" : "Not quite."}</b> `;
          ex.append(q.explain || "");
          wrap.appendChild(ex);
          answered++;
          if (ok) { correct++; floatXp(b, course.xpPerQuestion); }
          if (answered === questions.length) finish(correct);
        });
        opts.appendChild(b);
      });
      body.appendChild(wrap);
    });
  }

  async function finish(score) {
    const total = questions.length;
    const { passed, gained } = await recordQuiz(lessonId, score, total);
    const res = document.createElement("div");
    res.className = "quiz-result" + (passed ? " pass" : "");
    const nextBtn = $(".lesson-nav .btn-primary");
    res.innerHTML = `
      <div class="score">${score} / ${total}</div>
      <p>${passed ? "🎉 Lesson complete! Nice work." : `You need ${Math.ceil(total * PASS_RATIO)} correct to complete the lesson. Review the lesson and try again.`}</p>
      <p class="xp-gain">${gained ? `+${gained} XP` : "No new XP this time (your best score is kept)"}</p>
      ${!user && accountsOn ? `<p class="muted small">Progress is saved in this browser. <a href="${BASE}/account/">Create a free account</a> to keep it on every device.</p>` : ""}
      <div><button type="button" class="btn btn-ghost" data-retry>Retake quiz</button>${passed && nextBtn ? `<a class="btn btn-primary" href="${nextBtn.getAttribute("href")}">Next →</a>` : ""}</div>`;
    res.querySelector("[data-retry]").addEventListener("click", () => { start(); root.scrollIntoView({ behavior: "smooth" }); });
    body.appendChild(res);
  }

  start();
}

/* ======================= Lesson widgets ======================= */
function initWidgets() {
  $$('[data-widget="metrics-calculator"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🧮 Try it: campaign calculator</h3>
      <p class="muted small">Change the numbers and watch the metrics update.</p>
      <div class="widget-grid">
        <label>Ad spend (kr)<input type="number" min="0" name="cost" value="5000"></label>
        <label>Impressions<input type="number" min="0" name="imp" value="200000"></label>
        <label>Clicks<input type="number" min="0" name="clicks" value="2000"></label>
        <label>Conversions<input type="number" min="0" name="conv" value="50"></label>
        <label>Avg. order value (kr)<input type="number" min="0" name="aov" value="400"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>`;
    const out = $(".widget-out", el);
    const f = (n, d = 2) => (isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "–");
    const calc = () => {
      const v = Object.fromEntries($$("input", el).map((i) => [i.name, parseFloat(i.value) || 0]));
      const rows = [
        ["CTR", f((v.clicks / v.imp) * 100) + "%"],
        ["CPC", f(v.cost / v.clicks) + " kr"],
        ["CPM", f((v.cost / v.imp) * 1000) + " kr"],
        ["Conv. rate", f((v.conv / v.clicks) * 100) + "%"],
        ["CPA", f(v.cost / v.conv) + " kr"],
        ["Revenue", f(v.conv * v.aov, 0) + " kr"],
        ["ROAS", f((v.conv * v.aov) / v.cost) + "x"],
      ];
      out.innerHTML = rows.map(([k, val]) => `<div><strong>${val}</strong><span>${k}</span></div>`).join("");
    };
    el.addEventListener("input", calc);
    calc();
  });

  $$('[data-widget="utm-builder"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🔗 Try it: UTM link builder</h3>
      <p class="muted small">Fill in the fields to build a tagged link. Everything is lowercased and spaces become underscores.</p>
      <div class="widget-grid">
        <label>Website URL<input type="url" name="url" value="https://example.com/spring-sale"></label>
        <label>utm_source<input type="text" name="utm_source" value="newsletter"></label>
        <label>utm_medium<input type="text" name="utm_medium" value="email"></label>
        <label>utm_campaign<input type="text" name="utm_campaign" value="Spring Sale"></label>
        <label>utm_content (optional)<input type="text" name="utm_content" value=""></label>
      </div>
      <div class="utm-result"><code></code><button class="btn btn-small btn-ghost" type="button">Copy</button></div>`;
    const code = $("code", el);
    const build = () => {
      const vals = Object.fromEntries($$("input", el).map((i) => [i.name, i.value.trim()]));
      let url;
      try { url = new URL(vals.url || "https://example.com"); } catch { code.textContent = "Enter a full URL starting with https://"; return; }
      for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
        const v = vals[k].toLowerCase().replace(/\s+/g, "_");
        if (v) url.searchParams.set(k, v);
      }
      code.textContent = url.toString();
    };
    el.addEventListener("input", build);
    $("button", el).addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(code.textContent); e.target.textContent = "Copied!"; setTimeout(() => (e.target.textContent = "Copy"), 1500); } catch {}
    });
    build();
  });

  // Google result preview with length checks (SEO module).
  $$('[data-widget="serp-preview"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🔎 Try it: Google result preview</h3>
      <p class="muted small">Write a title tag and meta description and see roughly how they would look in Google.</p>
      <div class="widget-grid widget-grid-wide">
        <label>Title tag <span data-count="title"></span><input type="text" name="title" value="Bike Service in Uppsala from 495 kr | Cykelverkstan"></label>
        <label>Meta description <span data-count="desc"></span><textarea name="desc" rows="3">Fast, friendly bike repairs in central Uppsala. Full service from 495 kr, most bikes ready the same day. Book online in under a minute.</textarea></label>
        <label>URL<input type="text" name="url" value="cykelverkstan.se › bike-service"></label>
      </div>
      <div class="serp-card"><span class="serp-url"></span><span class="serp-title"></span><span class="serp-desc"></span></div>`;
    const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
    const render = () => {
      const v = Object.fromEntries($$("input, textarea", el).map((i) => [i.name, i.value.trim()]));
      $(".serp-url", el).textContent = v.url;
      $(".serp-title", el).textContent = cut(v.title, 60);
      $(".serp-desc", el).textContent = cut(v.desc, 160);
      const mark = (len, lo, hi) => `(${len} chars${len < lo ? ", a bit short" : len > hi ? ", may be cut off" : ", good length"})`;
      $('[data-count="title"]', el).textContent = mark(v.title.length, 30, 60);
      $('[data-count="desc"]', el).textContent = mark(v.desc.length, 70, 160);
    };
    el.addEventListener("input", render);
    render();
  });

  // A/B test significance calculator (CRO module), two-proportion z-test.
  $$('[data-widget="ab-test"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🧪 Try it: A/B test calculator</h3>
      <p class="muted small">Enter visitors and conversions for each version to see the lift and whether the result is likely real (95% confidence).</p>
      <div class="widget-grid">
        <label>Visitors A<input type="number" min="0" name="na" value="4000"></label>
        <label>Conversions A<input type="number" min="0" name="ca" value="120"></label>
        <label>Visitors B<input type="number" min="0" name="nb" value="4000"></label>
        <label>Conversions B<input type="number" min="0" name="cb" value="152"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const out = $(".widget-out", el);
    const verdict = $(".ab-verdict", el);
    const f = (n, d = 2) => (isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "–");
    // Standard normal CDF (Abramowitz-Stegun approximation).
    const phi = (z) => {
      const t = 1 / (1 + 0.2316419 * Math.abs(z));
      const d = 0.3989423 * Math.exp((-z * z) / 2);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return z > 0 ? 1 - p : p;
    };
    const calc = () => {
      const v = Object.fromEntries($$("input", el).map((i) => [i.name, parseFloat(i.value) || 0]));
      const ra = v.ca / v.na, rb = v.cb / v.nb;
      const pool = (v.ca + v.cb) / (v.na + v.nb);
      const se = Math.sqrt(pool * (1 - pool) * (1 / v.na + 1 / v.nb));
      const z = (rb - ra) / se;
      const p = 2 * (1 - phi(Math.abs(z)));
      out.innerHTML = [
        ["Conv. rate A", f(ra * 100) + "%"],
        ["Conv. rate B", f(rb * 100) + "%"],
        ["Lift (B vs A)", f(((rb - ra) / ra) * 100, 1) + "%"],
        ["Confidence", isFinite(p) ? f((1 - p) * 100, 1) + "%" : "–"],
      ].map(([k, val]) => `<div><strong>${val}</strong><span>${k}</span></div>`).join("");
      verdict.textContent = !isFinite(p)
        ? "Enter visitors and conversions for both versions."
        : p < 0.05
          ? `✅ Likely a real difference: version ${rb > ra ? "B" : "A"} wins. Make sure the test also ran for full weeks.`
          : "⏳ Not significant yet. The difference could be chance, so keep the test running or accept there is no clear winner.";
    };
    el.addEventListener("input", calc);
    calc();
  });
}


/* ======================= Expert widgets ======================= */
const fmt = (n, d = 2) => (isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "–");
const vals = (el) => Object.fromEntries($$("input, select", el).map((i) => [i.name, i.type === "number" || i.type === "range" ? parseFloat(i.value) || 0 : i.value]));
const tiles = (rows) => rows.map(([k, val]) => `<div><strong>${val}</strong><span>${k}</span></div>`).join("");

function initExpertWidgets() {
  // Attribution model comparison: one customer path, five models.
  $$('[data-widget="attribution-compare"]').forEach((el) => {
    el.className = "widget";
    const channels = ["Paid social", "Organic search", "Email", "Paid search", "Display", "Direct", "Affiliate", "Influencer"];
    const defaults = ["Paid social", "Organic search", "Email", "Paid search"];
    const select = (i) => `<label>Touch ${i + 1}${i === 0 ? " (first)" : i === 3 ? " (last)" : ""}<select name="t${i}">${channels.map((c) => `<option${c === defaults[i] ? " selected" : ""}>${c}</option>`).join("")}</select></label>`;
    el.innerHTML = `
      <h3>🧭 Try it: attribution model comparison</h3>
      <p class="muted small">A customer touched four channels before buying for 1,000 kr. Change the path and see how much credit each model gives each channel.</p>
      <div class="widget-grid">${[0, 1, 2, 3].map(select).join("")}<label>Days between touches<input type="number" name="gap" min="1" max="30" value="3"></label></div>
      <div class="table-wrap"><table class="attr-table"><thead></thead><tbody></tbody></table></div>
      <p class="muted small">Time decay uses a 7-day half-life, like Google's old model. Data-driven attribution is not shown because it needs thousands of real paths to learn from.</p>`;
    const calc = () => {
      const v = vals(el);
      const path = [0, 1, 2, 3].map((i) => v[`t${i}`]);
      const n = path.length;
      const ageDays = path.map((_, i) => (n - 1 - i) * v.gap);
      const tdRaw = ageDays.map((d) => Math.pow(2, -d / 7));
      const tdSum = tdRaw.reduce((a, b) => a + b, 0);
      const models = {
        "Last click": path.map((_, i) => (i === n - 1 ? 1 : 0)),
        "First click": path.map((_, i) => (i === 0 ? 1 : 0)),
        Linear: path.map(() => 1 / n),
        "Position-based": path.map((_, i) => (i === 0 || i === n - 1 ? 0.4 : 0.2 / (n - 2))),
        "Time decay": tdRaw.map((x) => x / tdSum),
      };
      const uniq = [...new Set(path)];
      const credit = (w) => Object.fromEntries(uniq.map((c) => [c, path.reduce((a, p, i) => a + (p === c ? w[i] : 0), 0)]));
      $("thead", el).innerHTML = `<tr><th>Channel</th>${Object.keys(models).map((m) => `<th>${m}</th>`).join("")}</tr>`;
      const cr = Object.fromEntries(Object.entries(models).map(([k, w]) => [k, credit(w)]));
      $("tbody", el).innerHTML = uniq.map((c) => `<tr><td><strong>${c}</strong></td>${Object.keys(models).map((m) => `<td>${fmt(cr[m][c] * 1000, 0)} kr</td>`).join("")}</tr>`).join("");
    };
    el.addEventListener("input", calc);
    el.addEventListener("change", calc);
    calc();
  });

  // Incrementality / lift test calculator.
  $$('[data-widget="lift-test"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🧪 Try it: incrementality test calculator</h3>
      <p class="muted small">A geo test: ads ran in the test regions and were switched off in similar control regions. Control results are scaled to the same size as the test group.</p>
      <div class="widget-grid">
        <label>Test group conversions<input type="number" min="0" name="test" value="1300"></label>
        <label>Control group conversions (scaled)<input type="number" min="0" name="ctrl" value="1000"></label>
        <label>Ad spend in test (kr)<input type="number" min="0" name="spend" value="150000"></label>
        <label>Avg. order value (kr)<input type="number" min="0" name="aov" value="800"></label>
        <label>Conversions the platform reported<input type="number" min="0" name="reported" value="700"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const calc = () => {
      const v = vals(el);
      const inc = v.test - v.ctrl;
      const lift = inc / v.ctrl;
      const iroas = (inc * v.aov) / v.spend;
      const proas = (v.reported * v.aov) / v.spend;
      $(".widget-out", el).innerHTML = tiles([
        ["Lift", fmt(lift * 100, 1) + "%"],
        ["Incremental conversions", fmt(inc, 0)],
        ["Incremental CPA", inc > 0 ? fmt(v.spend / inc, 0) + " kr" : "–"],
        ["iROAS", fmt(iroas) + "x"],
        ["Platform-reported ROAS", fmt(proas) + "x"],
        ["Incrementality factor", v.reported > 0 ? fmt(inc / v.reported) : "–"],
      ]);
      $(".ab-verdict", el).textContent = inc <= 0
        ? "No measurable lift: these ads may not be causing extra sales. Check the test was big and long enough before cutting the channel."
        : `The platform claims ${fmt(v.reported, 0)} conversions, the test shows ${fmt(inc, 0)} were truly caused by the ads. Multiply future platform numbers by ${fmt(inc / v.reported)} to estimate real impact.`;
    };
    el.addEventListener("input", calc);
    calc();
  });

  // Diminishing returns (response curve) for MMM and budgeting.
  $$('[data-widget="response-curve"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>📈 Try it: diminishing returns</h3>
      <p class="muted small">This channel's revenue follows an S-shaped saturation curve, like the curves a marketing mix model estimates. Drag the monthly spend and compare average ROAS with marginal ROAS (the return on the next 1,000 kr).</p>
      <label class="range-label">Monthly spend: <strong data-spend></strong><input type="range" name="spend" min="0" max="400000" step="5000" value="100000"></label>
      <svg class="curve" viewBox="0 0 400 180" aria-hidden="true"><path class="curve-line"/><line class="curve-x"/><circle class="curve-dot" r="5"/></svg>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const MAX = 900000, HALF = 120000, SHAPE = 1.6;
    const rev = (x) => (MAX * Math.pow(x, SHAPE)) / (Math.pow(x, SHAPE) + Math.pow(HALF, SHAPE));
    const X = (x) => (x / 400000) * 400, Y = (y) => 175 - (y / MAX) * 165;
    let d = "";
    for (let x = 0; x <= 400000; x += 5000) d += `${x ? "L" : "M"}${X(x).toFixed(1)},${Y(rev(x)).toFixed(1)}`;
    $(".curve-line", el).setAttribute("d", d);
    const calc = () => {
      const s = vals(el).spend;
      const r = rev(s);
      const marginal = (rev(s + 1000) - r) / 1000;
      $("[data-spend]", el).textContent = fmt(s, 0) + " kr";
      const dot = $(".curve-dot", el);
      dot.setAttribute("cx", X(s)); dot.setAttribute("cy", Y(r));
      const line = $(".curve-x", el);
      line.setAttribute("x1", X(s)); line.setAttribute("x2", X(s)); line.setAttribute("y1", 0); line.setAttribute("y2", 180);
      $(".widget-out", el).innerHTML = tiles([
        ["Revenue from channel", fmt(r, 0) + " kr"],
        ["Average ROAS", s ? fmt(r / s) + "x" : "–"],
        ["Marginal ROAS", fmt(marginal) + "x"],
      ]);
      $(".ab-verdict", el).textContent = marginal < 1
        ? "⚠️ The next 1,000 kr returns less than 1,000 kr in revenue. You are past the point where extra spend pays for itself, even though the average ROAS still looks fine."
        : marginal > r / Math.max(s, 1)
          ? "📈 Marginal ROAS is above average ROAS: the channel is still warming up, more spend is getting more efficient."
          : "✅ Extra spend still returns more than it costs, but each extra krona works a little less hard than the last.";
    };
    el.addEventListener("input", calc);
    calc();
  });


  // Simplified search ad auction: Ad Rank = bid x quality, price = what you need to beat the next ad.
  $$('[data-widget="ad-auction"]').forEach((el) => {
    el.className = "widget";
    const rivals = [
      { name: "Rival A", bid: 18, q: 5 },
      { name: "Rival B", bid: 12, q: 8 },
      { name: "Rival C", bid: 25, q: 3 },
      { name: "Rival D", bid: 9, q: 7 },
    ];
    el.innerHTML = `
      <h3>🏷️ Try it: the ad auction</h3>
      <p class="muted small">A simplified search auction for one keyword. Ad Rank = max bid × quality score. You pay just enough to beat the advertiser below you: (their Ad Rank ÷ your quality score) + 0.01 kr. Real auctions add more signals, thresholds and context, but the logic is the same.</p>
      <div class="widget-grid">
        <label>Your max CPC (kr)<input type="number" min="0" step="0.5" name="bid" value="14"></label>
        <label>Your quality score (1–10)<input type="number" min="1" max="10" name="q" value="6"></label>
      </div>
      <div class="table-wrap"><table class="attr-table"><thead><tr><th>Position</th><th>Advertiser</th><th>Max CPC</th><th>Quality</th><th>Ad Rank</th><th>Actual CPC</th></tr></thead><tbody></tbody></table></div>
      <p class="ab-verdict small"></p>`;
    const calc = () => {
      const v = vals(el);
      const q = Math.min(10, Math.max(1, v.q));
      const all = [...rivals, { name: "You", bid: v.bid, q, you: true }].map((a) => ({ ...a, rank: a.bid * a.q })).sort((a, b) => b.rank - a.rank);
      const MIN_RANK = 40; // reserve: ads below this do not show
      const shown = all.filter((a) => a.rank >= MIN_RANK).slice(0, 4);
      shown.forEach((a, i) => {
        const below = shown[i + 1] ? shown[i + 1].rank : MIN_RANK;
        a.cpc = Math.min(a.bid, below / a.q + 0.01);
      });
      $("tbody", el).innerHTML = all.map((a) => {
        const pos = shown.indexOf(a);
        return `<tr${a.you ? ' class="is-you"' : ""}><td>${pos >= 0 ? pos + 1 : "not shown"}</td><td><strong>${a.name}</strong></td><td>${fmt(a.bid)} kr</td><td>${a.q}</td><td>${fmt(a.rank, 1)}</td><td>${pos >= 0 ? fmt(a.cpc) + " kr" : "–"}</td></tr>`;
      }).join("");
      const me = all.find((a) => a.you);
      const pos = shown.indexOf(me);
      $(".ab-verdict", el).textContent = pos < 0
        ? "Your ad does not show. Raise your bid or, often cheaper, raise quality (relevance, expected CTR, landing page)."
        : `You are in position ${pos + 1} and pay ${fmt(me.cpc)} kr per click, ${me.bid > 0 ? fmt((1 - me.cpc / me.bid) * 100, 0) : 0}% below your max bid. Try raising quality score by 2 and watch the price fall.`;
    };
    el.addEventListener("input", calc);
    calc();
  });

  // Budget allocator across two channels with diminishing returns.
  $$('[data-widget="budget-allocator"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>⚖️ Try it: split a budget between two channels</h3>
      <p class="muted small">You have 200,000 kr a month for Search and Social. Each has its own diminishing-returns curve. Move the slider to find the split that brings the most gross profit (revenue × 45% margin − ad spend).</p>
      <label class="range-label">Share to Search: <strong data-share></strong><input type="range" name="share" min="0" max="100" step="5" value="80"></label>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const TOTAL = 200000, MARGIN = 0.45;
    const hill = (x, max, half, sh) => (x <= 0 ? 0 : (max * Math.pow(x, sh)) / (Math.pow(x, sh) + Math.pow(half, sh)));
    const search = (x) => hill(x, 700000, 90000, 1.1);
    const social = (x) => hill(x, 900000, 160000, 1.4);
    const profit = (sh) => { const a = TOTAL * sh, b = TOTAL - a; return (search(a) + social(b)) * MARGIN - TOTAL; };
    let best = 0, bestP = -Infinity;
    for (let sh = 0; sh <= 1.0001; sh += 0.05) { const p = profit(sh); if (p > bestP) { bestP = p; best = sh; } }
    const calc = () => {
      const sh = vals(el).share / 100;
      const a = TOTAL * sh, b = TOTAL - a;
      const mS = (search(a + 1000) - search(a)) / 1000, mF = (social(b + 1000) - social(b)) / 1000;
      $("[data-share]", el).textContent = `${Math.round(sh * 100)}% (${fmt(a, 0)} kr) · Social ${Math.round((1 - sh) * 100)}% (${fmt(b, 0)} kr)`;
      $(".widget-out", el).innerHTML = tiles([
        ["Search revenue", fmt(search(a), 0) + " kr"],
        ["Social revenue", fmt(social(b), 0) + " kr"],
        ["Blended ROAS", fmt((search(a) + social(b)) / TOTAL) + "x"],
        ["Gross profit after ads", fmt(profit(sh), 0) + " kr"],
        ["Marginal ROAS Search", fmt(mS) + "x"],
        ["Marginal ROAS Social", fmt(mF) + "x"],
      ]);
      const gap = bestP - profit(sh);
      $(".ab-verdict", el).textContent = gap < 1500
        ? "✅ Close to the best split. Notice the two marginal ROAS numbers are now roughly equal: that is the signal you are near the optimum."
        : `Profit could be about ${fmt(gap, 0)} kr higher. Move budget toward the channel with the higher marginal ROAS.`;
    };
    el.addEventListener("input", calc);
    calc();
  });


  // Core Web Vitals grader (75th percentile field data).
  $$('[data-widget="cwv-grader"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🚦 Try it: Core Web Vitals grader</h3>
      <p class="muted small">Enter 75th percentile field values (from Search Console or PageSpeed Insights) for a page group. A page passes only if all three are "good".</p>
      <div class="widget-grid">
        <label>LCP (seconds)<input type="number" min="0" step="0.1" name="lcp" value="3.1"></label>
        <label>INP (milliseconds)<input type="number" min="0" step="10" name="inp" value="180"></label>
        <label>CLS (score)<input type="number" min="0" step="0.01" name="cls" value="0.05"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const grade = (v, good, poor) => (v <= good ? "✅ Good" : v <= poor ? "🟠 Needs improvement" : "🔴 Poor");
    const tips = {
      lcp: "LCP: speed up the server response, preload and compress the hero image, avoid lazy-loading the largest above-the-fold element, and cut render-blocking CSS and JavaScript.",
      inp: "INP: break up long JavaScript tasks, remove or delay heavy third-party scripts (chat widgets, tag bloat), and keep event handlers light.",
      cls: "CLS: set width and height on images, videos and ad slots, reserve space for banners and embeds, and avoid inserting content above what people are reading.",
    };
    const calc = () => {
      const v = vals(el);
      const g = { lcp: grade(v.lcp, 2.5, 4), inp: grade(v.inp, 200, 500), cls: grade(v.cls, 0.1, 0.25) };
      $(".widget-out", el).innerHTML = tiles([["LCP " + fmt(v.lcp, 1) + " s", g.lcp], ["INP " + fmt(v.inp, 0) + " ms", g.inp], ["CLS " + fmt(v.cls), g.cls]]);
      const bad = Object.keys(g).filter((k) => !g[k].startsWith("✅"));
      $(".ab-verdict", el).textContent = bad.length ? "Fix first: " + bad.map((k) => tips[k]).join(" ") : "All three pass. Keep monitoring: new scripts and features often slowly undo good scores.";
    };
    el.addEventListener("input", calc);
    calc();
  });


  // Sample size and test duration calculator (two-sided, 95% confidence, 80% power).
  $$('[data-widget="sample-size"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>📏 Try it: how long must my test run?</h3>
      <p class="muted small">Plan an A/B test before you start. Uses 95% confidence (two-sided) and 80% power, the most common standard.</p>
      <div class="widget-grid">
        <label>Baseline conversion rate (%)<input type="number" min="0.1" max="90" step="0.1" name="base" value="3"></label>
        <label>Smallest lift worth detecting (% relative)<input type="number" min="1" max="200" step="1" name="mde" value="10"></label>
        <label>Visitors per day (whole test)<input type="number" min="1" step="50" name="daily" value="2000"></label>
        <label>Number of versions (incl. control)<input type="number" min="2" max="6" name="arms" value="2"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const calc = () => {
      const v = vals(el);
      const p1 = v.base / 100, p2 = p1 * (1 + v.mde / 100);
      const za = 1.959964, zb = 0.841621;
      const n = Math.ceil(((za + zb) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2))) / (p2 - p1) ** 2);
      const arms = Math.max(2, Math.round(v.arms));
      const total = n * arms;
      const days = Math.ceil(total / Math.max(v.daily, 1));
      const weeks = Math.max(1, Math.ceil(days / 7));
      $(".widget-out", el).innerHTML = tiles([
        ["Visitors per version", fmt(n, 0)],
        ["Visitors in total", fmt(total, 0)],
        ["Days at current traffic", isFinite(days) ? fmt(days, 0) : "–"],
        ["Run for (full weeks)", isFinite(days) ? `${weeks} week${weeks > 1 ? "s" : ""}` : "–"],
        ["Conversion rate to detect", fmt(p2 * 100) + "%"],
      ]);
      $(".ab-verdict", el).textContent = days > 56
        ? "🐢 Over 8 weeks: too long. Test a bolder change (bigger expected lift), use a higher-traffic page, or measure an earlier step with more conversions."
        : days < 7
          ? "Run at least one full week (ideally two) anyway, so weekdays and weekends are both included."
          : `Plan for ${weeks} full week${weeks > 1 ? "s" : ""}, decide the stopping date now, and do not stop early when the result looks exciting.`;
    };
    el.addEventListener("input", calc);
    calc();
  });

  // Unit economics: contribution per order and break-even CAC.
  $$('[data-widget="unit-economics"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>🧾 Try it: unit economics of one order</h3>
      <p class="muted small">Prices include 25% VAT. Returned orders are refunded, 70% of returned items can be resold, and return shipping costs the same as outbound. See what one order really earns, and how much you can pay to get it.</p>
      <div class="widget-grid">
        <label>Price incl. VAT (kr)<input type="number" min="0" name="price" value="899"></label>
        <label>Product cost (kr)<input type="number" min="0" name="cogs" value="260"></label>
        <label>Shipping + packaging (kr)<input type="number" min="0" name="ship" value="69"></label>
        <label>Payment fee (%)<input type="number" min="0" step="0.1" name="fee" value="2.5"></label>
        <label>Return rate (%)<input type="number" min="0" max="90" name="ret" value="8"></label>
        <label>Average discount (%)<input type="number" min="0" max="90" name="disc" value="5"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const calc = () => {
      const v = vals(el);
      const paid = v.price * (1 - v.disc / 100);
      const net = paid / 1.25;
      const fee = paid * (v.fee / 100);
      const r = v.ret / 100;
      // Returned orders are refunded (fee not refunded), 70% of returned products can be resold, return shipping costs the same as outbound.
      const contribution = (1 - r) * net - fee - v.cogs + r * v.cogs * 0.7 - v.ship * (1 + r);
      const margin = contribution / net;
      $(".widget-out", el).innerHTML = tiles([
        ["Revenue ex VAT", fmt(net, 0) + " kr"],
        ["Contribution per order", fmt(contribution, 0) + " kr"],
        ["Contribution margin", fmt(margin * 100, 1) + "%"],
        ["Break-even CPA", fmt(contribution, 0) + " kr"],
        ["Break-even ROAS (ex VAT)", margin > 0 ? fmt(1 / margin) + "x" : "never"],
        ["Break-even ROAS (incl VAT)", margin > 0 ? fmt(1.25 / margin) + "x" : "never"],
      ]);
      $(".ab-verdict", el).textContent = margin <= 0
        ? "🚨 Every order loses money before marketing. Raise prices, cut costs or stop discounting."
        : margin < 0.25
          ? "⚠️ Thin margin: paid acquisition will be hard unless customers come back to buy again."
          : "✅ Healthy contribution margin. You can afford to pay for growth, especially if customers return.";
    };
    el.addEventListener("input", calc);
    calc();
  });

  // Customer lifetime value and payback.
  $$('[data-widget="ltv-calculator"]').forEach((el) => {
    el.className = "widget";
    el.innerHTML = `
      <h3>💎 Try it: lifetime value and payback</h3>
      <p class="muted small">How much is a new customer worth, and how long until they pay back what it cost to win them?</p>
      <div class="widget-grid">
        <label>Avg. order value (kr)<input type="number" min="0" name="aov" value="600"></label>
        <label>Gross margin (%)<input type="number" min="0" max="100" name="margin" value="45"></label>
        <label>Orders per year<input type="number" min="0" step="0.1" name="freq" value="3"></label>
        <label>Yearly retention (%)<input type="number" min="0" max="95" name="ret" value="55"></label>
        <label>CAC: cost to acquire (kr)<input type="number" min="0" name="cac" value="450"></label>
      </div>
      <div class="widget-out" aria-live="polite"></div>
      <p class="ab-verdict small"></p>`;
    const calc = () => {
      const v = vals(el);
      const yearProfit = v.aov * (v.margin / 100) * v.freq;
      const r = Math.min(v.ret, 95) / 100;
      const ltv = yearProfit / (1 - r); // simple geometric lifetime, no discounting
      const ratio = ltv / v.cac;
      const payback = yearProfit > 0 ? (v.cac / yearProfit) * 12 : Infinity;
      $(".widget-out", el).innerHTML = tiles([
        ["Gross profit per year", fmt(yearProfit, 0) + " kr"],
        ["Expected lifetime", fmt(1 / (1 - r), 1) + " yrs"],
        ["LTV (gross profit)", fmt(ltv, 0) + " kr"],
        ["LTV : CAC", fmt(ratio, 1) + " : 1"],
        ["CAC payback", isFinite(payback) ? fmt(payback, 1) + " months" : "never"],
      ]);
      $(".ab-verdict", el).textContent = ratio < 1
        ? "🚨 Each new customer loses money over their whole lifetime. Fix margin, retention or acquisition cost before scaling."
        : ratio < 3
          ? "⚠️ Profitable, but thin. Many investors and CFOs look for roughly 3:1 or better, with payback inside 12 months."
          : "✅ Healthy. You could likely afford to spend more to acquire customers, as long as payback fits your cash flow.";
    };
    el.addEventListener("input", calc);
    calc();
  });
}

/* ======================= Newsletter gate ======================= */
const SUB_KEY = "gp_subscribed";
const isSubscribed = () => { try { return localStorage.getItem(SUB_KEY) === "1"; } catch { return false; } };
const markSubscribed = () => { try { localStorage.setItem(SUB_KEY, "1"); } catch {} };

// Lessons outside the free modules stay fully in the HTML (so search engines can
// read them) but are faded out after a preview until the visitor subscribes or signs in.
function renderGate() {
  const article = $("[data-lesson-id][data-gated]");
  if (!article) return;
  // Lock straight away (before Supabase finishes loading) so the lesson never
  // flashes open. A saved sign-in keeps it open while the session is restored.
  let storedSession = false;
  try { storedSession = Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k)); } catch {}
  const pending = !sb && !sbFailed;
  const locked = accountsOn && !sbFailed && !user && !isSubscribed() && !(pending && storedSession);
  article.classList.toggle("is-locked", locked);
  $("[data-gate]", article).hidden = !locked;
}

/* ======================= Newsletter ======================= */
async function subscribe(email, source) {
  if (!sb) return { ok: false, msg: "Signups open very soon. Thanks for your interest!" };
  let error;
  try { ({ error } = await sb.from("subscribers").insert({ email: email.trim().toLowerCase(), source })); }
  catch { error = { code: "network" }; }
  if (error && error.code !== "23505") return { ok: false, msg: "Something went wrong. Please try again." };
  return { ok: true, msg: "You are subscribed! Watch your inbox for new lessons." };
}

function initNewsletter() {
  $$("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = $("button", form);
      const note = $("[data-note]", form);
      btn.disabled = true;
      const r = await subscribe(form.email.value, form.dataset.source);
      note.textContent = r.msg;
      note.className = "form-note small " + (r.ok ? "ok" : "err");
      if (r.ok) {
        form.reset();
        markSubscribed();
        renderGate();
      }
      btn.disabled = false;
    });
  });
}

/* ======================= Account page ======================= */
const accountRoot = () => $("[data-account-root]");
const displayName = () => user?.user_metadata?.name || user?.email?.split("@")[0] || "";
let forcedView = null;

function showView(name) {
  forcedView = name;
  renderAccount();
}

function message(text, ok = false) {
  const el = $("[data-message]", accountRoot());
  el.textContent = text;
  el.className = "form-message " + (ok ? "ok" : "err");
}

function renderAccount() {
  const root = accountRoot();
  if (!root) return;
  const view = forcedView || (!accountsOn ? "not-configured" : user ? "signed-in" : "signed-out");
  $$("[data-view]", root).forEach((el) => (el.hidden = el.dataset.view !== view));
  if (view === "signed-in") {
    const name = displayName();
    $("[data-profile-name]", root).textContent = `Hi, ${name}!`;
    $("[data-profile-email]", root).textContent = user.email;
    $("[data-avatar]", root).textContent = (name[0] || "?").toUpperCase();
    $("[data-progress-list]", root).innerHTML = course.modules.map((m) => {
      const done = m.lessons.filter((l) => isDone(l.id)).length;
      return `<div class="progress-row"><div><a href="${m.url}">Module ${m.number}: ${m.title}</a><span class="muted">${done}/${m.lessons.length}</span></div><div class="progress"><div class="progress-fill" style="width:${(done / m.lessons.length) * 100}%"></div></div></div>`;
    }).join("");
  }
}

function initAccount() {
  const root = accountRoot();
  if (!root) return;
  const signin = $('[data-form="signin"]', root);
  const signup = $('[data-form="signup"]', root);
  const redirect = location.origin + BASE + "/account/";

  $$("[data-tab]", root).forEach((tab) => tab.addEventListener("click", () => {
    $$("[data-tab]", root).forEach((t) => t.classList.toggle("is-active", t === tab));
    signin.hidden = tab.dataset.tab !== "signin";
    signup.hidden = tab.dataset.tab !== "signup";
    message("");
  }));

  const busy = (form, on) => ($("button[type=submit]", form).disabled = on);

  signin.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) return message("Accounts could not load. Please refresh the page.");
    busy(signin, true);
    let error;
    try { ({ error } = await sb.auth.signInWithPassword({ email: signin.email.value, password: signin.password.value })); }
    catch (err) { error = { message: "Could not reach the server. Check your connection and try again." }; }
    busy(signin, false);
    if (error) return message(error.message === "Invalid login credentials" ? "Wrong email or password." : error.message);
    message("");
  });

  signup.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sb) return message("Accounts could not load. Please refresh the page.");
    busy(signup, true);
    const email = signup.email.value;
    let data, error;
    try {
      ({ data, error } = await sb.auth.signUp({
        email,
        password: signup.password.value,
        options: { data: { name: signup.name.value.trim() }, emailRedirectTo: redirect },
      }));
    } catch (err) { error = { message: "Could not reach the server. Check your connection and try again." }; }
    if (!error && signup.newsletter.checked && (await subscribe(email, "signup")).ok) markSubscribed();
    busy(signup, false);
    if (error) return message(error.message);
    if (!data.session) message("Almost done! Check your email and click the confirmation link to activate your account.", true);
  });

  $("[data-forgot]", root).addEventListener("click", async () => {
    if (!sb) return;
    const email = signin.email.value;
    if (!email) return message("Type your email address above first, then click 'Forgot your password?' again.");
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirect });
    message(error ? error.message : "If that email has an account, a reset link is on its way.", !error);
  });

  $('[data-form="new-password"]', root).addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await sb.auth.updateUser({ password: e.target.password.value });
    if (error) return message(error.message);
    forcedView = null;
    message("Password updated.", true);
    renderAccount();
  });

  $("[data-signout]", root).addEventListener("click", async () => {
    await sb?.auth.signOut();
    message("You are signed out.", true);
  });
}

/* ======================= Boot ======================= */
initQuiz();
initWidgets();
initExpertWidgets();
initNewsletter();
initAccount();
renderAll();
initSupabase().then(renderAll);
window.addEventListener("storage", (e) => { if (e.key === STORE_KEY) { progress = load(); renderAll(); } });
