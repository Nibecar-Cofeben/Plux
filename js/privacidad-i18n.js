(function () {
  var SUPPORTED = ['es', 'en', 'pt', 'fr', 'de', 'it'];
  var TITLES = {
    es: 'Términos y Condiciones Generales y Política de Privacidad · Plux (Nibecar Cofeben)',
    en: 'General Terms and Conditions & Privacy Policy · Plux (Nibecar Cofeben)',
    pt: 'Termos e Condições Gerais e Política de Privacidade · Plux (Nibecar Cofeben)',
    fr: 'Conditions Générales d\'Utilisation et Politique de Confidentialité · Plux (Nibecar Cofeben)',
    de: 'Allgemeine Geschäftsbedingungen und Datenschutzerklärung · Plux (Nibecar Cofeben)',
    it: 'Termini e Condizioni Generali e Informativa sulla Privacy · Plux (Nibecar Cofeben)'
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    var code = String(raw).trim().toLowerCase().slice(0, 2);
    return SUPPORTED.indexOf(code) !== -1 ? code : null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = normalizeLang(params.get('lang'));
      if (qLang) return qLang;
    } catch (e) {}
    try {
      var stored = normalizeLang(localStorage.getItem('Plux_Lang') || localStorage.getItem('plux_lang') || localStorage.getItem('lang'));
      if (stored) return stored;
    } catch (e) {}
    var nav = normalizeLang(navigator.language || navigator.userLanguage);
    return nav || 'es';
  }

  function setLang(lang, updateUrl) {
    var target = normalizeLang(lang) || 'es';
    document.documentElement.lang = target;
    document.title = TITLES[target] || TITLES.es;

    var docs = document.querySelectorAll('.legal-doc[data-lang]');
    for (var i = 0; i < docs.length; i++) {
      var isMatch = docs[i].getAttribute('data-lang') === target;
      docs[i].hidden = !isMatch;
    }

    var btns = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var j = 0; j < btns.length; j++) {
      var active = btns[j].getAttribute('data-set-lang') === target;
      btns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        btns[j].classList.add('is-active');
      } else {
        btns[j].classList.remove('is-active');
      }
    }

    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', target);
        window.history.replaceState({}, '', url.toString());
      } catch (e) {}
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btns = document.querySelectorAll('.lang-btn[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-set-lang'), true);
      });
    }
    setLang(detectInitialLang(), false);
  });
})();
