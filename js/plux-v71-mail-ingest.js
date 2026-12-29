/**
 * PLUX v7.1 — BÓVEDA POR VIAJE & REENVÍO DE MAILS DE RESERVA
 * - Modal dedicado POR VIAJE (`openTripVaultModal(tab)`): nada de herramientas globales mezcladas
 * - Pestaña 1: Vouchers y reservas exclusivas de ESTE viaje
 * - Pestaña 2: Dirección única de reenvío `plux+<token>@nibecarcofeben.com` + Bandeja en vivo
 * - Pestaña 3: Pegar texto de mail (IA) para importar directo a ESTE viaje
 * - Soporte 5 idiomas (es / en / fr / de / it)
 */
(function (root) {
  'use strict';

  const MAIL_WORKER_URL = 'https://email.plux.nibecarcofeben.com';
  const MAIL_DOMAIN = 'nibecarcofeben.com';
  const MAIL_LOCAL_PREFIX = 'plux+';
  const TOKEN_CACHE_KEY = 'Plux_MailTokens_Cache_V1';
  const WALLET_KEY = 'Plux_Reservas_Wallet_V1';
  const MODAL_ID = 'plux-trip-vault-modal';

  let activeUnsubscribe = null;
  let activeTripKeyListening = '';
  let cachedPendingDocs = [];
  let currentTokenState = { tripKey: '', token: '', loading: false, error: '' };
  let manualParsedItems = [];
  let activeModalTab = 'vouchers';
  let activeVoucherFilter = 'todas';

  const I18N = {
    es: {
      tabLabel: 'Reenviar Mail',
      vaultModalTitle: 'Bóveda de {trip}',
      vaultModalSubtitle: 'Reservas, vouchers y mails reenviados exclusivos de este viaje',
      tripFallbackName: 'este viaje',
      tabVouchers: 'Vouchers del viaje',
      tabMail: 'Reenviar Mail',
      tabImport: 'Pegar / Importar',
      vouchersEmpty: 'Todavía no hay vouchers ni reservas guardadas en este viaje.',
      vouchersGoMail: 'Activar reenvío de mail',
      vouchersGoPaste: 'Pegar una reserva',
      filterAll: 'Todas',
      filterFlight: 'Vuelos',
      filterHotel: 'Hoteles',
      filterTrain: 'Trenes',
      filterActivity: 'Actividades',
      filterCar: 'Autos',
      heroTitle: 'Reenviá tus mails de reserva directo a este viaje',
      heroDesc: 'Reenviá confirmaciones de vuelos, hoteles, trenes o entradas a esta dirección. Newbery las lee y las deja acá abajo para que las confirmes con un toque.',
      addressLabel: 'Dirección única de este viaje',
      copyBtn: 'Copiar',
      copiedToast: '📧 Dirección copiada al portapapeles.',
      regenBtn: 'Regenerar',
      regenConfirm: '¿Generar una nueva dirección? La anterior dejará de recibir reservas.',
      regenToast: '🔄 Nueva dirección generada para este viaje.',
      generatingAddr: 'Generando dirección del viaje...',
      needAuthTitle: 'Iniciá sesión para activar el reenvío de mails de este viaje',
      needAuthDesc: 'Con tu cuenta iniciada, este viaje tendrá su propia dirección plux+<token>@nibecarcofeben.com.',
      inboxTitle: 'Bandeja de mails recibidos',
      refreshBtn: 'Actualizar',
      inboxEmpty: 'Todavía no llegaron mails de reserva para este viaje. Reenviá uno a la dirección de arriba y aparecerá acá en segundos.',
      confirmImportBtn: 'Confirmar e importar',
      discardBtn: 'Descartar',
      importedToast: '✅ {count} reserva(s) importada(s) a este viaje.',
      discardedToast: '🗑️ Reserva descartada.',
      notBookingBadge: 'No parece una reserva',
      fromLabel: 'De:',
      codeLabel: 'Código:',
      manualTitle: 'Pegar mail de confirmación (extracción IA)',
      manualDesc: 'Pegá el texto de cualquier confirmación de vuelo, hotel, tren o entrada y lo sumamos directo a este viaje.',
      manualPlaceholder: 'Pegá acá el texto completo del correo de confirmación...',
      manualAnalyzeBtn: 'Analizar con IA',
      manualAnalyzing: 'Analizando...',
      manualNoBooking: 'La IA no detectó una reserva de viaje en ese texto.',
      manualImportBtn: 'Importar {count} reserva(s) a este viaje',
      openAdvancedImport: 'Subir PDF / captura o carga manual avanzada →',
      errShortText: 'Pegá el texto completo del correo (mínimo 20 caracteres).',
      errGeneric: 'No se pudo completar la operación.'
    },
    en: {
      tabLabel: 'Forward Email',
      vaultModalTitle: '{trip} Vault',
      vaultModalSubtitle: 'Bookings, vouchers, and forwarded emails exclusively for this trip',
      tripFallbackName: 'this trip',
      tabVouchers: 'Trip Vouchers',
      tabMail: 'Forward Email',
      tabImport: 'Paste / Import',
      vouchersEmpty: 'No vouchers or bookings saved in this trip yet.',
      vouchersGoMail: 'Set up email forwarding',
      vouchersGoPaste: 'Paste a booking',
      filterAll: 'All',
      filterFlight: 'Flights',
      filterHotel: 'Hotels',
      filterTrain: 'Trains',
      filterActivity: 'Activities',
      filterCar: 'Cars',
      heroTitle: 'Forward booking emails directly to this trip',
      heroDesc: 'Forward flight, hotel, train, or ticket confirmations to this address. Newbery extracts the details below for one-tap confirmation.',
      addressLabel: 'Unique address for this trip',
      copyBtn: 'Copy',
      copiedToast: '📧 Address copied to clipboard.',
      regenBtn: 'Regenerate',
      regenConfirm: 'Generate a new address? The previous one will stop accepting bookings.',
      regenToast: '🔄 New address generated for this trip.',
      generatingAddr: 'Generating trip email address...',
      needAuthTitle: 'Sign in to enable email forwarding for this trip',
      needAuthDesc: 'Once signed in, this trip gets its own plux+<token>@nibecarcofeben.com address.',
      inboxTitle: 'Incoming emails inbox',
      refreshBtn: 'Refresh',
      inboxEmpty: 'No booking emails have arrived for this trip yet. Forward one to the address above and it will appear here in seconds.',
      confirmImportBtn: 'Confirm & import',
      discardBtn: 'Discard',
      importedToast: '✅ Imported {count} booking(s) to this trip.',
      discardedToast: '🗑️ Booking discarded.',
      notBookingBadge: 'Not detected as booking',
      fromLabel: 'From:',
      codeLabel: 'Code:',
      manualTitle: 'Paste confirmation email (AI extraction)',
      manualDesc: 'Paste any flight, hotel, train, or ticket confirmation email and import it straight into this trip.',
      manualPlaceholder: 'Paste the full confirmation email text here...',
      manualAnalyzeBtn: 'Analyze with AI',
      manualAnalyzing: 'Analyzing...',
      manualNoBooking: 'AI did not detect a travel booking in that text.',
      manualImportBtn: 'Import {count} booking(s) to this trip',
      openAdvancedImport: 'Upload PDF / screenshot or advanced form →',
      errShortText: 'Paste the full email text (at least 20 characters).',
      errGeneric: 'Could not complete the operation.'
    },
    fr: {
      tabLabel: 'Transférer e-mail',
      vaultModalTitle: 'Coffre de {trip}',
      vaultModalSubtitle: 'Réservations, billets et e-mails transférés pour ce voyage',
      tripFallbackName: 'ce voyage',
      tabVouchers: 'Billets du voyage',
      tabMail: 'Transférer e-mail',
      tabImport: 'Coller / Importer',
      vouchersEmpty: 'Aucune réservation enregistrée dans ce voyage.',
      vouchersGoMail: 'Activer le transfert',
      vouchersGoPaste: 'Coller une réservation',
      filterAll: 'Toutes',
      filterFlight: 'Vols',
      filterHotel: 'Hôtels',
      filterTrain: 'Trains',
      filterActivity: 'Activités',
      filterCar: 'Voitures',
      heroTitle: 'Transférez vos e-mails de réservation vers ce voyage',
      heroDesc: 'Transférez vos confirmations de vol, hôtel, train ou billets à cette adresse.',
      addressLabel: 'Adresse unique de ce voyage',
      copyBtn: 'Copier',
      copiedToast: '📧 Adresse copiée.',
      regenBtn: 'Régénérer',
      regenConfirm: 'Générer une nouvelle adresse ? L’ancienne ne fonctionnera plus.',
      regenToast: '🔄 Nouvelle adresse générée.',
      generatingAddr: 'Génération de l’adresse...',
      needAuthTitle: 'Connectez-vous pour activer le transfert d’e-mails',
      needAuthDesc: 'Une fois connecté, ce voyage aura sa propre adresse plux+<token>@nibecarcofeben.com.',
      inboxTitle: 'E-mails reçus',
      refreshBtn: 'Actualiser',
      inboxEmpty: 'Aucun e-mail de réservation reçu pour ce voyage.',
      confirmImportBtn: 'Confirmer et importer',
      discardBtn: 'Ignorer',
      importedToast: '✅ {count} réservation(s) importée(s).',
      discardedToast: '🗑️ Réservation ignorée.',
      notBookingBadge: 'Non détecté comme réservation',
      fromLabel: 'De :',
      codeLabel: 'Code :',
      manualTitle: 'Coller un e-mail de confirmation (IA)',
      manualDesc: 'Collez le texte d’un e-mail de réservation pour l’importer dans ce voyage.',
      manualPlaceholder: 'Collez ici le texte complet de l’e-mail...',
      manualAnalyzeBtn: 'Analyser avec l’IA',
      manualAnalyzing: 'Analyse...',
      manualNoBooking: 'Aucune réservation détectée.',
      manualImportBtn: 'Importer {count} réservation(s)',
      openAdvancedImport: 'Importer PDF / capture ou formulaire avancé →',
      errShortText: 'Collez le texte complet (min. 20 caractères).',
      errGeneric: 'Impossible de terminer l’opération.'
    },
    de: {
      tabLabel: 'E-Mail weiterleiten',
      vaultModalTitle: 'Tresor für {trip}',
      vaultModalSubtitle: 'Buchungen, Tickets und weitergeleitete E-Mails nur für diese Reise',
      tripFallbackName: 'diese Reise',
      tabVouchers: 'Reise-Vouchers',
      tabMail: 'E-Mail weiterleiten',
      tabImport: 'Einfügen / Import',
      vouchersEmpty: 'Noch keine Vouchers oder Buchungen für diese Reise gespeichert.',
      vouchersGoMail: 'E-Mail-Weiterleitung einrichten',
      vouchersGoPaste: 'Buchung einfügen',
      filterAll: 'Alle',
      filterFlight: 'Flüge',
      filterHotel: 'Hotels',
      filterTrain: 'Züge',
      filterActivity: 'Aktivitäten',
      filterCar: 'Autos',
      heroTitle: 'Buchungs-E-Mails direkt an diese Reise weiterleiten',
      heroDesc: 'Leite Flug-, Hotel-, Zug- oder Ticketbestätigungen an diese Adresse weiter.',
      addressLabel: 'Eindeutige Adresse für diese Reise',
      copyBtn: 'Kopieren',
      copiedToast: '📧 Adresse kopiert.',
      regenBtn: 'Neu erzeugen',
      regenConfirm: 'Neue Adresse erzeugen? Die alte funktioniert dann nicht mehr.',
      regenToast: '🔄 Neue Adresse erzeugt.',
      generatingAddr: 'Adresse wird erstellt...',
      needAuthTitle: 'Anmelden, um E-Mail-Weiterleitung zu aktivieren',
      needAuthDesc: 'Nach der Anmeldung erhält diese Reise eine eigene plux+<token>@nibecarcofeben.com Adresse.',
      inboxTitle: 'Eingegangene E-Mails',
      refreshBtn: 'Aktualisieren',
      inboxEmpty: 'Noch keine Buchungs-E-Mails für diese Reise eingegangen.',
      confirmImportBtn: 'Bestätigen & importieren',
      discardBtn: 'Verwerfen',
      importedToast: '✅ {count} Buchung(en) importiert.',
      discardedToast: '🗑️ Buchung verworfen.',
      notBookingBadge: 'Keine Buchung erkannt',
      fromLabel: 'Von:',
      codeLabel: 'Code:',
      manualTitle: 'Bestätigungs-E-Mail einfügen (KI)',
      manualDesc: 'Füge den Text einer Buchungsbestätigung ein und importiere ihn in diese Reise.',
      manualPlaceholder: 'Vollständigen E-Mail-Text hier einfügen...',
      manualAnalyzeBtn: 'Mit KI analysieren',
      manualAnalyzing: 'Analysiere...',
      manualNoBooking: 'Keine Buchung erkannt.',
      manualImportBtn: '{count} Buchung(en) importieren',
      openAdvancedImport: 'PDF / Screenshot hochladen oder erweitertes Formular →',
      errShortText: 'Bitte vollständigen Text einfügen (mind. 20 Zeichen).',
      errGeneric: 'Vorgang fehlgeschlagen.'
    },
    it: {
      tabLabel: 'Inoltra email',
      vaultModalTitle: 'Cassaforte di {trip}',
      vaultModalSubtitle: 'Prenotazioni, voucher ed email inoltrate solo per questo viaggio',
      tripFallbackName: 'questo viaggio',
      tabVouchers: 'Voucher del viaggio',
      tabMail: 'Inoltra email',
      tabImport: 'Incolla / Importa',
      vouchersEmpty: 'Nessun voucher o prenotazione salvata per questo viaggio.',
      vouchersGoMail: 'Attiva inoltro email',
      vouchersGoPaste: 'Incolla prenotazione',
      filterAll: 'Tutte',
      filterFlight: 'Voli',
      filterHotel: 'Hotel',
      filterTrain: 'Treni',
      filterActivity: 'Attività',
      filterCar: 'Auto',
      heroTitle: 'Inoltra le email di prenotazione direttamente a questo viaggio',
      heroDesc: 'Inoltra conferme di voli, hotel, treni o biglietti a questo indirizzo.',
      addressLabel: 'Indirizzo unico di questo viaggio',
      copyBtn: 'Copia',
      copiedToast: '📧 Indirizzo copiato.',
      regenBtn: 'Rigenera',
      regenConfirm: 'Generare un nuovo indirizzo? Il precedente smetterà di funzionare.',
      regenToast: '🔄 Nuovo indirizzo generato.',
      generatingAddr: 'Generazione indirizzo...',
      needAuthTitle: 'Accedi per attivare l’inoltro email di questo viaggio',
      needAuthDesc: 'Una volta effettuato l’accesso, questo viaggio avrà il suo indirizzo plux+<token>@nibecarcofeben.com.',
      inboxTitle: 'Email ricevute',
      refreshBtn: 'Aggiorna',
      inboxEmpty: 'Nessuna email di prenotazione ricevuta per questo viaggio.',
      confirmImportBtn: 'Conferma e importa',
      discardBtn: 'Scarta',
      importedToast: '✅ {count} prenotazione/i importata/e.',
      discardedToast: '🗑️ Prenotazione scartata.',
      notBookingBadge: 'Non rilevata come prenotazione',
      fromLabel: 'Da:',
      codeLabel: 'Codice:',
      manualTitle: 'Incolla email di conferma (IA)',
      manualDesc: 'Incolla il testo di una conferma per importarla direttamente in questo viaggio.',
      manualPlaceholder: 'Incolla qui il testo completo dell’email...',
      manualAnalyzeBtn: 'Analizza con IA',
      manualAnalyzing: 'Analisi...',
      manualNoBooking: 'Nessuna prenotazione rilevata.',
      manualImportBtn: 'Importa {count} prenotazione/i',
      openAdvancedImport: 'Carica PDF / screenshot o modulo avanzato →',
      errShortText: 'Incolla il testo completo (almeno 20 caratteri).',
      errGeneric: 'Impossibile completare l’operazione.'
    },
    pt: {
      tabLabel: 'Encaminhar E-mail',
      vaultModalTitle: 'Cofre de {trip}',
      vaultModalSubtitle: 'Reservas, vouchers e e-mails encaminhados exclusivos desta viagem',
      tripFallbackName: 'esta viagem',
      tabVouchers: 'Vouchers da viagem',
      tabMail: 'Encaminhar E-mail',
      tabImport: 'Colar / Importar',
      vouchersEmpty: 'Ainda não há vouchers ou reservas salvas nesta viagem.',
      vouchersGoMail: 'Ativar encaminhamento de e-mail',
      vouchersGoPaste: 'Colar uma reserva',
      filterAll: 'Todas',
      filterFlight: 'Voos',
      filterHotel: 'Hotéis',
      filterTrain: 'Trens',
      filterActivity: 'Atividades',
      filterCar: 'Carros',
      heroTitle: 'Encaminhe seus e-mails de reserva direto para esta viagem',
      heroDesc: 'Encaminhe confirmações de voos, hotéis, trens ou ingressos para este endereço. O Newbery lê e deixa tudo aqui embaixo para você confirmar com um toque.',
      addressLabel: 'Endereço exclusivo desta viagem',
      copyBtn: 'Copiar',
      copiedToast: '📧 Endereço copiado para a área de transferência.',
      regenBtn: 'Gerar novo',
      regenConfirm: 'Gerar um novo endereço? O anterior deixará de receber reservas.',
      regenToast: '🔄 Novo endereço gerado para esta viagem.',
      generatingAddr: 'Gerando endereço da viagem...',
      needAuthTitle: 'Faça login para ativar o encaminhamento de e-mails desta viagem',
      needAuthDesc: 'Com sua conta conectada, esta viagem terá seu próprio endereço plux+<token>@nibecarcofeben.com.',
      inboxTitle: 'Caixa de e-mails recebidos',
      refreshBtn: 'Atualizar',
      inboxEmpty: 'Ainda não chegaram e-mails de reserva para esta viagem. Encaminhe um para o endereço acima e ele aparecerá aqui em segundos.',
      confirmImportBtn: 'Confirmar e importar',
      discardBtn: 'Descartar',
      importedToast: '✅ {count} reserva(s) importada(s) para esta viagem.',
      discardedToast: '🗑️ Reserva descartada.',
      notBookingBadge: 'Não parece uma reserva',
      fromLabel: 'De:',
      codeLabel: 'Código:',
      manualTitle: 'Colar e-mail de confirmação (extração IA)',
      manualDesc: 'Cole o texto de qualquer confirmação de voo, hotel, trem ou ingresso e adicionamos direto a esta viagem.',
      manualPlaceholder: 'Cole aqui o texto completo do e-mail de confirmação...',
      manualAnalyzeBtn: 'Analisar com IA',
      manualAnalyzing: 'Analisando...',
      manualNoBooking: 'A IA não detectou uma reserva de viagem nesse texto.',
      manualImportBtn: 'Importar {count} reserva(s) para esta viagem',
      openAdvancedImport: 'Enviar PDF / captura ou cadastro manual avançado →',
      errShortText: 'Cole o texto completo do e-mail (mínimo de 20 caracteres).',
      errGeneric: 'Não foi possível concluir a operação.'
    }
  };

  function getLang() {
    let langVal = '';
    try {
      if (typeof root.currentLang === 'string' && root.currentLang) langVal = root.currentLang;
      else if (root.PluxI18n && typeof root.PluxI18n.getLang === 'function') langVal = root.PluxI18n.getLang();
      else langVal = (localStorage.getItem('Plux_Lang') || localStorage.getItem('plux_lang')) || document.documentElement?.lang || 'es';
    } catch (_) {}
    const code = String(langVal || 'es').trim().toLowerCase().slice(0, 2);
    return I18N[code] ? code : 'es';
  }

  function t(key, vars) {
    const lang = getLang();
    let str = (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
    if (vars && typeof vars === 'object') {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
      });
    }
    return str;
  }

  function esc(val) {
    if (typeof root.escapeHtml === 'function') return root.escapeHtml(val);
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function toast(msg, type) {
    if (typeof root.showToast === 'function') root.showToast(msg, type || 'info');
  }

  function getActiveTripContext() {
    let tripKey = '';
    let nombre = '';
    let sync = '';
    let tripId = '';

    try {
      if (typeof syncCode !== 'undefined' && typeof syncCode === 'string' && syncCode) sync = syncCode;
    } catch (_) {}
    if (!sync && typeof root.syncCode === 'string' && root.syncCode) sync = root.syncCode;

    try {
      if (typeof currentTripId !== 'undefined' && currentTripId) tripId = String(currentTripId);
    } catch (_) {}
    if (!tripId && root.currentTripId) tripId = String(root.currentTripId);

    if (root.pluxTripApi && typeof root.pluxTripApi.getActiveTripInfo === 'function') {
      const info = root.pluxTripApi.getActiveTripInfo() || {};
      if (!sync && info.syncCode) sync = String(info.syncCode);
      if (!tripId && info.tripId) tripId = String(info.tripId);
      if (info.nombre) nombre = String(info.nombre);
    }

    if (!nombre) {
      const inp = document.getElementById('nombreViaje');
      if (inp && inp.value && inp.value.trim()) nombre = inp.value.trim();
    }

    tripKey = (sync || tripId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (!tripKey && nombre) {
      const slug = nombre
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 32);
      const user = getCurrentUser();
      const uidPrefix = user ? user.uid.slice(0, 8) : 'local';
      tripKey = `trip_${uidPrefix}_${slug || 'default'}`;
    }

    return {
      tripKey,
      syncCode: sync,
      tripId,
      nombre: nombre || t('tripFallbackName')
    };
  }

  function getFirebaseDb() {
    try {
      if (typeof db !== 'undefined' && db && typeof db.collection === 'function') return db;
    } catch (_) {}
    if (root.db && typeof root.db.collection === 'function') return root.db;
    if (typeof root.firebase !== 'undefined' && typeof root.firebase.firestore === 'function') {
      return root.firebase.firestore();
    }
    return null;
  }

  function getCurrentUser() {
    try {
      if (typeof root.firebase !== 'undefined' && typeof root.firebase.auth === 'function') {
        const u = root.firebase.auth().currentUser || null;
        if (!u || u.isAnonymous) return null;
        return u;
      }
    } catch (_) {}
    return null;
  }

  function withTimeout(promise, ms = 10000) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Tiempo de espera agotado al conectar con Firestore.')), ms);
      })
    ]).finally(() => clearTimeout(timer));
  }

  function getNickname() {
    try {
      if (typeof usuarioActual !== 'undefined' && usuarioActual) return String(usuarioActual);
      if (typeof root.usuarioActual === 'string' && root.usuarioActual) return root.usuarioActual;
      return localStorage.getItem('Plux_Nickname') || '';
    } catch (_) {
      return '';
    }
  }

  function generateRandomToken(len = 16) {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const bytes = new Uint8Array(len);
    crypto.getRandomValues(bytes);
    let out = '';
    for (let i = 0; i < len; i++) out += alphabet[bytes[i] % alphabet.length];
    return out;
  }

  function loadTokenCache() {
    try {
      return JSON.parse(localStorage.getItem(TOKEN_CACHE_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveTokenCache(tripKey, token) {
    try {
      const cache = loadTokenCache();
      cache[tripKey] = token;
      localStorage.setItem(TOKEN_CACHE_KEY, JSON.stringify(cache));
    } catch (_) {}
  }

  function formatEmailAddress(token) {
    return `${MAIL_LOCAL_PREFIX}${token}@${MAIL_DOMAIN}`;
  }

  // ---------------------------------------------------------------------------
  // Vouchers EXCLUSIVOS del viaje activo
  // ---------------------------------------------------------------------------
  function getTripScopedVouchers() {
    const ctx = getActiveTripContext();
    const seen = new Set();
    const result = [];

    const tripVouchers =
      root.pluxTripApi && typeof root.pluxTripApi.getTripVouchers === 'function'
        ? root.pluxTripApi.getTripVouchers() || []
        : [];

    tripVouchers.forEach((v) => {
      if (!v) return;
      const key = v._syncKey || v.id || `${v.codigo || ''}|${v.titulo || ''}`;
      if (!seen.has(key)) {
        seen.add(key);
        result.push(v);
      }
    });

    try {
      const wallet = JSON.parse(localStorage.getItem(WALLET_KEY) || '[]');
      if (Array.isArray(wallet)) {
        wallet.forEach((w) => {
          if (!w) return;
          const matchesTrip =
            (ctx.syncCode && (w.syncCode === ctx.syncCode || w.tripId === ctx.syncCode)) ||
            (ctx.tripId && (w.tripId === ctx.tripId || w.syncCode === ctx.tripId)) ||
            (ctx.nombre && w.tripName && w.tripName === ctx.nombre);
          if (!matchesTrip) return;
          const key = w._syncKey || w.id || `${w.codigo || ''}|${w.titulo || ''}`;
          if (!seen.has(key)) {
            seen.add(key);
            result.push(w);
          }
        });
      }
    } catch (_) {}

    return result;
  }

  // ---------------------------------------------------------------------------
  // Firestore: obtener o crear token del viaje
  // ---------------------------------------------------------------------------
  async function ensureTripEmailToken(forceNew = false) {
    const ctx = getActiveTripContext();
    const user = getCurrentUser();
    const firestore = getFirebaseDb();

    if (!ctx.tripKey || !user || !firestore) {
      currentTokenState = { tripKey: ctx.tripKey, token: '', loading: false, error: '' };
      updateAddressUI();
      return '';
    }

    if (!forceNew && currentTokenState.tripKey === ctx.tripKey && currentTokenState.token) {
      return currentTokenState.token;
    }

    currentTokenState = { tripKey: ctx.tripKey, token: '', loading: true, error: '' };
    updateAddressUI();

    try {
      const cache = loadTokenCache();
      const cachedTok = cache[ctx.tripKey];

      if (!forceNew && cachedTok) {
        try {
          const snap = await withTimeout(firestore.collection('plux_email_tokens').doc(cachedTok).get(), 8000);
          if (snap.exists && snap.data()?.activo !== false && snap.data()?.syncCode === ctx.tripKey) {
            currentTokenState = { tripKey: ctx.tripKey, token: cachedTok, loading: false, error: '' };
            updateAddressUI();
            return cachedTok;
          }
        } catch (_) {}
      }

      if (!forceNew) {
        try {
          const q = await withTimeout(
            firestore
              .collection('plux_email_tokens')
              .where('ownerUid', '==', user.uid)
              .limit(30)
              .get(),
            8000
          );
          const matchDoc = q.docs.find((d) => {
            const data = d.data();
            return data && data.syncCode === ctx.tripKey && data.activo !== false;
          });
          if (matchDoc) {
            const existingTok = matchDoc.id;
            saveTokenCache(ctx.tripKey, existingTok);
            currentTokenState = { tripKey: ctx.tripKey, token: existingTok, loading: false, error: '' };
            updateAddressUI();
            return existingTok;
          }
        } catch (_) {}
      } else if (cachedTok) {
        try {
          await withTimeout(firestore.collection('plux_email_tokens').doc(cachedTok).update({ activo: false }), 8000);
        } catch (_) {}
      }

      const newToken = generateRandomToken(16);
      const nick = getNickname();
      const payload = {
        syncCode: ctx.tripKey,
        ownerUid: user.uid,
        activo: true,
        createdAt: new Date().toISOString()
      };
      if (nick && nick.length <= 64) payload.nickname = nick;

      await withTimeout(firestore.collection('plux_email_tokens').doc(newToken).set(payload), 10000);
      saveTokenCache(ctx.tripKey, newToken);
      currentTokenState = { tripKey: ctx.tripKey, token: newToken, loading: false, error: '' };
      updateAddressUI();
      return newToken;
    } catch (err) {
      console.error('[PluxMailIngest] Error en token:', err);
      currentTokenState = {
        tripKey: ctx.tripKey,
        token: '',
        loading: false,
        error: err?.message || t('errGeneric')
      };
      updateAddressUI();
      return '';
    }
  }

  // ---------------------------------------------------------------------------
  // Firestore: suscripción en vivo a `reservas_pendientes` del viaje
  // ---------------------------------------------------------------------------
  function subscribePendingInbox(forceRefresh = false) {
    const ctx = getActiveTripContext();
    const user = getCurrentUser();
    const firestore = getFirebaseDb();

    if (!ctx.tripKey || !user || !firestore) {
      if (activeUnsubscribe) {
        activeUnsubscribe();
        activeUnsubscribe = null;
      }
      activeTripKeyListening = '';
      cachedPendingDocs = [];
      updateBadgesAndInbox();
      return;
    }

    if (!forceRefresh && activeUnsubscribe && activeTripKeyListening === ctx.tripKey) {
      updateBadgesAndInbox();
      return;
    }

    if (activeUnsubscribe) {
      activeUnsubscribe();
      activeUnsubscribe = null;
    }
    activeTripKeyListening = ctx.tripKey;

    const colRef = firestore
      .collection('plux_viajes_compartidos')
      .doc(ctx.tripKey)
      .collection('reservas_pendientes');

    const handleSnap = (snap) => {
      const list = [];
      snap.forEach((doc) => {
        const d = doc.data() || {};
        if (!d.estado || d.estado === 'pendiente') {
          list.push({ id: doc.id, ...d });
        }
      });
      list.sort((a, b) => String(b.recibidoAt || '').localeCompare(String(a.recibidoAt || '')));
      cachedPendingDocs = list;
      updateBadgesAndInbox();
    };

    try {
      // Filtrar por ownerUid funciona tanto para viajes privados (sin doc padre en plux_viajes_compartidos)
      // como para viajes compartidos propios.
      activeUnsubscribe = colRef.where('ownerUid', '==', user.uid).onSnapshot(handleSnap, (err) => {
        console.warn('[PluxMailIngest] Snapshot por ownerUid falló, intentando lectura de participantes:', err?.message);
        try {
          activeUnsubscribe = colRef.onSnapshot(handleSnap, (err2) => {
            console.warn('[PluxMailIngest] Snapshot pendientes:', err2?.message || err2);
          });
        } catch (_) {}
      });
    } catch (err) {
      console.warn('[PluxMailIngest] Error suscribiendo pendientes:', err);
    }
  }

  function updateBadgesAndInbox() {
    const count = cachedPendingDocs.length;
    ['mailPendingTabBadge', 'tripVaultMailBadge'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = count > 0 ? String(count) : '';
        el.style.display = count > 0 ? 'inline-flex' : 'none';
      }
    });

    const inboxEl = document.getElementById('plux-mail-inbox-list');
    if (inboxEl) inboxEl.innerHTML = renderInboxListHTML();
  }

  function updateAddressUI() {
    const box = document.getElementById('plux-mail-address-box');
    if (box) box.innerHTML = renderAddressBoxHTML();
  }

  // ---------------------------------------------------------------------------
  // Acciones de confirmación / descarte / copia / parseo manual
  // ---------------------------------------------------------------------------
  function mapTipoPlux(tipoRaw) {
    const s = String(tipoRaw || '').toLowerCase();
    if (s.includes('vuelo') || s.includes('flight')) return 'vuelo';
    if (s.includes('alojamiento') || s.includes('hotel')) return 'hotel';
    if (s.includes('tren') || s.includes('bus') || s.includes('train')) return 'tren';
    if (s.includes('auto') || s.includes('car')) return 'auto';
    if (s.includes('crucero') || s.includes('cruise')) return 'crucero';
    return 'actividad';
  }

  function iconForTipo(tipoRaw) {
    const mapped = mapTipoPlux(tipoRaw);
    if (mapped === 'vuelo') return 'fa-plane';
    if (mapped === 'hotel') return 'fa-hotel';
    if (mapped === 'tren') return 'fa-train';
    if (mapped === 'auto') return 'fa-car-side';
    if (mapped === 'crucero') return 'fa-ship';
    return 'fa-ticket';
  }

  async function confirmPendingDoc(docId) {
    const docObj = cachedPendingDocs.find((d) => d.id === docId);
    if (!docObj) return;
    const reservas = Array.isArray(docObj.reservas) ? docObj.reservas : [];
    if (reservas.length === 0) {
      await discardPendingDoc(docId);
      return;
    }

    if (root.PluxMailImportBridge && typeof root.PluxMailImportBridge.importarReservas === 'function') {
      root.PluxMailImportBridge.importarReservas(reservas, {
        subject: docObj.asunto || '',
        from: docObj.remitente || ''
      });
    } else {
      toast(t('errGeneric'), 'error');
      return;
    }

    const ctx = getActiveTripContext();
    const firestore = getFirebaseDb();
    if (ctx.tripKey && firestore) {
      try {
        await firestore
          .collection('plux_viajes_compartidos')
          .doc(ctx.tripKey)
          .collection('reservas_pendientes')
          .doc(docId)
          .update({
            estado: 'confirmada',
            procesadaAt: new Date().toISOString()
          });
      } catch (err) {
        console.warn('[PluxMailIngest] Error marcando confirmada:', err);
      }
    }

    toast(t('importedToast', { count: reservas.length }), 'success');
    refreshTripVaultModalContent();
  }

  async function discardPendingDoc(docId) {
    const ctx = getActiveTripContext();
    const firestore = getFirebaseDb();
    if (!ctx.tripKey || !firestore) return;
    try {
      await firestore
        .collection('plux_viajes_compartidos')
        .doc(ctx.tripKey)
        .collection('reservas_pendientes')
        .doc(docId)
        .update({
          estado: 'descartada',
          procesadaAt: new Date().toISOString()
        });
      toast(t('discardedToast'), 'info');
    } catch (err) {
      console.error('[PluxMailIngest] Error descartando:', err);
      toast(t('errGeneric'), 'error');
    }
  }

  async function copyTripEmail() {
    if (!currentTokenState.token) return;
    const addr = formatEmailAddress(currentTokenState.token);
    try {
      await navigator.clipboard.writeText(addr);
      toast(t('copiedToast'), 'success');
    } catch (_) {
      const inp = document.getElementById('plux-mail-addr-input');
      if (inp) {
        inp.select();
        document.execCommand('copy');
        toast(t('copiedToast'), 'success');
      }
    }
  }

  async function regenerateTripEmail() {
    if (!window.confirm(t('regenConfirm'))) return;
    const tok = await ensureTripEmailToken(true);
    if (tok) toast(t('regenToast'), 'success');
  }

  async function analyzeManualEmail() {
    const ta = document.getElementById('plux-mail-manual-text');
    const btn = document.getElementById('plux-mail-manual-btn');
    const out = document.getElementById('plux-mail-manual-result');
    const text = (ta?.value || '').trim();
    if (text.length < 20) {
      toast(t('errShortText'), 'warning');
      return;
    }

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${esc(t('manualAnalyzing'))}`;
    }

    try {
      const res = await fetch(`${MAIL_WORKER_URL}/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(await (async () => { try { const u = firebase?.auth?.()?.currentUser; const tk = u ? await u.getIdToken() : ''; return tk ? { Authorization: 'Bearer ' + tk } : {}; } catch { return {}; } })()) },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);

      manualParsedItems = Array.isArray(data?.reservas) ? data.reservas : [];
      if (out) {
        if (!data?.esReserva || manualParsedItems.length === 0) {
          out.innerHTML = `<div style="padding:10px 12px; border-radius:10px; background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.35); color:#fde68a; font-size:0.82rem;">${esc(t('manualNoBooking'))}</div>`;
        } else {
          out.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
              ${manualParsedItems.map(renderReservaChipHTML).join('')}
              <button type="button" class="btn-card-primary" style="width:auto; flex:0 0 auto; white-space:nowrap; align-self:flex-start; padding:9px 16px;" onclick="window.PluxMailIngest.importManualParsed()">
                <i class="fa-solid fa-check"></i> ${esc(t('manualImportBtn', { count: manualParsedItems.length }))}
              </button>
            </div>
          `;
        }
      }
    } catch (err) {
      console.error('[PluxMailIngest] Manual parse error:', err);
      toast(err?.message || t('errGeneric'), 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> ${esc(t('manualAnalyzeBtn'))}`;
      }
    }
  }

  function importManualParsed() {
    if (!manualParsedItems.length) return;
    if (root.PluxMailImportBridge && typeof root.PluxMailImportBridge.importarReservas === 'function') {
      root.PluxMailImportBridge.importarReservas(manualParsedItems, { subject: 'Mail pegado manualmente' });
      toast(t('importedToast', { count: manualParsedItems.length }), 'success');
      manualParsedItems = [];
      const out = document.getElementById('plux-mail-manual-result');
      const ta = document.getElementById('plux-mail-manual-text');
      if (out) out.innerHTML = '';
      if (ta) ta.value = '';
      switchTripVaultTab('vouchers');
    }
  }

  // ---------------------------------------------------------------------------
  // Render helpers compartidos
  // ---------------------------------------------------------------------------
  function renderReservaChipHTML(r) {
    const icon = iconForTipo(r.tipo);
    const route = [r.origen, r.destino || r.ciudad].filter(Boolean).join(' → ');
    const when = [r.fechaInicio || r.fechaISO || r.fecha, r.horaInicio || r.hora].filter(Boolean).join(' ');
    const code = r.codigoReserva || r.codigo || '';
    const amount = Number(r.precio || r.costo || 0);
    const price = amount > 0 ? `${r.moneda || 'USD'} ${amount}` : '';

    return `
      <div style="padding:11px 13px; border-radius:12px; background:rgba(15,23,42,0.75); border:1px solid rgba(148,163,184,0.22); display:flex; flex-direction:column; gap:5px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="color:#fff; font-size:0.9rem; display:inline-flex; align-items:center; gap:7px;">
            <i class="fa-solid ${icon}" style="color:#38bdf8;"></i>
            ${esc(r.titulo || r.proveedor || r.tipo || 'Reserva')}
          </strong>
          ${code ? `<span style="font-family:monospace; font-size:0.75rem; background:rgba(16,185,129,0.16); color:#6ee7b7; border:1px solid rgba(16,185,129,0.35); padding:2px 8px; border-radius:6px;">${esc(t('codeLabel'))} ${esc(code)}</span>` : ''}
        </div>
        <div style="display:flex; gap:12px; flex-wrap:wrap; font-size:0.79rem; color:#cbd5e1;">
          ${route ? `<span><i class="fa-solid fa-route" style="color:#94a3b8;"></i> ${esc(route)}</span>` : ''}
          ${when ? `<span><i class="fa-regular fa-calendar" style="color:#94a3b8;"></i> ${esc(when)}</span>` : ''}
          ${price ? `<span><i class="fa-solid fa-tag" style="color:#34d399;"></i> ${esc(price)}</span>` : ''}
        </div>
        ${r.notas ? `<div style="font-size:0.76rem; color:#94a3b8;">${esc(r.notas)}</div>` : ''}
      </div>
    `;
  }

  function renderAddressBoxHTML() {
    const user = getCurrentUser();
    const ctx = getActiveTripContext();
    if (!user || !ctx.tripKey) {
      return `
        <div style="padding:14px; border-radius:12px; background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.32);">
          <div style="font-weight:700; color:#fde68a; font-size:0.88rem; margin-bottom:4px;">
            <i class="fa-solid fa-user-lock"></i> ${esc(t('needAuthTitle'))}
          </div>
          <div style="font-size:0.8rem; color:#cbd5e1;">${esc(t('needAuthDesc'))}</div>
        </div>
      `;
    }

    if (currentTokenState.loading) {
      return `<div style="padding:12px; color:#94a3b8; font-size:0.84rem;"><i class="fa-solid fa-spinner fa-spin"></i> ${esc(t('generatingAddr'))}</div>`;
    }

    if (currentTokenState.error) {
      return `<div style="padding:12px; border-radius:10px; background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.35); color:#fca5a5; font-size:0.82rem;">${esc(currentTokenState.error)}</div>`;
    }

    const addr = currentTokenState.token ? formatEmailAddress(currentTokenState.token) : '';
    return `
      <div style="display:flex; flex-direction:column; gap:6px;">
        <span style="font-size:0.74rem; color:#94a3b8; font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">${esc(t('addressLabel'))}</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <input id="plux-mail-addr-input" type="text" readonly value="${esc(addr)}"
                 onclick="this.select()"
                 style="flex:1; min-width:230px; padding:10px 12px; border-radius:10px; border:1px solid rgba(56,189,248,0.4); background:rgba(2,6,23,0.75); color:#38bdf8; font-family:monospace; font-size:0.86rem; font-weight:700; outline:none;">
          <button type="button" class="btn-card-primary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:10px 16px;" onclick="window.PluxMailIngest.copyTripEmail()">
            <i class="fa-regular fa-copy"></i> ${esc(t('copyBtn'))}
          </button>
          <button type="button" class="btn-card-secondary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:10px 13px;" onclick="window.PluxMailIngest.regenerateTripEmail()" title="${esc(t('regenBtn'))}">
            <i class="fa-solid fa-arrows-rotate"></i> ${esc(t('regenBtn'))}
          </button>
        </div>
      </div>
    `;
  }

  function renderInboxListHTML() {
    if (!cachedPendingDocs.length) {
      return `
        <div style="padding:18px; text-align:center; border-radius:12px; background:rgba(15,23,42,0.45); border:1px dashed rgba(148,163,184,0.28); color:#94a3b8; font-size:0.83rem;">
          <i class="fa-regular fa-envelope-open" style="font-size:1.4rem; margin-bottom:6px; display:block; color:#38bdf8;"></i>
          ${esc(t('inboxEmpty'))}
        </div>
      `;
    }

    return cachedPendingDocs
      .map((doc) => {
        const reservas = Array.isArray(doc.reservas) ? doc.reservas : [];
        return `
          <div style="padding:14px; border-radius:12px; background:rgba(30,41,59,0.55); border:1px solid rgba(56,189,248,0.28); display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
              <div>
                <div style="font-weight:800; color:#fff; font-size:0.9rem;">${esc(doc.asunto || '(Sin asunto)')}</div>
                <div style="font-size:0.75rem; color:#94a3b8;">${esc(t('fromLabel'))} ${esc(doc.remitente || '')}</div>
              </div>
              ${!doc.esReserva || reservas.length === 0 ? `<span style="font-size:0.72rem; background:rgba(245,158,11,0.16); color:#fde68a; padding:3px 8px; border-radius:999px;">${esc(t('notBookingBadge'))}</span>` : ''}
            </div>

            ${reservas.length > 0 ? `<div style="display:flex; flex-direction:column; gap:8px;">${reservas.map(renderReservaChipHTML).join('')}</div>` : ''}

            <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end;">
              <button type="button" class="btn-card-secondary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:8px 14px; font-size:0.8rem;" onclick="window.PluxMailIngest.discardPendingDoc('${esc(doc.id)}')">
                <i class="fa-solid fa-xmark"></i> ${esc(t('discardBtn'))}
              </button>
              ${reservas.length > 0 ? `
                <button type="button" class="btn-card-primary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:8px 16px; font-size:0.8rem;" onclick="window.PluxMailIngest.confirmPendingDoc('${esc(doc.id)}')">
                  <i class="fa-solid fa-check"></i> ${esc(t('confirmImportBtn'))}
                </button>
              ` : ''}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderTripVouchersTabHTML() {
    const all = getTripScopedVouchers();
    const filtered = activeVoucherFilter === 'todas'
      ? all
      : all.filter((v) => mapTipoPlux(v.tipo) === activeVoucherFilter);

    const chips = [
      ['todas', t('filterAll'), all.length],
      ['vuelo', t('filterFlight'), all.filter((v) => mapTipoPlux(v.tipo) === 'vuelo').length],
      ['hotel', t('filterHotel'), all.filter((v) => mapTipoPlux(v.tipo) === 'hotel').length],
      ['tren', t('filterTrain'), all.filter((v) => mapTipoPlux(v.tipo) === 'tren').length],
      ['actividad', t('filterActivity'), all.filter((v) => mapTipoPlux(v.tipo) === 'actividad').length],
      ['auto', t('filterCar'), all.filter((v) => mapTipoPlux(v.tipo) === 'auto').length]
    ];

    return `
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">
        ${chips.map(([key, label, count]) => `
          <button type="button" onclick="window.PluxMailIngest.setVoucherFilter('${key}')"
                  style="padding:6px 12px; border-radius:999px; font-size:0.78rem; font-weight:700; cursor:pointer; border:1px solid ${activeVoucherFilter === key ? '#38bdf8' : 'rgba(148,163,184,0.25)'}; background:${activeVoucherFilter === key ? 'rgba(56,189,248,0.18)' : 'rgba(15,23,42,0.55)'}; color:${activeVoucherFilter === key ? '#38bdf8' : '#cbd5e1'};">
            ${esc(label)} (${count})
          </button>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div style="padding:28px 18px; text-align:center; border-radius:14px; background:rgba(15,23,42,0.45); border:1px dashed rgba(148,163,184,0.28); color:#94a3b8;">
          <i class="fa-solid fa-vault" style="font-size:1.8rem; color:#38bdf8; margin-bottom:10px; display:block;"></i>
          <div style="font-size:0.88rem; margin-bottom:14px;">${esc(t('vouchersEmpty'))}</div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn-card-primary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:9px 16px;" onclick="window.PluxMailIngest.switchTripVaultTab('mail')">
              <i class="fa-solid fa-envelope-open-text"></i> ${esc(t('vouchersGoMail'))}
            </button>
            <button type="button" class="btn-card-secondary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:9px 16px;" onclick="window.PluxMailIngest.switchTripVaultTab('import')">
              <i class="fa-solid fa-paste"></i> ${esc(t('vouchersGoPaste'))}
            </button>
          </div>
        </div>
      ` : `
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${filtered.map(renderReservaChipHTML).join('')}
        </div>
      `}
    `;
  }

  function renderMailTabHTML() {
    return `
      <div style="display:flex; flex-direction:column; gap:14px;">
        <div style="padding:14px; border-radius:14px; background:rgba(30,41,59,0.5); border:1px solid rgba(56,189,248,0.22); display:flex; flex-direction:column; gap:12px;">
          <div>
            <h4 style="margin:0 0 4px 0; color:#fff; font-size:0.98rem; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-envelope-open-text" style="color:#38bdf8;"></i>
              ${esc(t('heroTitle'))}
            </h4>
            <p style="margin:0; font-size:0.81rem; color:#94a3b8;">${esc(t('heroDesc'))}</p>
          </div>
          <div id="plux-mail-address-box">${renderAddressBoxHTML()}</div>
        </div>

        <div style="padding:14px; border-radius:14px; background:rgba(30,41,59,0.42); border:1px solid rgba(148,163,184,0.18); display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <h4 style="margin:0; color:#fff; font-size:0.94rem; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-inbox" style="color:var(--verde);"></i>
              ${esc(t('inboxTitle'))}
            </h4>
            <button type="button" class="btn-card-secondary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:6px 12px; font-size:0.78rem;" onclick="window.PluxMailIngest.subscribePendingInbox(true)">
              <i class="fa-solid fa-rotate"></i> ${esc(t('refreshBtn'))}
            </button>
          </div>
          <div id="plux-mail-inbox-list" style="display:flex; flex-direction:column; gap:10px;">${renderInboxListHTML()}</div>
        </div>
      </div>
    `;
  }

  function renderImportTabHTML() {
    return `
      <div style="display:flex; flex-direction:column; gap:12px;">
        <div style="padding:14px; border-radius:14px; background:rgba(30,41,59,0.5); border:1px solid rgba(168,85,247,0.28); display:flex; flex-direction:column; gap:10px;">
          <div>
            <h4 style="margin:0 0 4px 0; color:#fff; font-size:0.98rem; display:flex; align-items:center; gap:8px;">
              <i class="fa-solid fa-wand-magic-sparkles" style="color:#a855f7;"></i>
              ${esc(t('manualTitle'))}
            </h4>
            <p style="margin:0; font-size:0.81rem; color:#94a3b8;">${esc(t('manualDesc'))}</p>
          </div>
          <textarea id="plux-mail-manual-text" class="reserva-raw-textarea" style="min-height:130px;" placeholder="${esc(t('manualPlaceholder'))}"></textarea>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <button type="button" id="plux-mail-manual-btn" class="btn-card-primary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:10px 18px;" onclick="window.PluxMailIngest.analyzeManualEmail()">
              <i class="fa-solid fa-wand-magic-sparkles"></i> ${esc(t('manualAnalyzeBtn'))}
            </button>
            <button type="button" class="btn-card-secondary" style="width:auto; flex:0 0 auto; white-space:nowrap; padding:8px 13px; font-size:0.78rem;" onclick="window.PluxMailIngest.openLegacyAdvancedImporter()">
              <i class="fa-solid fa-file-pdf"></i> ${esc(t('openAdvancedImport'))}
            </button>
          </div>
          <div id="plux-mail-manual-result"></div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Modal dedicado POR VIAJE (`openTripVaultModal`)
  // ---------------------------------------------------------------------------
  function refreshTripVaultModalContent() {
    const body = document.getElementById('plux-trip-vault-body');
    if (!body) return;

    const vouchersCount = getTripScopedVouchers().length;
    const countEl = document.getElementById('tripVaultVouchersCount');
    if (countEl) countEl.textContent = String(vouchersCount);

    ['vouchers', 'mail', 'import'].forEach((tab) => {
      const btn = document.getElementById(`tripVaultTabBtn-${tab}`);
      if (!btn) return;
      const isAct = activeModalTab === tab;
      btn.style.background = isAct ? 'rgba(56,189,248,0.2)' : 'rgba(15,23,42,0.5)';
      btn.style.borderColor = isAct ? '#38bdf8' : 'rgba(148,163,184,0.22)';
      btn.style.color = isAct ? '#ffffff' : '#94a3b8';
    });

    if (activeModalTab === 'vouchers') {
      body.innerHTML = renderTripVouchersTabHTML();
    } else if (activeModalTab === 'mail') {
      body.innerHTML = renderMailTabHTML();
      void ensureTripEmailToken(false);
      subscribePendingInbox(false);
    } else {
      body.innerHTML = renderImportTabHTML();
    }
  }

  function switchTripVaultTab(tab) {
    activeModalTab = tab || 'vouchers';
    refreshTripVaultModalContent();
  }

  function setVoucherFilter(filter) {
    activeVoucherFilter = filter || 'todas';
    refreshTripVaultModalContent();
  }

  function closeTripVaultModal() {
    const el = document.getElementById(MODAL_ID);
    if (el) el.remove();
  }

  function openTripVaultModal(initialTab) {
    const ctx = getActiveTripContext();
    activeModalTab = initialTab || (cachedPendingDocs.length > 0 ? 'mail' : 'vouchers');
    closeTripVaultModal();

    const vouchersCount = getTripScopedVouchers().length;
    const pendingCount = cachedPendingDocs.length;

    const overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.style.cssText =
      'position:fixed; inset:0; z-index:99990; background:rgba(2,6,23,0.78); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; padding:16px;';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeTripVaultModal();
    });

    overlay.innerHTML = `
      <div style="width:100%; max-width:740px; max-height:88vh; overflow:hidden; display:flex; flex-direction:column; border-radius:20px; background:#0f172a; border:1px solid rgba(56,189,248,0.28); box-shadow:0 24px 60px rgba(0,0,0,0.6);">
        <div style="padding:18px 20px; border-bottom:1px solid rgba(148,163,184,0.16); display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
          <div>
            <h3 style="margin:0; color:#fff; font-size:1.15rem; font-weight:800; display:flex; align-items:center; gap:9px;">
              <i class="fa-solid fa-vault" style="color:#38bdf8;"></i>
              ${esc(t('vaultModalTitle', { trip: ctx.nombre }))}
            </h3>
            <p style="margin:3px 0 0 0; font-size:0.8rem; color:#94a3b8;">${esc(t('vaultModalSubtitle'))}</p>
          </div>
          <button type="button" onclick="window.PluxMailIngest.closeTripVaultModal()" aria-label="Cerrar"
                  style="width:34px; height:34px; border-radius:10px; border:1px solid rgba(148,163,184,0.25); background:rgba(255,255,255,0.06); color:#e2e8f0; font-size:1rem; cursor:pointer;">✕</button>
        </div>

        <div style="padding:12px 20px 0 20px; display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="tripVaultTabBtn-vouchers" onclick="window.PluxMailIngest.switchTripVaultTab('vouchers')"
                  style="padding:8px 14px; border-radius:12px; border:1px solid; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-ticket"></i> ${esc(t('tabVouchers'))} (<span id="tripVaultVouchersCount">${vouchersCount}</span>)
          </button>
          <button type="button" id="tripVaultTabBtn-mail" onclick="window.PluxMailIngest.switchTripVaultTab('mail')"
                  style="padding:8px 14px; border-radius:12px; border:1px solid; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-envelope-open-text"></i> ${esc(t('tabMail'))}
            <span id="tripVaultMailBadge" style="display:${pendingCount > 0 ? 'inline-flex' : 'none'}; align-items:center; justify-content:center; min-width:18px; height:18px; padding:0 5px; border-radius:999px; background:#10b981; color:#022c22; font-size:0.7rem; font-weight:800;">${pendingCount > 0 ? pendingCount : ''}</span>
          </button>
          <button type="button" id="tripVaultTabBtn-import" onclick="window.PluxMailIngest.switchTripVaultTab('import')"
                  style="padding:8px 14px; border-radius:12px; border:1px solid; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            <i class="fa-solid fa-wand-magic-sparkles"></i> ${esc(t('tabImport'))}
          </button>
        </div>

        <div id="plux-trip-vault-body" style="padding:16px 20px 20px 20px; overflow-y:auto; flex:1;"></div>
      </div>
    `;

    document.body.appendChild(overlay);
    refreshTripVaultModalContent();
    subscribePendingInbox(false);
  }

  function openLegacyAdvancedImporter() {
    closeTripVaultModal();
    if (typeof root.abrirDescubrir === 'function') {
      root.abrirDescubrir('reservas');
    }
  }

  // Compatibilidad con render inline dentro del importador clásico
  function renderPanel(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = renderMailTabHTML();
    void ensureTripEmailToken(false);
    subscribePendingInbox(false);
  }

  root.PluxMailIngest = {
    getTabLabel: () => t('tabLabel'),
    getPendingCount: () => cachedPendingDocs.length,
    openTripVaultModal,
    closeTripVaultModal,
    switchTripVaultTab,
    setVoucherFilter,
    openLegacyAdvancedImporter,
    renderPanel,
    ensureTripEmailToken,
    subscribePendingInbox,
    copyTripEmail,
    regenerateTripEmail,
    confirmPendingDoc,
    discardPendingDoc,
    analyzeManualEmail,
    importManualParsed
  };
})(typeof window !== 'undefined' ? window : globalThis);
