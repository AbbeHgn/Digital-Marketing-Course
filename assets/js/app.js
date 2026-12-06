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
initNewsletter();
initAccount();
renderAll();
initSupabase().then(renderAll);
window.addEventListener("storage", (e) => { if (e.key === STORE_KEY) { progress = load(); renderAll(); } });
