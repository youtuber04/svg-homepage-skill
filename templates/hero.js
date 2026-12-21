// 첫 화면 스크롤 장면 — main.js 안의 (() => { ... })() 에 넣어 쓰는 부분
// 필요한 도우미: const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  /* ── 첫 화면: 빌딩 한 채 — 카메라가 1층부터 옥상까지 올라가며 층마다 불이 켜지고, 점점 밤이 됨 ── */
  const hero = $('#hero');
  const bld = $('#bld');
  const night = $('.night'), dim = $('.dim'), bdNight = $('.bd--night');
  const L = {}; $$('.lt').forEach(g => L[g.dataset.l] = g);
  const caps = $$('.cap');
  const hint = $('.hero__hint');
  const IW = 1530, IH = 2370, CX = 830;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const span = (p, a, b) => clamp((p - a) / (b - a));

  // 카메라 위치(이미지 좌표): cy = 화면 가운데 올 높이, vh = 보여 줄 높이, w = 최소로 보여 줄 폭
  const FULL = { cy: 1185, vh: 2370, w: 1530 };
  const V = {
    cafe: { cy: 1830, vh: 900, w: 1350 }, den: { cy: 1510, vh: 820, w: 1300 },
    han: { cy: 1190, vh: 820, w: 1300 }, yt: { cy: 950, vh: 820, w: 1300 },
    roof: { cy: 520, vh: 900, w: 1100 },
  };
  const KEY = [[0, FULL], [0.04, FULL], [0.12, V.cafe], [0.18, V.cafe], [0.26, V.den], [0.36, V.den],
    [0.44, V.han], [0.52, V.han], [0.59, V.yt], [0.65, V.yt], [0.73, V.roof], [0.8, V.roof], [0.92, FULL], [1, FULL]];
  function cam(p) {
    let i = 0; while (i < KEY.length - 2 && p > KEY[i + 1][0]) i++;
    const [p0, A] = KEY[i], [p1, B] = KEY[i + 1];
    const k = ease(span(p, p0, p1));
    const m = (x, y) => x + (y - x) * k;
    return { cy: m(A.cy, B.cy), vh: m(A.vh, B.vh), w: m(A.w, B.w) };
  }

  // 켜지는 순서: [이름, 켜지는 지점]
  const SEQ = [['cafe', 0.12], ['den-frame', 0.25], ['den-logo', 0.285], ['den-mi', 0.3], ['den-so', 0.31],
    ['den-chi', 0.32], ['den-gwa', 0.33], ['den-rest', 0.345], ['han-frame', 0.43], ['han-in', 0.48],
    ['yt', 0.585], ['roof', 0.735]];
  const state = {};
  function setLight(name, on) {
    if (state[name] === on) return;
    state[name] = on;
    const g = L[name]; if (!g) return;
    clearTimeout(g._t1); clearTimeout(g._t2);
    if (!on) { g.classList.remove('is-on'); return; }
    // 탁, 탁 — 짧게 깜빡이다 켜짐
    g.classList.add('is-on');
    g._t1 = setTimeout(() => g.classList.remove('is-on'), 60);
    g._t2 = setTimeout(() => g.classList.add('is-on'), 130);
  }

  function heroProgress() {
    const h = hero.offsetHeight - window.innerHeight;
    return clamp(window.scrollY / (h || 1));
  }

  let t = 0, capNow = -1;
  function frame(now) {
    t = now / 1000;
    const p = heroProgress();
    const vw = window.innerWidth, vh = window.innerHeight;

    // 카메라
    const c = cam(p);
    // 빌딩 그림이 항상 화면 위아래를 꽉 채움 (빈 공간 없음)
    const wk = vw < vh ? 0.7 : 1; // 휴대폰은 간판 양 끝을 조금 잘라도 더 가까이
    let s = Math.max(Math.min(vh / c.vh, vw / (c.w * wk)), vh / IH);
    let tx = vw / 2 - CX * s, ty = vh / 2 - c.cy * s;
    if (IH * s >= vh) ty = clamp(ty, vh - IH * s, 0);
    if (IW * s >= vw) tx = clamp(tx, vw - IW * s, 0);
    bld.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(5)})`;

    // 점점 밤
    const n = ease(span(p, 0.03, 0.75));
    night.style.opacity = n.toFixed(3);
    bdNight.style.opacity = n.toFixed(3);
    dim.style.opacity = (0.25 + n * 0.55).toFixed(3);

    // 층마다 점등
    for (const [name, at] of SEQ) setLight(name, p >= at);

    // 자막
    const cap = p < 0.06 ? 0 : p < 0.1 ? -1 : p < 0.21 ? 1 : p < 0.38 ? 2 : p < 0.54 ? 3 : p < 0.67 ? 4 : p < 0.82 ? 5 : p > 0.88 ? 6 : -1;
    if (cap !== capNow) { caps.forEach((el, i) => el.classList.toggle('is-on', i === cap)); capNow = cap; }
    hint.style.opacity = p > 0.03 ? '0' : '1';

    requestAnimationFrame(frame);
  }


  // 맨 끝에서 시작: requestAnimationFrame(frame);
