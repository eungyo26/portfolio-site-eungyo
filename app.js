(function () {
  'use strict';

  // AI 활용 방식. 웹사이트 두 작업은 같은 순서로 진행했고, note만 작업마다 다르다.
  function webFlow(notes) {
    return {
      type: 'ai', title: '기획부터 디자인 수정까지,\n도구마다 역할을 나누기',
      lead: 'Claude에서 받은 md 파일 두 개를 각각 다른 도구에 넘겨 이미지와 코드를 만들고, Figma에서 디자인을 다듬었습니다.',
      flow: [
        { tool: 'Claude', step: '기획', input: '상품과 콘셉트', output: '기획 md · 이미지 md', note: notes[0] },
        { tool: 'Gemini', step: '이미지 생성', input: '이미지 md', output: '상세페이지 이미지', note: notes[1] },
        { tool: 'Claude Code', step: '웹 구현', input: '기획 md', output: 'HTML · CSS · JavaScript', note: notes[2] },
        { tool: 'Figma', step: '디자인 수정', input: '구현한 웹 화면', output: '수정한 디자인', note: notes[3] }
      ]
    };
  }
  var CHOKER_AI = webFlow([
    '콘셉트, 색과 서체, 섹션별 카피를 기획 md로, 컷별 프롬프트를 이미지 md로 나눠 받았습니다.',
    '실제 초커 사진을 기준 이미지로 두고, 펜던트와 진주 모양이 달라지지 않도록 프롬프트에 조건을 넣었습니다.',
    '기획 md의 섹션 순서와 디자인 가이드를 바탕으로 페이지를 만들었습니다.',
    '화면을 Figma로 옮겨 디자인을 직접 수정했습니다.'
  ]);
  var KNIT_AI = webFlow([
    '‘The Quiet Basic’ 콘셉트와 섹션 구성을 기획 md로, 필요한 컷을 이미지 md로 나눠 받았습니다.',
    '이미지 md를 전달해 상세페이지에 들어갈 이미지를 만들었습니다.',
    '블랙 & 화이트 화면에 색은 상품에서만 보이게 한다는 기획 md의 기준으로 페이지를 만들었습니다.',
    '화면을 Figma로 옮겨 디자인을 직접 수정했습니다.'
  ]);
  var STRANGER_AI = {
    type: 'ai', title: '정답이 아닌\n방향을 묻기',
    lead: '완성 코드를 바로 받기보다 접근 방법을 먼저 물었습니다. 강의 자료와 수업 코드를 기준으로 해결하고, HTML·CSS 구조를 직접 이해하고 설명할 수 있게 만드는 것을 원칙으로 삼았습니다.',
    steps: [
      ['리서치', '포스터 그래픽 수집, 콘텐츠 선정', '직접'],
      ['에셋 정리', '배경, 나무, 인물, 바퀴 등 요소를 분리해 Figma에 정리', '직접'],
      ['AI 환경 설정', '강의 자료와 수업 코드를 AI에 제공하고 답변 기준 지정', '직접'],
      ['방향 탐색', '원하는 움직임을 설명하고, 참고할 강의 내용 확인', 'AI 보조'],
      ['구현', '안내받은 방향을 바탕으로 코드 작성', '직접'],
      ['확인 · 수정', '브라우저에서 움직임을 확인하고 조정', '직접']
    ],
    results: [
      ['마우스를 올리면 인물 그룹이 살짝 커져 클릭 유도', ':hover, transform: scale(), transition'],
      ['클릭하면 바퀴 10개가 회전, 다시 클릭하면 정지', '@keyframes, animation-play-state, jQuery click'],
      ['바퀴와 함께 배경 숲이 흘러가 이동하는 느낌 표현', '배경 2장 연결, translateX 반복'],
      ['상태 전환', 'addClass(), removeClass(), 상태 변수']
    ]
  };

  var DROP_AI = {
    type: 'ai', title: '디자인은 직접,\n움직임은 AI와 함께',
    lead: '디자인과 에셋은 직접 만들고, 코드는 Claude Code로 구현했습니다. 쓸 라이브러리와 건드리지 않을 부분 같은 조건을 먼저 정하고, 지금 문제와 원하는 결과를 나누어 숫자와 참고 이미지로 요청했습니다. 무엇을 어떻게 바꿀지는 화면을 보며 직접 판단했습니다.',
    steps: [
      ['기획', '주제, 1 → 2 → 3장 흐름, 넣을 것과 뺄 것 결정', '직접'],
      ['디자인', 'Figma로 화면 구성, 물방울 배치, 색, 글자 작업', '직접'],
      ['에셋', '한자 배경, 물방울, 그림자 제작. 잘려 보이는 그림자는 AI가 그림 칸만 넓힌 사본 생성', 'AI 보조'],
      ['구현', '원하는 움직임과 조건을 설명하고, Claude Code가 HTML · CSS · JavaScript 작성', 'Claude Code'],
      ['다듬기', '화면을 보고 수정 요청, 투명도 · 물결 크기 · 속도 등 세부 값은 직접 조절', '함께'],
      ['오류 해결', '문제를 발견하고, Claude Code가 원인 확인과 수정', '함께'],
      ['배포', 'GitHub에 직접 업로드, Claude Code가 파일 정리와 404 오류 원인 확인', '함께']
    ],
    results: [
      ['1 → 2 → 3장이 겹치며 이어지고, 글자는 제자리에서 나타남', '@keyframes, animation'],
      ['물방울을 끌면 마우스 쪽으로 늘어나고, 놓으면 꿀렁임', 'jQuery mousedown · mousemove · mouseup, transform'],
      ['마우스가 지나간 자리에 물결이 퍼지며 한자가 굴절됨', 'jquery.ripples'],
      ['고해상도 화면에서도 한자가 선명하게 보임', '물결 층을 2배로 그린 뒤 줄여서 표시']
    ],
    fixes: [
      ['물방울 전체를 밝게 함', '너무 밝아서, 가장 밝은 부분만 밝게'],
      ['배경 위에 어두운 막을 덮음', '에셋보다 어두워 보여서, 막을 없애고 배경 그대로 사용'],
      ['물방울이 꿀렁일 때 그림자도 함께 움직임', '어색해서, 그림자는 꿀렁이지 않게 분리'],
      ['3장 글자가 아래에서 올라옴', '자연스럽지 않아서, 제자리에서 0.9초 동안 페이드 인']
    ]
  };

  // cat: which tab the project belongs to.
  // images: slides saved as images/<project>-<n>.png, in order.
  // blocks: free layout for website / poster projects (browser, devices, pair, image, video, ai).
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
        CHOKER_AI,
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
        KNIT_AI,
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
        { type: 'video', src: 'stranger-poster.mp4', still: 'stranger-poster.jpg', fallback: 'stranger-poster.gif', w: 1080, h: 1480, size: 'poster', crop: true, cap: 'Moving Poster' },
        { type: 'video', src: 'stranger-full.mp4', fallback: 'stranger-scene1.jpg', w: 1662, h: 1080, cap: 'Full Poster View' },
        STRANGER_AI,
        { type: 'image', src: 'stranger-scene1.jpg', w: 1280, h: 700, cap: 'Scene 01 — 붉은 손을 누르면 뒤집힌 세계로 이동' },
        { type: 'pair', items: [{ src: 'stranger-scene2.jpg', w: 1280, h: 700, cap: 'Scene 02 — 데모고르곤을 누르면 로고 등장' }, { src: 'stranger-scene3.jpg', w: 1264, h: 691, cap: 'Scene 03 — 로고를 누르면 네온이 켜짐' }] },
        { type: 'image', src: 'stranger-assets.jpg', w: 1653, h: 2056, size: 'board', cap: 'Created Assets' }
      ]
    },
    {
      id: 'drop', cat: 'poster', no: '02', label: 'A DROP OF TIME',
      title: 'A DROP\nof TIME',
      name: 'A Drop of Time Interactive Poster',
      body: '〈A Drop of Time〉은 김창열 회고전을 주제로 한 인터랙티브 웹 포스터입니다. 한 방울의 물에 흘러간 시간이 맺혀 있다는 문장에서 출발해, 한자가 가득한 배경 위에 물방울이 맺히는 장면으로 구성했습니다. 제목과 작가 이름이 차례로 나타난 뒤 물방울이 맺히고, 물방울을 끌거나 마우스를 움직이면 화면이 꿀렁이고 물결이 퍼집니다.',
      meta: [['TYPE', '개인 작업물'], ['SCOPE', '인터랙티브 웹 포스터'], ['DEVELOPMENT', 'HTML · CSS · jQuery · jquery.ripples'], ['TOOL', 'Figma / Claude Code']],
      links: [['LIVE POSTER', 'https://eungyo26.github.io/Web-programming-Final/'], ['GITHUB', 'https://github.com/eungyo26/Web-programming-Final']],
      blocks: [
        { type: 'image', src: 'drop-poster.webp', still: 'drop-full.jpg', w: 1120, h: 630, cap: 'Moving Poster' },
        { type: 'image', src: 'drop-full.jpg', w: 1280, h: 720, cap: 'Full Poster View' },
        DROP_AI,
        { type: 'image', src: 'drop-scene1.jpg', w: 1280, h: 720, cap: 'Scene 01 — 어두운 한자 배경 위로 제목 등장' },
        { type: 'pair', items: [{ src: 'drop-scene2.jpg', w: 1280, h: 720, cap: 'Scene 02 — 작가 이름으로 전환' }, { src: 'drop-scene3.jpg', w: 1280, h: 720, cap: 'Scene 03 — 물방울이 맺히고, 누른 자리에 물결이 퍼짐' }] },
        { type: 'image', src: 'drop-assets.jpg', w: 1280, h: 520, cap: 'Created Assets — 한자 배경, 물방울, 그림자' }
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
  // Plays like a GIF: silent, looping, only while it is on screen.
  // If the browser cannot play the video, the GIF / still takes its place.
  function clip(p, o) {
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.setAttribute('aria-label', p.name + ' — ' + o.cap);
    v.width = o.w; v.height = o.h;
    v.preload = 'metadata';
    if (o.still) v.poster = 'images/' + o.still;
    v.onerror = function () { if (v.parentNode) v.parentNode.replaceChild(pic(p, { src: o.fallback, w: o.w, h: o.h }, o.cap), v); };
    v.src = 'images/' + o.src;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      v.controls = true;
    } else {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) { v.pause(); return; }
          var run = v.play();
          if (run) run.catch(function () { if (v.isConnected && !v.error && document.visibilityState === 'visible' && v.paused) v.controls = true; });
        });
      }, { threshold: 0.15 }).observe(v);
    }
    return v;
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
  // AI 활용 방식: flow = 도구별 흐름, steps/results = 작업 순서와 구현 결과
  function aiBlock(p, b) {
    var sec = el('section', 'ai');
    sec.setAttribute('aria-label', p.name + ' AI 활용 방식');
    var head = el('div', 'ai-head'), text = el('div');
    text.appendChild(el('p', 'ai-label', 'AI 활용 방식'));
    text.appendChild(el('h3', 'ai-title', b.title));
    head.appendChild(text);
    head.appendChild(el('p', 'd-body', b.lead));
    sec.appendChild(head);

    if (b.flow) {
      var flow = el('ol', 'ai-flow');
      b.flow.forEach(function (f) {
        var li = el('li');
        li.appendChild(el('p', 'ai-step', f.step));
        li.appendChild(el('h4', 'ai-tool', f.tool));
        li.appendChild(el('p', 'ai-note', f.note));
        var io = el('dl', 'ai-io');
        [['전달', f.input], ['결과', f.output]].forEach(function (r) {
          var d = el('div'); d.appendChild(el('dt', null, r[0])); d.appendChild(el('dd', null, r[1])); io.appendChild(d);
        });
        li.appendChild(io);
        flow.appendChild(li);
      });
      sec.appendChild(flow);
    }
    if (b.steps) {
      sec.appendChild(el('h4', 'ai-sub', '작업 순서'));
      var steps = el('ol', 'ai-steps');
      b.steps.forEach(function (r, i) {
        var li = el('li', r[2] === '직접' ? '' : 'by-ai');
        li.appendChild(el('span', 'ai-num', String(i + 1)));
        li.appendChild(el('strong', null, r[0]));
        li.appendChild(el('span', 'ai-desc', r[1]));
        li.appendChild(el('span', 'ai-who', r[2]));
        steps.appendChild(li);
      });
      sec.appendChild(steps);
    }
    [['구현 결과', b.results], ['AI의 첫 결과를 보고 고친 부분', b.fixes]].forEach(function (g) {
      if (!g[1]) return;
      sec.appendChild(el('h4', 'ai-sub', g[0]));
      var res = el('dl', 'ai-results');
      g[1].forEach(function (r) {
        var d = el('div'); d.appendChild(el('dt', null, r[0])); d.appendChild(el('dd', null, r[1])); res.appendChild(d);
      });
      sec.appendChild(res);
    });
    return sec;
  }
  var BLOCKS = {
    ai: aiBlock,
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
    video: function (p, b) {
      var c = clip(p, b);
      // The recording has a thin white edge; the frame trims it off
      if (b.crop) { var f = el('div', 'trim'); f.appendChild(c); c = f; }
      return figure(b.size || 'wide', c, b.cap);
    },
    // still: 움직임 줄이기 설정에서는 멈춘 이미지로 대신함
    image: function (p, b) {
      if (b.still && matchMedia('(prefers-reduced-motion: reduce)').matches) b = { src: b.still, w: b.w, h: b.h, size: b.size, cap: b.cap };
      return figure(b.size || 'wide', pic(p, b, b.cap), b.cap);
    }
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
