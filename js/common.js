/* 두 페이지가 함께 쓰는 것 */
const $ = (q, el = document) => el.querySelector(q);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const link = w => "work.html?id=" + encodeURIComponent(w.id);

/* 화면 크기에 맞는 사진을 고릅니다. sizes 는 화면에서 차지하는 너비입니다. */
function pic(name, alt, sizes, now) {
  return `<img src="images/${name}.webp" srcset="images/${name}-800.webp 800w, images/${name}.webp 1400w" sizes="${sizes}" alt="${esc(alt)}" decoding="async"${now ? "" : ' loading="lazy"'}>`;
}
/* 앞면과 뒷면을 겹쳐 놓는 사진 */
function duo(d, alt, now) {
  return pic(d.back, "", "50vw", now).replace("<img", '<img class="b"') + pic(d.front, alt, "60vw", now).replace("<img", '<img class="f"');
}
function thumb(w, sizes, now) {
  return w.duo ? `<span class="th duo" style="background:${w.duo.bg}">${duo(w.duo, w.alt, now)}</span>` : `<span class="th">${pic(w.thumb, w.alt, sizes, now)}</span>`;
}
/* 모바일 메뉴 */
function setupMenu() {
  const d = $("#sheet");
  $("#menu").onclick = () => d.showModal();
  d.addEventListener("click", e => { if (e.target.closest("a,button")) d.close(); });
}
