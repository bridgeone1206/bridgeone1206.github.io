// 회사 홈페이지 공통 동작: 언어 전환, 정책 문서의 목차 만들기
(function () {
  var root = document.documentElement;
  var KEY = 'site-lang-v2';

  function readStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function writeStored(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* 저장이 막혀 있어도 동작에는 지장 없음 */ }
  }
  function currentLang() {
    return root.getAttribute('data-lang') === 'ko' ? 'ko' : 'en';
  }

  // 정책 문서의 목차를 제목(h2)에서 자동으로 만듭니다.
  function buildToc() {
    var box = document.querySelector('.toc-links');
    if (!box) return;
    var lang = currentLang();
    var heads = document.querySelectorAll('.doc[lang="' + lang + '"] h2');
    box.textContent = '';
    for (var i = 0; i < heads.length; i++) {
      var h = heads[i];
      if (!h.id) h.id = lang + '-section-' + (i + 1);
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      box.appendChild(a);
    }
  }

  function setLang(lang, save) {
    if (lang !== 'ko' && lang !== 'en') lang = 'en';
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    var buttons = document.querySelectorAll('.lang button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === lang));
    }
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    if (save) writeStored(lang);
    buildToc();
  }

  // 기본은 영어입니다. 주소 끝에 ?lang=ko 를 붙이면 한국어로 열립니다. (예: privacy.html?lang=ko)
  // 방문자가 KR 버튼을 누르면 그 선택을 기억합니다.
  var fromQuery = null;
  try { fromQuery = new URLSearchParams(location.search).get('lang'); } catch (e) { /* 무시 */ }
  setLang(fromQuery || readStored() || 'en', false);

  var langButtons = document.querySelectorAll('.lang button');
  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function () {
      setLang(this.getAttribute('data-set-lang'), true);
    });
  }

  var year = document.querySelectorAll('.year');
  for (var y = 0; y < year.length; y++) year[y].textContent = String(new Date().getFullYear());
})();
