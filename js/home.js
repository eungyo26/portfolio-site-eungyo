/* 첫 화면: 작업 목록을 만들고, 스크롤에 맞춰 인트로를 움직입니다.
   시간표(M)는 참고 영상의 초 단위 타이밍입니다. 0 ~ 1.6초는 자동 재생, 나머지는 스크롤에 연결됩니다. */
const M = {
  end: 12.6, auto: 1.6,
  lead: [[1.6,5.1],[2,4.2],[2.4,3.2],[2.8,2.35],[3.1,1.5],[3.4,.15],[3.6,-.45],[3.8,-.95],[4,-1.65],[4.2,-2.2],[4.4,-2.7],[4.8,-3.3],[5.2,-3.75],[5.4,-4],[5.6,-4.35],[5.8,-5],[6,-5.45],[6.4,-6.05],[7,-7],[7.3,-7.65],[7.6,-8.5],[7.85,-9.45]],
  t1: [[0,-.3],[.5,-.29],[1,-.22],[1.5,-.05],[2,.03],[2.4,.12],[2.8,.21],[3.2,.33],[3.6,.44],[4,.52],[4.4,.58],[5,.63],[5.4,.66],[5.8,.7],[6.2,.75],[6.6,.82],[7,.9],[7.4,1],[7.7,1.05]],
  t2: [[0,.93],[.5,.92],[1,.85],[1.5,.7],[2,.6],[2.4,.51],[2.8,.42],[3.2,.31],[3.6,.21],[4,.12],[4.4,.06],[5,.02],[5.4,-.01],[5.8,-.05],[6.2,-.1],[6.6,-.18],[7,-.28],[7.4,-.42],[7.7,-.5]],
  rise: [[0,.34],[.5,.32],[1,.16],[1.5,.02],[1.8,0]],
  step: .44, R: 600, cw: 248, ch: 186, pitch: 680, F: 1100, ribbon: 11,
  /* 첫 두 줄 카드: 시작(초), 걸리는 시간, 출발 위치 x·y(화면 비율), 처음 기울기 */
  cards: [[8,2.6,-.45,-.75,[16,24,-6]],[8.35,2.3,0,-.85,[24,-6,2]],[8.95,2.6,.42,-.75,[14,-26,7]],[9.7,2.5,-.6,.75,[-18,26,5]],[10.3,2.3,.6,.75,[-16,-26,-6]]]
};

/* ---------- 작업 목록 ---------- */
/* 한 줄에 3개, 2개를 번갈아 놓습니다. 남는 카드가 1개면 넓게, 2개면 둘로 채웁니다. */
const layout = [];
for (let i = 0, wide = false; i < WORKS.length; wide = !wide) {
  const n = Math.min(wide ? 2 : 3, WORKS.length - i);
  for (let k = 0; k < n; k++) layout.push({ n, col: k });
  i += n;
}
const count = {};
WORKS.forEach(w => count[w.field] = (count[w.field] || 0) + 1);
$("#count").innerHTML = Object.entries(count).map(([k, v]) => `<li><button type="button" data-field="${esc(k)}">${esc(k)} ${v}<span class="hide"> 작업으로 이동</span></button></li>`).join("");
$("#grid").innerHTML = WORKS.map((w, i) => {
  const n = layout[i].n;
  return `<li class="card${n === 2 ? " w2" : n === 1 ? " w1" : ""}"><a href="${link(w)}">${thumb(w, `(max-width:760px) 92vw, ${n === 2 ? 41 : 27}vw`, true)}<span class="cp"><strong>${esc(w.name)}</strong>${esc(w.field)}</span></a></li>`;
}).join("");
setupMenu();

