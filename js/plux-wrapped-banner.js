/* ==========================================================================
   Plux Wrapped 2026 — Logged-in Notice Banner ("cartelito")
   Appears ONLY when the user has an active Plux account (Plux_Uid,
   Plux_Nickname, or #cuentaButton.logged-in). Dismissible per session.
   ========================================================================== */
(function () {
  "use strict";

  const DISMISS_KEY = "Plux_WrappedBanner_Dismissed_2026";
  const BANNER_ID = "plux-wrapped-notice";
  const STYLE_ID = "plux-wrapped-notice-style";

  const COPY = {
    es: { text: "Ya está tu Wrapped 2026", cta: "Ver", close: "Cerrar" },
    en: { text: "Your 2026 Wrapped is ready", cta: "View", close: "Close" },
    fr: { text: "Votre Wrapped 2026 est prêt", cta: "Voir", close: "Fermer" },
    de: { text: "Dein Wrapped 2026 ist da", cta: "Öffnen", close: "Schließen" },
    it: { text: "Il tuo Wrapped 2026 è pronto", cta: "Apri", close: "Chiudi" }
  };

  function getLang() {
    const raw = (
      localStorage.getItem("Plux_Lang") ||
      localStorage.getItem("pluxUserLanguage") ||
      document.documentElement.lang ||
      "es"
    ).toLowerCase().slice(0, 2);
    return COPY[raw] ? raw : "es";
  }

  function hasAccount() {
    const uid = (localStorage.getItem("Plux_Uid") || "").trim();
    const nick = (localStorage.getItem("Plux_Nickname") || "").trim();
    const btn = document.getElementById("cuentaButton");
    const loggedClass = !!(btn && btn.classList.contains("logged-in"));
    return Boolean(uid || nick || loggedClass);
  }

  function isDismissed() {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BANNER_ID} {
        position: fixed;
        top: 22px;
        left: 22px;
        z-index: 260;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px 8px 13px;
        border-radius: 999px;
        background: rgba(9, 13, 22, 0.92);
        border: 1px solid rgba(52, 211, 153, 0.45);
        color: #f1f5f9;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        max-width: calc(100vw - 32px);
        animation: pluxWrapSlideIn 0.42s cubic-bezier(0.16, 1, 0.3, 1);
      }
      body.theme-claro #${BANNER_ID} {
        background: rgba(255, 255, 255, 0.96);
        border-color: rgba(5, 150, 105, 0.45);
        color: #0f172a;
        box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14);
      }
      #${BANNER_ID} .pw-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #34d399;
        flex-shrink: 0;
      }
      body.theme-claro #${BANNER_ID} .pw-dot {
        background: #059669;
      }
      #${BANNER_ID} .pw-text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${BANNER_ID} .pw-cta {
        display: inline-flex;
        align-items: center;
        padding: 5px 12px;
        border-radius: 999px;
        background: #34d399;
        color: #090d16;
        font-size: 12px;
        font-weight: 800;
        text-decoration: none;
        flex-shrink: 0;
        transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
      }
      #${BANNER_ID} .pw-cta:hover {
        background: #3b82f6;
        color: #ffffff;
        transform: translateY(-1px);
      }
      #${BANNER_ID} .pw-close {
        width: 22px;
        height: 22px;
        min-height: 22px;
        padding: 0;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: inherit;
        opacity: 0.6;
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      #${BANNER_ID} .pw-close:hover {
        opacity: 1;
        background: rgba(148, 163, 184, 0.2);
        transform: none;
        box-shadow: none;
      }
      @keyframes pluxWrapSlideIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @media (max-width: 720px) {
        #${BANNER_ID} {
          top: 78px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 12.5px;
          padding: 7px 9px 7px 12px;
          animation: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function removeBanner() {
    const existing = document.getElementById(BANNER_ID);
    if (existing) existing.remove();
  }

  function syncBanner() {
    if (!hasAccount() || isDismissed()) {
      removeBanner();
      return;
    }

    const lang = getLang();
    const copy = COPY[lang];
    injectStyles();

    let el = document.getElementById(BANNER_ID);
    if (!el) {
      el = document.createElement("div");
      el.id = BANNER_ID;
      el.setAttribute("role", "status");
      el.innerHTML = `
        <span class="pw-dot" aria-hidden="true"></span>
        <span class="pw-text"></span>
        <a class="pw-cta" href="/wrapped.html"></a>
        <button type="button" class="pw-close" aria-label="${copy.close}">&times;</button>
      `;
      el.querySelector(".pw-close").addEventListener("click", (e) => {
        e.stopPropagation();
        try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch (_) {}
        removeBanner();
      });
      document.body.appendChild(el);
    }

    el.querySelector(".pw-text").textContent = copy.text;
    const cta = el.querySelector(".pw-cta");
    cta.textContent = copy.cta;
    cta.href = `/wrapped.html?lang=${lang}`;
    el.querySelector(".pw-close").setAttribute("aria-label", copy.close);
  }

  function init() {
    syncBanner();

    const accountBtn = document.getElementById("cuentaButton");
    if (accountBtn && window.MutationObserver) {
      new MutationObserver(syncBanner).observe(accountBtn, {
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    window.addEventListener("storage", syncBanner);
    // Keep in sync when user logs in/out or changes language in same tab
    setInterval(syncBanner, 2500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
