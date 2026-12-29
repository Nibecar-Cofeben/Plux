// ===== GESTIÓN DE TEMA E IDIOMA (simplificada, igual que en tu app) =====
    let currentLang = 'es';
    let currentTheme = 'theme-oscuro';

    function setLanguage(lang) {
      currentLang = lang;
      document.body.className = document.body.className.replace(/lang-\w+/, `lang-${lang}`);
      if (!document.body.className.includes(`lang-${lang}`)) {
        document.body.classList.add(`lang-${lang}`);
      }
      document.getElementById('langButton').textContent = lang.toUpperCase();
      document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.lang === lang);
      });
      // Actualizar textos si se desea (aquí no hay muchos textos dinámicos)
    }

    function setTheme(theme) {
      currentTheme = theme;
      document.body.className = document.body.className.replace(/theme-\w+/, theme);
      if (!document.body.className.includes(theme)) {
        document.body.classList.add(theme);
      }
      document.querySelectorAll('.theme-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.theme === theme);
      });
      localStorage.setItem('fluxTheme', theme);
    }

    document.addEventListener('DOMContentLoaded', function() {
      const savedTheme = localStorage.getItem('fluxTheme');
      if (savedTheme && ['theme-claro', 'theme-oscuro', 'theme-tokyo'].includes(savedTheme)) {
        setTheme(savedTheme);
      } else {
        setTheme('theme-oscuro');
      }
      setLanguage('es');

      // Eventos de los botones flotantes
      document.getElementById('langButton').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('langDropdown').classList.toggle('show');
      });
      document.getElementById('themeButton').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('themeDropdown').classList.toggle('show');
      });
      document.addEventListener('click', () => {
        document.getElementById('langDropdown').classList.remove('show');
        document.getElementById('themeDropdown').classList.remove('show');
      });

      document.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          setLanguage(e.target.dataset.lang);
        });
      });
      document.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          setTheme(e.target.dataset.theme);
        });
      });
    });
