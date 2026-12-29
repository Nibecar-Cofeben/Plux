/* ==========================================================================
   Plux Wrapped 2026 — Real Trip Data Analytics Engine
   Reads Plux_trips & Plux_ActiveSession from localStorage (100% client-side).
   Computes Haversine distances, 365-day matrix, categories, spend, crew,
   peak hour, traveler archetype, and picks destination-matched music.
   ========================================================================== */
(function () {
  "use strict";

  const TARGET_YEAR = 2026;

  // Compact offline city database: [lat, lon, IATA, region]
  // region: "global" | "latam" | "route"
  const CITY_COORDS = {
    "buenos aires": [-34.6037, -58.3816, "EZE", "latam"],
    "caba": [-34.6037, -58.3816, "AEP", "latam"],
    "bariloche": [-41.1335, -71.3103, "BRC", "route"],
    "san carlos de bariloche": [-41.1335, -71.3103, "BRC", "route"],
    "mendoza": [-32.8895, -68.8458, "MDZ", "latam"],
    "cordoba": [-31.4201, -64.1888, "COR", "route"],
    "salta": [-24.7821, -65.4232, "SLA", "route"],
    "jujuy": [-24.1858, -65.2995, "JUJ", "route"],
    "ushuaia": [-54.8019, -68.303, "USH", "route"],
    "el calafate": [-50.3379, -72.2648, "FTE", "route"],
    "calafate": [-50.3379, -72.2648, "FTE", "route"],
    "iguazu": [-25.5972, -54.5786, "IGR", "latam"],
    "puerto iguazu": [-25.5972, -54.5786, "IGR", "latam"],
    "mar del plata": [-38.0055, -57.5426, "MDQ", "latam"],
    "miramar": [-38.2739, -57.8384, "MDQ", "latam"],
    "rosario": [-32.9442, -60.6505, "ROS", "latam"],
    "neuquen": [-38.9516, -68.0591, "NQN", "route"],
    "tucuman": [-26.8083, -65.2176, "TUC", "route"],
    "san martin de los andes": [-40.1579, -71.3534, "CPC", "route"],
    "villa la angostura": [-40.7617, -71.6462, "BRC", "route"],
    "montevideo": [-34.9011, -56.1645, "MVD", "latam"],
    "colonia": [-34.4626, -57.8398, "CYR", "latam"],
    "punta del este": [-34.9475, -54.9338, "PDP", "latam"],
    "santiago": [-33.4489, -70.6693, "SCL", "route"],
    "valparaiso": [-33.0472, -71.6127, "SCL", "route"],
    "rio de janeiro": [-22.9068, -43.1729, "GIG", "latam"],
    "rio": [-22.9068, -43.1729, "GIG", "latam"],
    "florianopolis": [-27.5954, -48.548, "FLN", "latam"],
    "sao paulo": [-23.5505, -46.6333, "GRU", "latam"],
    "buzios": [-22.7469, -41.8817, "GIG", "latam"],
    "lima": [-12.0464, -77.0428, "LIM", "route"],
    "cusco": [-13.5319, -71.9675, "CUZ", "route"],
    "machu picchu": [-13.1631, -72.545, "CUZ", "route"],
    "bogota": [4.711, -74.0721, "BOG", "route"],
    "medellin": [6.2442, -75.5812, "MDE", "route"],
    "cartagena": [10.391, -75.4794, "CTG", "latam"],
    "quito": [-0.1807, -78.4678, "UIO", "route"],
    "la paz": [-16.4897, -68.1193, "LPB", "route"],
    "mexico": [19.4326, -99.1332, "MEX", "route"],
    "cdmx": [19.4326, -99.1332, "MEX", "route"],
    "ciudad de mexico": [19.4326, -99.1332, "MEX", "route"],
    "cancun": [21.1619, -86.8515, "CUN", "latam"],
    "playa del carmen": [20.6296, -87.0739, "CUN", "latam"],
    "miami": [25.7617, -80.1918, "MIA", "global"],
    "orlando": [28.5383, -81.3792, "MCO", "global"],
    "nueva york": [40.7128, -74.006, "JFK", "global"],
    "new york": [40.7128, -74.006, "JFK", "global"],
    "nyc": [40.7128, -74.006, "JFK", "global"],
    "los angeles": [34.0522, -118.2437, "LAX", "global"],
    "san francisco": [37.7749, -122.4194, "SFO", "global"],
    "las vegas": [36.1699, -115.1398, "LAS", "global"],
    "toronto": [43.6532, -79.3832, "YYZ", "global"],
    "madrid": [40.4168, -3.7038, "MAD", "global"],
    "barcelona": [41.3874, 2.1686, "BCN", "global"],
    "sevilla": [37.3891, -5.9845, "SVQ", "global"],
    "valencia": [39.4699, -0.3763, "VLC", "global"],
    "malaga": [36.7213, -4.4214, "AGP", "global"],
    "lisboa": [38.7223, -9.1393, "LIS", "global"],
    "lisbon": [38.7223, -9.1393, "LIS", "global"],
    "porto": [41.1579, -8.6291, "OPO", "global"],
    "paris": [48.8566, 2.3522, "CDG", "global"],
    "londres": [51.5072, -0.1276, "LHR", "global"],
    "london": [51.5072, -0.1276, "LHR", "global"],
    "amsterdam": [52.3676, 4.9041, "AMS", "global"],
    "bruselas": [50.8503, 4.3517, "BRU", "global"],
    "roma": [41.9028, 12.4964, "FCO", "global"],
    "rome": [41.9028, 12.4964, "FCO", "global"],
    "florencia": [43.7696, 11.2558, "FLR", "global"],
    "florence": [43.7696, 11.2558, "FLR", "global"],
    "venecia": [45.4408, 12.3155, "VCE", "global"],
    "venice": [45.4408, 12.3155, "VCE", "global"],
    "milan": [45.4642, 9.19, "MXP", "global"],
    "milano": [45.4642, 9.19, "MXP", "global"],
    "napoles": [40.8518, 14.2681, "NAP", "global"],
    "berlin": [52.52, 13.405, "BER", "global"],
    "munich": [48.1351, 11.582, "MUC", "global"],
    "zurich": [47.3769, 8.5417, "ZRH", "global"],
    "viena": [48.2082, 16.3738, "VIE", "global"],
    "vienna": [48.2082, 16.3738, "VIE", "global"],
    "praga": [50.0755, 14.4378, "PRG", "global"],
    "prague": [50.0755, 14.4378, "PRG", "global"],
    "budapest": [47.4979, 19.0402, "BUD", "global"],
    "atenas": [37.9838, 23.7275, "ATH", "global"],
    "athens": [37.9838, 23.7275, "ATH", "global"],
    "estambul": [41.0082, 28.9784, "IST", "global"],
    "istanbul": [41.0082, 28.9784, "IST", "global"],
    "el cairo": [30.0444, 31.2357, "CAI", "global"],
    "dubai": [25.2048, 55.2708, "DXB", "global"],
    "tokio": [35.6762, 139.6503, "TYO", "global"],
    "tokyo": [35.6762, 139.6503, "TYO", "global"],
    "kioto": [35.0116, 135.7681, "KIX", "global"],
    "kyoto": [35.0116, 135.7681, "KIX", "global"],
    "osaka": [34.6937, 135.5023, "KIX", "global"],
    "seul": [37.5665, 126.978, "ICN", "global"],
    "seoul": [37.5665, 126.978, "ICN", "global"],
    "bangkok": [13.7563, 100.5018, "BKK", "global"],
    "bali": [-8.3405, 115.092, "DPS", "global"],
    "sidney": [-33.8688, 151.2093, "SYD", "global"],
    "sydney": [-33.8688, 151.2093, "SYD", "global"]
  };

  const TRACKS = {
    global: {
      src: "assets/audio/global-cloud-dancer.mp3",
      title: "Cloud Dancer",
      artist: "Kevin MacLeod · Synth / Global",
      bpm: 124
    },
    latam: {
      src: "assets/audio/latam-bossa-antigua.mp3",
      title: "Bossa Antigua",
      artist: "Kevin MacLeod · Bossa / Cono Sur",
      bpm: 108
    },
    route: {
      src: "assets/audio/ruta-equatorial-complex.mp3",
      title: "Equatorial Complex",
      artist: "Kevin MacLeod · Ambient / Ruta",
      bpm: 116
    }
  };

  const CATEGORY_RULES = [
    { key: "food", words: ["cenar", "cena", "almorzar", "almuerzo", "desayuno", "cafe", "coffee", "restaurante", "bar", "tapas", "ramen", "pizza", "bodega", "vino", "wine", "brunch", "helado", "sushi", "comida", "mercado", "bakery", "panaderia", "parrilla", "asado", "pub"] },
    { key: "culture", words: ["museo", "museum", "galeri", "catedral", "iglesia", "templo", "temple", "shrine", "palacio", "castillo", "teatro", "opera", "tour", "guia", "historia", "plaza", "monumento", "barrio", "ciudad vieja", "expo"] },
    { key: "nature", words: ["parque", "park", "trek", "cerro", "montana", "lago", "playa", "beach", "mirador", "glaciar", "cascada", "sendero", "bosque", "jardin", "isla", "volcan", "valle", "quebrada", "reserva", "hiking"] },
    { key: "shopping", words: ["shop", "compra", "mall", "outlet", "tienda", "store", "feria", "souvenir", "avenida", "calle"] },
    { key: "transit", words: ["vuelo", "flight", "aeropuerto", "airport", "tren", "train", "shinkansen", "metro", "subte", "bus", "micro", "ferry", "traslado", "taxi", "uber", "check-in", "checkin", "salida", "llegada", "estacion"] },
    { key: "stay", words: ["hotel", "hostel", "airbnb", "depto", "departamento", "alojamiento", "check-out", "checkout", "resort", "cabana", "posada"] }
  ];

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function lookupCity(name) {
    const clean = normalizeText(name);
    if (!clean) return null;
    if (CITY_COORDS[clean]) return CITY_COORDS[clean];
    for (const key of Object.keys(CITY_COORDS)) {
      if (clean.includes(key) || key.includes(clean)) {
        return CITY_COORDS[key];
      }
    }
    return null;
  }

  function haversineKm(a, b) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(b[0] - a[0]);
    const dLon = toRad(b[1] - a[1]);
    const s =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  function makeIATA(name) {
    const clean = normalizeText(name).replace(/[^a-z]/g, "");
    return (clean.slice(0, 3) || "PLX").toUpperCase();
  }

  function projectToSvg(coords) {
    if (!coords.length) return { points: [], path: "" };
    if (coords.length === 1) {
      const p = { x: 160, y: 100, label: coords[0].iata };
      return { points: [p], path: "M 160 100 L 160 100" };
    }
    const lats = coords.map((c) => c.lat);
    const lons = coords.map((c) => c.lon);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLon = Math.min(...lons);
    const maxLon = Math.max(...lons);
    const padX = 42;
    const padY = 34;
    const spanLon = Math.max(maxLon - minLon, 0.8);
    const spanLat = Math.max(maxLat - minLat, 0.8);

    const points = coords.map((c) => ({
      x: Math.round(padX + ((c.lon - minLon) / spanLon) * (320 - padX * 2)),
      y: Math.round(padY + ((maxLat - c.lat) / spanLat) * (200 - padY * 2)),
      label: c.iata
    }));

    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const cur = points[i];
      const mx = (prev.x + cur.x) / 2;
      const my = (prev.y + cur.y) / 2 - Math.min(28, Math.hypot(cur.x - prev.x, cur.y - prev.y) * 0.22);
      path += ` Q ${mx.toFixed(1)} ${my.toFixed(1)} ${cur.x} ${cur.y}`;
    }
    return { points, path };
  }

  const FALLBACK_RATES_EUR = {
    EUR: 1, USD: 1.08, ARS: 1150, BRL: 6.1, GBP: 0.85,
    JPY: 165, MXN: 21, CLP: 1050, UYU: 44, COP: 4600, PEN: 4.05, CHF: 0.94, CAD: 1.5
  };

  function convertCost(amount, fromCur, toCur) {
    const val = Number(amount) || 0;
    if (val <= 0) return 0;
    const from = String(fromCur || toCur || "EUR").toUpperCase();
    const to = String(toCur || from || "EUR").toUpperCase();
    if (from === to) return val;
    if (typeof window.convertirMonto === "function") {
      try {
        const res = Number(window.convertirMonto(val, from, to));
        if (Number.isFinite(res) && res > 0) return res;
      } catch (_) {}
    }
    const rFrom = FALLBACK_RATES_EUR[from];
    const rTo = FALLBACK_RATES_EUR[to];
    if (rFrom && rTo) return (val / rFrom) * rTo;
    return val;
  }

  function parseNumericCost(val) {
    if (typeof val === "number" && Number.isFinite(val)) return Math.max(0, val);
    const str = String(val || "").replace(/[^0-9.,-]/g, "");
    if (!str) return 0;
    const norm = str.includes(",") && str.includes(".") ? str.replace(/\./g, "").replace(",", ".") : str.replace(",", ".");
    const num = parseFloat(norm);
    return Number.isFinite(num) && num > 0 ? num : 0;
  }

  function categorizeEvent(ev) {
    const raw = normalizeText(`${ev?.tipo || ""} ${ev?.titulo || ""} ${ev?.nombre || ""} ${ev?.lugar || ""} ${ev?.notas || ""}`);
    for (const rule of CATEGORY_RULES) {
      if (rule.words.some((w) => raw.includes(w))) return rule.key;
    }
    return "experience";
  }

  function parseDayOfYear(dateObj) {
    const start = new Date(dateObj.getFullYear(), 0, 1);
    return Math.max(0, Math.min(364, Math.floor((dateObj - start) / 86400000)));
  }

  function loadRawTrips() {
    const list = [];
    const seen = new Set();

    const pushTrip = (t) => {
      if (!t || typeof t !== "object") return;
      const destCount = Array.isArray(t.destinos) ? t.destinos.length : 0;
      if (destCount === 0 && !t.nombre) return;
      const key = t.tripId || t.syncCode || `${normalizeText(t.nombre)}_${t.fechaInicio || t.fecha || ""}`;
      if (seen.has(key)) return;
      seen.add(key);
      list.push(t);
    };

    try {
      const saved = JSON.parse(localStorage.getItem("Plux_trips") || "[]");
      if (Array.isArray(saved)) saved.forEach(pushTrip);
    } catch (_) {}

    try {
      const active = JSON.parse(localStorage.getItem("Plux_ActiveSession") || "null");
      if (active && Array.isArray(active.destinos) && active.destinos.length > 0) {
        pushTrip(active);
      }
    } catch (_) {}

    return list;
  }

  function computeFromLocalStorage() {
    const rawTrips = loadRawTrips();
    if (rawTrips.length === 0) return null;

    // Prefer trips matching TARGET_YEAR if any exist; otherwise include all saved trips
    const yearTrips = rawTrips.filter((t) => {
      const dStr = t.fechaInicio || t.fecha || "";
      const y = parseInt(String(dStr).slice(0, 4), 10);
      return y === TARGET_YEAR;
    });
    const trips = yearTrips.length > 0 ? yearTrips : rawTrips;

    let totalDays = 0;
    let totalEvents = 0;
    let totalSpend = 0;
    let totalVouchers = 0;
    const voucherIds = new Set();
    let totalNotes = 0;
    const months = new Array(12).fill(0);
    const travelRanges = [];
    const cityOrder = [];
    const citySet = new Set();
    // Deduplicate coordinates by IATA code so Roma / Roma, IT don't stack
    const iataSeen = new Set();
    const coordOrder = [];
    let totalKm = 0;
    const regionCounts = { global: 0, latam: 0, route: 0 };
    const categoryCounts = {};
    const topMoments = [];
    const eventHours = [];
    const travelerDisplay = new Map(); // normKey -> best display name
    const travelerFreq = {};
    let maxUnnamedCompanions = 0;
    const currencies = {};
    const spendByCurrency = {};
    const addSpend = (rawVal, curCode, mult = 1) => {
      const n = parseNumericCost(rawVal) * Math.max(1, Number(mult) || 1);
      if (n <= 0) return;
      const code = String(curCode || dominantCurrency).toUpperCase();
      spendByCurrency[code] = (spendByCurrency[code] || 0) + n;
    };
    let dominantCurrency = localStorage.getItem("plux_moneda") || "USD";

    trips.forEach((trip) => {
      const cur = String(trip.moneda || dominantCurrency).toUpperCase();
      currencies[cur] = (currencies[cur] || 0) + 1;
      const tripPersonas = Math.max(1, parseInt(trip.numPersonas, 10) || 1);

      if (Array.isArray(trip.vouchers)) {
        trip.vouchers.forEach((v, i) => {
          const vid = v?.id || v?.codigo || `${trip.tripId || trip.nombre}_${i}`;
          if (!voucherIds.has(vid)) voucherIds.add(vid);
        });
      }
      if (Array.isArray(trip.cartelitos)) totalNotes += trip.cartelitos.length;
      addSpend(trip.vueltaPrecioGlobal, trip.vueltaMonedaGlobal || cur, tripPersonas);
      if (Array.isArray(trip.vueltaCostosAdicionales)) {
        trip.vueltaCostosAdicionales.forEach((c) => {
          addSpend(c?.precio ?? c?.costo ?? c?.monto, c?.moneda || cur, 1);
        });
      }

      // Companions: parse listaViajeros, nombresPersonas (string or array), colaboradores, propietario
      const myNorm = normalizeText(localStorage.getItem("Plux_Nickname") || "").replace(/^@/, "");
      const extractNames = (val) => {
        if (Array.isArray(val)) return val;
        if (typeof val === "string" && val.trim()) return val.split(/[,;\n]+/);
        return [];
      };
      const rawTravelers = []
        .concat(extractNames(trip.listaViajeros))
        .concat(extractNames(trip.nombresPersonas))
        .concat(extractNames(trip.colaboradores))
        .concat(extractNames(trip.propietario));

      const tripPeopleMap = new Map(); // normKey -> displayName
      rawTravelers.forEach((entry) => {
        const clean = String(entry || "").replace(/^@/, "").trim();
        if (!clean) return;
        const norm = normalizeText(clean).replace(/^@/, "");
        if (!norm) return;
        // Skip generic placeholders and the user themselves
        if (/^(yo|me|moi|ich|io|viajero|viajer[ao]\s*\d*|traveler\s*\d*|persona\s*\d*|invitado\s*\d*|usuario)$/.test(norm)) return;
        if (myNorm && norm === myNorm) return;
        if (!tripPeopleMap.has(norm)) tripPeopleMap.set(norm, clean);
        if (!travelerDisplay.has(norm)) travelerDisplay.set(norm, clean);
      });
      tripPeopleMap.forEach((_, normKey) => {
        travelerFreq[normKey] = (travelerFreq[normKey] || 0) + 1;
      });
      // Fallback if user set numPersonas > 1 without typing names
      const declaredPers = Math.max(1, parseInt(trip.numPersonas, 10) || 1);
      const unnamedExtra = Math.max(0, declaredPers - 1 - tripPeopleMap.size);
      if (unnamedExtra > maxUnnamedCompanions) maxUnnamedCompanions = unnamedExtra;

      // Trip start date
      const startRaw = trip.fechaInicio || trip.fecha || `${TARGET_YEAR}-01-15`;
      const startDate = new Date(startRaw);
      const validStart = Number.isNaN(startDate.getTime()) ? new Date(TARGET_YEAR, 0, 15) : startDate;
      let dayCursor = 0;

      // Departure city (per-trip distance tracking)
      let prevTripGeo = null;
      if (trip.lugarSalida) {
        const depLookup = lookupCity(trip.lugarSalida);
        if (depLookup) {
          prevTripGeo = [depLookup[0], depLookup[1]];
          if (!iataSeen.has(depLookup[2])) {
            iataSeen.add(depLookup[2]);
            coordOrder.push({ lat: depLookup[0], lon: depLookup[1], iata: depLookup[2], name: trip.lugarSalida });
          }
        }
      }

      const destinos = Array.isArray(trip.destinos) ? trip.destinos : [];
      destinos.forEach((dest) => {
        const destName = String(dest?.nombre || "").trim();
        if (destName) {
          const info = lookupCity(destName);
          const normKey = info ? info[2] : normalizeText(destName);
          if (!citySet.has(normKey)) {
            citySet.add(normKey);
            // Keep clean short city name (drop ", IT", ", AR", etc.)
            cityOrder.push(destName.split(",")[0].trim());
          }
          if (info) {
            totalKm += prevTripGeo ? haversineKm(prevTripGeo, [info[0], info[1]]) : 0;
            prevTripGeo = [info[0], info[1]];
            if (!iataSeen.has(info[2])) {
              iataSeen.add(info[2]);
              regionCounts[info[3]] = (regionCounts[info[3]] || 0) + 1;
              coordOrder.push({ lat: info[0], lon: info[1], iata: info[2], name: destName.split(",")[0].trim() });
            }
          } else {
            if (!iataSeen.has(makeIATA(destName))) {
              iataSeen.add(makeIATA(destName));
              coordOrder.push({ lat: null, lon: null, iata: makeIATA(destName), name: destName.split(",")[0].trim() });
            }
          }
        }

        if (Array.isArray(dest?.tramos)) {
          dest.tramos.forEach((tramo) => {
            if (!tramo) return;
            const trMult = tramo.modoPrecio === "total" ? 1 : tripPersonas;
            addSpend(tramo.precio, tramo.moneda || cur, trMult);
            addSpend(tramo.precioAlojamiento, tramo.monedaAlojamiento || tramo.moneda || cur, trMult);
          });
        }

        const dias = Array.isArray(dest?.dias) ? dest.dias : [];
        const dCount = dias.length;
        if (dCount > 0) {
          const dStart = new Date(validStart.getTime() + dayCursor * 86400000);
          const dEnd = new Date(dStart.getTime() + (dCount - 1) * 86400000);
          travelRanges.push([parseDayOfYear(dStart), parseDayOfYear(dEnd)]);
        }

        dias.forEach((dia) => {
          totalDays++;
          const curDayDate = new Date(validStart.getTime() + dayCursor * 86400000);
          months[curDayDate.getMonth()]++;
          dayCursor++;

          if (dia?.alojamiento) {
            addSpend(dia.alojamiento.precioTotal ?? dia.alojamiento.precio, dia.alojamiento.moneda || cur, 1);
          }

          if (Array.isArray(dia?.costosAdicionales)) {
            dia.costosAdicionales.forEach((c) => {
              addSpend(c?.precio ?? c?.costo ?? c?.monto, c?.moneda || cur, 1);
            });
          }

          const evs = Array.isArray(dia?.eventos) ? dia.eventos : [];
          evs.forEach((ev) => {
            totalEvents++;
            addSpend(ev?.precio ?? ev?.costo ?? ev?.monto, ev?.moneda || cur, tripPersonas);
            if (Array.isArray(ev?.costosAdicionales)) {
              ev.costosAdicionales.forEach((c) => {
                addSpend(c?.precio ?? c?.costo ?? c?.monto, c?.moneda || cur, 1);
              });
            }

            const cat = categorizeEvent(ev);
            categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

            const hMatch = String(ev?.hora || "").match(/^(\d{1,2}):(\d{2})/);
            if (hMatch) {
              const hr = parseInt(hMatch[1], 10);
              const mn = parseInt(hMatch[2], 10);
              if (hr >= 0 && hr <= 23 && mn >= 0 && mn <= 59) {
                eventHours.push(hr + mn / 60);
              }
            }

            const title = String(ev?.titulo || ev?.nombre || "").trim();
            if (title && topMoments.length < 40) {
              topMoments.push({
                title,
                city: destName || trip.nombre || "",
                time: hMatch ? `${hMatch[1].padStart(2, "0")}:${hMatch[2]}` : "",
                cat
              });
            }
          });
        });
      });
    });

    if (totalDays === 0 && totalEvents === 0 && cityOrder.length === 0) return null;

    // Real currency winner & normalized multi-currency totalSpend
    const sortedCurrencies = Object.entries(currencies).sort((a, b) => b[1] - a[1]);
    if (sortedCurrencies.length > 0) dominantCurrency = sortedCurrencies[0][0];
    totalSpend = 0;
    Object.entries(spendByCurrency).forEach(([code, amount]) => {
      totalSpend += convertCost(amount, code, dominantCurrency);
    });

    // Per-trip Haversine distance already accumulated cleanly above
    const geoPoints = coordOrder.filter((c) => c.lat !== null && c.lon !== null);
    totalKm = Math.round(totalKm);
    const projected = projectToSvg(geoPoints);

    // Peak month
    let peakMonthIdx = 0;
    months.forEach((v, i) => {
      if (v > months[peakMonthIdx]) peakMonthIdx = i;
    });

    // Top category
    const catEntries = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
    const topCatKey = catEntries[0] ? catEntries[0][0] : "experience";
    const topCatPct = totalEvents > 0 && catEntries[0] ? Math.round((catEntries[0][1] / totalEvents) * 100) : 0;

    // Pick 3 representative moments (preferring top category)
    const favMoments = topMoments
      .filter((m) => m.cat === topCatKey)
      .concat(topMoments.filter((m) => m.cat !== topCatKey))
      .slice(0, 3);

    // Also count vouchers saved in global wallet (Plux_Reservas_Wallet_V1)
    try {
      const walletRaw = JSON.parse(localStorage.getItem("Plux_Reservas_Wallet_V1") || "[]");
      if (Array.isArray(walletRaw)) {
        walletRaw.forEach((v, i) => {
          const vid = v?.id || v?.codigo || `wallet_${i}`;
          if (!voucherIds.has(vid)) voucherIds.add(vid);
        });
      }
    } catch (_) {}
    totalVouchers = voucherIds.size;

    const avgDaysPerTrip = trips.length > 0 ? Math.max(1, Math.round(totalDays / trips.length)) : totalDays;

    // Smart 2027 destination match: pick a destination the user didn't visit in 2026
    const visitedNorm = cityOrder.map((c) => normalizeText(c));
    const hasVisited = (slug, name) =>
      visitedNorm.some((v) => v.includes(slug) || v.includes(normalizeText(name)));

    const CANDIDATES_BY_CAT = {
      food: [
        { slug: "tokio", name: "Tokio", iata: "TYO", guide: "/destinies/tokio/" },
        { slug: "roma", name: "Roma", iata: "FCO", guide: "/destinies/roma/" },
        { slug: "barcelona", name: "Barcelona", iata: "BCN", guide: "/destinies/barcelona/" },
        { slug: "buenosaires", name: "Buenos Aires", iata: "EZE", guide: "/destinies/buenosaires/" }
      ],
      culture: [
        { slug: "paris", name: "París", iata: "CDG", guide: "/destinies/paris/" },
        { slug: "roma", name: "Roma", iata: "FCO", guide: "/destinies/roma/" },
        { slug: "nuevayork", name: "Nueva York", iata: "JFK", guide: "/destinies/nuevayork/" },
        { slug: "tokio", name: "Tokio", iata: "TYO", guide: "/destinies/tokio/" }
      ],
      nature: [
        { slug: "tokio", name: "Tokio", iata: "TYO", guide: "/destinies/tokio/" },
        { slug: "barcelona", name: "Barcelona", iata: "BCN", guide: "/destinies/barcelona/" },
        { slug: "buenosaires", name: "Buenos Aires", iata: "EZE", guide: "/destinies/buenosaires/" },
        { slug: "nuevayork", name: "Nueva York", iata: "JFK", guide: "/destinies/nuevayork/" }
      ],
      default: [
        { slug: "nuevayork", name: "Nueva York", iata: "JFK", guide: "/destinies/nuevayork/" },
        { slug: "tokio", name: "Tokio", iata: "TYO", guide: "/destinies/tokio/" },
        { slug: "paris", name: "París", iata: "CDG", guide: "/destinies/paris/" },
        { slug: "roma", name: "Roma", iata: "FCO", guide: "/destinies/roma/" },
        { slug: "barcelona", name: "Barcelona", iata: "BCN", guide: "/destinies/barcelona/" },
        { slug: "buenosaires", name: "Buenos Aires", iata: "EZE", guide: "/destinies/buenosaires/" }
      ]
    };

    const pool = (CANDIDATES_BY_CAT[topCatKey] || []).concat(CANDIDATES_BY_CAT.default);
    const nextDest = pool.find((d) => !hasVisited(d.slug, d.name)) || CANDIDATES_BY_CAT.default[0];

    // Destination-matched track
    let regionWinner = "latam";
    if (regionCounts.global > 0 && regionCounts.global >= regionCounts.latam && regionCounts.global >= regionCounts.route) {
      regionWinner = "global";
    } else if (regionCounts.route > regionCounts.latam) {
      regionWinner = "route";
    }

    // Archetype key (named + unnamed companions counted cleanly, excluding self)
    const namedCompanionsCount = travelerDisplay.size;
    const companionsCount = namedCompanionsCount + maxUnnamedCompanions;
    let archetypeKey = "architect";
    if (companionsCount === 0 && totalDays >= 10) archetypeKey = "solo";
    else if (topCatKey === "food") archetypeKey = "foodie";
    else if (topCatKey === "nature") archetypeKey = "explorer";
    else if (trips.length >= 4) archetypeKey = "sprinter";

    const rawNick = localStorage.getItem("Plux_Nickname") || "";
    const handle = rawNick ? `@${rawNick.replace(/^@/, "")}` : "@viajero";
    const initials = (rawNick.replace(/^@/, "").slice(0, 2) || "PX").toUpperCase();

    const sortedTravelers = Object.entries(travelerFreq).sort((a, b) => b[1] - a[1]);
    const tribeMembers = sortedTravelers.slice(0, 5).map(([normKey]) => {
      const display = travelerDisplay.get(normKey) || normKey;
      return {
        init: display.slice(0, 2).toUpperCase(),
        name: display.split(" ")[0].slice(0, 9)
      };
    });
    const mvpDisplay = sortedTravelers[0] ? (travelerDisplay.get(sortedTravelers[0][0]) || sortedTravelers[0][0]) : null;
    const mvpTripsCount = sortedTravelers[0] ? sortedTravelers[0][1] : 0;

    return {
      isDemo: false,
      id: "real",
      handle,
      name: rawNick ? rawNick.replace(/^@/, "") : "Plux",
      initials,
      track: TRACKS[regionWinner],
      year: yearTrips.length > 0 ? TARGET_YEAR : new Date().getFullYear(),
      days: totalDays,
      trips: trips.length,
      events: totalEvents,
      yearPct: Math.min(100, Number(((totalDays / 365) * 100).toFixed(1))),
      travelRanges,
      km: totalKm,
      cities: cityOrder.slice(0, 8),
      iata: coordOrder.map((c) => c.iata).slice(0, 6),
      routePoints: projected.points,
      routePath: projected.path,
      months,
      peakMonthIdx,
      topCategoryKey: topCatKey,
      topCategoryPct: topCatPct,
      moments: favMoments,
      currency: dominantCurrency,
      totalSpend: Math.round(totalSpend),
      avgPerDay: totalDays > 0 ? Math.round(totalSpend / totalDays) : 0,
      currenciesCount: sortedCurrencies.length || 1,
      currencyList: sortedCurrencies.map((c) => c[0]).slice(0, 3).join(" · "),
      tribeSize: companionsCount,
      namedCompanions: namedCompanionsCount,
      unnamedCompanions: maxUnnamedCompanions,
      tribeMembers,
      mvpName: mvpDisplay,
      mvpTrips: mvpTripsCount,
      nextDest,
      avgDaysPerTrip,
      vouchers: totalVouchers,
      notes: totalNotes,
      passportId: `PLX-${TARGET_YEAR}-${String(totalDays).padStart(3, "0")}`,
      archetypeKey,
      traits: [
        Math.min(99, 55 + Math.round((totalEvents / Math.max(totalDays, 1)) * 12)),
        Math.min(99, 48 + cityOrder.length * 8),
        Math.min(99, 50 + Math.round(topCatPct * 0.9))
      ]
    };
  }

  window.PluxWrappedStats = {
    computeFromLocalStorage,
    TRACKS
  };
})();
