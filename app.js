/* =========================================================================
   Stenskotte – applogik
   ========================================================================= */
(() => {
  "use strict";

  const STORE_KEY = "stenskotte_v1";
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const todayStr = (d = new Date()) => d.toISOString().slice(0, 10);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const photoHTML = (p, caption = true) => p ? `<div class="photo"><img src="${p.src}" alt="${esc(p.place)}" loading="lazy">${caption ? `<span class="photo-cap">📷 ${esc(p.place)}</span>` : ""}</div>` : "";
  const dailyPhoto = (offset = 0) => PHOTOS[(Math.floor(Date.now() / 864e5) + offset) % PHOTOS.length];

  const SWEDISH = QUESTIONS.filter((q) => q.cat !== "skottland");
  const SCOTS = QUESTIONS.filter((q) => q.cat === "skottland");

  /* ---------------------------------------------------------------------
     Sparning (localStorage)
     --------------------------------------------------------------------- */
  const defaultState = () => ({
    name: "",
    xp: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    bestStreak: 0,
    scotsCorrect: 0,
    day: { last: null, streak: 0 },
    q: {},          // id -> { box, right, wrong }
    badges: [],
    exams: []       // { date, mode, score, total, passed }
  });

  let S;
  function load() {
    try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY)) || {}); }
    catch { S = defaultState(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch { /* privat läge e.d. */ }
  }
  const qs = (id) => (S.q[id] ||= { box: 0, right: 0, wrong: 0 });
  const displayName = () => S.name || "Sassenach";

  /* ---------------------------------------------------------------------
     Texter – peppande, med glimten i ögat
     --------------------------------------------------------------------- */
  const T = {
    greet: [
      "Madainn mhath, {n}! Redo att erövra några frågor idag?",
      "Hallå där {n}! Varje fråga du svarar på är en sten närmare Highlands – i bil!",
      "Även den längsta roadtripen genom Glencoe börjar med en enda fråga.",
      "Kom ihåg: du behöver inte vara perfekt. 52 av 65 räcker. Det är massor av marginal!",
      "Jag har lagt fram tartanfilten och kokat te. Ska vi köra, {n}?",
      "Fel svar är bara omvägar. Och omvägar i Skottland brukar ha bäst utsikt.",
      "Teori är tråkigt, säger du? Då gör vi det kort, roligt och med kilt.",
      "Varje gång du pluggar blir hjärnan lite starkare. Som en höglandskossa, fast smartare.",
      "{n}, jag tror på dig mer än jag tror på Nessie. Och jag tror VÄLDIGT mycket på Nessie."
    ],
    correct: [
      "Klockrent! Angus dansar en liten jig.",
      "Rätt! Säckpiporna spelar för dig!",
      "Precis så! Du är skarpare än en sgian-dubh.",
      "Ja! En sten till i din stenkrets av kunskap.",
      "Snyggt! Även höglandskossorna nickar gillande.",
      "Rätt svar! Det här skriver jag upp i klanens krönika.",
      "Bra jobbat! Hjärnan är varm, motorn är igång.",
      "Bang! Det där kan du ju!",
      "Rätt! Du kör det här provet som en drottning kör genom Glencoe."
    ],
    wrong: [
      "Ingen fara! Även highlanders går vilse i dimman ibland.",
      "Nära! Nu vet du – och det du lär dig av ett miss sitter bäst.",
      "Oj, där halkade vi lite. Men vi reser oss, som klanen alltid gör.",
      "Fel den här gången – men nu har hjärnan fått en ny karta.",
      "Det där var en kluring! Jag sparar den så vi kan öva igen.",
      "Hmm, inte riktigt. Men misstag är bara stenar att kliva på.",
      "Ingen panik, {n}! Läs förklaringen så tar vi den nästa gång."
    ],
    scotsRight: [
      "Ja! Du är ju mer skotsk än haggis!",
      "Rätt! Angus fäller en glädjetår i skägget.",
      "Tapadh leat! (Tack!) Du kan ditt Skottland!"
    ],
    scotsWrong: [
      "Haha, nej – men det räknas inte! Bara skotsk kuriosa.",
      "Inte riktigt, men det är okej. Vi är här för körkortet, Skottland kommer sen!",
      "Missade du? Ingen fara – det här är bara för skoj!"
    ],
    lachlanStreak: [
      "Ah, {n}! Tre rätt i rad – du kör genom de här frågorna som en äkta höglandsdrottning!",
      "Hör du det? Det är säckpiporna! Fem rätt i rad – hela klanen jublar!",
      "Tio i rad?! Jag lägger ner min krona för dig. Du är Drottning av Körbanan nu.",
      "Mo chridhe, du gör det ju! Jag visste att du hade modet i dig.",
      "Ingen fråga är för stor för dig. Inte ens en fyrvägskorsning i regn."
    ],
    asker: [
      "Morag rör om i grytan och frågar:",
      "Vid stenkretsen viskar Morag:",
      "Morag tittar upp från sina örter:",
      "Morag lägger ner stickningen och undrar:",
      "Morag sippar på sitt te och frågar:",
      "Morag pekar mot vägen och säger:"
    ]
  };
  const fmt = (s) => s.replace(/\{n\}/g, esc(displayName()));

  /* ---------------------------------------------------------------------
     Rang & märken
     --------------------------------------------------------------------- */
  const RANKS = [
    [0, "Vilsen i dimman", "🌫️"],
    [100, "Sassenach-lärling", "🎒"],
    [300, "Ljungvandrare", "🌸"],
    [600, "Stenkretsens väktare", "🪨"],
    [1000, "Klanmedlem", "🛡️"],
    [1600, "Höglandshjälte", "⚔️"],
    [2500, "Lady av Körbanan", "🏰"],
    [4000, "Drottning av Highlands", "👑"]
  ];
  const rankOf = (xp) => {
    let i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++;
    return { i, cur: RANKS[i], next: RANKS[i + 1] };
  };

  const BADGES = [
    { id: "first", icon: "🌱", name: "Första steget", desc: "Svarade på din första fråga" },
    { id: "streak5", icon: "🔥", name: "Eld i ljungen", desc: "5 rätt i rad" },
    { id: "streak10", icon: "🐉", name: "Obruten klan", desc: "10 rätt i rad" },
    { id: "perfect", icon: "💎", name: "Felfri runda", desc: "Alla rätt på en runda" },
    { id: "days3", icon: "📅", name: "Trogen klanen", desc: "Pluggat 3 dagar i rad" },
    { id: "days7", icon: "🗓️", name: "En vecka av mod", desc: "Pluggat 7 dagar i rad" },
    { id: "c100", icon: "💯", name: "Hundra stenar", desc: "100 rätta svar totalt" },
    { id: "c500", icon: "⛰️", name: "Ben Nevis-bestigare", desc: "500 rätta svar totalt" },
    { id: "mini", icon: "🏰", name: "Slottsporten", desc: "Klarat ett miniprov" },
    { id: "exam", icon: "👑", name: "Redo för Trafikverket", desc: "Klarat en full provsimulering" },
    { id: "scots10", icon: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", name: "Hjärtat i Highlands", desc: "10 rätt på Skottlandsfrågor" },
    { id: "comeback", icon: "🦄", name: "Enhörningsmod", desc: "Rättade 10 frågor du missat förut" }
  ];
  function award(id, list) {
    if (S.badges.includes(id)) return;
    S.badges.push(id);
    list && list.push(id);
  }

  /* ---------------------------------------------------------------------
     Provberedskap (mastery) – bygger på enkel Leitner-repetition
     --------------------------------------------------------------------- */
  const mastery = (q) => { const r = S.q[q.id]; return r ? Math.min(r.box, 2) / 2 : 0; }; // 2 rätt i följd = sitter
  const readiness = (list = SWEDISH) => Math.round((list.reduce((s, q) => s + mastery(q), 0) / list.length) * 100);
  const weakList = () => SWEDISH.filter((q) => { const r = S.q[q.id]; return r && r.wrong > 0 && r.box < 2; });

  function weightedPick(pool, n) {
    // Lägre "box" = större chans att komma med. Osedda frågor prioriteras lite.
    const items = pool.map((q) => {
      const r = S.q[q.id];
      const w = !r ? 3 : [6, 4, 2.5, 1.5, 1, 0.6][Math.min(r.box, 5)];
      return { q, k: Math.pow(Math.random(), 1 / w) };
    });
    return items.sort((a, b) => b.k - a.k).slice(0, n).map((x) => x.q);
  }

  /* ---------------------------------------------------------------------
     Navigering
     --------------------------------------------------------------------- */
  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------------
     Hemskärm
     --------------------------------------------------------------------- */
  function renderRank(el) {
    const { cur, next } = rankOf(S.xp);
    const pct = next ? Math.round(((S.xp - cur[0]) / (next[0] - cur[0])) * 100) : 100;
    el.innerHTML = `
      <div class="rank-icon">${cur[2]}</div>
      <div class="rank-info">
        <div class="rank-name">${esc(displayName())} · ${cur[1]}</div>
        <div class="bar"><div class="bar-fill tartan" style="width:${pct}%"></div></div>
        <div class="rank-next">${next ? `${S.xp} XP · ${next[0] - S.xp} XP kvar till <b>${next[1]}</b>` : `${S.xp} XP · Högsta rangen! 👑`}</div>
      </div>`;
  }

  function renderHome() {
    $("heroScene").innerHTML = photoHTML(dailyPhoto());
    $("homeAngus").innerHTML = ART.angus();
    const dayIdx = Math.floor(Date.now() / 864e5);
    let greet = T.greet[dayIdx % T.greet.length];
    if (S.totalAnswered === 0) greet = "Hej {n}! Tryck på Dagens runda så kör vi första frågan tillsammans. Jag lovar att det blir roligt.";
    $("homeBubble").innerHTML = fmt(greet);

    const streakAlive = S.day.last === todayStr() || S.day.last === todayStr(new Date(Date.now() - 864e5));
    $("chipStreak").textContent = streakAlive ? S.day.streak : 0;
    $("chipReady").textContent = readiness() + "%";
    $("chipCorrect").textContent = S.totalCorrect;
    renderRank($("rankCard"));

    const weak = weakList().length;
    $("weakCount").textContent = weak ? `${weak} frågor väntar på revansch` : "Inga än – fortsätt så!";
    $("weakBtn").disabled = weak === 0;

    $("catGrid").innerHTML = Object.entries(CATEGORIES)
      .filter(([k]) => k !== "skottland")
      .map(([k, c]) => {
        const list = SWEDISH.filter((q) => q.cat === k);
        return `<button class="cat" data-cat="${k}"><span class="cat-ico">${c.icon}</span><span class="cat-name">${c.name}</span><span class="cat-pct">${readiness(list)}%</span></button>`;
      }).join("");
  }

  /* ---------------------------------------------------------------------
     Quiz-session
     --------------------------------------------------------------------- */
  let Q = null;
  let timerId = null;

  const MODES = {
    practice: { title: "Dagens runda", n: 10, bonus: true, feedback: true },
    weak:     { title: "Kluriga frågor", n: 10, bonus: true, feedback: true },
    cat:      { title: "Områdesträning", n: 10, bonus: true, feedback: true },
    mini:     { title: "Miniprov", n: 20, bonus: false, feedback: false, minutes: 15, pass: 16 },
    exam:     { title: "Provsimulering", n: 65, bonus: false, feedback: false, minutes: 50, pass: 52 }
  };

  function start(mode, cat) {
    const m = MODES[mode];
    let pool = SWEDISH;
    if (mode === "weak") pool = weakList();
    if (mode === "cat") pool = SWEDISH.filter((q) => q.cat === cat);
    let main = m.feedback ? weightedPick(pool, Math.min(m.n, pool.length)) : shuffle(pool).slice(0, Math.min(m.n, pool.length));
    if (!main.length) return;

    // Var femte fråga blir en Skottlandsbonus
    const items = [];
    const scots = shuffle(SCOTS);
    main.forEach((q, i) => {
      items.push(q);
      if (m.bonus && (items.length + 1) % 5 === 0 && i < main.length - 1) items.push(scots.pop());
    });
    if (m.bonus && main.length >= 4 && items.length % 5 === 4) items.push(scots.pop());

    Q = {
      mode, cat, m, items, idx: 0, correct: 0, counted: 0, streak: 0,
      answers: [], newBadges: [], xpStart: S.xp, comebacks: 0,
      endAt: m.minutes ? Date.now() + m.minutes * 60e3 : null
    };

    $("quizScene").innerHTML = photoHTML(pick(PHOTOS), false);
    $("timer").hidden = !Q.endAt;
    clearInterval(timerId);
    if (Q.endAt) { tick(); timerId = setInterval(tick, 1000); }
    show("quiz");
    renderQuestion();
  }

  function tick() {
    const left = Math.max(0, Q.endAt - Date.now());
    const mm = Math.floor(left / 60e3), ss = Math.floor((left % 60e3) / 1000);
    $("timer").textContent = `⏳ ${mm}:${String(ss).padStart(2, "0")}`;
    $("timer").classList.toggle("low", left < 5 * 60e3);
    if (left <= 0) finish();
  }

  function renderQuestion() {
    const q = Q.items[Q.idx];
    const isScots = q.cat === "skottland";
    const total = Q.items.length;
    $("progressFill").style.width = `${(Q.idx / total) * 100}%`;
    $("quizMeta").textContent = `${Q.idx + 1}/${total}`;
    $("feedback").hidden = true;

    $("asker").innerHTML = isScots
      ? `<div class="asker-ava angus-mini">${ART.angus()}</div><div class="asker-text"><b>Skottlandsbonus!</b> Räknas inte – bara för skojs skull. Angus frågar:</div>`
      : `<div class="asker-ava">${ART.morag()}</div><div class="asker-text">${pick(T.asker)}</div>`;

    const c = CATEGORIES[q.cat];
    $("qcard").classList.toggle("scots", isScots);
    $("qcat").innerHTML = `${c.icon} ${c.name}`;
    $("qphoto").hidden = !isScots;
    $("qphoto").innerHTML = isScots ? photoHTML(pick(PHOTOS)) : "";
    $("qsign").innerHTML = q.sign ? ART.signs[q.sign] : "";
    $("qsign").hidden = !q.sign;
    $("qtext").textContent = q.q;

    const opts = q.a.slice();
    if (Q.m.feedback && q.fun) opts[3] = q.fun; // skämtalternativ bara i träningslägen
    const order = shuffle(opts.map((text, i) => ({ text, ok: i === 0 })));
    $("answers").innerHTML = order.map((o, i) =>
      `<button class="answer" data-ok="${o.ok ? 1 : 0}"><span class="letter">${"ABCD"[i]}</span><span>${esc(o.text)}</span></button>`
    ).join("");
    $("answers").querySelectorAll(".answer").forEach((b) => b.addEventListener("click", () => answer(b)));
    $("qcard").classList.remove("pop"); void $("qcard").offsetWidth; $("qcard").classList.add("pop");
  }

  function answer(btn) {
    const q = Q.items[Q.idx];
    const ok = btn.dataset.ok === "1";
    const isScots = q.cat === "skottland";
    const all = $("answers").querySelectorAll(".answer");
    all.forEach((b) => (b.disabled = true));

    // Uppdatera statistik
    if (isScots) {
      if (ok) { S.scotsCorrect++; S.xp += 5; }
    } else {
      const r = qs(q.id);
      const wasWeak = r.wrong > 0 && r.box < 2;
      S.totalAnswered++;
      Q.counted++;
      if (ok) {
        r.right++; r.box = Math.min(r.box + 1, 5);
        S.totalCorrect++; Q.correct++; Q.streak++;
        S.xp += 10 + Math.min(Q.streak - 1, 5) * 2;
        if (wasWeak) Q.comebacks++;
        S.bestStreak = Math.max(S.bestStreak, Q.streak);
      } else {
        r.wrong++; r.box = 0; Q.streak = 0;
      }
      Q.answers.push({ q, ok, picked: btn.textContent.slice(1) });
      award("first", Q.newBadges);
      if (Q.streak >= 5) award("streak5", Q.newBadges);
      if (Q.streak >= 10) award("streak10", Q.newBadges);
    }
    save();

    if (!Q.m.feedback) {
      btn.classList.add("picked");
      setTimeout(next, 280);
      return;
    }

    all.forEach((b) => { if (b.dataset.ok === "1") b.classList.add("correct"); });
    if (!ok) btn.classList.add("wrong");

    const fb = $("feedback");
    fb.hidden = false;
    fb.className = "feedback " + (ok ? "good" : "bad");
    $("fbAngus").innerHTML = ART.angus();
    $("fbAngus").className = "angus small " + (ok ? "jump" : "shake");
    $("fbTitle").textContent = ok ? (isScots ? "Slàinte! Rätt!" : "Rätt!") : (isScots ? "Nästan!" : "Inte riktigt");
    $("fbMsg").innerHTML = fmt(pick(isScots ? (ok ? T.scotsRight : T.scotsWrong) : (ok ? T.correct : T.wrong)));
    $("fbExplain").innerHTML = `<b>${ok ? "Bra att veta:" : "Så här är det:"}</b> ${esc(q.e)}`;
    $("nextBtn").textContent = Q.idx === Q.items.length - 1 ? "Se resultatet 🏆" : "Nästa fråga →";
    if (ok) miniConfetti(btn);
    setTimeout(() => fb.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);

    // Laird Lachlan dyker upp vid fina streaks
    if (!isScots && ok && [3, 5, 10, 15, 20].includes(Q.streak)) {
      const line = Q.streak === 3 ? T.lachlanStreak[0] : Q.streak === 5 ? T.lachlanStreak[1] : Q.streak === 10 ? T.lachlanStreak[2] : pick(T.lachlanStreak.slice(3));
      cameo(line);
    }
  }

  function next() {
    hideCameo();
    if (Q.idx < Q.items.length - 1) { Q.idx++; renderQuestion(); }
    else finish();
  }

  /* ---------------------------------------------------------------------
     Resultat
     --------------------------------------------------------------------- */
  function finish() {
    clearInterval(timerId);
    hideCameo();
    const m = Q.m;
    const total = m.pass ? Math.min(m.n, Q.items.length) : Q.counted;
    const score = Q.correct;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const passed = m.pass ? score >= Math.round(m.pass * total / m.n) : null;

    // Dagsstreak
    const t = todayStr(), y = todayStr(new Date(Date.now() - 864e5));
    if (S.day.last !== t) { S.day.streak = S.day.last === y ? S.day.streak + 1 : 1; S.day.last = t; }
    if (S.day.streak >= 3) award("days3", Q.newBadges);
    if (S.day.streak >= 7) award("days7", Q.newBadges);
    if (S.totalCorrect >= 100) award("c100", Q.newBadges);
    if (S.totalCorrect >= 500) award("c500", Q.newBadges);
    if (S.scotsCorrect >= 10) award("scots10", Q.newBadges);
    if (total >= 10 && score === total) award("perfect", Q.newBadges);
    S.comebacks = (S.comebacks || 0) + Q.comebacks;
    if (S.comebacks >= 10) award("comeback", Q.newBadges);
    if (m.pass) {
      S.exams.unshift({ date: t, mode: Q.mode, score, total, passed });
      S.exams = S.exams.slice(0, 20);
      if (passed) award(Q.mode === "exam" ? "exam" : "mini", Q.newBadges);
    }
    save();

    // Lachlans omdöme
    let msg;
    if (m.pass) {
      msg = passed
        ? `GODKÄNT! ${score} av ${total}. ${esc(displayName())}, du hade klarat det här på riktigt. Trafikverket borde vara rädda för dig, inte tvärtom!`
        : `${score} av ${total} – gränsen var ${Math.round(m.pass * total / m.n)}. Det är inte ett nederlag, det är en karta över vad vi ska öva på. Även jag föll av hästen ett par gånger innan jag blev kung.`;
    } else if (pct === 100) msg = `Alla rätt?! ${esc(displayName())}, du är ju en legend. Jag får nog lämna över kronan.`;
    else if (pct >= 80) msg = `${pct}% rätt! Det är provnivå, ${esc(displayName())}. Du är redo för mer än du tror.`;
    else if (pct >= 60) msg = `${pct}% rätt – du är på god väg! Varje runda gör stenkretsen starkare.`;
    else msg = `${pct}% den här gången. Vet du vad? Att du övar är det modigaste som finns. Vi tar de kluriga igen så sitter de snart.`;

    $("resPhoto").innerHTML = photoHTML(pick(PHOTOS), false);
    $("resLachlan").innerHTML = ART.lachlan();
    $("resBubble").innerHTML = msg;

    const ringColor = passed === false ? "var(--heather)" : "var(--gold)";
    $("scoreRing").innerHTML = `
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="12"/>
      <circle cx="60" cy="60" r="52" fill="none" stroke="${ringColor}" stroke-width="12" stroke-linecap="round"
        stroke-dasharray="${(pct / 100) * 326.7} 326.7" transform="rotate(-90 60 60)"/></svg>
      <div class="ring-text"><b>${score}/${total}</b><span>${m.pass ? (passed ? "Godkänt ✓" : "Inte godkänt än") : "rätt"}</span></div>`;

    $("resStats").innerHTML = `
      <div class="chip"><span class="chip-big">+${S.xp - Q.xpStart}</span><span>XP</span></div>
      <div class="chip"><span class="chip-big">${S.day.streak}</span><span>dagar i rad 🔥</span></div>
      <div class="chip"><span class="chip-big">${readiness()}%</span><span>provberedskap</span></div>`;

    $("resBadges").innerHTML = Q.newBadges.length
      ? `<h2 class="section-title">Nya märken!</h2><div class="badge-grid">${Q.newBadges.map((id) => badgeHTML(BADGES.find((b) => b.id === id), true)).join("")}</div>`
      : "";

    const wrongs = Q.answers.filter((a) => !a.ok);
    $("review").innerHTML = wrongs.length
      ? `<h2 class="section-title">Frågor att ta revansch på</h2>` + wrongs.map((a) => `
        <details class="rev">
          <summary>${esc(a.q.q)}</summary>
          ${a.q.sign ? `<div class="sign small">${ART.signs[a.q.sign]}</div>` : ""}
          <p class="rev-wrong">Ditt svar: ${esc(a.picked)}</p>
          <p class="rev-right">Rätt svar: ${esc(a.q.a[0])}</p>
          <p class="rev-exp">${esc(a.q.e)}</p>
        </details>`).join("")
      : "";

    show("result");
    if (passed || pct >= 80) setTimeout(bigConfetti, 300);
  }

  /* ---------------------------------------------------------------------
     Laird Lachlan – cameo
     --------------------------------------------------------------------- */
  let cameoTimer;
  function cameo(text) {
    $("cameoFigure").innerHTML = ART.lachlan();
    $("cameoBubble").innerHTML = `<b>Laird Lachlan, Kung av Körbanan:</b><br>${fmt(text)}`;
    const el = $("cameo");
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("in"));
    clearTimeout(cameoTimer);
    cameoTimer = setTimeout(hideCameo, 4800);
  }
  function hideCameo() {
    const el = $("cameo");
    el.classList.remove("in");
    setTimeout(() => (el.hidden = true), 400);
  }

  /* ---------------------------------------------------------------------
     Framsteg
     --------------------------------------------------------------------- */
  function badgeHTML(b, isNew) {
    const have = S.badges.includes(b.id);
    return `<div class="badge ${have ? "have" : ""} ${isNew ? "new" : ""}"><div class="badge-ico">${have ? b.icon : "🔒"}</div><div class="badge-name">${b.name}</div><div class="badge-desc">${b.desc}</div></div>`;
  }

  function renderProgress() {
    renderRank($("rankCard2"));
    $("catBars").innerHTML = Object.entries(CATEGORIES).filter(([k]) => k !== "skottland").map(([k, c]) => {
      const p = readiness(SWEDISH.filter((q) => q.cat === k));
      return `<div class="catbar"><div class="catbar-head"><span>${c.icon} ${c.name}</span><b>${p}%</b></div><div class="bar"><div class="bar-fill" style="width:${p}%"></div></div></div>`;
    }).join("");
    $("badgeGrid").innerHTML = BADGES.map((b) => badgeHTML(b)).join("");
    $("examHistory").innerHTML = S.exams.length
      ? S.exams.map((e) => `<div class="exam-row ${e.passed ? "ok" : ""}"><span>${e.date}</span><span>${e.mode === "exam" ? "Provsimulering" : "Miniprov"}</span><b>${e.score}/${e.total} ${e.passed ? "✓" : "✗"}</b></div>`).join("")
      : `<p class="muted">Inga prov än. Testa ett miniprov när du känner dig redo – det är bara övning!</p>`;
    $("credits").innerHTML = PHOTOS.map((p) => `<div class="credit"><img src="${p.src}" alt=""><div><b>${esc(p.place)}</b><br>Foto: ${esc(p.artist)} · <a href="${p.url}" target="_blank" rel="noopener">${esc(p.license)}, Wikimedia Commons</a></div></div>`).join("") + `<p class="muted">Bilderna är beskurna och färgfiltrerade. Licenser: CC BY / CC BY-SA / CC0.</p>`;
    $("nameInput").value = S.name;
    show("progressScreen");
  }

  /* ---------------------------------------------------------------------
     Konfetti (i tartanfärger)
     --------------------------------------------------------------------- */
  const CONF_COLORS = ["#b8312f", "#1f4d3a", "#d4a24c", "#24365e", "#8b5a8c", "#f6efe0"];
  function spawn(x, y, n, spread) {
    const box = $("confetti");
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.background = pick(CONF_COLORS);
      p.style.setProperty("--dx", (Math.random() - 0.5) * spread + "px");
      p.style.setProperty("--dy", (Math.random() * -0.6 - 0.2) * spread + "px");
      p.style.setProperty("--r", Math.random() * 720 + "deg");
      p.style.animationDuration = 0.9 + Math.random() * 0.9 + "s";
      box.appendChild(p);
      setTimeout(() => p.remove(), 2000);
    }
  }
  function miniConfetti(el) {
    const r = el.getBoundingClientRect();
    spawn(r.left + r.width / 2, r.top + r.height / 2, 18, 220);
  }
  function bigConfetti() {
    for (let k = 0; k < 4; k++) setTimeout(() => spawn(window.innerWidth * (0.2 + 0.2 * k), window.innerHeight * 0.4, 30, 420), k * 180);
  }

  /* ---------------------------------------------------------------------
     Händelser
     --------------------------------------------------------------------- */
  function bind() {
    document.querySelectorAll("[data-start]").forEach((b) => b.addEventListener("click", () => start(b.dataset.start)));
    $("catGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) start("cat", b.dataset.cat); });
    $("nextBtn").addEventListener("click", next);
    $("quitBtn").addEventListener("click", () => {
      const msg = Q.m.feedback ? "Vill du avsluta rundan? Det du svarat på hittills är sparat." : "Avbryta provet? Resultatet räknas inte.";
      if (confirm(msg)) {
        clearInterval(timerId); hideCameo();
        if (Q.m.feedback && Q.counted > 0) finish(); else { renderHome(); show("home"); }
      }
    });
    $("againBtn").addEventListener("click", () => start(Q.mode === "exam" || Q.mode === "mini" ? Q.mode : Q.mode === "cat" ? "cat" : "practice", Q.cat));
    $("homeBtn").addEventListener("click", () => { renderHome(); show("home"); });
    $("toProgress").addEventListener("click", renderProgress);
    document.querySelectorAll("[data-home]").forEach((b) => b.addEventListener("click", () => { renderHome(); show("home"); }));
    $("cameo").addEventListener("click", hideCameo);
    $("saveName").addEventListener("click", () => { S.name = $("nameInput").value.trim(); save(); renderProgress(); });
    $("resetBtn").addEventListener("click", () => {
      if (confirm("Är du säker? Alla framsteg, märken och XP raderas och kan inte återställas.")) {
        const name = S.name; S = defaultState(); S.name = name; save(); renderProgress();
      }
    });
    $("welcomeGo").addEventListener("click", () => {
      S.name = $("welcomeName").value.trim(); save();
      $("welcome").hidden = true; renderHome();
    });
  }

  /* ---------------------------------------------------------------------
     Start
     --------------------------------------------------------------------- */
  load();
  bind();
  renderHome();
  if (!localStorage.getItem(STORE_KEY)) {
    $("welcomeAngus").innerHTML = ART.angus();
    $("welcomePhoto").innerHTML = photoHTML(PHOTOS[0], false);
    $("welcome").hidden = false;
  }
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
