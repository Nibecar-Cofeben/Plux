function _wrapEsc(v){return v==null?'':String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');}
/* ==========================================================================
   Plux Wrapped 2026 — Production Stories Engine
   Connects real Plux trip data (via PluxWrappedStats) with 5-language i18n,
   destination-matched CC BY 4.0 audio, beat-reactive motion, directional
   clip-path choreography, and 1080x1920 PNG poster export.
   ========================================================================== */
(function () {
  "use strict";

  const SLIDE_DURATIONS_MS = [0, 6600, 7400, 6600, 7000, 6800, 6400, 6600, 7600, 0];

  const SLIDE_AMBIENT = [
    "#0f172a", "#34d399", "#1d4ed8", "#64748b", "#0b1628",
    "#0ea5e9", "#ec4899", "#0f172a", "#64748b", "#090d16"
  ];
  const LIGHT_HUD_SLIDES = new Set([1, 3, 5, 6, 8]);

  const POSTER_THEMES = [
    { id: "noche", name: "Noche Plux", bg: "#090d16", ink: "#f1f5f9", accent: "#34d399", muted: "rgba(241,245,249,0.66)", rule: "rgba(241,245,249,0.2)", swatch: "#090d16" },
    { id: "esmeralda", name: "Esmeralda", bg: "#34d399", ink: "#090d16", accent: "#06281d", muted: "rgba(9,13,22,0.72)", rule: "rgba(9,13,22,0.24)", swatch: "#34d399" },
    { id: "azul", name: "Azul Plux", bg: "#1d4ed8", ink: "#f8fafc", accent: "#34d399", muted: "rgba(248,250,252,0.74)", rule: "rgba(248,250,252,0.22)", swatch: "#1d4ed8" },
    { id: "rosa", name: "Rosa Plux", bg: "#ec4899", ink: "#090d16", accent: "#f8fafc", muted: "rgba(9,13,22,0.72)", rule: "rgba(9,13,22,0.24)", swatch: "#ec4899" }
  ];

  // Full 5-language dictionary (es, en, fr, de, it)
  const I18N = {
    es: {
      months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
      mShort: ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      backApp: "Volver a Plux",
      railDesc: "Tu resumen del año generado 100% en tu navegador a partir de tus viajes en Plux.",
      yourData: "Tus datos",
      realLabel: "Mis viajes reales",
      examples: "Ejemplos",
      soundtrack: "Banda sonora (CC BY 4.0)",
      listen: "Escuchar",
      mute: "Silenciar",
      prev: "Anterior",
      next: "Siguiente",
      profile: "Perfil",
      inMotion: "en movimiento.",
      startBtn: "Ver mi año",
      daysOut: "días fuera de casa.",
      daysLine: "Tiempo real con tus planes en agenda y la valija armada.",
      matrixTitle: "Cada punto es un día de tu año",
      ofYear: "del año",
      tripsSaved: "viajes registrados",
      eventsPlanned: "planes en agenda",
      mapLine1: "Tu mapa no",
      mapLine2: "se quedó",
      mapEm: "quieto.",
      citiesWord: "ciudades",
      noKmYet: "Sumá destinos con nombre de ciudad para calcular kilómetros.",
      kmFact: "Distancia estimada entre tus destinos registrados.",
      peakHeading: "Tu mes más intenso",
      peakComment: "El mes donde se concentraron más días de viaje en tu agenda.",
      peakDaysLbl: "días en viajes",
      ofItinerary: "de tu itinerario",
      catLine: "Tu categoría más repetida entre todas las actividades.",
      walletLine1: "Así cerró tu",
      walletLine2: "caja de viaje.",
      avgDay: "promedio por día",
      noSpend: "Sin gastos cargados",
      mainCurrency: "Monedas usadas",
      tripsCount: "Viajes analizados",
      statusWord: "Resumen local",
      soloLabel: "Solo vos",
      onePerson: "1 persona",
      peopleWord: "personas",
      tribeLine: "Con quién compartiste ruta este año.",
      groupMvp: "Viaje en grupo",
      groupMvpSub: "Compañeros sin nombre cargado",
      soloLine: "Un solo nombre en cada reserva.",
      soloMvp: "Modo Solo",
      soloMvpSub: "A tu propio ritmo",
      emptyTitle: "Todavía no hay viajes",
      emptyDesc: "Guardá al menos un viaje en Plux para generar tu resumen del año.",
      emptyCta: "Ir a Plux",
      mvpSub: "viajes compartidos",
      nextLine1: "Lo que te toca",
      nextLine2: "en",
      nextEm: "2027.",
      nextCta: "Ver guía en Plux",
      nextReasons: {
        food: "Por tu foco en gastronomía, este destino te calza perfecto para el año que viene.",
        culture: "Con tu ritmo cultural, acá tenés agenda llena desde el primer día.",
        nature: "Ideal para equilibrar ciudad, caminatas y buenas panorámicas.",
        experience: "Un pendiente clásico que todavía no aparece en tu mapa de 2026."
      },
      avgDaysLbl: "días por viaje",
      vouchersSaved: "vouchers guardados",
      notesSaved: "notas en viajes",
      activitiesWord: "actividades totales",
      posterTitle: "Tu poster",
      videoBtn: "Descargar video con música (MP4)",
      videoRecording: "Grabando",
      videoDone: "Video descargado",
      allPngBtn: "Todas (10 PNG)",
      downloadBtn: "PNG Poster",
      shareBtn: "Compartir",
      replayBtn: "Volver a ver",
      sheetTitle: "Elegir datos",
      posterDaysLabel: "días fuera de casa",
      posterDist: "DISTANCIA",
      posterCities: "DESTINOS",
      posterPeak: "MES PICO",
      posterTopCat: "CATEGORÍA #1",
      toastSaved: "Poster 1080×1920 guardado",
      toastMuted: "Música en pausa",
      toastPlaying: "Sonando",
      demoBadge: "Ejemplo",
      realBadge: "Datos reales",
      categories: { food: "Gastronomía", culture: "Cultura", nature: "Naturaleza", shopping: "Compras", transit: "Transporte", stay: "Alojamiento", experience: "Experiencias" },
      archetypes: {
        architect: { title: "Arquitecto de Horizontes", desc: "Itinerarios precisos, destinos bien conectados y un criterio claro en cada jornada." },
        foodie: { title: "Curador del Buen Vivir", desc: "Tu parámetro de viaje son las sobremesas, las buenas paradas y disfrutar sin corridas." },
        solo: { title: "Nómada de Ruta", desc: "Equipaje corto, presupuesto medido y total libertad para moverte a tu propio ritmo." },
        explorer: { title: "Explorador de Terreno", desc: "Más senderos, miradores y aire libre que filas en centros comerciales." },
        sprinter: { title: "Coleccionista de Escapadas", desc: "Preferís salir seguido antes que esperar todo el año para un único viaje." }
      },
      traits: ["Ritmo", "Alcance", "Foco"]
    },
    en: {
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      mShort: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      backApp: "Back to Plux",
      railDesc: "Your year in review computed 100% locally in your browser from your Plux trips.",
      yourData: "Your data",
      realLabel: "My real trips",
      examples: "Examples",
      soundtrack: "Soundtrack (CC BY 4.0)",
      listen: "Listen",
      mute: "Mute",
      prev: "Previous",
      next: "Next",
      profile: "Profile",
      inMotion: "in motion.",
      startBtn: "See my year",
      daysOut: "days away from home.",
      daysLine: "Real time spent with bags packed and plans lined up.",
      matrixTitle: "Every dot is a day of your year",
      ofYear: "of the year",
      tripsSaved: "trips saved",
      eventsPlanned: "planned activities",
      mapLine1: "Your map never",
      mapLine2: "sat",
      mapEm: "still.",
      citiesWord: "cities",
      noKmYet: "Add city names to calculate estimated kilometers.",
      kmFact: "Estimated distance across your planned destinations.",
      peakHeading: "Your busiest month",
      peakComment: "The month with the most travel days on your calendar.",
      peakDaysLbl: "trip days",
      ofItinerary: "of your itinerary",
      catLine: "Your most frequent category across all planned activities.",
      walletLine1: "How your",
      walletLine2: "travel budget closed.",
      avgDay: "average per day",
      noSpend: "No expenses added",
      mainCurrency: "Currencies used",
      tripsCount: "Trips analyzed",
      statusWord: "Local summary",
      soloLabel: "Just you",
      onePerson: "1 person",
      peopleWord: "people",
      tribeLine: "Who you shared the road with this year.",
      groupMvp: "Group trip",
      groupMvpSub: "Companions without names listed",
      soloLine: "One name on every booking.",
      soloMvp: "Solo Mode",
      soloMvpSub: "At your own pace",
      emptyTitle: "No trips yet",
      emptyDesc: "Save at least one trip in Plux to generate your year in review.",
      emptyCta: "Go to Plux",
      mvpSub: "shared trips",
      nextLine1: "Where you're",
      nextLine2: "headed in",
      nextEm: "2027.",
      nextCta: "Open guide in Plux",
      nextReasons: {
        food: "With food topping your 2026 itinerary, this city belongs next on your list.",
        culture: "Matched to your cultural pace with plenty to see from day one.",
        nature: "A balanced mix of city energy, walks, and open views.",
        experience: "A classic pick still missing from your 2026 map."
      },
      avgDaysLbl: "days per trip",
      vouchersSaved: "saved vouchers",
      notesSaved: "trip notes",
      activitiesWord: "total activities",
      posterTitle: "Your poster",
      videoBtn: "Download video with music (MP4)",
      videoRecording: "Recording",
      videoDone: "Video downloaded",
      allPngBtn: "All (10 PNG)",
      downloadBtn: "PNG Poster",
      shareBtn: "Share",
      replayBtn: "Replay",
      sheetTitle: "Choose data",
      posterDaysLabel: "days away from home",
      posterDist: "DISTANCE",
      posterCities: "DESTINATIONS",
      posterPeak: "PEAK MONTH",
      posterTopCat: "TOP CATEGORY",
      toastSaved: "1080×1920 poster saved",
      toastMuted: "Music paused",
      toastPlaying: "Playing",
      demoBadge: "Example",
      realBadge: "Real data",
      categories: { food: "Food & Drink", culture: "Culture", nature: "Nature", shopping: "Shopping", transit: "Transit", stay: "Stays", experience: "Experiences" },
      archetypes: {
        architect: { title: "Horizon Architect", desc: "Sharp itineraries, connected routes, and clear judgment on every single day." },
        foodie: { title: "Table Curator", desc: "You measure a good trip by long lunches, great coffee, and unhurried evenings." },
        solo: { title: "Route Nomad", desc: "Light bag, dialed budget, and complete freedom to move on your own schedule." },
        explorer: { title: "Trail Explorer", desc: "More overlooks, parks, and open air than shopping malls." },
        sprinter: { title: "Getaway Collector", desc: "You'd rather slip out often than wait all year for a single trip." }
      },
      traits: ["Pace", "Reach", "Focus"]
    },
    fr: {
      months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
      mShort: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      backApp: "Retour à Plux",
      railDesc: "Votre bilan annuel calculé localement dans votre navigateur à partir de vos voyages Plux.",
      yourData: "Vos données",
      realLabel: "Mes vrais voyages",
      examples: "Exemples",
      soundtrack: "Bande-son (CC BY 4.0)",
      listen: "Écouter",
      mute: "Couper",
      prev: "Précédent",
      next: "Suivant",
      profile: "Profil",
      inMotion: "en mouvement.",
      startBtn: "Voir mon année",
      daysOut: "jours loin de chez vous.",
      daysLine: "Du temps réel avec la valise prête et l'itinéraire tracé.",
      matrixTitle: "Chaque point est un jour de l'année",
      ofYear: "de l'année",
      tripsSaved: "voyages enregistrés",
      eventsPlanned: "activités prévues",
      mapLine1: "Votre carte n'est",
      mapLine2: "pas restée",
      mapEm: "immobile.",
      citiesWord: "villes",
      noKmYet: "Ajoutez des noms de villes pour estimer les kilomètres.",
      kmFact: "Distance estimée entre vos destinations enregistrées.",
      peakHeading: "Votre mois le plus intense",
      peakComment: "Le mois concentrant le plus de jours de voyage.",
      peakDaysLbl: "jours en voyage",
      ofItinerary: "de votre itinéraire",
      catLine: "Votre catégorie dominante sur l'ensemble de vos activités.",
      walletLine1: "Bilan de votre",
      walletLine2: "budget voyage.",
      avgDay: "en moyenne par jour",
      noSpend: "Aucune dépense saisie",
      mainCurrency: "Devises utilisées",
      tripsCount: "Voyages analysés",
      statusWord: "Résumé local",
      soloLabel: "En solo",
      onePerson: "1 personne",
      peopleWord: "personnes",
      tribeLine: "Avec qui vous avez partagé la route.",
      groupMvp: "Voyage en groupe",
      groupMvpSub: "Compagnons sans nom saisi",
      soloLine: "Un seul nom sur chaque réservation.",
      soloMvp: "Mode Solo",
      soloMvpSub: "À votre rythme",
      emptyTitle: "Aucun voyage pour le moment",
      emptyDesc: "Enregistrez au moins un voyage dans Plux pour générer votre bilan.",
      emptyCta: "Aller sur Plux",
      mvpSub: "voyages partagés",
      nextLine1: "Votre prochaine",
      nextLine2: "escale en",
      nextEm: "2027.",
      nextCta: "Voir le guide Plux",
      nextReasons: {
        food: "Vu votre goût pour la gastronomie, cette ville s'impose pour l'an prochain.",
        culture: "En phase avec votre rythme culturel dès le premier jour.",
        nature: "Un bon équilibre entre ville, balades et panoramas.",
        experience: "Un grand classique encore absent de votre carte 2026."
      },
      avgDaysLbl: "jours par voyage",
      vouchersSaved: "vouchers enregistrés",
      notesSaved: "notes de voyage",
      activitiesWord: "activités au total",
      posterTitle: "Votre affiche",
      videoBtn: "Télécharger la vidéo (MP4)",
      videoRecording: "Enregistrement",
      videoDone: "Vidéo téléchargée",
      allPngBtn: "Toutes (10 PNG)",
      downloadBtn: "PNG Affiche",
      shareBtn: "Partager",
      replayBtn: "Revoir",
      sheetTitle: "Choisir les données",
      posterDaysLabel: "jours loin de chez vous",
      posterDist: "DISTANCE",
      posterCities: "DESTINATIONS",
      posterPeak: "MOIS RECORD",
      posterTopCat: "CATÉGORIE #1",
      toastSaved: "Affiche 1080×1920 enregistrée",
      toastMuted: "Musique en pause",
      toastPlaying: "En lecture",
      demoBadge: "Exemple",
      realBadge: "Données réelles",
      categories: { food: "Gastronomie", culture: "Culture", nature: "Nature", shopping: "Shopping", transit: "Transport", stay: "Hébergement", experience: "Expériences" },
      archetypes: {
        architect: { title: "Architecte d'Horizons", desc: "Des itinéraires nets, bien reliés et une vraie maîtrise de chaque journée." },
        foodie: { title: "Curateur Gourmand", desc: "Un bon voyage se mesure aux longues tables et au calme." },
        solo: { title: "Nomade de Route", desc: "Sac léger, budget précis et liberté totale." },
        explorer: { title: "Explorateur", desc: "Plus de sentiers et de panoramas que de vitrines." },
        sprinter: { title: "Collectionneur d'Escapades", desc: "Partir souvent vaut mieux qu'attendre un seul grand départ." }
      },
      traits: ["Rythme", "Portée", "Focus"]
    },
    de: {
      months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
      mShort: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      backApp: "Zurück zu Plux",
      railDesc: "Dein Jahresrückblick, 100 % lokal in deinem Browser aus deinen Plux-Reisen berechnet.",
      yourData: "Deine Daten",
      realLabel: "Meine echten Reisen",
      examples: "Beispiele",
      soundtrack: "Soundtrack (CC BY 4.0)",
      listen: "Anhören",
      mute: "Stumm",
      prev: "Zurück",
      next: "Weiter",
      profile: "Profil",
      inMotion: "in Bewegung.",
      startBtn: "Mein Jahr ansehen",
      daysOut: "Tage unterwegs.",
      daysLine: "Echte Zeit mit gepackter Tasche und klarem Plan.",
      matrixTitle: "Jeder Punkt ist ein Tag im Jahr",
      ofYear: "des Jahres",
      tripsSaved: "gespeicherte Reisen",
      eventsPlanned: "geplante Aktivitäten",
      mapLine1: "Deine Karte stand",
      mapLine2: "selten",
      mapEm: "still.",
      citiesWord: "Städte",
      noKmYet: "Städtenamen ergänzen, um Kilometer zu berechnen.",
      kmFact: "Geschätzte Distanz zwischen deinen Zielen.",
      peakHeading: "Dein stärkster Monat",
      peakComment: "Der Monat mit den meisten Reisetagen.",
      peakDaysLbl: "Reisetage",
      ofItinerary: "deiner Reiseplanung",
      catLine: "Deine häufigste Kategorie über alle Aktivitäten hinweg.",
      walletLine1: "So schloss deine",
      walletLine2: "Reisekasse ab.",
      avgDay: "im Schnitt pro Tag",
      noSpend: "Keine Ausgaben erfasst",
      mainCurrency: "Währungen",
      tripsCount: "Reisen analysiert",
      statusWord: "Lokale Übersicht",
      soloLabel: "Allein",
      onePerson: "1 Person",
      peopleWord: "Personen",
      tribeLine: "Mit wem du unterwegs warst.",
      groupMvp: "Gruppenreise",
      groupMvpSub: "Mitreisende ohne Namen",
      soloLine: "Nur ein Name auf jeder Buchung.",
      soloMvp: "Solo-Modus",
      soloMvpSub: "In deinem Tempo",
      emptyTitle: "Noch keine Reisen",
      emptyDesc: "Speichere mindestens eine Reise in Plux für deinen Jahresrückblick.",
      emptyCta: "Zu Plux",
      mvpSub: "gemeinsame Reisen",
      nextLine1: "Was dich",
      nextLine2: "2027",
      nextEm: "erwartet.",
      nextCta: "Guide in Plux öffnen",
      nextReasons: {
        food: "Bei deinem Fokus auf Kulinarik passt diese Stadt perfekt als nächstes Ziel.",
        culture: "Abgestimmt auf dein Kulturtempo ab dem ersten Tag.",
        nature: "Eine gute Mischung aus Stadt, Wegen und Ausblicken.",
        experience: "Ein Klassiker, der auf deiner Karte 2026 noch fehlt."
      },
      avgDaysLbl: "Tage pro Reise",
      vouchersSaved: "gespeicherte Belege",
      notesSaved: "Reisenotizen",
      activitiesWord: "Aktivitäten gesamt",
      posterTitle: "Dein Poster",
      videoBtn: "Video mit Musik laden (MP4)",
      videoRecording: "Aufnahme",
      videoDone: "Video gespeichert",
      allPngBtn: "Alle (10 PNG)",
      downloadBtn: "PNG Poster",
      shareBtn: "Teilen",
      replayBtn: "Nochmal",
      sheetTitle: "Daten wählen",
      posterDaysLabel: "Tage unterwegs",
      posterDist: "DISTANZ",
      posterCities: "ZIELE",
      posterPeak: "TOP-MONAT",
      posterTopCat: "KATEGORIE #1",
      toastSaved: "Poster 1080×1920 gespeichert",
      toastMuted: "Musik pausiert",
      toastPlaying: "Läuft",
      demoBadge: "Beispiel",
      realBadge: "Echte Daten",
      categories: { food: "Kulinarik", culture: "Kultur", nature: "Natur", shopping: "Shopping", transit: "Transport", stay: "Unterkunft", experience: "Erlebnisse" },
      archetypes: {
        architect: { title: "Horizont-Architekt", desc: "Klare Routen, gute Taktung und durchdachte Tage." },
        foodie: { title: "Genuss-Kurator", desc: "Gute Reisen misst du an langen Tischen und ruhigen Abenden." },
        solo: { title: "Routen-Nomade", desc: "Leichtes Gepäck, klares Budget, volle Freiheit." },
        explorer: { title: "Entdecker", desc: "Mehr Pfade und Aussichtspunkte als Einkaufszentren." },
        sprinter: { title: "Kurztrip-Sammler", desc: "Lieber oft los als ein ganzes Jahr warten." }
      },
      traits: ["Tempo", "Reichweite", "Fokus"]
    },
    it: {
      months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
      mShort: ["G", "F", "M", "A", "M", "G", "L", "A", "S", "O", "N", "D"],
      backApp: "Torna a Plux",
      railDesc: "Il tuo riepilogo annuale calcolato al 100% in locale dai tuoi viaggi Plux.",
      yourData: "I tuoi dati",
      realLabel: "I miei viaggi reali",
      examples: "Esempi",
      soundtrack: "Colonna sonora (CC BY 4.0)",
      listen: "Ascolta",
      mute: "Muto",
      prev: "Indietro",
      next: "Avanti",
      profile: "Profilo",
      inMotion: "in movimento.",
      startBtn: "Vedi il mio anno",
      daysOut: "giorni fuori casa.",
      daysLine: "Tempo reale con valigia pronta e itinerario tracciato.",
      matrixTitle: "Ogni punto è un giorno dell'anno",
      ofYear: "dell'anno",
      tripsSaved: "viaggi salvati",
      eventsPlanned: "attività in agenda",
      mapLine1: "La tua mappa non",
      mapLine2: "è rimasta",
      mapEm: "ferma.",
      citiesWord: "città",
      noKmYet: "Aggiungi nomi di città per stimare i chilometri.",
      kmFact: "Distanza stimata tra le destinazioni salvate.",
      peakHeading: "Il tuo mese più intenso",
      peakComment: "Il mese con più giorni di viaggio in agenda.",
      peakDaysLbl: "giorni in viaggio",
      ofItinerary: "del tuo itinerario",
      catLine: "La categoria più frequente tra le tue attività.",
      walletLine1: "Come si è chiuso",
      walletLine2: "il budget.",
      avgDay: "media al giorno",
      noSpend: "Nessuna spesa inserita",
      mainCurrency: "Valute usate",
      tripsCount: "Viaggi analizzati",
      statusWord: "Riepilogo locale",
      soloLabel: "Solo tu",
      onePerson: "1 persona",
      peopleWord: "persone",
      tribeLine: "Con chi hai condiviso il viaggio quest'anno.",
      groupMvp: "Viaggio di gruppo",
      groupMvpSub: "Compagni senza nome inserito",
      soloLine: "Un solo nome su ogni prenotazione.",
      soloMvp: "Modalità Solo",
      soloMvpSub: "Al tuo ritmo",
      emptyTitle: "Nessun viaggio salvato",
      emptyDesc: "Salva almeno un viaggio su Plux per generare il tuo riepilogo.",
      emptyCta: "Vai a Plux",
      mvpSub: "viaggi insieme",
      nextLine1: "La tua prossima",
      nextLine2: "tappa nel",
      nextEm: "2027.",
      nextCta: "Apri guida su Plux",
      nextReasons: {
        food: "Con la gastronomia al primo posto, questa città è perfetta per il prossimo anno.",
        culture: "In linea con il tuo ritmo culturale fin dal primo giorno.",
        nature: "Il giusto equilibrio tra città, passeggiate e panorami.",
        experience: "Un classico che manca ancora sulla tua mappa 2026."
      },
      avgDaysLbl: "giorni per viaggio",
      vouchersSaved: "voucher salvati",
      notesSaved: "note di viaggio",
      activitiesWord: "attività totali",
      posterTitle: "Il tuo poster",
      videoBtn: "Scarica video con musica (MP4)",
      videoRecording: "Registrazione",
      videoDone: "Video scaricato",
      allPngBtn: "Tutte (10 PNG)",
      downloadBtn: "PNG Poster",
      shareBtn: "Condividi",
      replayBtn: "Rivedi",
      sheetTitle: "Scegli dati",
      posterDaysLabel: "giorni fuori casa",
      posterDist: "DISTANZA",
      posterCities: "DESTINAZIONI",
      posterPeak: "MESE TOP",
      posterTopCat: "CATEGORIA #1",
      toastSaved: "Poster 1080×1920 salvato",
      toastMuted: "Musica in pausa",
      toastPlaying: "In riproduzione",
      demoBadge: "Esempio",
      realBadge: "Dati reali",
      categories: { food: "Gastronomia", culture: "Cultura", nature: "Natura", shopping: "Shopping", transit: "Trasporti", stay: "Alloggi", experience: "Esperienze" },
      archetypes: {
        architect: { title: "Architetto di Orizzonti", desc: "Itinerari precisi, tratte ben collegate e cura per ogni giornata." },
        foodie: { title: "Curatore della Tavola", desc: "Misuri un bel viaggio dai pranzi lunghi e senza fretta." },
        solo: { title: "Nomade di Rotta", desc: "Zaino leggero, budget sotto controllo e piena libertà." },
        explorer: { title: "Esploratore", desc: "Più sentieri e panorami che centri commerciali." },
        sprinter: { title: "Collezionista di Fuge", desc: "Preferisci partire spesso invece di aspettare un solo viaggio." }
      },
      traits: ["Ritmo", "Portata", "Focus"]
    },
    pt: {
      months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
      mShort: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      backApp: "Voltar ao Plux",
      railDesc: "Sua retrospectiva do ano gerada 100% no seu navegador a partir das suas viagens no Plux.",
      yourData: "Seus dados",
      realLabel: "Minhas viagens reais",
      examples: "Exemplos",
      soundtrack: "Trilha sonora (CC BY 4.0)",
      listen: "Ouvir",
      mute: "Silenciar",
      prev: "Anterior",
      next: "Próximo",
      profile: "Perfil",
      inMotion: "em movimento.",
      startBtn: "Ver meu ano",
      daysOut: "dias fora de casa.",
      daysLine: "Tempo real com os planos na agenda e a mala pronta.",
      matrixTitle: "Cada ponto é um dia do seu ano",
      ofYear: "do ano",
      tripsSaved: "viagens registradas",
      eventsPlanned: "planos na agenda",
      mapLine1: "Seu mapa não",
      mapLine2: "ficou",
      mapEm: "parado.",
      citiesWord: "cidades",
      noKmYet: "Adicione destinos com nome de cidade para calcular quilômetros.",
      kmFact: "Distância estimada entre seus destinos registrados.",
      peakHeading: "Seu mês mais intenso",
      peakComment: "O mês que concentrou mais dias de viagem na sua agenda.",
      peakDaysLbl: "dias em viagens",
      ofItinerary: "do seu roteiro",
      catLine: "Sua categoria mais repetida entre todas as atividades.",
      walletLine1: "Assim fechou seu",
      walletLine2: "orçamento de viagem.",
      avgDay: "média por dia",
      noSpend: "Sem gastos lançados",
      mainCurrency: "Moedas usadas",
      tripsCount: "Viagens analisadas",
      statusWord: "Resumo local",
      soloLabel: "Só você",
      onePerson: "1 pessoa",
      peopleWord: "pessoas",
      tribeLine: "Com quem você dividiu a estrada este ano.",
      groupMvp: "Viagem em grupo",
      groupMvpSub: "Acompanhantes sem nome cadastrado",
      soloLine: "Um único nome em cada reserva.",
      soloMvp: "Modo Solo",
      soloMvpSub: "No seu próprio ritmo",
      emptyTitle: "Ainda não há viagens",
      emptyDesc: "Salve pelo menos uma viagem no Plux para gerar sua retrospectiva do ano.",
      emptyCta: "Ir para o Plux",
      mvpSub: "viagens compartilhadas",
      nextLine1: "O que te espera",
      nextLine2: "em",
      nextEm: "2027.",
      nextCta: "Ver guia no Plux",
      nextReasons: {
        food: "Pelo seu foco em gastronomia, este destino combina perfeitamente com seu próximo ano.",
        culture: "Com seu ritmo cultural, aqui a agenda fica cheia desde o primeiro dia.",
        nature: "Ideal para equilibrar cidade, caminhadas e boas vistas.",
        experience: "Um clássico pendente que ainda não aparece no seu mapa de 2026."
      },
      avgDaysLbl: "dias por viagem",
      vouchersSaved: "vouchers salvos",
      notesSaved: "notas em viagens",
      activitiesWord: "atividades totais",
      posterTitle: "Seu pôster",
      videoBtn: "Baixar vídeo com música (MP4)",
      videoRecording: "Gravando",
      videoDone: "Vídeo baixado",
      allPngBtn: "Todas (10 PNG)",
      downloadBtn: "PNG Pôster",
      shareBtn: "Compartilhar",
      replayBtn: "Ver novamente",
      sheetTitle: "Escolher dados",
      posterDaysLabel: "dias fora de casa",
      posterDist: "DISTÂNCIA",
      posterCities: "DESTINOS",
      posterPeak: "MÊS PICO",
      posterTopCat: "CATEGORIA #1",
      toastSaved: "Pôster 1080×1920 salvo",
      toastMuted: "Música pausada",
      toastPlaying: "Tocando",
      demoBadge: "Exemplo",
      realBadge: "Dados reais",
      categories: { food: "Gastronomia", culture: "Cultura", nature: "Natureza", shopping: "Compras", transit: "Transporte", stay: "Hospedagem", experience: "Experiências" },
      archetypes: {
        architect: { title: "Arquiteto de Horizontes", desc: "Roteiros precisos, destinos bem conectados e critério claro em cada dia." },
        foodie: { title: "Curador do Bom Viver", desc: "Seu parâmetro de viagem são boas refeições, cafés e aproveitar sem pressa." },
        solo: { title: "Nômade da Estrada", desc: "Mala leve, orçamento controlado e liberdade total para seguir no seu ritmo." },
        explorer: { title: "Explorador de Trilhas", desc: "Mais trilhas, mirantes e ar livre do que filas em shoppings." },
        sprinter: { title: "Colecionador de Escapadas", desc: "Você prefere viajar sempre do que esperar o ano inteiro por uma única viagem." }
      },
      traits: ["Ritmo", "Alcance", "Foco"]
    }
  };

  function detectLang() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (q && I18N[q.toLowerCase()]) return q.toLowerCase();
    } catch (_) {}
    const stored = (localStorage.getItem("Plux_Lang") || localStorage.getItem("pluxUserLanguage") || "").toLowerCase().slice(0, 2);
    if (I18N[stored]) return stored;
    const nav = (navigator.language || "es").toLowerCase().slice(0, 2);
    return I18N[nav] ? nav : "es";
  }

  // ---------- Load real Plux data only (no demo profiles) ----------
  const realProfile =
    window.PluxWrappedStats && typeof window.PluxWrappedStats.computeFromLocalStorage === "function"
      ? window.PluxWrappedStats.computeFromLocalStorage()
      : { id: "local", year: new Date().getFullYear(), trips: 0, destinations: 0, days: 0, events: 0, countries: [], hasData: false };

  let currentLang = detectLang();
  let currentProfile = realProfile;
  let currentTheme = POSTER_THEMES[0];
  let currentSlide = 0;
  let isPaused = false;
  let isAudioEnabled = false;
  let progressPct = 0;
  let lastTick = 0;
  let holdTimer = null;
  let routeAnimStart = 0;
  let matrixAnimStart = 0;

  let audioEl = new Audio();
  audioEl.loop = true;
  audioEl.preload = "auto";
  audioEl.volume = 0.72;
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let analyserReady = false;
  let sourceFailedCors = false;
  let beatLevel = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const rootStyle = document.documentElement.style;
  const frame = $("#story-frame");
  const backdrop = $("#desktop-backdrop");
  const slides = $$(".slide");
  const tapZones = $("#tap-zones");
  const progressTrack = $("#progress-track");
  const nowPlayingBar = $("#now-playing-bar");
  const posterCanvas = $("#poster-canvas");
  const matrixCanvas = $("#year-matrix-canvas");
  const toastEl = $("#toast");
  const emptyStateEl = $("#empty-state");

  const tr = () => I18N[currentLang] || I18N.es;

  // ---------- Audio ----------
  function loadTrack() {
    const t = currentProfile.track;
    const targetUrl = new URL(t.src, location.href).href;
    if (audioEl.src !== targetUrl) {
      audioEl.src = t.src;
      audioEl.load();
    }
    $("#np-track-text").textContent = `${t.title} — ${t.artist}`;
    const rt = $("#rail-track-title");
    const ra = $("#rail-track-artist");
    if (rt) rt.textContent = t.title;
    if (ra) ra.textContent = t.artist;
    const it = $("#intro-track-name");
    if (it) it.textContent = `${t.title} (${t.artist.split(" · ")[1] || "Audio"})`;
    if (isAudioEnabled) playAudioSafe();
  }

  function initAnalyserOnce() {
    if (analyserReady || sourceFailedCors) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const src = audioCtx.createMediaElementSource(audioEl);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      freqData = new Uint8Array(analyser.frequencyBinCount);
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      analyserReady = true;
    } catch (_) {
      sourceFailedCors = true;
    }
  }

  function playAudioSafe() {
    if (location.protocol !== "file:") initAnalyserOnce();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    audioEl.play().then(() => {
      isAudioEnabled = true;
      updateSoundButtons();
    }).catch(() => {
      isAudioEnabled = false;
      updateSoundButtons();
    });
  }

  function toggleAudio() {
    if (isAudioEnabled && !audioEl.paused) {
      audioEl.pause();
      isAudioEnabled = false;
      updateSoundButtons();
      showToast(tr().toastMuted);
    } else {
      isAudioEnabled = true;
      playAudioSafe();
      showToast(`${tr().toastPlaying}: ${currentProfile.track.title}`);
    }
  }

  function updateSoundButtons() {
    const active = isAudioEnabled && !audioEl.paused;
    $("#btn-sound")?.classList.toggle("playing", active);
    $("#btn-sound")?.setAttribute("aria-pressed", String(active));
    const railBtn = $("#rail-audio-btn");
    if (railBtn) railBtn.textContent = active ? tr().mute : tr().listen;
  }

  function sampleBeat(now) {
    let target = 0;
    if (isAudioEnabled && !audioEl.paused) {
      if (analyserReady && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        let sum = 0;
        for (let i = 0; i < 8; i++) sum += freqData[i];
        target = Math.min(1, (sum / (8 * 255)) * 1.45);
      } else {
        const bps = currentProfile.track.bpm / 60;
        target = Math.pow((Math.sin((now / 1000) * bps * Math.PI * 2) + 1) * 0.5, 3) * 0.85;
      }
    }
    beatLevel += (target - beatLevel) * 0.28;
    rootStyle.setProperty("--beat", beatLevel.toFixed(3));
  }

  // ---------- Toast & Counter ----------
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function animateNumber(el, target, opts = {}) {
    const duration = opts.duration || 1050;
    const prefix = opts.prefix || "";
    const suffix = opts.suffix || "";
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3.2);
      el.textContent = `${prefix}${Math.round(target * eased).toLocaleString(currentLang)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = `${prefix}${Math.round(target).toLocaleString(currentLang)}${suffix}`;
    }
    requestAnimationFrame(step);
  }

  // ---------- Language Switcher ----------
  function buildLangChips() {
    const wrap = $("#rail-lang-row");
    if (!wrap) return;
    wrap.innerHTML = ["es", "en", "fr", "de", "it"].map((code) => `
      <button type="button" class="lang-chip ${code === currentLang ? "active" : ""}" data-set-lang="${code}">${code}</button>
    `).join("");
    $$(".lang-chip", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.setLang;
        document.documentElement.lang = currentLang;
        buildLangChips();
        if (currentProfile) renderAll();
        else applyEmptyStateLocale();
      });
    });
  }

  function applyEmptyStateLocale() {
    const L = tr();
    if ($("#empty-title")) $("#empty-title").textContent = L.emptyTitle;
    if ($("#empty-desc")) $("#empty-desc").textContent = L.emptyDesc;
    if ($("#empty-cta")) $("#empty-cta").textContent = L.emptyCta;
    if ($("#rail-desc")) $("#rail-desc").textContent = L.railDesc;
    if ($("#rail-back-text")) $("#rail-back-text").textContent = L.backApp;
  }

  // ---------- Year Matrix Canvas ----------
  function drawYearMatrix(progress01) {
    if (!matrixCanvas) return;
    const cols = 25, rows = 15, gap = 4, cell = 10;
    const W = cols * cell + (cols - 1) * gap;
    const H = rows * cell + (rows - 1) * gap;
    if (matrixCanvas.width !== W * 2) {
      matrixCanvas.width = W * 2;
      matrixCanvas.height = H * 2;
    }
    const ctx = matrixCanvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const activeSet = new Set();
    currentProfile.travelRanges.forEach(([a, b]) => {
      for (let d = a; d <= b; d++) activeSet.add(d);
    });
    const revealUpTo = Math.floor(progress01 * 365);
    for (let i = 0; i < 365; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      ctx.fillStyle = activeSet.has(i) && i <= revealUpTo ? "#34d399" : "rgba(241,245,249,0.14)";
      ctx.beginPath();
      ctx.roundRect(c * (cell + gap), r * (cell + gap), cell, cell, 2.5);
      ctx.fill();
    }
  }

  // ---------- Route Animation ----------
  function updateRouteAnimation(now) {
    if (currentSlide !== 2) return;
    const livePath = $("#route-arc-live");
    const marker = $("#route-plane-dot");
    if (!livePath || !marker || !currentProfile.routePath) return;
    const totalLen = livePath.getTotalLength();
    if (!totalLen) return;
    const elapsed = (now - routeAnimStart) / 1000;
    const drawT = Math.min(1, elapsed / 2.2);
    const easedDraw = 1 - Math.pow(1 - drawT, 2.6);
    livePath.style.strokeDasharray = `${totalLen}`;
    livePath.style.strokeDashoffset = `${totalLen * (1 - easedDraw)}`;
    const dotT = drawT < 1 ? easedDraw : ((elapsed - 2.2) * 0.22) % 1;
    const pt = livePath.getPointAtLength(totalLen * dotT);
    marker.setAttribute("cx", pt.x.toFixed(1));
    marker.setAttribute("cy", pt.y.toFixed(1));
  }

  // ---------- Constellation SVG ----------
  function renderConstellation() {
    const svg = $("#constellation-svg");
    if (!svg) return;
    const p = currentProfile;
    const cx = 180, cy = 125;
    if (!p.tribeMembers.length) {
      svg.innerHTML = `
        <circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="rgba(9,13,22,0.24)" stroke-width="1.2" stroke-dasharray="4 6"></circle>
        <circle cx="${cx}" cy="${cy}" r="54" fill="none" stroke="rgba(9,13,22,0.48)" stroke-width="1.4"></circle>
        <line x1="20" y1="${cy}" x2="340" y2="${cy}" stroke="rgba(9,13,22,0.26)" stroke-width="1"></line>
        <circle cx="${cx}" cy="${cy}" r="34" fill="#090d16"></circle>
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#ec4899" font-family="Archivo, sans-serif" font-size="18" font-weight="900">${p.initials}</text>
      `;
      return;
    }
    const n = p.tribeMembers.length, rx = 114, ry = 82;
    let lines = "", nodes = "";
    p.tribeMembers.forEach((m, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const x = cx + Math.cos(ang) * rx;
      const y = cy + Math.sin(ang) * ry;
      lines += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#090d16" stroke-width="1.5" stroke-opacity="0.35"></line>`;
      nodes += `
        <g>
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="#f8fafc" stroke="#090d16" stroke-width="2"></circle>
          <text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" fill="#090d16" font-family="Archivo, sans-serif" font-size="12" font-weight="800">${m.init}</text>
          <text x="${x.toFixed(1)}" y="${(y + 36).toFixed(1)}" text-anchor="middle" fill="#090d16" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${_wrapEsc(m.name)}</text>
        </g>`;
    });
    svg.innerHTML = `
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(9,13,22,0.2)" stroke-width="1" stroke-dasharray="4 5"></ellipse>
      ${lines}${nodes}
      <circle cx="${cx}" cy="${cy}" r="29" fill="#090d16"></circle>
      <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#ec4899" font-family="Archivo, sans-serif" font-size="16" font-weight="900">${p.initials}</text>
    `;
  }

  // Localized city names for the 6 Plux destiny guides
  const NEXT_CITY_NAMES = {
    es: { tokio: "Tokio", roma: "Roma", barcelona: "Barcelona", paris: "París", nuevayork: "Nueva York", buenosaires: "Buenos Aires" },
    en: { tokio: "Tokyo", roma: "Rome", barcelona: "Barcelona", paris: "Paris", nuevayork: "New York", buenosaires: "Buenos Aires" },
    fr: { tokio: "Tokyo", roma: "Rome", barcelona: "Barcelone", paris: "Paris", nuevayork: "New York", buenosaires: "Buenos Aires" },
    de: { tokio: "Tokio", roma: "Rom", barcelona: "Barcelona", paris: "Paris", nuevayork: "New York", buenosaires: "Buenos Aires" },
    it: { tokio: "Tokyo", roma: "Roma", barcelona: "Barcellona", paris: "Parigi", nuevayork: "New York", buenosaires: "Buenos Aires" }
  };

  // ---------- Render Complete Localized UI ----------
  function renderAll() {
    const p = currentProfile;
    const L = tr();

    // Rail & HUD static text
    $("#rail-desc").textContent = L.railDesc;
    $("#rail-lbl-audio").textContent = L.soundtrack;
    $("#rail-back-text").textContent = L.backApp;
    $("#chrome-prev").textContent = L.prev;
    $("#chrome-next").textContent = L.next;

    // Slide 1: Intro
    const iataStr = (p.iata.length ? p.iata : ["PLX"]).join("   ·   ") + "   ·   ";
    $("#intro-marquee-track").innerHTML = `<span>${iataStr}${iataStr}${iataStr}${iataStr}</span>`;
    $("#intro-year-num").textContent = p.year;
    $("#intro-sub-text").textContent = L.inMotion;
    $("#intro-handle").textContent = p.name && p.handle.toLowerCase() !== `@${p.name.toLowerCase()}`
      ? `${p.handle} · ${p.name}`
      : p.handle;
    $("#intro-tag").innerHTML = p.isDemo
      ? `<span class="demo-data-badge">${L.demoBadge}</span>`
      : `<span class="demo-data-badge">${L.realBadge}</span>`;
    $("#btn-start-label").textContent = L.startBtn;

    // Slide 2: Days
    $("#days-count").textContent = p.days;
    $("#days-word").textContent = L.daysOut;
    $("#days-line").textContent = L.daysLine;
    $("#days-grid-title").textContent = L.matrixTitle;
    $("#days-pct-label").textContent = `${p.yearPct.toFixed(1).replace(".", currentLang === "en" ? "." : ",")}% ${L.ofYear}`;
    $("#days-trips-num").textContent = p.trips;
    $("#days-trips-lbl").textContent = L.tripsSaved;
    $("#days-events-num").textContent = p.events;
    $("#days-events-lbl").textContent = L.eventsPlanned;
    drawYearMatrix(1);

    // Slide 3: Route
    $("#route-board-left").textContent = `${p.cities.length} ${L.citiesWord.toUpperCase()}`;
    $("#route-board-right").textContent = p.iata.slice(0, 4).join(" → ");
    $("#map-line-1").textContent = L.mapLine1;
    $("#map-line-2").textContent = L.mapLine2;
    $("#map-em").textContent = L.mapEm;
    $("#route-arc-ghost").setAttribute("d", p.routePath || "");
    $("#route-arc-live").setAttribute("d", p.routePath || "");
    $("#route-pins-layer").innerHTML = (p.routePoints || [])
      .map((pt) => `<g><circle cx="${pt.x}" cy="${pt.y}" r="3.6" fill="#34d399"></circle><text class="route-pin-label" x="${pt.x}" y="${pt.y - 8}" text-anchor="middle">${pt.label}</text></g>`)
      .join("");
    $("#km-count").textContent = p.km > 0 ? `${p.km.toLocaleString(currentLang)} km` : `${p.cities.length} ${L.citiesWord}`;
    $("#km-fact").textContent = p.km > 0 ? L.kmFact : L.noKmYet;
    $("#route-cities-line").textContent = p.cities.join(" / ");

    // Slide 4: Peak Month
    $("#peak-heading").textContent = L.peakHeading;
    $("#peak-month-name").textContent = L.months[p.peakMonthIdx];
    $("#peak-comment").textContent = L.peakComment;
    $("#peak-foot-label").textContent = L.months[p.peakMonthIdx];
    $("#peak-foot-stat").textContent = `${p.months[p.peakMonthIdx]} ${L.peakDaysLbl || L.daysOut.replace(".", "")}`;
    const maxM = Math.max(...p.months, 1);
    $("#peak-bars").innerHTML = p.months.map((val, i) => {
      const h = val === 0 ? 4 : Math.max(16, Math.round((val / maxM) * 100));
      return `<div class="pbar-col ${i === p.peakMonthIdx ? "is-peak" : ""}"><div class="pbar-track"><div class="pbar-fill" data-h="${h}%"></div></div><span class="pbar-lbl">${L.mShort[i]}</span></div>`;
    }).join("");

    // Slide 5: Category & Moments
    const catName = L.categories[p.topCategoryKey] || L.categories.experience;
    $("#cat-title").textContent = catName;
    $("#cat-share").textContent = `${p.topCategoryPct}% ${L.ofItinerary}`;
    $("#cat-line").textContent = L.catLine;
    $("#liner-list").innerHTML = (p.moments || []).slice(0, 3).map((m, i) => `
      <div class="liner-row rv dl-${i + 2}">
        <div class="liner-num">${i + 1}</div>
        <div class="liner-text"><strong>${_wrapEsc(m.title)}</strong><span>${m.city || ""}</span></div>
        <div class="liner-time">${m.time || ""}</div>
      </div>
    `).join("");

    // Slide 6: Wallet
    $("#wallet-line-1").textContent = L.walletLine1;
    $("#wallet-line-2").textContent = L.walletLine2;
    $("#rcpt-id").textContent = p.passportId;
    $("#rcpt-total").textContent = p.totalSpend > 0 ? `${p.currency} ${p.totalSpend.toLocaleString(currentLang)}` : L.noSpend;
    $("#rcpt-daily").textContent = p.totalSpend > 0 ? `${p.currency} ${p.avgPerDay.toLocaleString(currentLang)} ${L.avgDay}` : `${p.trips} ${L.tripsSaved}`;
    $("#rcpt-lbl-cur").textContent = L.mainCurrency;
    $("#rcpt-currencies").textContent = p.currencyList || p.currency;
    $("#rcpt-lbl-trips").textContent = L.tripsCount;
    $("#rcpt-trips").textContent = `${p.trips} (${p.events} ${L.eventsPlanned})`;
    $("#rcpt-lbl-status").textContent = L.statusWord;
    $("#rcpt-split").textContent = p.isDemo ? L.demoBadge : L.realBadge;

    const niceMvpName = p.mvpName ? p.mvpName.charAt(0).toUpperCase() + p.mvpName.slice(1) : null;
    // Slide 7: Tribe (exact unique companions excluding self)
    if (p.tribeSize === 0) {
      $("#tribe-count").textContent = L.soloLabel;
      $("#tribe-line").textContent = L.soloLine;
      $("#mvp-name").textContent = L.soloMvp;
      $("#mvp-stat").textContent = L.soloMvpSub;
    } else if (p.tribeSize === 1) {
      $("#tribe-count").textContent = L.onePerson;
      $("#tribe-line").textContent = L.tribeLine;
      $("#mvp-name").textContent = niceMvpName || L.groupMvp;
      $("#mvp-stat").textContent = niceMvpName ? `${p.mvpTrips} ${L.mvpSub}` : L.groupMvpSub;
    } else {
      $("#tribe-count").textContent = `${p.tribeSize} ${L.peopleWord}`;
      $("#tribe-line").textContent = L.tribeLine;
      $("#mvp-name").textContent = niceMvpName || L.groupMvp;
      $("#mvp-stat").textContent = niceMvpName ? `${p.mvpTrips} ${L.mvpSub}` : L.groupMvpSub;
    }
    renderConstellation();

    // Slide 8: Next destination for 2027
    const nd = p.nextDest || { slug: "tokio", name: "Tokio", iata: "TYO", guide: "/destinies/tokio/" };
    const cityMap = NEXT_CITY_NAMES[currentLang] || NEXT_CITY_NAMES.es;
    $("#next-line-1").textContent = L.nextLine1;
    $("#next-line-2").textContent = L.nextLine2;
    $("#next-em").textContent = L.nextEm;
    $("#next-dest-iata").textContent = nd.iata;
    $("#next-dest-city").textContent = cityMap[nd.slug] || nd.name;
    $("#next-dest-reason").textContent = L.nextReasons[p.topCategoryKey] || L.nextReasons.experience;
    $("#next-dest-link").setAttribute("href", nd.guide);
    $("#next-dest-cta").textContent = L.nextCta;
    $("#plux-events-stat").textContent = p.events;
    $("#plux-events-lbl").textContent = L.activitiesWord;
    if (p.vouchers > 0) {
      $("#plux-vouchers").textContent = p.vouchers;
      $("#plux-vouchers-lbl").textContent = L.vouchersSaved;
    } else {
      $("#plux-vouchers").textContent = p.avgDaysPerTrip || p.days;
      $("#plux-vouchers-lbl").textContent = L.avgDaysLbl;
    }
    if (p.notes > 0) {
      $("#plux-notes").textContent = p.notes;
      $("#plux-notes-lbl").textContent = L.notesSaved;
    } else {
      $("#plux-notes").textContent = p.cities.length;
      $("#plux-notes-lbl").textContent = L.citiesWord;
    }

    // Slide 9: Archetype
    const arch = L.archetypes[p.archetypeKey] || L.archetypes.architect;
    $("#passport-id").textContent = p.passportId;
    $("#archetype-badge").textContent = p.isDemo ? L.demoBadge : L.realBadge;
    $("#archetype-title").textContent = arch.title;
    $("#archetype-desc").textContent = arch.desc;
    $("#trait-lines").innerHTML = p.traits.map((val, i) => `
      <div>
        <div class="trait-head"><span>${L.traits[i]}</span><span>${val}%</span></div>
        <div class="trait-meter"><i data-w="${val}%"></i></div>
      </div>
    `).join("");

    // Slide 10: Poster & Export
    $("#share-heading").textContent = `${L.posterTitle} ${p.year}`;
    $("#btn-download-video").textContent = L.videoBtn;
    $("#btn-download-poster").textContent = L.downloadBtn;
    $("#btn-download-all-png").textContent = L.allPngBtn;
    $("#btn-share-poster").textContent = L.shareBtn;
    $("#btn-replay").textContent = L.replayBtn;
    buildSlidePngStrip();

    updateSoundButtons();
    loadTrack();
    drawPoster();
  }

  // ---------- Per-Slide Entrance ----------
  function triggerSlideSequence(idx) {
    const p = currentProfile;
    if (idx === 1) {
      matrixAnimStart = performance.now();
      animateNumber($("#days-count"), p.days, { duration: 950 });
    } else if (idx === 2) {
      routeAnimStart = performance.now();
      if (p.km > 0) animateNumber($("#km-count"), p.km, { duration: 1200, suffix: " km" });
    } else if (idx === 3) {
      $$("#peak-bars .pbar-fill").forEach((bar) => (bar.style.height = "4%"));
      requestAnimationFrame(() => requestAnimationFrame(() => {
        $$("#peak-bars .pbar-fill").forEach((bar, i) => {
          bar.style.transitionDelay = `${0.08 + i * 0.03}s`;
          bar.style.height = bar.dataset.h || "6%";
        });
      }));
    } else if (idx === 5 && p.totalSpend > 0) {
      animateNumber($("#rcpt-total"), p.totalSpend, { duration: 1150, prefix: `${p.currency} ` });
    } else if (idx === 8) {
      $$("#trait-lines .trait-meter > i").forEach((bar) => (bar.style.width = "0%"));
      requestAnimationFrame(() => requestAnimationFrame(() => {
        $$("#trait-lines .trait-meter > i").forEach((bar) => (bar.style.width = bar.dataset.w || "50%"));
      }));
    } else if (idx === 9) {
      drawPoster();
    }
  }

  // ---------- Progress & Navigation ----------
  function buildProgressBars() {
    if (!progressTrack) return;
    progressTrack.innerHTML = slides.map((_, i) => `<div class="progress-seg" data-go="${i}"><div class="progress-fill"></div></div>`).join("");
    $$(".progress-seg", progressTrack).forEach((seg) => {
      seg.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(Number(seg.dataset.go));
      });
    });
  }

  function updateProgressUI() {
    $$(".progress-seg", progressTrack).forEach((seg, i) => {
      const fill = $(".progress-fill", seg);
      seg.classList.toggle("done", i < currentSlide);
      fill.style.width = i < currentSlide ? "100%" : i === currentSlide ? `${progressPct}%` : "0%";
    });
  }

  function goToSlide(targetIdx) {
    const nextIdx = Math.max(0, Math.min(slides.length - 1, targetIdx));
    const prevIdx = currentSlide;
    const goingBack = nextIdx < prevIdx;

    if (nextIdx !== prevIdx) {
      const outgoing = slides[prevIdx], incoming = slides[nextIdx];
      slides.forEach((s) => s.classList.remove("leaving-left", "leaving-right", "from-left"));
      outgoing.classList.remove("active");
      outgoing.classList.add(goingBack ? "leaving-right" : "leaving-left");
      if (goingBack) {
        incoming.classList.add("from-left");
        void incoming.offsetWidth;
      }
      incoming.classList.add("active");
      incoming.classList.remove("from-left");
      setTimeout(() => outgoing.classList.remove("leaving-left", "leaving-right"), 620);
    } else {
      slides.forEach((s, i) => s.classList.toggle("active", i === nextIdx));
    }

    currentSlide = nextIdx;
    progressPct = 0;
    lastTick = performance.now();
    backdrop.style.setProperty("--stage-bg", SLIDE_AMBIENT[nextIdx]);
    frame.classList.toggle("light-hud", LIGHT_HUD_SLIDES.has(nextIdx));
    tapZones.classList.toggle("disabled", nextIdx === 0 || nextIdx === slides.length - 1);
    nowPlayingBar.classList.toggle("hidden", nextIdx === 0 || nextIdx === slides.length - 1);
    updateProgressUI();
    triggerSlideSequence(nextIdx);
    const counter = $("#chrome-slide-counter");
    if (counter) counter.textContent = `${nextIdx + 1} / ${slides.length}`;
  }

  const nextSlide = () => { if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1); };
  const prevSlide = () => { if (currentSlide > 0) goToSlide(currentSlide - 1); };

  function loop(now) {
    if (!lastTick) lastTick = now;
    const dt = now - lastTick;
    lastTick = now;
    sampleBeat(now);
    if (currentSlide === 1 && matrixAnimStart > 0) {
      const t = Math.min(1, (now - matrixAnimStart) / 1450);
      drawYearMatrix(1 - Math.pow(1 - t, 2.4));
    }
    if (currentSlide === 2) updateRouteAnimation(now);
    const dur = SLIDE_DURATIONS_MS[currentSlide];
    if (!isPaused && dur > 0) {
      progressPct += (dt / dur) * 100;
      if (progressPct >= 100) {
        progressPct = 100;
        updateProgressUI();
        nextSlide();
      } else {
        updateProgressUI();
      }
    }
    requestAnimationFrame(loop);
  }

  function setPaused(p) {
    isPaused = p;
    frame.classList.toggle("paused", p);
    const btn = $("#btn-pause");
    if (btn) {
      btn.innerHTML = p
        ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;
    }
  }

  // ---------- 1080x1920 Plux Poster Canvas ----------
  function drawPoster() {
    const p = currentProfile, t = currentTheme, L = tr();
    const W = 1080, H = 1920;
    posterCanvas.width = W;
    posterCanvas.height = H;
    const ctx = posterCanvas.getContext("2d");

    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = t.ink;
    ctx.font = '900 34px "Archivo", sans-serif';
    ctx.fillText("PLUX WRAPPED", 84, 128);
    ctx.font = 'italic 40px "Instrument Serif", Georgia, serif';
    ctx.textAlign = "right";
    ctx.fillStyle = t.accent;
    ctx.fillText(String(p.year), W - 84, 128);
    ctx.textAlign = "left";

    ctx.strokeStyle = t.rule;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(84, 168); ctx.lineTo(W - 84, 168); ctx.stroke();

    ctx.fillStyle = t.muted;
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`${p.handle.toUpperCase()}  ·  ${p.passportId}`, 84, 224);

    ctx.fillStyle = t.ink;
    ctx.font = '900 280px "Archivo", sans-serif';
    ctx.fillText(String(p.days), 74, 520);
    ctx.fillStyle = t.accent;
    ctx.font = 'italic 72px "Instrument Serif", Georgia, serif';
    ctx.fillText(L.posterDaysLabel.replace(".", ""), 84, 608, W - 168);

    ctx.strokeStyle = t.rule;
    ctx.beginPath(); ctx.moveTo(84, 678); ctx.lineTo(W - 84, 678); ctx.stroke();

    const codes = (p.iata.length ? p.iata : ["PLX"]).slice(0, 5);
    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(92, 820);
    ctx.bezierCurveTo(320, 710, 560, 895, W - 92, 765);
    ctx.stroke();
    codes.forEach((code, i, arr) => {
      const x = 96 + (i * (W - 192)) / Math.max(arr.length - 1, 1);
      const y = i % 2 === 0 ? 802 : 776;
      ctx.fillStyle = t.bg; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = t.ink; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = t.muted; ctx.font = '700 22px "JetBrains Mono", monospace'; ctx.textAlign = "center";
      ctx.fillText(code, x, 896);
    });
    ctx.textAlign = "left";

    const rows = [
      [L.posterDist, p.km > 0 ? `${p.km.toLocaleString(currentLang)} km` : `${p.cities.length} ${L.citiesWord}`],
      [L.posterCities, `${p.cities.length} ${L.citiesWord}`],
      [L.posterPeak, L.months[p.peakMonthIdx]],
      [L.posterTopCat, L.categories[p.topCategoryKey] || L.categories.experience]
    ];
    let ry = 1020;
    rows.forEach(([lbl, val]) => {
      ctx.strokeStyle = t.rule; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(84, ry); ctx.lineTo(W - 84, ry); ctx.stroke();
      ctx.fillStyle = t.muted; ctx.font = '700 22px "JetBrains Mono", monospace'; ctx.fillText(lbl, 84, ry + 64);
      ctx.fillStyle = t.ink; ctx.font = '800 44px "Archivo", sans-serif'; ctx.textAlign = "right";
      ctx.fillText(val, W - 84, ry + 68); ctx.textAlign = "left";
      ry += 116;
    });

    const arch = L.archetypes[p.archetypeKey] || L.archetypes.architect;
    ctx.strokeStyle = t.rule;
    ctx.beginPath(); ctx.moveTo(84, ry); ctx.lineTo(W - 84, ry); ctx.stroke();
    ctx.fillStyle = t.accent; ctx.font = 'italic 64px "Instrument Serif", Georgia, serif';
    ctx.fillText(arch.title, 84, ry + 114, W - 168);
    ctx.fillStyle = t.muted; ctx.font = '500 28px "DM Sans", sans-serif';
    ctx.fillText(`${p.trips} ${L.tripsSaved}  ·  ${p.events} ${L.eventsPlanned}`, 84, ry + 174);

    ctx.fillStyle = t.ink; ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText("plux.nibecarcofeben.com", 84, H - 94);
    ctx.fillStyle = t.muted; ctx.textAlign = "right";
    ctx.fillText(p.cities.slice(0, 3).join(" / ").toUpperCase(), W - 84, H - 94);
    ctx.textAlign = "left";
  }

  function downloadPoster() {
    drawPoster();
    posterCanvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `plux-wrapped-${currentProfile.year}-${currentProfile.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(tr().toastSaved);
    }, "image/png");
  }

  async function sharePoster() {
    drawPoster();
    try {
      const blob = await new Promise((res) => posterCanvas.toBlob(res, "image/png"));
      const file = new File([blob], `plux-wrapped-${currentProfile.year}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Plux Wrapped ${currentProfile.year}`,
          text: `${currentProfile.days} ${tr().posterDaysLabel} — plux.nibecarcofeben.com/wrapped.html`,
          files: [file]
        });
        return;
      }
    } catch (_) {}
    downloadPoster();
  }

  function buildSlidePngStrip() {
    const strip = $("#slide-png-strip");
    if (!strip || !window.PluxWrappedExport) return;
    strip.innerHTML = window.PluxWrappedExport.SLIDE_KEYS.map((s) =>
      `<button type="button" class="png-chip" data-png-idx="${s.idx}">${s.idx + 1} · ${s.label}</button>`
    ).join("");
    $$(".png-chip", strip).forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.pngIdx);
        await window.PluxWrappedExport.downloadSlidePng(
          idx, currentProfile, currentTheme, currentLang, tr(), NEXT_CITY_NAMES[currentLang] || NEXT_CITY_NAMES.es
        );
        showToast(`PNG ${idx + 1}/10`);
      });
    });
  }

  let isExportingVideo = false;
  async function handleExportVideo() {
    if (isExportingVideo || !window.PluxWrappedExport) return;
    isExportingVideo = true;
    const btn = $("#btn-download-video");
    const wrap = $("#video-progress-wrap");
    const fill = $("#video-progress-fill");
    const txt = $("#video-progress-text");
    const L = tr();

    btn.disabled = true;
    wrap.style.display = "flex";
    fill.style.width = "0%";
    txt.textContent = "0%";
    try {
      const ext = await window.PluxWrappedExport.exportVideo({
        profile: currentProfile,
        theme: currentTheme,
        lang: currentLang,
        L,
        cityMap: NEXT_CITY_NAMES[currentLang] || NEXT_CITY_NAMES.es,
        onProgress: (pct, sIdx, total) => {
          fill.style.width = `${pct}%`;
          txt.textContent = `${L.videoRecording} ${sIdx}/${total} · ${pct}%`;
        }
      });
      showToast(`${L.videoDone} (.${ext.toUpperCase()})`);
    } catch (err) {
      showToast(err?.message || "No se pudo exportar el video");
    } finally {
      btn.disabled = false;
      wrap.style.display = "none";
      isExportingVideo = false;
    }
  }

  async function handleDownloadAllPng() {
    if (!window.PluxWrappedExport) return;
    const cityMap = NEXT_CITY_NAMES[currentLang] || NEXT_CITY_NAMES.es;
    for (let i = 0; i < 10; i++) {
      await window.PluxWrappedExport.downloadSlidePng(i, currentProfile, currentTheme, currentLang, tr(), cityMap);
      await new Promise((r) => setTimeout(r, 480));
    }
    showToast("10/10 PNG descargadas");
  }

  function buildSwatches() {
    const wrap = $("#theme-swatches");
    wrap.innerHTML = POSTER_THEMES.map((t, i) => `
      <button type="button" class="swatch-btn ${i === 0 ? "active" : ""}" data-theme-idx="${i}" title="${t.name}" aria-label="${t.name}" style="background:${t.swatch}"></button>
    `).join("");
    $$(".swatch-btn", wrap).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.themeIdx);
        currentTheme = POSTER_THEMES[idx];
        $$(".swatch-btn", wrap).forEach((b, i) => b.classList.toggle("active", i === idx));
        drawPoster();
      });
    });
  }

  function bindCardTilt() {
    const card = $("#passport-card");
    if (!card) return;
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  function bindEvents() {
    $("#btn-start").addEventListener("click", (e) => {
      e.stopPropagation();
      isAudioEnabled = true;
      playAudioSafe();
      goToSlide(1);
    });

    function hitNextDestLink(e) {
      if (currentSlide !== 7) return null;
      const link = $("#next-dest-link");
      if (!link) return null;
      const r = link.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        return link;
      }
      return null;
    }

    let downTime = 0, startX = 0, held = false;
    const onDown = (e) => {
      if (hitNextDestLink(e)) return;
      downTime = Date.now();
      startX = e.clientX;
      held = false;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => { held = true; setPaused(true); }, 210);
    };
    const onUp = (e, dir) => {
      clearTimeout(holdTimer);
      const link = hitNextDestLink(e);
      if (link) {
        e.stopPropagation();
        window.location.href = link.href;
        return;
      }
      if (held) { setPaused(false); return; }
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 46) { if (dx < 0) nextSlide(); else prevSlide(); return; }
      if (Date.now() - downTime < 260) { if (dir === "next") nextSlide(); else prevSlide(); }
    };

    $("#tap-prev").addEventListener("pointerdown", onDown);
    $("#tap-prev").addEventListener("pointerup", (e) => onUp(e, "prev"));
    $("#tap-prev").addEventListener("pointercancel", () => { clearTimeout(holdTimer); setPaused(false); });
    $("#tap-next").addEventListener("pointerdown", onDown);
    $("#tap-next").addEventListener("pointerup", (e) => onUp(e, "next"));
    $("#tap-next").addEventListener("pointercancel", () => { clearTimeout(holdTimer); setPaused(false); });

    $("#btn-pause").addEventListener("click", (e) => { e.stopPropagation(); setPaused(!isPaused); });
    $("#btn-sound").addEventListener("click", (e) => { e.stopPropagation(); toggleAudio(); });
    $("#rail-audio-btn")?.addEventListener("click", toggleAudio);

    $("#chrome-prev").addEventListener("click", prevSlide);
    $("#chrome-next").addEventListener("click", nextSlide);
    $("#btn-download-video").addEventListener("click", handleExportVideo);
    $("#btn-download-all-png").addEventListener("click", handleDownloadAllPng);
    $("#btn-download-poster").addEventListener("click", downloadPoster);
    $("#btn-share-poster").addEventListener("click", sharePoster);
    $("#btn-replay").addEventListener("click", () => goToSlide(0));

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") nextSlide();
      else if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === " ") { e.preventDefault(); setPaused(!isPaused); }
      else if (e.key === "m" || e.key === "M") toggleAudio();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && isAudioEnabled) audioEl.pause();
      else if (!document.hidden && isAudioEnabled) audioEl.play().catch(() => {});
    });
  }

  document.documentElement.lang = currentLang;
  if (!progressTrack) return;
  buildLangChips();
  if (!currentProfile) {
    applyEmptyStateLocale();
    if (emptyStateEl) emptyStateEl.style.display = "flex";
    tapZones.classList.add("disabled");
    nowPlayingBar.classList.add("hidden");
  } else {
    buildProgressBars();
    buildSwatches();
    renderAll();
    bindEvents();
    bindCardTilt();
    goToSlide(0);
    requestAnimationFrame(loop);
  }
})();
