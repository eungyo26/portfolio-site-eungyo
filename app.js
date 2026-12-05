(function () {
  'use strict';

  // Slide images live in images/<project>-<n>.png (exported from the Figma deck, in slide order).
  var PROJECTS = [
    {
      id: 'mucha', no: '01', label: 'DIPTYQUE × ALPHONSE MUCHA',
      title: 'DIPTYQUE ×\nALPHONSE\nMUCHA',
      name: 'Diptyque × Alphonse Mucha',
      body: '아르누보를 대표하는 알폰스 무하의 작품 〈네 개의 보석〉의 꽃을 테마로 한 향수 컬렉션입니다. 무하의 장식적 요소와 우아한 여성상, 딥티크의 고급스럽고 자연 친화적인 이미지의 조화를 중심으로 디자인했습니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '라벨 · 패키지 · 포스터'], ['THEME', '아르누보 〈네 개의 보석〉'], ['TOOL', 'Photoshop / Illustrator / Chat GPT']],
      images: ['Concept — Four Jewels', 'Label Design', 'Package Design', 'Package Design', 'Poster Design']
    },
    {
      id: 'xiaomi', no: '02', label: 'XIAOMI',
      title: 'XIAOMI\nBRAND\nREDESIGN',
      name: 'Xiaomi Brand Redesign',
      body: '2010년 중국 베이징에서 설립된 글로벌 기술 기업 샤오미는 “소비자들에게 더 나은 삶을 위한 기술을 제공한다”는 비전 아래 스마트폰부터 스마트 가전, 전기차까지 제품군을 넓혀 왔습니다. 이 브랜드를 미니멀리즘과 여백으로 다시 디자인했습니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '로고 · 패키지 · 포스터 · 옥외'], ['KEYWORD', '미니멀리즘 · 여백'], ['TOOL', 'Photoshop / Chat GPT']],
      images: ['Keyword', 'Mood Board', 'Logo Redesign', 'Color & Typeface', 'Package Dieline', 'Package Mockup', 'Poster Design', 'Poster Mockup', 'Outdoor Mockup']
    },
    {
      id: 'komorebi', no: '03', label: 'KOMOREBI',
      title: 'KOMOREBI\nby 동일',
      name: 'Komorebi by 동일',
      body: '서대문구 남가좌동 백련시장 앞, 꽃과 물고기를 함께 파는 ‘동일 플라워 수족관’의 리브랜딩 프로젝트입니다. 수조와 식물이 어우러진 독특한 조합을 강점으로 살려, 친근한 소통이 이어지는 동네 브랜드로 정립했습니다.',
      meta: [['TYPE', '리브랜딩 · 브랜드 아이덴티티'], ['SCOPE', '분석 · 전략 · 디자인'], ['KEYWORD', 'Soft · Playful · Natural'], ['TOOL', 'Illustrator / Photoshop / Gemini']],
      images: ['Analysis', 'Target', 'MVVS', 'Naming', 'Design Keyword', 'Logo Design', 'Color System', 'Brand Graphic', 'Brand Application', 'Brand Application', 'Brand Application', 'Brand Application', 'Brand Application']
    }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var detail = $('detail'), scroller = $('dScroll'), current = null, lastFocus = null;

  // Cover arrow -> profile page
  $('toProfile').addEventListener('click', function () {
    $('profile').scrollIntoView({ behavior: 'smooth' });
  });

  // Projects fade in when the profile page is reached
  var projects = $('projects');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) { if (e.isIntersecting) { projects.classList.add('in'); obs.disconnect(); } });
    }, { threshold: 0.45 }).observe($('profile'));
  } else { projects.classList.add('in'); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function render(p, idx) {
    $('dLabel').textContent = p.label;
    $('dNo').textContent = 'PROJECT ' + p.no;
    $('dTitle').textContent = p.title;
    $('dBody').textContent = p.body;

    var meta = $('dMeta'); meta.textContent = '';
    p.meta.forEach(function (m) {
      var d = el('div'); d.appendChild(el('dt', null, m[0])); d.appendChild(el('dd', null, m[1])); meta.appendChild(d);
    });

    var g = $('dGallery'); g.textContent = '';
    p.images.forEach(function (cap, i) {
      var fig = el('figure');
      var img = new Image();
      img.alt = p.name + ' — ' + cap;
      img.loading = i < 2 ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.src = 'images/' + p.id + '-' + (i + 1) + '.png';
      img.onerror = function () { fig.remove(); };
      fig.appendChild(img);
      g.appendChild(fig);
    });

    var prev = PROJECTS[idx - 1], next = PROJECTS[idx + 1];
    setFoot($('dPrev'), prev, '← PREV');
    setFoot($('dNext'), next, 'NEXT →');
  }

  function setFoot(btn, p, label) {
    btn.textContent = '';
    if (!p) { btn.hidden = true; btn.onclick = null; return; }
    btn.hidden = false;
    btn.appendChild(el('small', null, label));
    btn.appendChild(document.createTextNode(p.no + '  ' + p.name));
    btn.onclick = function () { open(p.id, true); };
  }

  function open(id, fromDetail) {
    var idx = PROJECTS.findIndex(function (p) { return p.id === id; });
    if (idx < 0) return;
    if (!fromDetail) lastFocus = document.activeElement;
    current = id;
    render(PROJECTS[idx], idx);
    detail.hidden = false;
    detail.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lock');
    scroller.scrollTop = 0;
    requestAnimationFrame(function () { detail.classList.add('open'); });
    if (location.hash !== '#' + id) history.pushState({ p: id }, '', '#' + id);
    $('dBack').focus({ preventScroll: true });
  }

  function close(fromPop) {
    if (!current) return;
    current = null;
    detail.classList.remove('open');
    detail.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('lock');
    setTimeout(function () { if (!current) detail.hidden = true; }, 350);
    if (!fromPop && location.hash) history.pushState({}, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-project]').forEach(function (b) {
    b.addEventListener('click', function () { open(b.getAttribute('data-project')); });
  });
  $('dBack').addEventListener('click', function () { close(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(false); });
  window.addEventListener('popstate', function () {
    var id = location.hash.replace('#', '');
    if (id && PROJECTS.some(function (p) { return p.id === id; })) open(id, true);
    else close(true);
  });

  // Deep link
  var start = location.hash.replace('#', '');
  if (start && PROJECTS.some(function (p) { return p.id === start; })) {
    $('profile').scrollIntoView({ behavior: 'auto' });
    projects.classList.add('in');
    open(start, true);
  }
})();
