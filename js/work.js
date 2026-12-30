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
}