/* ---------- 인트로 ---------- */
const spline = K => {
  const n = K.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return t => {
    if (t <= K[0][0]) return K[0][1];
    if (t >= K[n - 1][0]) return K[n - 1][1];
    let i = 0; while (t > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], s = (t - K[i][0]) / h;
    return (1 + 2 * s) * (1 - s) ** 2 * K[i][1] + s * (1 - s) ** 2 * h * m[i] + s * s * (3 - 2 * s) * K[i + 1][1] + s * s * (s - 1) * h * m[i + 1];
  };
};
const lead = spline(M.lead), xTop = spline(M.t1), xBottom = spline(M.t2), rise = spline(M.rise);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const cv = $("#cv"), cx = cv.getContext("2d"), A = $("#a"), B = $("#b"), home = $("#home"), out = $("#out"), go = $("#go"), gh = $(".gh"), low = $(".low span");
const cards = [...document.querySelectorAll(".card")], th = cards.map(c => $(".th", c)), cp = cards.map(c => $(".cp", c));
const strip = WORKS.slice(0, M.ribbon).map((w, i) => $(w.duo ? "img.f" : "img", cards[i]));
/* 앞뒤 두 장을 겹친 카드(엽서)는 띠에 쓸 그림 한 장으로 합칩니다 */
function merge(w, i) {
  if (!w.duo || !strip[i]) return;
  const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = 800; c.height = 600;
  g.fillStyle = w.duo.bg; g.fillRect(0, 0, 800, 600);
  for (const [q, x, y, wd, deg] of [["img.b", .414, .358, .543, 7], ["img.f", .099, .173, .614, -5]]) {
    const m = $(q, cards[i]), W2 = wd * 800, H2 = W2 * 1181 / 1748;
    if (!m.naturalWidth) return;
    g.save(); g.translate(x * 800 + W2 / 2, y * 600 + H2 / 2); g.rotate(deg * Math.PI / 180); g.drawImage(m, -W2 / 2, -H2 / 2, W2, H2); g.restore();
  }
  strip[i] = c;
}
/* srcset으로 고른 사진은 naturalWidth가 실제 픽셀 수와 달라서, 띠에 쓰기 전에 크기가 정해진 그림으로 옮깁니다 */
function bake(i) {
  const m = strip[i]; if (m.getContext) return m;
  if (!m.complete || !m.naturalWidth) return null;
  const c = document.createElement("canvas"); c.width = mob ? 800 : 1200; c.height = c.width * m.naturalHeight / m.naturalWidth;
  const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(m, 0, 0, c.width, c.height);
  return strip[i] = c;
}
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0, H = 0, mob = false, pin = 0, ratio = 1, T = 0, auto = 0, skip = 0, last = 0;

function size() {
  const w = document.documentElement.clientWidth, h = $("#stage").clientHeight;
  if (w === W && h === H) { out.style.height = home.offsetHeight + pin + "px"; return; }
  W = w; H = h; mob = W <= 760; pin = still ? 0 : (mob ? 3 : 6) * H; /* 인트로 스크롤 길이: 늘리면 천천히 넘어갑니다 */
  ratio = Math.min(2, devicePixelRatio || 1); cv.width = W * ratio; cv.height = H * ratio;
  out.style.height = home.offsetHeight + pin + "px";
}

