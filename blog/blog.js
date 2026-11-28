(function () {
  function applyLang(lang) {
    const normalized = lang === 'es' ? 'es' : 'en';
    document.body.dataset.lang = normalized;
    document.documentElement.lang = normalized;

    const customTitle = normalized === 'es'
      ? document.body.dataset.titleEs
      : document.body.dataset.titleEn;
    if (customTitle) {
      document.title = customTitle;
    }

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.setLang === normalized);
    });

    try {
      localStorage.setItem('plux_blog_lang', normalized);
    } catch (e) {}
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    let saved = null;
    try {
      saved = localStorage.getItem('plux_blog_lang');
    } catch (e) {}

    const initial = (urlLang === 'es' || urlLang === 'en')
      ? urlLang
      : (saved === 'es' || saved === 'en')
        ? saved
        : ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en');

    applyLang(initial);

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.dataset.setLang);
      });
    });

    const bar = document.getElementById('progress-bar');
    if (bar) {
      window.addEventListener('scroll', function () {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        bar.style.width = scrolled + '%';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
