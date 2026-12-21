// 휴대폰 메뉴: 선 3개 버튼으로 열고 닫기
(() => {
  const nav = document.getElementById('nav');
  const btn = document.getElementById('navMenu');
  const links = document.getElementById('navLinks');
  if (!nav || !btn || !links) return;
  const set = open => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
})();