/* 원통 표면을 따라 휘는 카드 띠. 카드 한 장을 세로로 얇게 나눠 그립니다. */
function ribbon(t) {
  const r = ratio; cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, W, H);
  if (t <= M.lead[0][0] || t >= M.lead[M.lead.length - 1][0]) return;
  const L = lead(t), s = mob ? .45 : W / 1440, F = M.F * s, R = M.R * s, hh = M.ch * s / 2, pt = M.pitch * (H / 900) * (mob ? .8 : 1), half = M.cw / M.R / 2, N = mob ? 28 : 48;
  const P = (a, v) => { const k = F / (F - R * Math.cos(a)); return [W / 2 + R * Math.sin(a) * k, H / 2 + (pt * a / (2 * Math.PI) + v * hh) * k]; };
  const order = strip.map((g, c) => [Math.cos(L + c * M.step), L + c * M.step, bake(c)]).sort((x, y) => x[0] - y[0]);
  for (const [, a, g] of order) {
    if (!g) continue;
    const iw = g.width, ih = g.height;
    const e = []; for (let i = 0; i <= N; i++) { const x = a - half + 2 * half * i / N; e.push([P(x, -1), P(x, 1)]); }
    const xs = e.flat().map(p => p[0]), ys = e.flat().map(p => p[1]);
    if (Math.max(...xs) < 0 || Math.min(...xs) > W || Math.max(...ys) < 0 || Math.min(...ys) > H) continue;
    /* 카드 모양대로 잘라 가장자리를 매끈하게 하고, 조각은 위아래로 1px씩 넉넉히 그립니다 */
    cx.save(); cx.setTransform(r, 0, 0, r, 0, 0); cx.beginPath();
    e.forEach((p, i) => cx[i ? "lineTo" : "moveTo"](p[0][0], p[0][1])); for (let i = N; i >= 0; i--) cx.lineTo(e[i][1][0], e[i][1][1]);
    cx.closePath(); cx.clip();
    const w = iw / N, flip = e[N / 2 + 1][0][0] < e[N / 2 - 1][0][0];
    for (let i = 0; i < N; i++) {
      const p = flip ? e[i + 1] : e[i], q = flip ? e[i] : e[i + 1], dx = q[0][0] - p[0][0];
      if (Math.abs(dx) < .05) continue;
      const sx = (flip ? N - 1 - i : i) * w, k = 1 + .7 / Math.abs(dx);
      cx.setTransform(r * dx * k / w, r * (q[0][1] - p[0][1]) * k / w, 0, r * (p[1][1] - p[0][1] + 2) / ih, r * p[0][0], r * (p[0][1] - 1));
      cx.drawImage(g, sx, 0, Math.min(w, iw - sx), ih, 0, 0, w, ih);
    }
    cx.restore();
  }
}
function put(k, p, dx, dy, rot) {
  const e = 1 - (1 - p) ** 4, q = (1 - p) ** 2, s = th[k].style;
  s.transform = p >= 1 ? "none" : `translate3d(${dx * W * (1 - e)}px,${dy * H * (1 - e)}px,0) rotateX(${rot[0] * q}deg) rotateY(${rot[1] * q}deg) rotateZ(${rot[2] * q}deg) scale(${1 + .12 * q})`;
  s.visibility = p <= 0 ? "hidden" : "visible"; cp[k].style.opacity = clamp((p - .45) / .3);
}
function render(t, now) {
  ribbon(t);
  const fs = A.offsetHeight, y1 = (mob ? .32 : .144) * H, y2 = mob ? .32 * H + fs * .96 : .478 * H, up = rise(t) * H;
  A.style.transform = `translate(${xTop(t) * (mob ? 1.05 : 1) * W}px,${y1 + up}px)`;
  B.style.transform = `translate(${xBottom(t) * W}px,${y2 + up * .6}px)`;
  A.style.visibility = B.style.visibility = t >= 7.7 ? "hidden" : "visible";
  const done = t >= M.end - .05, since = skip ? (now - skip) / 1000 : 0, first = mob ? 2 : 5;
  gh.style.opacity = skip ? 1 : clamp((t - 8) / .6); low.style.opacity = clamp((8 - t) / .4);
  go.style.opacity = done ? 0 : 1; go.style.visibility = done ? "hidden" : "visible";
  for (let k = 0; k < cards.length; k++) {
    const s = th[k].style;
    if (skip) { /* 바로보기: 제자리에서 차례로 나타납니다 */
      const p = clamp((since - k * .06) / .45);
      s.transform = `translateY(${24 * (1 - p) ** 3}px)`; s.visibility = "visible"; s.opacity = p; cp[k].style.opacity = p; continue;
    }
    s.opacity = 1;
    if (k < first && M.cards[k]) { const c = M.cards[k]; put(k, clamp((t - c[0]) / c[1]), c[2], c[3], c[4]); }
    else {
      const { n, col } = layout[k], dir = mob ? (k % 2 ? 1 : -1) : n === 3 ? col - 1 : n === 2 ? col * 2 - 1 : 0;
      const p = t < M.end - .01 ? 0 : clamp((H * 1.02 - cards[k].getBoundingClientRect().top) / (H * .62) - (mob ? 0 : col) * .13);
      put(k, p, dir * .45, .5, [-16, -24 * dir, 5 * dir]);
    }
  }
  if (skip && since > 1.2) skip = 0;
}
const goal = () => M.auto + clamp(scrollY / pin) * (M.end - M.auto);
/* 스크롤 안내: 한 번 스크롤하면 다시 나오지 않습니다 */
const hint = $("#hint"); let moved = false;
let drawn = "";
function loop(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (auto < M.auto && scrollY < 4) { auto += dt; T = Math.min(auto, M.auto); }
  else { auto = M.auto; const g = goal(); const past = scrollY > pin + 40, d = (g - T) * (1 - Math.exp(-dt * (past ? 22 : 6))), top = past ? 99 : 4 * dt;
    T += clamp(d, -top, top); /* 트랙패드로 세게 넘겨도 1초에 4초 분량까지만 움직입니다 */ if (Math.abs(g - T) < .004) T = g; }
  if (scrollY >= 4) moved = true;
  if (hint) hint.classList.toggle("on", !moved && auto >= M.auto - .4);
  const key = T + "|" + scrollY + "|" + W + "|" + H; /* 멈춰 있으면 다시 그리지 않습니다 */
  if (key !== drawn || skip) { drawn = key; render(T, now); }
  requestAnimationFrame(loop);
}
/* 인트로를 건너뛰고 목록으로 갑니다 */
function toGrid(y = pin, animate = true) { auto = M.auto; T = M.end; if (animate) skip = performance.now(); scrollTo(0, y); drawn = ""; }

