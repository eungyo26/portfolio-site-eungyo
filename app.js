(function () {
  'use strict';

  // cat: which tab the project belongs to.
  // images: slides saved as images/<project>-<n>.png, in order.
  // blocks: free layout for website / poster projects (browser, devices, pair, image).
  var PROJECTS = [
    {
      id: 'mucha', cat: 'branding', no: '01', label: 'DIPTYQUE × ALPHONSE MUCHA',
      title: 'DIPTYQUE ×\nALPHONSE\nMUCHA',
      name: 'Diptyque × Alphonse Mucha',
      body: '아르누보를 대표하는 알폰스 무하의 작품 〈네 개의 보석〉의 꽃을 테마로 한 향수 컬렉션입니다. 무하의 장식적 요소와 우아한 여성상, 딥티크의 고급스럽고 자연 친화적인 이미지의 조화를 중심으로 디자인했습니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '라벨 · 패키지 · 포스터'], ['THEME', '아르누보 〈네 개의 보석〉'], ['TOOL', 'Photoshop / Illustrator / Chat GPT']],
      images: ['Concept — Four Jewels', 'Label Design', 'Package Design', 'Package Design', 'Poster Design']
    },
    {
      id: 'xiaomi', cat: 'branding', no: '02', label: 'XIAOMI',
      title: 'XIAOMI\nBRAND\nREDESIGN',
      name: 'Xiaomi Brand Redesign',
      body: '2010년 중국 베이징에서 설립된 글로벌 기술 기업 샤오미는 “소비자들에게 더 나은 삶을 위한 기술을 제공한다”는 비전 아래 스마트폰부터 스마트 가전, 전기차까지 제품군을 넓혀 왔습니다. 이 브랜드를 미니멀리즘과 여백으로 다시 디자인했습니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '로고 · 패키지 · 포스터 · 옥외'], ['KEYWORD', '미니멀리즘 · 여백'], ['TOOL', 'Photoshop / Chat GPT']],
      images: ['Keyword', 'Mood Board', 'Logo Redesign', 'Color & Typeface', 'Package Dieline', 'Package Mockup', 'Poster Design', 'Poster Mockup', 'Outdoor Mockup']
    },
    {
      id: 'komorebi', cat: 'branding', no: '03', label: 'KOMOREBI',
      title: 'KOMOREBI\nby 동일',
      name: 'Komorebi by 동일',
      body: '서대문구 남가좌동 백련시장 앞, 꽃과 물고기를 함께 파는 ‘동일 플라워 수족관’의 리브랜딩 프로젝트입니다. 수조와 식물이 어우러진 독특한 조합을 강점으로 살려, 친근한 소통이 이어지는 동네 브랜드로 정립했습니다.',
      meta: [['TYPE', '리브랜딩 · 브랜드 아이덴티티'], ['SCOPE', '분석 · 전략 · 디자인'], ['KEYWORD', 'Soft · Playful · Natural'], ['TOOL', 'Illustrator / Photoshop / Gemini']],
      images: ['Analysis', 'Target', 'MVVS', 'Naming', 'Design Keyword', 'Logo Design', 'Color System', 'Brand Graphic', 'Brand Application', 'Brand Application', 'Brand Application', 'Brand Application', 'Brand Application']
    },
    {
      id: 'choker', cat: 'website', no: '01', label: 'VIVIENNE WESTWOOD PEARL CHOKER',
      title: 'VIVIENNE\nWESTWOOD\nCHOKER',
      name: 'Vivienne Westwood Pearl Choker',
      body: '비비안 웨스트우드 미니 바 릴리프 진주 초커의 상품 상세페이지입니다. 진주, 오브, 길이 세 가지 포인트를 차례로 보여 준 뒤 세 가지 스타일링과 선물 제안으로 이어지도록 구성했습니다. 데스크톱, 태블릿, 모바일 화면에 맞춰 레이아웃이 바뀝니다.',
      meta: [['TYPE', '개인 작업물 · 비공식 시안'], ['SCOPE', '상세페이지 디자인 · 반응형 웹'], ['DEVELOPMENT', 'HTML · CSS · JavaScript'], ['TOOL', 'Figma / Gemini / Claude']],
      links: [['LIVE SITE', 'https://eungyo26.github.io/Choker-Detail-Page-v3-EN-1680-/'], ['GITHUB', 'https://github.com/eungyo26/Choker-Detail-Page-v3-EN-1680-']],
      blocks: [
        { type: 'browser', src: 'choker-hero.jpg', w: 1280, h: 800, alt: '첫 화면' },
        { type: 'devices', desktop: { src: 'choker-desktop.jpg', w: 762, h: 6962, start: .193 }, mobile: { src: 'choker-mobile.jpg', w: 386, h: 9071 } },
        { type: 'pair', items: [{ src: 'choker-key1.jpg', w: 762, h: 508, cap: 'Point 01 — Pearl' }, { src: 'choker-key2.jpg', w: 762, h: 508, cap: 'Point 03 — Length' }] }
      ]
    },
    {
      id: 'knit', cat: 'website', no: '02', label: 'GREIGE ROUND-NECK KNIT',
      title: 'GREIGE\nROUND-NECK\nKNIT',
      name: 'Greige Round-neck Knit',
      body: '그레이지 라운드넥 니트의 상품 상세페이지입니다. ‘The Quiet Basic’이라는 문장 아래 흰 여백과 큰 사진으로 소재, 넥라인, 색을 차분하게 보여 줍니다. 상단 메뉴로 원하는 정보로 바로 이동하고, 구매 창은 스크롤을 따라다닙니다.',
      meta: [['TYPE', '개인 작업물 · 비공식 시안'], ['SCOPE', '상세페이지 디자인 · 반응형 웹'], ['DEVELOPMENT', 'HTML · CSS · JavaScript'], ['KEYWORD', 'Texture · Neckline · Neutral']],
      links: [['LIVE SITE', 'https://eungyo26.github.io/knit-detail-page/'], ['GITHUB', 'https://github.com/eungyo26/knit-detail-page']],
      blocks: [
        { type: 'browser', src: 'knit-hero.jpg', w: 1280, h: 800, alt: '첫 화면' },
        { type: 'devices', desktop: { src: 'knit-desktop.jpg', w: 782, h: 13959, start: .2005 }, mobile: { src: 'knit-mobile.jpg', w: 390, h: 13575 } },
        { type: 'pair', items: [{ src: 'knit-key1.jpg', w: 782, h: 521, cap: 'Point 02 — Neckline' }, { src: 'knit-key2.jpg', w: 782, h: 521, cap: 'Color — Greige' }] }
      ]
    },
    {
      id: 'stranger', cat: 'poster', no: '01', label: 'STRANGER THINGS',
      title: 'STRANGER\nTHINGS',
      name: 'Stranger Things Moving Poster',
      body: '<기묘한 이야기> 무빙 웹 포스터는 넷플릭스 시리즈 <기묘한 이야기>의 핵심 세계관인 ‘현실 세계’와 ‘뒤집힌 세계(업사이드 다운)’의 대비를 중심으로 제작한 웹 포스터입니다. 붉은 하늘 아래 자전거를 타는 아이들의 실루엣과, 푸른 어둠 속에 거꾸로 매달린 데모고르곤의 실루엣을 상하로 배치해 두 세계의 경계를 시각적으로 표현하였습니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '무빙 웹 포스터'], ['DEVELOPMENT', 'HTML · CSS · jQuery'], ['AI', 'Claude Code']],
      links: [['LIVE POSTER', 'https://eungyo26.github.io/Web_programming/'], ['GITHUB', 'https://github.com/eungyo26/Web_programming']],
      blocks: [
        { type: 'image', src: 'stranger-poster.jpg', w: 899, h: 1221, size: 'poster', cap: 'Full Poster View' },
        { type: 'image', src: 'stranger-scene1.jpg', w: 1280, h: 700, cap: 'Scene 01 — 붉은 손을 누르면 뒤집힌 세계로 이동' },
        { type: 'pair', items: [{ src: 'stranger-scene2.jpg', w: 1280, h: 700, cap: 'Scene 02 — 데모고르곤을 누르면 로고 등장' }, { src: 'stranger-scene3.jpg', w: 1264, h: 691, cap: 'Scene 03 — 로고를 누르면 네온이 켜짐' }] },
        { type: 'image', src: 'stranger-assets.jpg', w: 1653, h: 2056, size: 'board', cap: 'Created Assets' }
      ]
    }
  ];
  var CATS = { branding: 'BRANDING', website: 'WEBSITE', poster: 'POSTER' };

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

  // Tabs: 브랜딩 / 웹사이트 / 포스터
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tab]'));
  function selectTab(name, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t.getAttribute('data-tab')); });
    t.addEventListener('keydown', function (e) {
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      selectTab(tabs[(to + tabs.length) % tabs.length].getAttribute('data-tab'), true);
    });
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function pic(p, o, alt) {
    var img = new Image();
    img.alt = p.name + ' — ' + alt;
    img.width = o.w; img.height = o.h;
    img.decoding = 'async';
    img.src = 'images/' + o.src;
    return img;
  }
  function figure(cls, child, cap) {
    var fig = el('figure', cls);
    fig.appendChild(child);
    if (cap) fig.appendChild(el('figcaption', null, cap));
    return fig;
  }
  // Full-page capture inside a frame that scrolls on its own
  function device(p, o, kind, cap) {
    var view = el('div', 'view');
    view.tabIndex = 0;
    view.setAttribute('role', 'region');
    view.setAttribute('aria-label', p.name + ' ' + cap + ' 전체 화면, 스크롤 가능');
    var img = pic(p, o, cap + ' 전체 화면');
    // start: open partway down so it does not repeat the first-screen image above
    if (o.start) img.onload = function () { view.scrollTop = img.clientHeight * o.start; };
    view.appendChild(img);
    return figure('device ' + kind, view, cap + ' — 스크롤해서 전체 보기');
  }
  var BLOCKS = {
    browser: function (p, b) {
      var a = el('a', 'browser');
      a.href = p.links[0][1]; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', 'browser-bar', p.links[0][1].replace('https://', '').replace(/\/$/, '') + ' ↗'));
      a.appendChild(pic(p, b, b.alt));
      return figure('wide', a);
    },
    devices: function (p, b) {
      var row = el('div', 'devices');
      row.appendChild(device(p, b.desktop, 'desktop', 'Desktop'));
      row.appendChild(device(p, b.mobile, 'mobile', 'Mobile'));
      return row;
    },
    pair: function (p, b) {
      var row = el('div', 'pair');
      b.items.forEach(function (o) { row.appendChild(figure('', pic(p, o, o.cap), o.cap)); });
      return row;
    },
    image: function (p, b) { return figure(b.size || 'wide', pic(p, b, b.cap), b.cap); }
  };

  function render(p) {
    $('dLabel').textContent = p.label;
    $('dNo').textContent = CATS[p.cat] + ' ' + p.no;
    $('dTitle').textContent = p.title;
    $('dBody').textContent = p.body;

    var meta = $('dMeta'); meta.textContent = '';
    p.meta.forEach(function (m) {
      var d = el('div'); d.appendChild(el('dt', null, m[0])); d.appendChild(el('dd', null, m[1])); meta.appendChild(d);
    });

    var links = $('dLinks'); links.textContent = '';
    links.hidden = !p.links;
    (p.links || []).forEach(function (l) {
      var a = el('a', null, l[0] + ' ↗');
      a.href = l[1]; a.target = '_blank'; a.rel = 'noopener';
      links.appendChild(a);
    });

    var g = $('dGallery'); g.textContent = '';
    g.classList.toggle('showcase', !!p.blocks);
    (p.blocks || []).forEach(function (b) { g.appendChild(BLOCKS[b.type](p, b)); });
    (p.images || []).forEach(function (cap, i) {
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

    // Prev / next stay inside the same tab
    var group = PROJECTS.filter(function (o) { return o.cat === p.cat; });
    var at = group.indexOf(p), prev = group[at - 1], next = group[at + 1];
    $('dFoot').hidden = !prev && !next;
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
    selectTab(PROJECTS[idx].cat);
    render(PROJECTS[idx]);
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
