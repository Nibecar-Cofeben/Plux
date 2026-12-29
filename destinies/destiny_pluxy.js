function _dpEsc(s){return s==null?'':String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');}
/* Newbery AI & Theme/Language Manager for Plux Destinies */
(function() {
  window.trackEvent = function(eventName, params = {}) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }
      console.log(`📊 [GA4 Event] ${eventName}`, params);
    } catch (e) {}
  };

  let currentLang = localStorage.getItem('Plux_Lang') || localStorage.getItem('plux_lang') || localStorage.getItem('lang') || localStorage.getItem('pluxUserLanguage') || 'es';
  let currentTheme = localStorage.getItem('Plux_Theme') || localStorage.getItem('PluxTheme') || 'theme-oscuro';

  const dict = {
    es: {
      back: 'Volver a Plux',
      planTrip: '🚀 Planear Viaje',
      themeTitle: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      chatFloatTitle: 'Hablar con Newbery',
      pageTitleSuffix: ' — Guía de Viaje e Itinerario | Plux',
      suggestedStay: 'Estadía Sugerida',
      bestTime: 'Mejor Época',
      currency: 'Moneda Local',
      language: 'Idioma',
      mustSeeHtml: 'Puntos <span>Imperdibles</span>',
      addTrip: '+ Añadir a mi viaje',
      readyTitle: '¿Listo para planear tu viaje a ',
      readyDesc: 'Organiza tus actividades con Newbery, la IA inteligente de Plux.',
      startPlanner: '✨ Comenzar itinerario en Plux',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. Todos los derechos reservados.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'en línea',
      pluxyGreeting: '¡Hola! Soy <strong>Newbery</strong> ✨. ¿En qué te ayudo para tu viaje a ',
      greetingSuffix: '? ¡Puedo darte recomendaciones personalizadas o crear tu itinerario completo!',
      pluxyPlaceholder: 'Pregúntale a Newbery...',
      thinking: '✨ Newbery está pensando...',
      btn3Days: '💡 ¿Qué ver en 3 días?',
      btnFood: '🍽️ Platos típicos',
      btnHotel: '🏨 Mejores zonas',
      btnTransport: '🚆 Cómo moverse',
      btnCreate: '🚀 Crear itinerario en Plux',
      aiFallback: (city) => `¡Excelente consulta sobre ${city}! Te sugiero explorar los puntos emblemáticos temprano en la mañana para evitar multitudes y probar la gastronomía típica al mediodía. ¿Quieres armar el itinerario de ${city} en Plux?`
    },
    en: {
      back: 'Back to Plux',
      planTrip: '🚀 Plan Trip',
      themeTitle: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      chatFloatTitle: 'Chat with Newbery',
      pageTitleSuffix: ' — Travel Guide & Itinerary | Plux',
      suggestedStay: 'Suggested Stay',
      bestTime: 'Best Time',
      currency: 'Local Currency',
      language: 'Language',
      mustSeeHtml: 'Must-See <span>Highlights</span>',
      addTrip: '+ Add to my trip',
      readyTitle: 'Ready to plan your trip to ',
      readyDesc: 'Organize your activities with Newbery, Plux\'s smart AI.',
      startPlanner: '✨ Start itinerary in Plux',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. All rights reserved.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'online',
      pluxyGreeting: 'Hello! I\'m <strong>Newbery</strong> ✨. How can I help with your trip to ',
      greetingSuffix: '? I can give you personalized tips or build your full itinerary!',
      pluxyPlaceholder: 'Ask Newbery...',
      thinking: '✨ Newbery is thinking...',
      btn3Days: '💡 What to see in 3 days?',
      btnFood: '🍽️ Local food',
      btnHotel: '🏨 Best areas to stay',
      btnTransport: '🚆 Transport tips',
      btnCreate: '🚀 Create itinerary in Plux',
      aiFallback: (city) => `Great question about ${city}! I recommend visiting the main landmarks early in the morning to skip crowds and enjoying local cuisine at midday. Want to build your ${city} itinerary in Plux?`
    },
    pt: {
      back: 'Voltar ao Plux',
      planTrip: '🚀 Planear Viagem',
      themeTitle: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      chatFloatTitle: 'Falar com Newbery',
      pageTitleSuffix: ' — Guia de Viagem e Roteiro | Plux',
      suggestedStay: 'Estadia Sugerida',
      bestTime: 'Melhor Época',
      currency: 'Moeda Local',
      language: 'Idioma',
      mustSeeHtml: 'Pontos <span>Imperdíveis</span>',
      addTrip: '+ Adicionar à viagem',
      readyTitle: 'Pronto para planear a sua viagem a ',
      readyDesc: 'Organize as suas atividades com o Newbery, a IA do Plux.',
      startPlanner: '✨ Começar itinerário no Plux',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. Todos os direitos reservados.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'online',
      pluxyGreeting: 'Olá! Sou o <strong>Newbery</strong> ✨. Como posso ajudar na sua viagem a ',
      greetingSuffix: '? Posso dar dicas personalizadas ou criar o seu itinerário completo!',
      pluxyPlaceholder: 'Pergunte ao Newbery...',
      thinking: '✨ Newbery está a pensar...',
      btn3Days: '💡 O que ver em 3 dias?',
      btnFood: '🍽️ Gastronomia local',
      btnHotel: '🏨 Melhores zonas',
      btnTransport: '🚆 Transporte',
      btnCreate: '🚀 Criar itinerário no Plux',
      aiFallback: (city) => `Ótima pergunta sobre ${city}! Sugiro visitar os principais pontos logo pela manhã para evitar filas e provar a gastronomia local ao almoço. Quer montar o seu roteiro de ${city} no Plux?`
    },
    fr: {
      back: 'Retour à Plux',
      planTrip: '🚀 Planifier le voyage',
      themeTitle: 'Thème',
      themeLight: 'Clair',
      themeDark: 'Sombre',
      chatFloatTitle: 'Parler avec Newbery',
      pageTitleSuffix: ' — Guide de Voyage & Itinéraire | Plux',
      suggestedStay: 'Séjour suggéré',
      bestTime: 'Meilleure période',
      currency: 'Devise locale',
      language: 'Langue',
      mustSeeHtml: 'Sites <span>Incontournables</span>',
      addTrip: '+ Ajouter au voyage',
      readyTitle: 'Prêt à planifier votre voyage à ',
      readyDesc: 'Organisez vos activités avec Newbery, l\'IA intelligente de Plux.',
      startPlanner: '✨ Démarrer l\'itinéraire sur Plux',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. Tous droits réservés.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'en ligne',
      pluxyGreeting: 'Bonjour ! Je suis <strong>Newbery</strong> ✨. Comment puis-je vous aider pour votre voyage à ',
      greetingSuffix: ' ? Je peux vous donner des conseils personnalisés ou créer votre itinéraire complet !',
      pluxyPlaceholder: 'Demander à Newbery...',
      thinking: '✨ Newbery réfléchit...',
      btn3Days: '💡 Que voir en 3 jours?',
      btnFood: '🍽️ Spécialités locales',
      btnHotel: '🏨 Meilleurs quartiers',
      btnTransport: '🚆 Transports',
      btnCreate: '🚀 Créer l\'itinéraire sur Plux',
      aiFallback: (city) => `Excellente question sur ${city} ! Je vous conseille de visiter les monuments emblématiques tôt le matin pour éviter la foule et de goûter la cuisine locale à midi. Voulez-vous créer votre itinéraire à ${city} sur Plux ?`
    },
    de: {
      back: 'Zurück zu Plux',
      planTrip: '🚀 Reise planen',
      themeTitle: 'Design',
      themeLight: 'Hell',
      themeDark: 'Dunkel',
      chatFloatTitle: 'Mit Newbery chatten',
      pageTitleSuffix: ' — Reiseführer & Reiseplan | Plux',
      suggestedStay: 'Empfohlener Aufenthalt',
      bestTime: 'Beste Reisezeit',
      currency: 'Währung',
      language: 'Sprache',
      mustSeeHtml: 'Absolute <span>Highlights</span>',
      addTrip: '+ Zur Reise hinzufügen',
      readyTitle: 'Bereit, deine Reise nach ',
      readyDesc: 'Organisiere deine Aktivitäten mit Newbery, der intelligenten KI von Plux.',
      startPlanner: '✨ Reiseplan auf Plux starten',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. Alle Rechte vorbehalten.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'online',
      pluxyGreeting: 'Hallo! Ich bin <strong>Newbery</strong> ✨. Wie kann ich dir bei deiner Reise nach ',
      greetingSuffix: ' helfen? Ich kann dir persönliche Tipps geben oder deinen kompletten Reiseplan erstellen!',
      pluxyPlaceholder: 'Frage Newbery...',
      thinking: '✨ Newbery denkt nach...',
      btn3Days: '💡 Was sieht man in 3 Tagen?',
      btnFood: '🍽️ Lokales Essen',
      btnHotel: '🏨 Beste Gegenden',
      btnTransport: '🚆 Verkehrsmittel',
      btnCreate: '🚀 Reiseplan auf Plux erstellen',
      aiFallback: (city) => `Tolle Frage zu ${city}! Ich empfehle, die wichtigsten Sehenswürdigkeiten früh am Morgen ohne Menschenmassen zu besuchen und mittags die lokale Küche zu probieren. Möchtest du deinen ${city}-Plan in Plux erstellen?`
    },
    it: {
      back: 'Torna a Plux',
      planTrip: '🚀 Pianifica viaggio',
      themeTitle: 'Tema',
      themeLight: 'Chiaro',
      themeDark: 'Scuro',
      chatFloatTitle: 'Parla con Newbery',
      pageTitleSuffix: ' — Guida di Viaggio e Itinerario | Plux',
      suggestedStay: 'Soggiorno consigliato',
      bestTime: 'Periodo migliore',
      currency: 'Valuta locale',
      language: 'Lingua',
      mustSeeHtml: 'Luoghi <span>Imperdibili</span>',
      addTrip: '+ Aggiungi al viaggio',
      readyTitle: 'Pronto a pianificare il tuo viaggio a ',
      readyDesc: 'Organizza le tue attività con Newbery, l\'IA intelligente di Plux.',
      startPlanner: '✨ Inizia itinerario su Plux',
      footerRights: '© 2026 Plux Travel · Nibecar Cofeben. Tutti i diritti riservati.',
      pluxyTitle: 'Newbery Assistant',
      onlineLabel: 'online',
      pluxyGreeting: 'Ciao! Sono <strong>Newbery</strong> ✨. Come posso aiutarti per il tuo viaggio a ',
      greetingSuffix: '? Posso darti consigli personalizzati o creare il tuo itinerario completo!',
      pluxyPlaceholder: 'Chiedi a Newbery...',
      thinking: '✨ Newbery sta pensando...',
      btn3Days: '💡 Cosa vedere in 3 giorni?',
      btnFood: '🍽️ Piatti tipici',
      btnHotel: '🏨 Zone migliori',
      btnTransport: '🚆 Come spostarsi',
      btnCreate: '🚀 Crea itinerario su Plux',
      aiFallback: (city) => `Ottima domanda su ${city}! Ti consiglio di visitare i monumenti principali la mattina presto per evitare la folla e provare la cucina tipica a pranzo. Vuoi creare l'itinerario di ${city} su Plux?`
    }
  };

  // Traducciones completas línea por línea para las 6 páginas estáticas de destinos
  const CITY_I18N = {
    barcelona: {
      es: {
        countryBadge: '🇪🇸 España',
        popBadge: 'Capital Modernista',
        cityName: 'Barcelona',
        heroSubtitle: 'La joya del Mediterráneo: arquitectura de Gaudí, el Barrio Gótico, playas urbanas y tapas inolvidables.',
        stats: ['3 - 5 Días', 'Mayo - Junio / Sep - Oct', 'Euro (€ EUR)', 'Español / Catalán'],
        sectionSubtitle: 'Maravillas modernistas y encanto mediterráneo.',
        cards: [
          { tag: 'Eixample', name: 'Basílica de la Sagrada Familia', desc: 'La cumbre de Antoni Gaudí. Un templo único con torres imponentes y vitrales de luz espectacular.' },
          { tag: 'Gràcia', name: 'Park Güell & Banco de Mosaicos', desc: 'Parque público con esculturas fantásticas de mosaicos y una vista panorámica privilegiada de la ciudad.' },
          { tag: 'Ciutat Vella', name: 'Barrio Gótico & Catedral', desc: 'Laberinto de callejuelas medievales, plazas con historia y tabernas de tapas auténticas.' }
        ]
      },
      en: {
        countryBadge: '🇪🇸 Spain',
        popBadge: 'Modernist Capital',
        cityName: 'Barcelona',
        heroSubtitle: 'The jewel of the Mediterranean: Gaudí\'s architecture, the Gothic Quarter, urban beaches, and unforgettable tapas.',
        stats: ['3 - 5 Days', 'May - June / Sep - Oct', 'Euro (€ EUR)', 'Spanish / Catalan'],
        sectionSubtitle: 'Modernist wonders and Mediterranean charm.',
        cards: [
          { tag: 'Eixample', name: 'Sagrada Família Basilica', desc: 'Antoni Gaudí\'s masterpiece. A one-of-a-kind temple with soaring towers and breathtaking stained-glass light.' },
          { tag: 'Gràcia', name: 'Park Güell & Mosaic Terrace', desc: 'Public park featuring whimsical mosaic sculptures and sweeping panoramic views over the city.' },
          { tag: 'Ciutat Vella', name: 'Gothic Quarter & Cathedral', desc: 'A maze of medieval alleys, historic squares, and authentic tapas taverns.' }
        ]
      },
      pt: {
        countryBadge: '🇪🇸 Espanha',
        popBadge: 'Capital Modernista',
        cityName: 'Barcelona',
        heroSubtitle: 'A joia do Mediterrâneo: arquitetura de Gaudí, Bairro Gótico, praias urbanas e tapas inesquecíveis.',
        stats: ['3 - 5 Dias', 'Maio - Junho / Set - Out', 'Euro (€ EUR)', 'Espanhol / Catalão'],
        sectionSubtitle: 'Maravilhas modernistas e encanto mediterrânico.',
        cards: [
          { tag: 'Eixample', name: 'Basílica da Sagrada Família', desc: 'O ápice de Antoni Gaudí. Um templo único com torres imponentes e vitrais espetaculares.' },
          { tag: 'Gràcia', name: 'Park Güell & Banco de Mosaicos', desc: 'Parque público com esculturas fantásticas em mosaico e vista panorâmica privilegiada da cidade.' },
          { tag: 'Ciutat Vella', name: 'Bairro Gótico & Catedral', desc: 'Labirinto de ruelas medievais, praças históricas e tabernas autênticas de tapas.' }
        ]
      },
      fr: {
        countryBadge: '🇪🇸 Espagne',
        popBadge: 'Capitale Moderniste',
        cityName: 'Barcelone',
        heroSubtitle: 'Le joyau de la Méditerranée : architecture de Gaudí, Quartier Gothique, plages urbaines et tapas inoubliables.',
        stats: ['3 - 5 Jours', 'Mai - Juin / Sep - Oct', 'Euro (€ EUR)', 'Espagnol / Catalan'],
        sectionSubtitle: 'Merveilles modernistes et charme méditerranéen.',
        cards: [
          { tag: 'Eixample', name: 'Basilique de la Sagrada Família', desc: 'Le chef-d\'œuvre d\'Antoni Gaudí. Un temple unique aux tours imposantes et aux vitraux éblouissants.' },
          { tag: 'Gràcia', name: 'Park Güell & Banc de Mosaïques', desc: 'Parc public aux sculptures fantastiques en mosaïque offrant une vue panoramique sur toute la ville.' },
          { tag: 'Ciutat Vella', name: 'Quartier Gothique & Cathédrale', desc: 'Dédale de ruelles médiévales, places chargées d\'histoire et bars à tapas authentiques.' }
        ]
      },
      de: {
        countryBadge: '🇪🇸 Spanien',
        popBadge: 'Hauptstadt des Modernisme',
        cityName: 'Barcelona',
        heroSubtitle: 'Das Juwel des Mittelmeers: Gaudís Architektur, das Gotische Viertel, Stadtstrände und unvergessliche Tapas.',
        stats: ['3 - 5 Tage', 'Mai - Juni / Sep - Okt', 'Euro (€ EUR)', 'Spanisch / Katalanisch'],
        sectionSubtitle: 'Modernistische Wunder und mediterraner Charme.',
        cards: [
          { tag: 'Eixample', name: 'Basilika Sagrada Família', desc: 'Antoni Gaudís Meisterwerk. Ein einzigartiger Tempel mit hohen Türmen und spektakulären Buntglasfenstern.' },
          { tag: 'Gràcia', name: 'Park Güell & Mosaikbank', desc: 'Öffentlicher Park mit fantastischen Mosaikskulpturen und herrlichem Panoramablick über die Stadt.' },
          { tag: 'Ciutat Vella', name: 'Gotisches Viertel & Kathedrale', desc: 'Ein Labyrinth aus mittelalterlichen Gassen, historischen Plätzen und authentischen Tapas-Bars.' }
        ]
      },
      it: {
        countryBadge: '🇪🇸 Spagna',
        popBadge: 'Capitale Modernista',
        cityName: 'Barcellona',
        heroSubtitle: 'Il gioiello del Mediterraneo: l\'architettura di Gaudí, il Quartiere Gotico, spiagge urbane e tapas indimenticabili.',
        stats: ['3 - 5 Giorni', 'Maggio - Giugno / Set - Ott', 'Euro (€ EUR)', 'Spagnolo / Catalano'],
        sectionSubtitle: 'Meraviglie moderniste e fascino mediterraneo.',
        cards: [
          { tag: 'Eixample', name: 'Basilica della Sagrada Família', desc: 'Il capolavoro di Antoni Gaudí. Un tempio unico con torri imponenti e vetrate spettacolari.' },
          { tag: 'Gràcia', name: 'Park Güell & Panchina di Mosaici', desc: 'Parco pubblico con sculture fantastiche a mosaico e una vista panoramica privilegiata sulla città.' },
          { tag: 'Ciutat Vella', name: 'Quartiere Gotico & Cattedrale', desc: 'Labirinto di vicoli medievali, piazze storiche e autentiche taverne di tapas.' }
        ]
      }
    },
    buenosaires: {
      es: {
        countryBadge: '🇦🇷 Argentina',
        popBadge: 'Destino #3 Popular',
        cityName: 'Buenos Aires',
        heroSubtitle: 'La París de Sudamérica: tango en directo, arquitectura neoclásica europea, pasiones futboleras y la mejor gastronomía argentina.',
        stats: ['4 - 7 Días', 'Marzo - Mayo / Sep - Nov', 'Peso Argentino ($ ARS)', 'Español (Rioplatense)'],
        sectionSubtitle: 'Atracciones icónicas que debes incluir en tu itinerario de Plux.',
        cards: [
          { tag: 'Centro / Av. 9 de Julio', name: 'Obelisco & Avenida Corrientes', desc: 'El monumento ícono de Buenos Aires. Recorre la avenida de los teatros, librerías abiertas de noche y pizzerías históricas.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'Pasaje peatonal repleto de conventillos multicolor, parejas bailando tango al aire libre y el estadio del club Boca Juniors.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'El barrio más moderno de la ciudad: rascacielos frente a los diques del río, gastronomía de primer nivel y el icónico Puente de la Mujer.' }
        ],
        extraSectionHtml: 'Gastronomía & <span>Cultura</span>',
        extraSectionSubtitle: 'Secretos locales para disfrutar tu estancia al máximo.',
        extraCards: [
          { tag: 'Asado Argentino', name: 'Parrillas Tradicionales', desc: 'Disfruta cortes como Ojo de Bife, Entraña y Choripán en Don Julio, La Cabrera o El Desnivel.' },
          { tag: 'Clásico Porteño', name: 'Pizza al Molde', desc: 'Prueba la abundante mozzarella en pizzerías clásicas como Guerrin, El Cuartito y Banchero.' },
          { tag: 'Patrimonio', name: 'Shows de Tango', desc: 'Disfruta de shows de tango profesionales en Rojo Tango o acude a milongas populares como La Catedral.' }
        ]
      },
      en: {
        countryBadge: '🇦🇷 Argentina',
        popBadge: '#3 Trending Destination',
        cityName: 'Buenos Aires',
        heroSubtitle: 'The Paris of South America: live tango, European neoclassical architecture, football passion, and world-class Argentine cuisine.',
        stats: ['4 - 7 Days', 'March - May / Sep - Nov', 'Argentine Peso ($ ARS)', 'Spanish (Rioplatense)'],
        sectionSubtitle: 'Iconic landmarks to include in your Plux itinerary.',
        cards: [
          { tag: 'Downtown / 9 de Julio Ave', name: 'Obelisco & Corrientes Avenue', desc: 'Buenos Aires\' iconic monument. Stroll along the theater avenue, late-night bookstores, and historic pizzerias.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'A colorful pedestrian street lined with painted tenements, open-air tango dancers, and the Boca Juniors stadium.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'The city\'s sleekest waterfront district: modern towers by the docks, top dining, and Calatrava\'s Puente de la Mujer.' }
        ],
        extraSectionHtml: 'Gastronomy & <span>Culture</span>',
        extraSectionSubtitle: 'Local secrets to make the most of your stay.',
        extraCards: [
          { tag: 'Argentine BBQ', name: 'Traditional Parrillas', desc: 'Savor ribeye, skirt steak, and choripán at renowned spots like Don Julio, La Cabrera, or El Desnivel.' },
          { tag: 'Porteño Classic', name: 'Deep-Pan Pizza', desc: 'Try generous mozzarella slices at historic pizzerias such as Guerrin, El Cuartito, and Banchero.' },
          { tag: 'Heritage', name: 'Tango Shows', desc: 'Experience professional tango shows at Rojo Tango or join lively local milongas like La Catedral.' }
        ]
      },
      pt: {
        countryBadge: '🇦🇷 Argentina',
        popBadge: 'Destino #3 Popular',
        cityName: 'Buenos Aires',
        heroSubtitle: 'A Paris da América do Sul: tango ao vivo, arquitetura neoclássica europeia, paixão pelo futebol e a melhor gastronomia argentina.',
        stats: ['4 - 7 Dias', 'Março - Maio / Set - Nov', 'Peso Argentino ($ ARS)', 'Espanhol (Rioplatense)'],
        sectionSubtitle: 'Atrações icônicas para incluir no seu roteiro do Plux.',
        cards: [
          { tag: 'Centro / Av. 9 de Julio', name: 'Obelisco & Avenida Corrientes', desc: 'O monumento símbolo de Buenos Aires. Percorra a avenida dos teatros, livrarias noturnas e pizzarias históricas.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'Rua de pedestres colorida com casarões típicos, dançarinos de tango ao ar livre e o estádio do Boca Juniors.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'O bairro mais moderno da cidade: arranha-céus às margens dos diques, alta gastronomia e a icônica Puente de la Mujer.' }
        ],
        extraSectionHtml: 'Gastronomia & <span>Cultura</span>',
        extraSectionSubtitle: 'Segredos locais para aproveitar ao máximo a sua estadia.',
        extraCards: [
          { tag: 'Churrasco Argentino', name: 'Parrillas Tradicionais', desc: 'Saboreie cortes como Bife Ancho, Entraña e Choripán no Don Julio, La Cabrera ou El Desnivel.' },
          { tag: 'Clássico Portenho', name: 'Pizza na Forma', desc: 'Prove a generosa muçarela em pizzarias clássicas como Guerrin, El Cuartito e Banchero.' },
          { tag: 'Patrimônio', name: 'Shows de Tango', desc: 'Assista a espetáculos profissionais no Rojo Tango ou visite milongas tradicionais como La Catedral.' }
        ]
      },
      fr: {
        countryBadge: '🇦🇷 Argentine',
        popBadge: 'Destination #3 Populaire',
        cityName: 'Buenos Aires',
        heroSubtitle: 'Le Paris de l\'Amérique du Sud : tango en direct, architecture néoclassique européenne, passion du football et gastronomie argentine.',
        stats: ['4 - 7 Jours', 'Mars - Mai / Sep - Nov', 'Peso Argentin ($ ARS)', 'Espagnol (Rioplatense)'],
        sectionSubtitle: 'Sites emblématiques à inclure dans votre itinéraire Plux.',
        cards: [
          { tag: 'Centre / Av. 9 de Julio', name: 'Obélisque & Avenue Corrientes', desc: 'Le monument emblématique de Buenos Aires. Découvrez l\'avenue des théâtres, les librairies nocturnes et les pizzerias historiques.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'Ruelle piétonne colorée, danseurs de tango en plein air et stade mythique du Boca Juniors.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'Le quartier le plus moderne : gratte-ciels face aux docks, gastronomie raffinée et le célèbre Pont de la Femme.' }
        ],
        extraSectionHtml: 'Gastronomie & <span>Culture</span>',
        extraSectionSubtitle: 'Secrets locaux pour profiter pleinement de votre séjour.',
        extraCards: [
          { tag: 'Asado Argentin', name: 'Parrillas Traditionnelles', desc: 'Dégustez ojo de bife, entraña et choripán chez Don Julio, La Cabrera ou El Desnivel.' },
          { tag: 'Classique Porteño', name: 'Pizza al Molde', desc: 'Goûtez la généreuse mozzarella des pizzerias historiques comme Guerrin, El Cuartito et Banchero.' },
          { tag: 'Patrimoine', name: 'Spectacles de Tango', desc: 'Assistez à un spectacle au Rojo Tango ou rejoignez des milongas locales comme La Catedral.' }
        ]
      },
      de: {
        countryBadge: '🇦🇷 Argentinien',
        popBadge: 'Top #3 Trendziel',
        cityName: 'Buenos Aires',
        heroSubtitle: 'Das Paris Südamerikas: Live-Tango, europäische neoklassizistische Architektur, Fußballleidenschaft und erstklassige Küche.',
        stats: ['4 - 7 Tage', 'März - Mai / Sep - Nov', 'Argentinischer Peso ($ ARS)', 'Spanisch (Rioplatense)'],
        sectionSubtitle: 'Ikonische Sehenswürdigkeiten für deinen Plux-Reiseplan.',
        cards: [
          { tag: 'Zentrum / Av. 9 de Julio', name: 'Obelisk & Avenida Corrientes', desc: 'Das Wahrzeichen von Buenos Aires. Entdecke die Theatermeile, Nachtbuchhandlungen und traditionelle Pizzerien.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'Bunte Fußgängerzone mit typischen Häusern, Straßentango und dem Stadion der Boca Juniors.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'Das modernste Viertel: Wolkenkratzer am Wasser, Spitzengastronomie und die berühmte Brücke.' }
        ],
        extraSectionHtml: 'Gastronomie & <span>Kultur</span>',
        extraSectionSubtitle: 'Lokale Geheimtipps für deinen Aufenthalt.',
        extraCards: [
          { tag: 'Argentinisches BBQ', name: 'Traditionelle Parrillas', desc: 'Genieße Ribeye, Entraña und Choripán im Don Julio, La Cabrera oder El Desnivel.' },
          { tag: 'Porteño-Klassiker', name: 'Pfannenpizza', desc: 'Probiere reichlich Mozzarella in Klassikern wie Guerrin, El Cuartito und Banchero.' },
          { tag: 'Kulturerbe', name: 'Tango-Shows', desc: 'Erlebe professionelle Shows im Rojo Tango oder besuche beliebte Milongas wie La Catedral.' }
        ]
      },
      it: {
        countryBadge: '🇦🇷 Argentina',
        popBadge: 'Destinazione #3 Popolare',
        cityName: 'Buenos Aires',
        heroSubtitle: 'La Parigi del Sudamerica: tango dal vivo, architettura neoclassica europea, passione calcistica e grande cucina argentina.',
        stats: ['4 - 7 Giorni', 'Marzo - Maggio / Set - Nov', 'Peso Argentino ($ ARS)', 'Spagnolo (Rioplatense)'],
        sectionSubtitle: 'Attrazioni iconiche da includere nel tuo itinerario Plux.',
        cards: [
          { tag: 'Centro / Av. 9 de Julio', name: 'Obelisco & Avenida Corrientes', desc: 'Il monumento simbolo di Buenos Aires. Passeggia tra teatri, librerie aperte di notte e pizzerie storiche.' },
          { tag: 'La Boca', name: 'Caminito & La Bombonera', desc: 'Vicolo pedonale colorato con ballerini di tango all\'aperto e il leggendario stadio del Boca Juniors.' },
          { tag: 'Puerto Madero', name: 'Puerto Madero & Puente de la Mujer', desc: 'Il quartiere più moderno: grattacieli sui moli, alta cucina e l\'iconico Ponte della Donna.' }
        ],
        extraSectionHtml: 'Gastronomia & <span>Cultura</span>',
        extraSectionSubtitle: 'Segreti locali per goderti al massimo il soggiorno.',
        extraCards: [
          { tag: 'Asado Argentino', name: 'Parrillas Tradizionali', desc: 'Gusta tagli come Ojo de Bife, Entraña e Choripán da Don Julio, La Cabrera o El Desnivel.' },
          { tag: 'Classico Porteño', name: 'Pizza al Tegamino', desc: 'Assaggia l\'abbondante mozzarella in pizzerie storiche come Guerrin, El Cuartito e Banchero.' },
          { tag: 'Patrimonio', name: 'Spettacoli di Tango', desc: 'Assisti a show professionali al Rojo Tango o partecipa a milonghe popolari come La Catedral.' }
        ]
      }
    },
    nuevayork: {
      es: {
        countryBadge: '🇺🇸 EE.UU.',
        popBadge: 'La Ciudad que Nunca Duerme',
        cityName: 'Nueva York',
        heroSubtitle: 'La capital del mundo: rascacielos legendarios, Central Park, musicales de Broadway y cultura global.',
        stats: ['4 - 7 Días', 'Sep - Nov / Diciembre', 'Dólar ($ USD)', 'Inglés'],
        sectionSubtitle: 'Atracciones icónicas de Manhattan y Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'El centro neurálgico de luces de neón gigantes, energía nocturna y los mejores teatros musicales de Broadway.' },
          { tag: 'Manhattan Central', name: 'Central Park', desc: 'El legendario parque urbano de 340 hectáreas con praderas verdes, fuentes, puentes de película y pistas de hielo.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Puente de Brooklyn & DUMBO', desc: 'Camina por la pasarela de madera del puente al atardecer y toma las mejores fotos del skyline de Manhattan.' }
        ]
      },
      en: {
        countryBadge: '🇺🇸 USA',
        popBadge: 'The City That Never Sleeps',
        cityName: 'New York',
        heroSubtitle: 'The capital of the world: legendary skyscrapers, Central Park, Broadway musicals, and global culture.',
        stats: ['4 - 7 Days', 'Sep - Nov / December', 'US Dollar ($ USD)', 'English'],
        sectionSubtitle: 'Iconic attractions in Manhattan and Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'The dazzling hub of giant neon billboards, nightlife energy, and world-famous Broadway musical theaters.' },
          { tag: 'Central Manhattan', name: 'Central Park', desc: 'The legendary 843-acre urban park with lush lawns, fountains, movie-famous bridges, and winter ice rinks.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Brooklyn Bridge & DUMBO', desc: 'Walk across the wooden bridge walkway at sunset and capture unforgettable photos of the Manhattan skyline.' }
        ]
      },
      pt: {
        countryBadge: '🇺🇸 EUA',
        popBadge: 'A Cidade que Nunca Dorme',
        cityName: 'Nova York',
        heroSubtitle: 'A capital do mundo: arranha-céus lendários, Central Park, musicais da Broadway e cultura global.',
        stats: ['4 - 7 Dias', 'Set - Nov / Dezembro', 'Dólar ($ USD)', 'Inglês'],
        sectionSubtitle: 'Atrações icônicas de Manhattan e Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'O centro vibrante de letreiros luminosos gigantes, energia noturna e os melhores teatros da Broadway.' },
          { tag: 'Manhattan Central', name: 'Central Park', desc: 'O lendário parque urbano com gramados verdes, fontes, pontes de cinema e pistas de patinação no gelo.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Ponte do Brooklyn & DUMBO', desc: 'Caminhe pela passarela de madeira ao pôr do sol e tire as melhores fotos do skyline de Manhattan.' }
        ]
      },
      fr: {
        countryBadge: '🇺🇸 États-Unis',
        popBadge: 'La Ville qui ne Dort Jamais',
        cityName: 'New York',
        heroSubtitle: 'La capitale du monde : gratte-ciels légendaires, Central Park, comédies musicales de Broadway et culture mondiale.',
        stats: ['4 - 7 Jours', 'Sep - Nov / Décembre', 'Dollar ($ USD)', 'Anglais'],
        sectionSubtitle: 'Attractions emblématiques de Manhattan et Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'Le cœur vibrant aux néons géants, à l\'énergie nocturne et aux célèbres théâtres de Broadway.' },
          { tag: 'Manhattan Central', name: 'Central Park', desc: 'Le légendaire parc urbain de 340 hectares avec ses pelouses, fontaines, ponts de cinéma et patinoires.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Pont de Brooklyn & DUMBO', desc: 'Traversez la passerelle en bois au coucher du soleil et photographiez la skyline de Manhattan.' }
        ]
      },
      de: {
        countryBadge: '🇺🇸 USA',
        popBadge: 'Die Stadt, die niemals schläft',
        cityName: 'New York',
        heroSubtitle: 'Die Hauptstadt der Welt: legendäre Wolkenkratzer, Central Park, Broadway-Musicals und globale Kultur.',
        stats: ['4 - 7 Tage', 'Sep - Nov / Dezember', 'US-Dollar ($ USD)', 'Englisch'],
        sectionSubtitle: 'Ikonische Highlights in Manhattan und Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'Das pulsierende Zentrum aus riesigen Leuchtreklamen, Nachtleben und berühmten Broadway-Theatern.' },
          { tag: 'Central Manhattan', name: 'Central Park', desc: 'Der legendäre 340 Hektar große Stadtpark mit Wiesen, Brunnen, Filmbrücken und Eisbahnen.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Brooklyn Bridge & DUMBO', desc: 'Spaziere bei Sonnenuntergang über den Holzsteg und fotografiere die Skyline von Manhattan.' }
        ]
      },
      it: {
        countryBadge: '🇺🇸 USA',
        popBadge: 'La Città che non Dorme Mai',
        cityName: 'New York',
        heroSubtitle: 'La capitale del mondo: grattacieli leggendari, Central Park, musical di Broadway e cultura globale.',
        stats: ['4 - 7 Giorni', 'Set - Nov / Dicembre', 'Dollaro ($ USD)', 'Inglese'],
        sectionSubtitle: 'Attrazioni iconiche di Manhattan e Brooklyn.',
        cards: [
          { tag: 'Midtown Manhattan', name: 'Times Square & Broadway', desc: 'Il cuore pulsante tra luci al neon giganti, vita notturna e i migliori teatri musicali di Broadway.' },
          { tag: 'Manhattan Centrale', name: 'Central Park', desc: 'Il leggendario parco urbano con prati verdi, fontane, ponti da film e piste di pattinaggio.' },
          { tag: 'Brooklyn & Lower Manhattan', name: 'Ponte di Brooklyn & DUMBO', desc: 'Passeggia sulla passerella in legno al tramonto e scatta le migliori foto dello skyline di Manhattan.' }
        ]
      }
    },
    paris: {
      es: {
        countryBadge: '🇫🇷 Francia',
        popBadge: 'La Ciudad de la Luz',
        cityName: 'París',
        heroSubtitle: 'Romanticismo puro: la majestuosa Torre Eiffel, el Museo del Louvre, paseos por el Río Sena y la mejor gastronomía francesa.',
        stats: ['4 - 6 Días', 'Mayo - Junio / Sep - Oct', 'Euro (€ EUR)', 'Francés'],
        sectionSubtitle: 'Los tesoros más emblemáticos de la capital francesa.',
        cards: [
          { tag: 'Champ de Mars', name: 'Torre Eiffel & Jardines del Trocadero', desc: 'El símbolo universal de Francia. Disfruta de la vista panorámica desde la cima y del espectáculo nocturno de luces.' },
          { tag: '1er Arrondissement', name: 'Museo del Louvre & Pirámide', desc: 'El museo de arte más importante del planeta, hogar de la Gioconda y la Venus de Milo.' },
          { tag: '8º Arrondissement', name: 'Arco del Triunfo & Campos Elíseos', desc: 'El monumento militar más icónico napoleónico y la avenida más distinguida de París llena de tiendas elegantes.' }
        ]
      },
      en: {
        countryBadge: '🇫🇷 France',
        popBadge: 'The City of Light',
        cityName: 'Paris',
        heroSubtitle: 'Pure romance: the majestic Eiffel Tower, the Louvre Museum, Seine river cruises, and world-renowned French cuisine.',
        stats: ['4 - 6 Days', 'May - June / Sep - Oct', 'Euro (€ EUR)', 'French'],
        sectionSubtitle: 'The most iconic treasures of the French capital.',
        cards: [
          { tag: 'Champ de Mars', name: 'Eiffel Tower & Trocadéro Gardens', desc: 'France\'s universal symbol. Enjoy panoramic views from the summit and the sparkling nightly light show.' },
          { tag: '1st Arrondissement', name: 'Louvre Museum & Glass Pyramid', desc: 'The world\'s premier art museum, home to the Mona Lisa and the Venus de Milo.' },
          { tag: '8th Arrondissement', name: 'Arc de Triomphe & Champs-Élysées', desc: 'Paris\' iconic Napoleonic monument and its most prestigious avenue lined with luxury boutiques.' }
        ]
      },
      pt: {
        countryBadge: '🇫🇷 França',
        popBadge: 'A Cidade Luz',
        cityName: 'Paris',
        heroSubtitle: 'Romantismo puro: a majestosa Torre Eiffel, o Museu do Louvre, passeios pelo Rio Sena e a melhor gastronomia francesa.',
        stats: ['4 - 6 Dias', 'Maio - Junho / Set - Out', 'Euro (€ EUR)', 'Francês'],
        sectionSubtitle: 'Os tesouros mais emblemáticos da capital francesa.',
        cards: [
          { tag: 'Champ de Mars', name: 'Torre Eiffel & Jardins do Trocadéro', desc: 'O símbolo universal da França. Aprecie a vista panorâmica do topo e o espetáculo noturno de luzes.' },
          { tag: '1º Arrondissement', name: 'Museu do Louvre & Pirâmide', desc: 'O museu de arte mais importante do planeta, lar da Mona Lisa e da Vênus de Milo.' },
          { tag: '8º Arrondissement', name: 'Arco do Triunfo & Champs-Élysées', desc: 'O monumento napoleônico mais icônico e a avenida mais elegante de Paris.' }
        ]
      },
      fr: {
        countryBadge: '🇫🇷 France',
        popBadge: 'La Ville Lumière',
        cityName: 'Paris',
        heroSubtitle: 'Romantisme pur : l\'imposante Tour Eiffel, le Musée du Louvre, croisières sur la Seine et haute gastronomie française.',
        stats: ['4 - 6 Jours', 'Mai - Juin / Sep - Oct', 'Euro (€ EUR)', 'Français'],
        sectionSubtitle: 'Les trésors les plus emblématiques de la capitale française.',
        cards: [
          { tag: 'Champ de Mars', name: 'Tour Eiffel & Jardins du Trocadéro', desc: 'Le symbole universel de la France. Profitez de la vue panoramique et du scintillement nocturne.' },
          { tag: '1er Arrondissement', name: 'Musée du Louvre & Pyramide', desc: 'Le plus célèbre musée d\'art du monde, abritant La Joconde et la Vénus de Milo.' },
          { tag: '8e Arrondissement', name: 'Arc de Triomphe & Champs-Élysées', desc: 'L\'arc napoléonien emblématique et la plus prestigieuse avenue de Paris.' }
        ]
      },
      de: {
        countryBadge: '🇫🇷 Frankreich',
        popBadge: 'Stadt der Lichter',
        cityName: 'Paris',
        heroSubtitle: 'Pure Romantik: der majestätische Eiffelturm, der Louvre, Bootsfahrten auf der Seine und feinste französische Küche.',
        stats: ['4 - 6 Tage', 'Mai - Juni / Sep - Okt', 'Euro (€ EUR)', 'Französisch'],
        sectionSubtitle: 'Die berühmtesten Schätze der französischen Hauptstadt.',
        cards: [
          { tag: 'Champ de Mars', name: 'Eiffelturm & Trocadéro-Gärten', desc: 'Das Wahrzeichen Frankreichs. Genieße den Panoramablick von der Spitze und die abendliche Lichtershow.' },
          { tag: '1. Arrondissement', name: 'Louvre-Museum & Glaspyramide', desc: 'Das bedeutendste Kunstmuseum der Welt, Heimat der Mona Lisa und der Venus von Milo.' },
          { tag: '8. Arrondissement', name: 'Triumphbogen & Champs-Élysées', desc: 'Das berühmte napoleonische Monument und die prachtvollste Flaniermeile von Paris.' }
        ]
      },
      it: {
        countryBadge: '🇫🇷 Francia',
        popBadge: 'La Città delle Luci',
        cityName: 'Parigi',
        heroSubtitle: 'Romanticismo puro: la maestosa Torre Eiffel, il Museo del Louvre, gite sulla Senna e la migliore cucina francese.',
        stats: ['4 - 6 Giorni', 'Maggio - Giugno / Set - Ott', 'Euro (€ EUR)', 'Francese'],
        sectionSubtitle: 'I tesori più emblematici della capitale francese.',
        cards: [
          { tag: 'Champ de Mars', name: 'Torre Eiffel & Giardini del Trocadéro', desc: 'Il simbolo universale della Francia. Ammira la vista panoramica dalla cima e lo spettacolo notturno di luci.' },
          { tag: '1° Arrondissement', name: 'Museo del Louvre & Piramide', desc: 'Il museo d\'arte più importante al mondo, casa della Gioconda e della Venere di Milo.' },
          { tag: '8° Arrondissement', name: 'Arco di Trionfo & Campi Elisi', desc: 'Il monumento napoleonico più iconico e il viale più elegante di Parigi.' }
        ]
      }
    },
    roma: {
      es: {
        countryBadge: '🇮🇹 Italia',
        popBadge: 'Destino #1 Histórico',
        cityName: 'Roma',
        heroSubtitle: 'La Ciudad Eterna: milenios de historia imperial, el Vaticano, la Fontana di Trevi y la auténtica gastronomía italiana.',
        stats: ['3 - 5 Días', 'Abril - Junio / Sep - Oct', 'Euro (€ EUR)', 'Italiano'],
        sectionSubtitle: 'Monumentos antiguos y museos al aire libre.',
        cards: [
          { tag: 'Centro Histórico', name: 'Coliseo Romano & Foro Romano', desc: 'El anfiteatro más famoso de la historia clásica y las ruinas del antiguo corazón político del Imperio Romano.' },
          { tag: 'Ciudad del Vaticano', name: 'Basílica de San Pedro & Capilla Sixtina', desc: 'Contempla la cúpula de San Pedro y los frescos inmortales de Miguel Ángel en los Museos Vaticanos.' },
          { tag: 'Trevi', name: 'Fontana di Trevi & Plaza de España', desc: 'Lanza una moneda a la fuente barroca más icónica del mundo para asegurar tu regreso a Roma.' }
        ]
      },
      en: {
        countryBadge: '🇮🇹 Italy',
        popBadge: '#1 Historic Destination',
        cityName: 'Rome',
        heroSubtitle: 'The Eternal City: millennia of imperial history, the Vatican, the Trevi Fountain, and authentic Italian cuisine.',
        stats: ['3 - 5 Days', 'April - June / Sep - Oct', 'Euro (€ EUR)', 'Italian'],
        sectionSubtitle: 'Ancient monuments and open-air museums.',
        cards: [
          { tag: 'Historic Center', name: 'Roman Colosseum & Roman Forum', desc: 'Classical history\'s most famous amphitheater alongside the ruins of the Roman Empire\'s political heart.' },
          { tag: 'Vatican City', name: 'St. Peter\'s Basilica & Sistine Chapel', desc: 'Admire St. Peter\'s dome and Michelangelo\'s immortal frescoes inside the Vatican Museums.' },
          { tag: 'Trevi', name: 'Trevi Fountain & Spanish Steps', desc: 'Toss a coin into the world\'s most iconic Baroque fountain to ensure your return to Rome.' }
        ]
      },
      pt: {
        countryBadge: '🇮🇹 Itália',
        popBadge: 'Destino #1 Histórico',
        cityName: 'Roma',
        heroSubtitle: 'A Cidade Eterna: milênios de história imperial, o Vaticano, a Fontana di Trevi e a autêntica gastronomia italiana.',
        stats: ['3 - 5 Dias', 'Abril - Junho / Set - Out', 'Euro (€ EUR)', 'Italiano'],
        sectionSubtitle: 'Monumentos antigos e museus a céu aberto.',
        cards: [
          { tag: 'Centro Histórico', name: 'Coliseu Romano & Fórum Romano', desc: 'O anfiteatro mais famoso da antiguidade clássica e as ruínas do coração político do Império Romano.' },
          { tag: 'Cidade do Vaticano', name: 'Basílica de São Pedro & Capela Sistina', desc: 'Contemple a cúpula de São Pedro e os afrescos imortais de Michelangelo nos Museus do Vaticano.' },
          { tag: 'Trevi', name: 'Fontana di Trevi & Praça de Espanha', desc: 'Jogue uma moeda na fonte barroca mais icônica do mundo para garantir o seu retorno a Roma.' }
        ]
      },
      fr: {
        countryBadge: '🇮🇹 Italie',
        popBadge: 'Destination #1 Historique',
        cityName: 'Rome',
        heroSubtitle: 'La Ville Éternelle : des millénaires d\'histoire impériale, le Vatican, la fontaine de Trevi et la cuisine italienne authentique.',
        stats: ['3 - 5 Jours', 'Avril - Juin / Sep - Oct', 'Euro (€ EUR)', 'Italien'],
        sectionSubtitle: 'Monuments antiques et musées à ciel ouvert.',
        cards: [
          { tag: 'Centre Historique', name: 'Colisée & Forum Romain', desc: 'Le plus célèbre amphithéâtre de l\'Antiquité et les ruines du cœur politique de l\'Empire romain.' },
          { tag: 'Cité du Vatican', name: 'Basilique Saint-Pierre & Chapelle Sixtine', desc: 'Admirez la coupole de Saint-Pierre et les fresques immortelles de Michel-Ange aux musées du Vatican.' },
          { tag: 'Trevi', name: 'Fontaine de Trevi & Place d\'Espagne', desc: 'Jetez une pièce dans la fontaine baroque la plus célèbre du monde pour assurer votre retour à Rome.' }
        ]
      },
      de: {
        countryBadge: '🇮🇹 Italien',
        popBadge: 'Top #1 Geschichtsziel',
        cityName: 'Rom',
        heroSubtitle: 'Die Ewige Stadt: Jahrtausende Kaisergeschichte, der Vatikan, der Trevi-Brunnen und authentische italienische Küche.',
        stats: ['3 - 5 Tage', 'April - Juni / Sep - Okt', 'Euro (€ EUR)', 'Italienisch'],
        sectionSubtitle: 'Antike Monumente und Freilichtmuseen.',
        cards: [
          { tag: 'Historisches Zentrum', name: 'Kolosseum & Forum Romanum', desc: 'Das berühmteste Amphitheater der Antike und die Ruinen des politischen Zentrums des Römischen Reiches.' },
          { tag: 'Vatikanstadt', name: 'Petersdom & Sixtinische Kapelle', desc: 'Bestauene die Kuppel des Petersdoms und Michelangelos unsterbliche Fresken in den Vatikanischen Museen.' },
          { tag: 'Trevi', name: 'Trevi-Brunnen & Spanische Treppe', desc: 'Wirf eine Münze in den berühmtesten Barockbrunnen der Welt, um nach Rom zurückzukehren.' }
        ]
      },
      it: {
        countryBadge: '🇮🇹 Italia',
        popBadge: 'Destinazione #1 Storica',
        cityName: 'Roma',
        heroSubtitle: 'La Città Eterna: millenni di storia imperiale, il Vaticano, la Fontana di Trevi e l\'autentica cucina italiana.',
        stats: ['3 - 5 Giorni', 'Aprile - Giugno / Set - Ott', 'Euro (€ EUR)', 'Italiano'],
        sectionSubtitle: 'Monumenti antichi e musei a cielo aperto.',
        cards: [
          { tag: 'Centro Storico', name: 'Colosseo & Foro Romano', desc: 'L\'anfiteatro più famoso della storia classica e le rovine dell\'antico cuore politico dell\'Impero Romano.' },
          { tag: 'Città del Vaticano', name: 'Basilica di San Pietro & Cappella Sistina', desc: 'Ammira la cupola di San Pietro e gli affreschi immortali di Michelangelo nei Musei Vaticani.' },
          { tag: 'Trevi', name: 'Fontana di Trevi & Piazza di Spagna', desc: 'Lancia una moneta nella fontana barocca più iconica del mondo per assicurarti il ritorno a Roma.' }
        ]
      }
    },
    tokio: {
      es: {
        countryBadge: '🇯🇵 Japón',
        popBadge: 'Futuro & Tradición',
        cityName: 'Tokio',
        heroSubtitle: 'La metrópolis del futuro: neones gigantes, cultura otaku, rascacielos vanguardistas y gastronomía galardonada.',
        stats: ['5 - 9 Días', 'Marzo - Mayo (Sakura)', 'Yen Japonés (¥ JPY)', 'Japonés'],
        sectionSubtitle: 'Atracciones principales para añadir a tu mapa de Plux.',
        cards: [
          { tag: 'Shibuya', name: 'Cruce de Shibuya & Hachiko', desc: 'El cruce peatonal más concurrido del mundo con pantallas gigantes y la mítica estatua del perro Hachiko.' },
          { tag: 'Asakusa', name: 'Templo Senso-ji & Nakamise', desc: 'El templo budista más antiguo de la ciudad con su imponente linterna roja Kaminarimon y puestos de mercado tradicional.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Distrito tecnológico y meca de la cultura anime, manga, videojuegos retro y salones arcade de múltiples plantas.' }
        ]
      },
      en: {
        countryBadge: '🇯🇵 Japan',
        popBadge: 'Future & Tradition',
        cityName: 'Tokyo',
        heroSubtitle: 'The metropolis of the future: towering neon lights, otaku culture, cutting-edge skyscrapers, and Michelin-starred dining.',
        stats: ['5 - 9 Days', 'March - May (Sakura)', 'Japanese Yen (¥ JPY)', 'Japanese'],
        sectionSubtitle: 'Top attractions to add to your Plux map.',
        cards: [
          { tag: 'Shibuya', name: 'Shibuya Crossing & Hachiko', desc: 'The world\'s busiest pedestrian scramble surrounded by giant screens and the legendary statue of Hachiko.' },
          { tag: 'Asakusa', name: 'Senso-ji Temple & Nakamise', desc: 'Tokyo\'s oldest Buddhist temple featuring the iconic red Kaminarimon lantern and traditional market stalls.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Tech district and global mecca for anime, manga, retro video games, and multi-story arcade halls.' }
        ]
      },
      pt: {
        countryBadge: '🇯🇵 Japão',
        popBadge: 'Futuro & Tradição',
        cityName: 'Tóquio',
        heroSubtitle: 'A metrópole do futuro: néons gigantes, cultura otaku, arranha-céus vanguardistas e gastronomia premiada.',
        stats: ['5 - 9 Dias', 'Março - Maio (Sakura)', 'Iene Japonês (¥ JPY)', 'Japonês'],
        sectionSubtitle: 'Principais atrações para adicionar ao seu mapa no Plux.',
        cards: [
          { tag: 'Shibuya', name: 'Cruzamento de Shibuya & Hachiko', desc: 'A travessia de pedestres mais movimentada do mundo com telas gigantes e a mítica estátua do cão Hachiko.' },
          { tag: 'Asakusa', name: 'Templo Senso-ji & Nakamise', desc: 'O templo budista mais antigo da cidade com sua imponente lanterna vermelha Kaminarimon e lojas tradicionais.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Distrito tecnológico e meca da cultura anime, manga, videogames retrô e fliperamas de vários andares.' }
        ]
      },
      fr: {
        countryBadge: '🇯🇵 Japon',
        popBadge: 'Futur & Tradition',
        cityName: 'Tokyo',
        heroSubtitle: 'La métropole du futur : néons géants, culture otaku, gratte-ciels avant-gardistes et gastronomie étoilée.',
        stats: ['5 - 9 Jours', 'Mars - Mai (Sakura)', 'Yen Japonais (¥ JPY)', 'Japonais'],
        sectionSubtitle: 'Attractions incontournables à ajouter à votre carte Plux.',
        cards: [
          { tag: 'Shibuya', name: 'Carrefour de Shibuya & Hachiko', desc: 'Le passage piéton le plus fréquenté au monde avec ses écrans géants et la statue mythique du chien Hachiko.' },
          { tag: 'Asakusa', name: 'Temple Senso-ji & Nakamise', desc: 'Le plus ancien temple bouddhiste de la ville avec sa grande lanterne rouge Kaminarimon et son marché traditionnel.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Quartier technologique et haut lieu de la culture anime, manga, jeux vidéo rétro et salles d\'arcade.' }
        ]
      },
      de: {
        countryBadge: '🇯🇵 Japan',
        popBadge: 'Zukunft & Tradition',
        cityName: 'Tokio',
        heroSubtitle: 'Die Metropole der Zukunft: riesige Neonlichter, Otaku-Kultur, futuristische Wolkenkratzer und Sternegastronomie.',
        stats: ['5 - 9 Tage', 'März - Mai (Sakura)', 'Japanischer Yen (¥ JPY)', 'Japanisch'],
        sectionSubtitle: 'Top-Attraktionen für deine Plux-Karte.',
        cards: [
          { tag: 'Shibuya', name: 'Shibuya-Kreuzung & Hachiko', desc: 'Die belebteste Fußgängerkreuzung der Welt mit riesigen Bildschirmen und der berühmten Hachiko-Statue.' },
          { tag: 'Asakusa', name: 'Senso-ji-Tempel & Nakamise', desc: 'Tokios ältester buddhistischer Tempel mit der großen roten Kaminarimon-Laterne und traditionellen Ständen.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Technikviertel und Mekka für Anime, Manga, Retro-Videospiele und mehrstöckige Spielhallen.' }
        ]
      },
      it: {
        countryBadge: '🇯🇵 Giappone',
        popBadge: 'Futuro & Tradizione',
        cityName: 'Tokyo',
        heroSubtitle: 'La metropoli del futuro: neon giganti, cultura otaku, grattacieli avveniristici e gastronomia stellata.',
        stats: ['5 - 9 Giorni', 'Marzo - Maggio (Sakura)', 'Yen Giapponese (¥ JPY)', 'Giapponese'],
        sectionSubtitle: 'Attrazioni principali da aggiungere alla tua mappa Plux.',
        cards: [
          { tag: 'Shibuya', name: 'Incrocio di Shibuya & Hachiko', desc: 'L\'attraversamento pedonale più affollato del mondo con schermi giganti e la mitica statua del cane Hachiko.' },
          { tag: 'Asakusa', name: 'Tempio Senso-ji & Nakamise', desc: 'Il tempio buddista più antico della città con la sua grande lanterna rossa Kaminarimon e le bancarelle storiche.' },
          { tag: 'Akihabara', name: 'Akihabara Electric Town', desc: 'Distretto tecnologico e mecca mondiale per anime, manga, videogiochi retrò e sale arcade multipiano.' }
        ]
      }
    }
  };

  function setTheme(t) {
    if (!t) t = 'theme-oscuro';
    if (!t.startsWith('theme-')) t = 'theme-' + t;
    currentTheme = t;
    localStorage.setItem('Plux_Theme', t);
    localStorage.setItem('PluxTheme', t);

    document.body.classList.remove(
      'theme-claro', 'theme-oscuro', 'theme-tokyo',
      'theme-grid', 'theme-starship', 'theme-terminal', 'theme-ares', 'theme-minecraft'
    );
    document.body.classList.add(t);

    document.querySelectorAll('.theme-option').forEach(opt => {
      const optTheme = opt.getAttribute('data-theme') || opt.dataset.theme;
      opt.classList.toggle('active', optTheme === t);
    });

    const td = document.getElementById('themeDropdown');
    if (td) {
      td.classList.remove('show');
      td.style.display = 'none';
    }
  }
  window.setTheme = setTheme;

  function setLanguage(lang) {
    if (!lang || !dict[lang]) lang = 'es';
    currentLang = lang;
    localStorage.setItem('Plux_Lang', lang);
    localStorage.setItem('plux_lang', lang);
    localStorage.setItem('lang', lang);
    localStorage.setItem('pluxUserLanguage', lang);
    document.documentElement.lang = lang;

    document.body.classList.remove('lang-es', 'lang-en', 'lang-fr', 'lang-de', 'lang-it', 'lang-pt');
    document.body.classList.add(`lang-${lang}`);

    document.querySelectorAll('.lang-option').forEach(opt => {
      const optLang = opt.getAttribute('data-lang') || opt.dataset.lang;
      opt.classList.toggle('active', optLang === lang);
    });

    const langBtn = document.getElementById('langButton');
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    const ld = document.getElementById('langDropdown');
    if (ld) {
      ld.classList.remove('show');
      ld.style.display = 'none';
    }

    updateTextTranslations();
    if (!window._pluxyHasUserMessages) {
      renderInitialPluxyGreeting();
    }
  }
  window.setLanguage = setLanguage;

  function toggleLangDropdown(e) {
    if (e) {
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
      if (typeof e.preventDefault === 'function') e.preventDefault();
    }
    const ld = document.getElementById('langDropdown');
    const td = document.getElementById('themeDropdown');
    if (td) {
      td.classList.remove('show');
      td.style.display = 'none';
    }
    if (ld) {
      const isVisible = ld.classList.contains('show') || ld.style.display === 'flex';
      if (isVisible) {
        ld.classList.remove('show');
        ld.style.display = 'none';
      } else {
        ld.classList.add('show');
        ld.style.display = 'flex';
      }
    }
  }
  window.toggleLangDropdown = toggleLangDropdown;

  function toggleThemeDropdown(e) {
    if (e) {
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
      if (typeof e.preventDefault === 'function') e.preventDefault();
    }
    const ld = document.getElementById('langDropdown');
    const td = document.getElementById('themeDropdown');
    if (ld) {
      ld.classList.remove('show');
      ld.style.display = 'none';
    }
    if (td) {
      const isVisible = td.classList.contains('show') || td.style.display === 'flex';
      if (isVisible) {
        td.classList.remove('show');
        td.style.display = 'none';
      } else {
        td.classList.add('show');
        td.style.display = 'flex';
      }
    }
  }
  window.toggleThemeDropdown = toggleThemeDropdown;

  function updateTextTranslations() {
    const t = dict[currentLang] || dict.es;
    // Auto-detectar ciudad desde URL si no se pasó (para funcionar 100% bajo CSP sin scripts inline)
    if (!window.destinyCitySlug && typeof window !== 'undefined' && window.location) {
      const m = (window.location.pathname || '').match(/\/destinies\/([a-z0-9_-]+)/i);
      if (m && m[1] && CITY_I18N[m[1].toLowerCase()]) {
        window.destinyCitySlug = m[1].toLowerCase();
      }
    }
    const slug = window.destinyCitySlug || '';
    const cityPack = CITY_I18N[slug] && (CITY_I18N[slug][currentLang] || CITY_I18N[slug].es);
    const localizedCityName = cityPack ? cityPack.cityName : (window.destinyCityName || '');

    const backBtn = document.querySelector('#navBackText');
    if (backBtn) backBtn.textContent = t.back;

    const planBtn = document.querySelector('#navPlanText');
    if (planBtn) planBtn.textContent = t.planTrip;

    const langBtn = document.getElementById('langButton');
    if (langBtn) langBtn.setAttribute('title', t.language);

    const themeBtn = document.getElementById('themeButton');
    if (themeBtn) themeBtn.setAttribute('title', t.themeTitle);

    const lightOpt = document.querySelector('.theme-option[data-theme="theme-claro"]');
    if (lightOpt) lightOpt.textContent = t.themeLight;
    const darkOpt = document.querySelector('.theme-option[data-theme="theme-oscuro"]');
    if (darkOpt) darkOpt.textContent = t.themeDark;

    const floatBtn = document.getElementById('chat-float-btn');
    if (floatBtn) floatBtn.setAttribute('title', t.chatFloatTitle);

    if (localizedCityName && t.pageTitleSuffix) {
      document.title = `${localizedCityName}${t.pageTitleSuffix}`;
    }

    // Badges, Hero & Stats
    if (cityPack) {
      const badges = document.querySelectorAll('.badge-pill-container .badge-pill');
      if (badges[0]) badges[0].textContent = cityPack.countryBadge;
      if (badges[1]) badges[1].textContent = cityPack.popBadge;

      const heroTitle = document.querySelector('.hero-title');
      if (heroTitle) heroTitle.textContent = cityPack.cityName;

      const heroSub = document.querySelector('.hero-subtitle');
      if (heroSub) heroSub.textContent = cityPack.heroSubtitle;

      const statLabels = document.querySelectorAll('.stat-item .stat-label');
      const labelTexts = [t.suggestedStay, t.bestTime, t.currency, t.language];
      statLabels.forEach((el, idx) => {
        if (labelTexts[idx]) el.textContent = labelTexts[idx];
      });

      const statValues = document.querySelectorAll('.stat-item .stat-meta p');
      statValues.forEach((el, idx) => {
        if (cityPack.stats && cityPack.stats[idx]) el.textContent = cityPack.stats[idx];
      });

      const sectionHeads = document.querySelectorAll('.section-head');
      if (sectionHeads[0]) {
        const h2 = sectionHeads[0].querySelector('h2');
        const p = sectionHeads[0].querySelector('p');
        if (h2) h2.innerHTML = t.mustSeeHtml;
        if (p) p.textContent = cityPack.sectionSubtitle;
      }

      if (sectionHeads[1] && cityPack.extraSectionHtml) {
        const h2 = sectionHeads[1].querySelector('h2');
        const p = sectionHeads[1].querySelector('p');
        if (h2) h2.innerHTML = cityPack.extraSectionHtml;
        if (p && cityPack.extraSectionSubtitle) p.textContent = cityPack.extraSectionSubtitle;
      }

      const grids = document.querySelectorAll('.cards-grid');
      if (grids[0] && Array.isArray(cityPack.cards)) {
        const cards = grids[0].querySelectorAll('.destiny-card');
        cards.forEach((card, idx) => {
          const cData = cityPack.cards[idx];
          if (!cData) return;
          const tagEl = card.querySelector('.card-tag');
          const nameEl = card.querySelector('.card-name');
          const descEl = card.querySelector('.card-desc');
          if (tagEl) tagEl.textContent = cData.tag;
          if (nameEl) nameEl.textContent = cData.name;
          if (descEl) descEl.textContent = cData.desc;
        });
      }

      const infoPanels = document.querySelectorAll('.info-boxes-grid .info-panel');
      if (infoPanels.length > 0 && Array.isArray(cityPack.extraCards)) {
        infoPanels.forEach((panel, idx) => {
          const cData = cityPack.extraCards[idx];
          if (!cData) return;
          const h3 = panel.querySelector('h3');
          const p = panel.querySelector('p');
          if (h3) h3.textContent = cData.name;
          if (p) p.textContent = cData.desc;
        });
      }
    }

    const addBtns = document.querySelectorAll('.btn-card-action');
    addBtns.forEach(btn => {
      if (btn.dataset.originalText == null) btn.dataset.originalText = btn.textContent;
      btn.textContent = t.addTrip;
    });

    const readyH2 = document.querySelector('#readyTitleCity');
    if (readyH2 && (localizedCityName || readyH2.dataset.cityName)) {
      const targetName = localizedCityName || readyH2.dataset.cityName;
      readyH2.textContent = `${t.readyTitle}${targetName}?`;
    }

    const readyP = document.querySelector('#readyDescText');
    if (readyP) readyP.textContent = t.readyDesc;

    const startP = document.querySelector('#startPlannerText');
    if (startP) startP.textContent = t.startPlanner;

    const footerP = document.querySelector('footer p');
    if (footerP) footerP.textContent = t.footerRights;

    const modal = document.getElementById('pluxy-destiny-modal');
    if (modal) {
      const modalTitle = modal.querySelector('strong');
      if (modalTitle) modalTitle.textContent = t.pluxyTitle;
      const modalStatus = modal.querySelector('span');
      if (modalStatus) modalStatus.textContent = `${t.onlineLabel} · ${localizedCityName}`;
    }

    const input = document.getElementById('pluxy-input');
    if (input) {
      input.placeholder = t.pluxyPlaceholder;
      input.setAttribute('aria-label', t.pluxyPlaceholder);
    }
  }

  // Event delegation on document for theme & language selectors
  document.addEventListener('click', (e) => {
    const isLang = e.target.closest('#langButton, .lang-button') || e.target.closest('#langDropdown, .lang-dropdown');
    if (!isLang) {
      const ld = document.getElementById('langDropdown');
      if (ld) {
        ld.classList.remove('show');
        ld.style.display = 'none';
      }
    }

    const isTheme = e.target.closest('#themeButton, .theme-button') || e.target.closest('#themeDropdown, .theme-dropdown');
    if (!isTheme) {
      const td = document.getElementById('themeDropdown');
      if (td) {
        td.classList.remove('show');
        td.style.display = 'none';
      }
    }

    const langOpt = e.target.closest('.lang-option');
    if (langOpt) {
      e.stopPropagation();
      const lang = langOpt.getAttribute('data-lang') || langOpt.dataset.lang;
      if (lang) setLanguage(lang);
      return;
    }

    const themeOpt = e.target.closest('.theme-option');
    if (themeOpt) {
      e.stopPropagation();
      const theme = themeOpt.getAttribute('data-theme') || themeOpt.dataset.theme;
      if (theme) setTheme(theme);
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('theme-ares')) setTheme('theme-oscuro');
      const m = document.getElementById('pluxy-destiny-modal');
      if (m && m.style.display !== 'none') m.style.display = 'none';
      const ld = document.getElementById('langDropdown');
      if (ld) {
        ld.classList.remove('show');
        ld.style.display = 'none';
      }
      const td = document.getElementById('themeDropdown');
      if (td) {
        td.classList.remove('show');
        td.style.display = 'none';
      }
    }
  });

  window.initDestinyPage = function(cityName, citySlug) {
    window.destinyCityName = cityName;
    window.destinyCitySlug = citySlug;
    window._pluxyHasUserMessages = false;

    const savedTheme = localStorage.getItem('Plux_Theme') || localStorage.getItem('PluxTheme') || 'theme-oscuro';
    const storedLang = localStorage.getItem('Plux_Lang') || localStorage.getItem('plux_lang') || localStorage.getItem('lang') || localStorage.getItem('pluxUserLanguage');
    let savedLang = storedLang;
    if (!savedLang) {
      const navLang = (typeof navigator !== 'undefined' && (navigator.language || navigator.userLanguage) || 'es').slice(0, 2).toLowerCase();
      savedLang = dict[navLang] ? navLang : 'en';
    }

    setTheme(savedTheme);
    setLanguage(savedLang);
  };

  function renderButtonsHTML() {
    const t = dict[currentLang] || dict.es;
    const slug = window.destinyCitySlug;
    return `
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
        <button onclick="if(window.trackEvent)window.trackEvent('create_itinerary', { destination: '${slug}', source: 'newbery_ai' }); window.location.href='/join/plantillas/${slug}'" style="background:linear-gradient(135deg, var(--verde), var(--azul)); border:none; color:#ffffff; border-radius:12px; padding:7px 14px; font-size:0.78rem; font-weight:700; cursor:pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.15);">${t.btnCreate}</button>
        <button onclick="window.preguntarPluxyAI('${t.btn3Days.replace(/'/g, "\\'")}')" style="background:var(--card); border:1px solid var(--border); color:var(--texto); border-radius:12px; padding:6px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">${t.btn3Days}</button>
        <button onclick="window.preguntarPluxyAI('${t.btnFood.replace(/'/g, "\\'")}')" style="background:var(--card); border:1px solid var(--border); color:var(--texto); border-radius:12px; padding:6px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">${t.btnFood}</button>
        <button onclick="window.preguntarPluxyAI('${t.btnHotel.replace(/'/g, "\\'")}')" style="background:var(--card); border:1px solid var(--border); color:var(--texto); border-radius:12px; padding:6px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">${t.btnHotel}</button>
        <button onclick="window.preguntarPluxyAI('${t.btnTransport.replace(/'/g, "\\'")}')" style="background:var(--card); border:1px solid var(--border); color:var(--texto); border-radius:12px; padding:6px 12px; font-size:0.78rem; font-weight:600; cursor:pointer;">${t.btnTransport}</button>
      </div>
    `;
  }

  function renderInitialPluxyGreeting() {
    const body = document.getElementById('pluxy-chat-body');
    if (!body) return;
    const t = dict[currentLang] || dict.es;
    // Auto-detectar ciudad desde URL si no se pasó (para funcionar 100% bajo CSP sin scripts inline)
    if (!window.destinyCitySlug && typeof window !== 'undefined' && window.location) {
      const m = (window.location.pathname || '').match(/\/destinies\/([a-z0-9_-]+)/i);
      if (m && m[1] && CITY_I18N[m[1].toLowerCase()]) {
        window.destinyCitySlug = m[1].toLowerCase();
      }
    }
    const slug = window.destinyCitySlug || '';
    const cityPack = CITY_I18N[slug] && (CITY_I18N[slug][currentLang] || CITY_I18N[slug].es);
    const city = cityPack ? cityPack.cityName : (window.destinyCityName || '');
    body.innerHTML = `
      <div style="background:var(--card); border:1px solid var(--border); border-radius:14px; padding:14px; color:var(--texto); line-height:1.5; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        ${t.pluxyGreeting}<strong>${city}</strong>${t.greetingSuffix}
        ${renderButtonsHTML()}
      </div>
    `;
  }

  async function fetchAIResponse(userQuery) {
    // Auto-detectar ciudad desde URL si no se pasó (para funcionar 100% bajo CSP sin scripts inline)
    if (!window.destinyCitySlug && typeof window !== 'undefined' && window.location) {
      const m = (window.location.pathname || '').match(/\/destinies\/([a-z0-9_-]+)/i);
      if (m && m[1] && CITY_I18N[m[1].toLowerCase()]) {
        window.destinyCitySlug = m[1].toLowerCase();
      }
    }
    const slug = window.destinyCitySlug || '';
    const cityPack = CITY_I18N[slug] && (CITY_I18N[slug][currentLang] || CITY_I18N[slug].es);
    const city = cityPack ? cityPack.cityName : (window.destinyCityName || 'esta ciudad');
    const systemPrompt = `Sos Newbery, el agente inteligente y asistente de viajes de Plux. El usuario consulta sobre su viaje a ${city}. Respondé en idioma ${currentLang}. Da consejos reales, útiles, concisos y bien estructurados (con emojis y viñetas). Sé un experto en ${city}.`;

    // 1. Intentar primero con el Cloudflare Worker seguro y multimodelo
    try {
      const workerResp = await fetch('https://pluxy.nibecar-cofeben.workers.dev/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userQuery,
          system: systemPrompt
        })
      });
      if (workerResp.ok) {
        const workerData = await workerResp.json();
        if (workerData.text) return workerData.text;
      }
    } catch (e) {
      console.warn('Worker fetch fallback:', e);
    }

    const t = dict[currentLang] || dict.es;
    return t.aiFallback(city);
  }

  window.togglePluxyModal = function() {
    const m = document.getElementById('pluxy-destiny-modal');
    if (!m) return;
    if (m.style.display === 'none' || !m.style.display) {
      m.style.display = 'flex';
      document.getElementById('pluxy-input')?.focus();
    } else {
      m.style.display = 'none';
    }
  };

  window.preguntarPluxyAI = function(txt) {
    const input = document.getElementById('pluxy-input');
    if (input) input.value = txt;
    window.enviarMensajePluxy();
  };

  // Auto-init & CSP-safe event wiring (no depende de <script> inline ni onclick inline)
  function autoInitDestinyPage() {
    if (window._destinyAutoInited) return;
    window._destinyAutoInited = true;

    let slug = window.destinyCitySlug || '';
    if (!slug && typeof window !== 'undefined' && window.location) {
      const m = (window.location.pathname || '').match(/\/destinies\/([a-z0-9_-]+)/i);
      if (m && m[1]) slug = m[1].toLowerCase();
    }
    const cityName = window.destinyCityName || (CITY_I18N[slug] && CITY_I18N[slug].es && CITY_I18N[slug].es.cityName) || '';
    if (slug && !window.destinyCitySlug) {
      window.initDestinyPage(cityName, slug);
    }

    // CSP-safe listeners (reemplaza onclick inline por addEventListener para que funcione bajo CSP)
    const langBtn = document.getElementById('langButton');
    if (langBtn) {
      langBtn.removeAttribute('onclick');
      langBtn.addEventListener('click', toggleLangDropdown);
    }
    const themeBtn = document.getElementById('themeButton');
    if (themeBtn) {
      themeBtn.removeAttribute('onclick');
      themeBtn.addEventListener('click', toggleThemeDropdown);
    }
    const floatBtn = document.getElementById('chat-float-btn');
    if (floatBtn) {
      floatBtn.removeAttribute('onclick');
      floatBtn.addEventListener('click', () => window.togglePluxyModal());
    }
    const modal = document.getElementById('pluxy-destiny-modal');
    if (modal) {
      const closeBtn = modal.querySelector('button');
      if (closeBtn) {
        closeBtn.removeAttribute('onclick');
        closeBtn.addEventListener('click', () => window.togglePluxyModal());
      }
      const sendBtn = modal.querySelector('input#pluxy-input + button');
      if (sendBtn) {
        sendBtn.removeAttribute('onclick');
        sendBtn.addEventListener('click', () => window.enviarMensajePluxy());
      }
      const chatInput = document.getElementById('pluxy-input');
      if (chatInput) {
        chatInput.removeAttribute('onkeypress');
        chatInput.addEventListener('keypress', (ev) => {
          if (ev.key === 'Enter') window.enviarMensajePluxy();
        });
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoInitDestinyPage);
    } else {
      autoInitDestinyPage();
    }
  }

  window.enviarMensajePluxy = async function() {
    const input = document.getElementById('pluxy-input');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;

    const body = document.getElementById('pluxy-chat-body');
    if (!body) return;

    window._pluxyHasUserMessages = true;
    body.innerHTML += `<div style="align-self:flex-end; background:linear-gradient(135deg, var(--verde), var(--azul)); color:#000; border-radius:14px; padding:10px 14px; font-weight:600; max-width:80%; margin-top:6px;">${_dpEsc(val)}</div>`;
    input.value = '';
    body.scrollTop = body.scrollHeight;

    const t = dict[currentLang] || dict.es;
    const thinkingId = 'thinking-' + Date.now();
    body.innerHTML += `<div id="${thinkingId}" style="background:rgba(255,255,255,0.06); border:1px solid var(--border); border-radius:14px; padding:12px; color:var(--verde); align-self:flex-start; max-width:85%; font-weight:600; margin-top:6px;">${t.thinking}</div>`;
    body.scrollTop = body.scrollHeight;

    const aiText = await fetchAIResponse(val);

    const thinkingEl = document.getElementById(thinkingId);
    if (thinkingEl) thinkingEl.remove();

    const formattedText = aiText
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    body.innerHTML += `
      <div style="background:rgba(255,255,255,0.06); border:1px solid var(--border); border-radius:14px; padding:14px; color:var(--texto); align-self:flex-start; max-width:88%; margin-top:6px; line-height:1.55;">
        ${formattedText}
        ${renderButtonsHTML()}
      </div>
    `;
    body.scrollTop = body.scrollHeight;
  };
})();