go.onclick = () => { toGrid(); $("#grid a").focus({ preventScroll: true }); };
document.addEventListener("click", e => {
  const a = e.target.closest('a[href="index.html#work"],a[href="#about"],a[href="#work"]'); if (!a) return;
  e.preventDefault();
  if (a.hash === "#about") { toGrid(pin, false); $("#about").scrollIntoView(); } else toGrid(pin, scrollY < pin);
});
/* 캡슐 태그: 그 분야의 첫 작업을 화면 맨 위로 올리고, 다른 분야는 잠깐 흐리게 합니다 */
let dim = 0;
$("#count").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const f = b.dataset.field, k = WORKS.findIndex(w => w.field === f);
  if (scrollY < pin) toGrid(pin, false);
  scrollTo({ top: pin + cards[k].getBoundingClientRect().top - home.getBoundingClientRect().top - 32, behavior: still ? "auto" : "smooth" });
  $("a", cards[k]).focus({ preventScroll: true });
  cards.forEach((c, i) => c.classList.toggle("dim", WORKS[i].field !== f));
  clearTimeout(dim); dim = setTimeout(() => cards.forEach(c => c.classList.remove("dim")), 2200);
});
/* 키보드로 카드에 들어오면 인트로를 건너뜁니다 */
$("#grid").addEventListener("focusin", e => { if (!still && scrollY < pin - 2) { toGrid(); e.target.scrollIntoView({ block: "nearest" }); } });

/* 돌아왔을 때 보던 위치로 */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
addEventListener("pagehide", () => { try { sessionStorage.setItem("home-y", scrollY); } catch (e) {} });
function start() {
  WORKS.forEach(merge); size();
  const nav = performance.getEntriesByType("navigation")[0], back = nav && nav.type !== "navigate";
  let y = null; try { if (back) y = sessionStorage.getItem("home-y"); } catch (e) {}
  if (y !== null && +y > 0) { scrollTo(0, +y); auto = M.auto; T = pin ? goal() : M.end; }
  else if (location.hash === "#work") toGrid(pin, false);
  else if (location.hash === "#about") { toGrid(pin, false); $("#about").scrollIntoView(); }
  new ResizeObserver(size).observe(home); addEventListener("resize", size);
  if (still) return;
  requestAnimationFrame(t => { last = t; loop(t); });
}
if (still) document.documentElement.classList.add("still");
Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, ...cards.slice(0, M.ribbon).flatMap(c => [...c.querySelectorAll("img")]).map(i => i.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 2500))]).then(start);
