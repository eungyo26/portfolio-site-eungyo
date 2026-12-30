/* 상세 페이지: 주소의 ?id= 값으로 작업을 찾아 화면을 만듭니다 */
const at = WORKS.findIndex(w => w.id === new URLSearchParams(location.search).get("id"));
if (at < 0) location.replace("index.html#work");
else {
  const w = WORKS[at], next = WORKS[(at + 1) % WORKS.length], prev = WORKS[(at - 1 + WORKS.length) % WORKS.length], c = w.color, h = w.hero;
  document.title = w.name + " | 이은교 포트폴리오";
  $('meta[name="description"]').content = w.lead;
  document.body.style.cssText = `--bg:${c.bg};--tx:${c.text};--ac:${c.accent};--ln:${c.line};--hb:${h.bg || (w.duo && w.duo.bg) || c.bg}`;

  const hero = h.cards ? `<div class="hero cards">${h.cards.map(([n, a], i) => pic(n, a, "(max-width:760px) 62vw, 29vw", true).replace("<img", `<img style="left:var(--x${i})"`)).join("")}</div>`
    : h.duo ? `<div class="hero duo">${duo(w.duo, h.alt, true)}</div>`
    : `<div class="hero${h.natural ? " natural" : ""}">${pic(h.img, h.alt, "(max-width:760px) 190vw, 100vw", true)}</div>`;

  const section = s => {
    if (s.t) return `<div class="txt"><div><p class="label">${esc(s.t[0])}</p><h2>${esc(s.t[1])}</h2></div><p>${esc(s.t[2])}</p></div>`;
    if (s.p) return `<ul class="steps">${s.p.map(p => `<li><b>${esc(p[0])}</b><i>${esc(p[1])}</i><span>${esc(p[2])}</span></li>`).join("")}</ul>` +
      (s.links ? `<div class="links">${s.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}<span class="hide"> (새 창)</span></a>`).join("")}</div>` : "");
    if (s.n) return `<p class="note">${esc(s.n)}</p>`;
    const one = s.r.length === 1, pair = s.r.length === 2 && s.r[0][2] !== s.r[1][2];
    const cls = ["row", one ? "one" : "m" + (s.m || 2), s.bleed && "bleed", s.panel && "panel", s.tight && "tight", pair && "pair", s.r[0][3] && "cap", one && s.r[0][2] === 1200 && "full"].filter(Boolean).join(" ");
    return `<div class="${cls}" style="--h:${s.h};--mh:${s.mh || s.h};${s.panel ? `background:${s.panel};` : ""}${s.gap ? `--g:${s.gap}px` : ""}">` +
      s.r.map(f => `<figure style="--w:${f[2]}"><span class="im">${pic(f[0], f[1], `(max-width:760px) ${s.m === 4 || s.m === 3 ? 34 : s.m === 2 ? 50 : 100}vw, ${Math.ceil(f[2] / 14.4)}vw`)}</span>${f[3] ? `<figcaption>${esc(f[3])}</figcaption>` : ""}</figure>`).join("") + "</div>";
  };
  const info = ["내 역할", "작업 기간", "사용 툴", "결과물"];
  $("#main").innerHTML = `
    <header class="head"><p>${esc(w.field)} · 개인 작업물</p><h1${Math.max(...w.title.split("\n").map(x => x.length)) > 15 ? ' class="long"' : ""}>${esc(w.title)}</h1></header>
    ${hero}
    <div class="info"><p>${esc(w.lead)}</p><dl>${w.info.map((v, i) => `<div><dt>${info[i]}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
    ${w.sections.map(section).join("")}
    <a class="next" href="${link(next)}"><div><p class="label">다음 작업</p><h2>${esc(next.name)}</h2><small>${esc(next.field)}</small></div>${thumb(next, "(max-width:760px) 92vw, 41vw")}</a>
    <nav class="foot" aria-label="작업 이동"><a href="${link(prev)}">이전: ${esc(prev.name)}</a><a href="index.html#work">작업 전체 보기</a></nav>`;
  setupMenu();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) motion();
}

/* 스크롤 움직임: 인트로처럼 사진이 기울어져 올라와 제자리에 맞춰집니다. 자리 잡은 뒤에는 움직이지 않습니다.
   세기를 바꾸려면 아래 숫자만 고치면 됩니다. */
function motion() {
  const S = { up: 80, side: 36, tilt: 9, turn: 8, zoom: 1.08, text: 32, range: .42, speed: 1.5 };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const top = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; }; /* transform의 영향을 받지 않는 위치 */
  let items = [];
  const add = (el, kind, dir = 0, wait = 0, box = el) => items.push({ el, box, kind, dir, wait, p: 0 });
  document.querySelectorAll(".info,.txt").forEach(b => [...b.children].forEach((el, i) => add(el, "text", 0, i * .15)));
  document.querySelectorAll(".steps li,.links,.note,.next>div").forEach(el => add(el, "text"));
  document.querySelectorAll(".row").forEach(r => {
    const f = [...r.children], n = f.length;
    f.forEach((el, i) => r.classList.contains("bleed") ? add($("img", el), "zoom", 0, 0, el) : add(el, "photo", n > 1 ? i / (n - 1) * 2 - 1 : 0, i * .1));
  });
  add($(".next .th"), "photo", 1);

  function draw(o) {
    const s = o.el.style, r = (1 - o.p) ** 3, k = innerWidth <= 760 ? .55 : 1;
    if (o.p >= 1) { s.transform = s.opacity = s.willChange = ""; return; }
    s.willChange = "transform,opacity";
    if (o.kind === "zoom") { s.transform = `scale(${1 + (S.zoom - 1) * r})`; return; }
    s.opacity = clamp(o.p / .25);
    s.transform = o.kind === "text" ? `translateY(${S.text * k * r}px)`
      : `perspective(1200px) translate(${o.dir * S.side * k * r}px,${S.up * k * r}px) rotateX(${-S.tilt * r}deg) rotateY(${-o.dir * S.turn * r}deg)`;
  }
  let last = performance.now(), raf = 0;
  function step(now) {
    const dt = Math.min(.1, (now - last) / 1000), H = innerHeight, bottom = scrollY + H >= document.documentElement.scrollHeight - 4;
    last = now; let busy = false;
    for (const o of items) {
      const g = bottom ? 1 : clamp((scrollY + H * .96 - top(o.box)) / (H * S.range) - o.wait);
      if (g > o.p) {
        o.p += Math.min((g - o.p) * (1 - Math.exp(-dt * 7)), S.speed * dt);
        if (g - o.p < .004) o.p = g;
        if (o.p < g) busy = true;
        draw(o);
      }
    }
    items = items.filter(o => o.p < 1);
    raf = busy ? requestAnimationFrame(step) : 0;
  }
  const wake = () => { if (!raf && items.length) { last = performance.now(); raf = requestAnimationFrame(step); } };
  items.forEach(draw); wake();
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake);
  addEventListener("beforeprint", () => { items.forEach(o => { o.p = 1; draw(o); }); items = []; });
}
