/* ==========================================================================
   Plux Wrapped 2026 — Per-Slide PNG (1080x1920) & Video Exporter (MP4/WebM)
   100% client-side using Canvas 2D + Web Audio API + MediaRecorder.
   Includes real destination-matched MP3 soundtrack mixed into the video.
   ========================================================================== */
(function () {
  "use strict";

  const SLIDE_KEYS = [
    { idx: 0, label: "Intro" },
    { idx: 1, label: "Días" },
    { idx: 2, label: "Ruta" },
    { idx: 3, label: "Mes" },
    { idx: 4, label: "Top" },
    { idx: 5, label: "Caja" },
    { idx: 6, label: "Gente" },
    { idx: 7, label: "2027" },
    { idx: 8, label: "Perfil" },
    { idx: 9, label: "Poster" }
  ];

  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawHeader(ctx, W, ink, accent, rule, year) {
    ctx.fillStyle = ink;
    ctx.font = '900 32px "Archivo", system-ui, sans-serif';
    ctx.textAlign = "left";
    ctx.fillText("PLUX WRAPPED", 84, 118);

    ctx.fillStyle = accent;
    ctx.font = 'italic 38px "Instrument Serif", Georgia, serif';
    ctx.textAlign = "right";
    ctx.fillText(String(year), W - 84, 118);
    ctx.textAlign = "left";

    ctx.strokeStyle = rule;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(84, 152);
    ctx.lineTo(W - 84, 152);
    ctx.stroke();
  }

  function drawFooter(ctx, W, H, muted) {
    ctx.fillStyle = muted;
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.textAlign = "left";
    ctx.fillText("plux.nibecarcofeben.com", 84, H - 84);
  }

  /**
   * Draws any slide (0..9) onto a 1080x1920 logical coordinate space.
   * Caller may apply ctx.scale(W/1080, H/1920) before calling.
   */
  function drawSlide(ctx, slideIdx, p, theme, lang, rawT, L, cityMap) {
    const W = 1080;
    const H = 1920;
    const t = easeOutExpo(Math.max(0, Math.min(1, rawT)));
    const alpha = Math.min(1, rawT * 2.2);
    const dy = (1 - t) * 56;

    ctx.save();
    ctx.textAlign = "left";

    // Slide 0: Intro
    if (slideIdx === 0) {
      ctx.fillStyle = "#090d16";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#f1f5f9", "#34d399", "rgba(241,245,249,0.2)", p.year);

      // Rotated emerald marquee stripe
      ctx.save();
      ctx.translate(W / 2, H * 0.54);
      ctx.rotate(-0.12);
      ctx.fillStyle = "#34d399";
      ctx.fillRect(-W, -54, W * 2, 108);
      ctx.fillStyle = "#090d16";
      ctx.font = '700 34px "JetBrains Mono", monospace';
      const codes = (p.iata.length ? p.iata : ["PLX"]).join("   ·   ") + "   ·   ";
      const offset = ((rawT * 180) % 420);
      ctx.fillText(codes.repeat(6), -W + 120 - offset, 12);
      ctx.restore();

      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#f1f5f9";
      ctx.font = '900 240px "Archivo", sans-serif';
      ctx.fillText(String(p.year), 78, 520 + dy);
      ctx.fillStyle = "#34d399";
      ctx.font = 'italic 96px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.inMotion, 84, 628 + dy);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = '800 42px "Archivo", sans-serif';
      const displayHandle = p.name && p.handle.toLowerCase() !== `@${p.name.toLowerCase()}`
        ? `${p.handle} · ${p.name}`
        : p.handle;
      ctx.fillText(displayHandle, 84, H - 200);
      drawFooter(ctx, W, H, "rgba(241,245,249,0.6)");
      ctx.restore();
      return;
    }

    // Slide 1: Days + 365-day matrix
    if (slideIdx === 1) {
      ctx.fillStyle = "#34d399";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#090d16", "#06281d", "rgba(9,13,22,0.22)", p.year);

      ctx.fillStyle = "#090d16";
      ctx.font = '900 300px "Archivo", sans-serif';
      ctx.fillText(String(Math.round(p.days * t)), 74, 540);
      ctx.fillStyle = "#06281d";
      ctx.font = 'italic 92px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.daysOut.replace(".", ""), 84, 646, W - 168);

      // 365-day matrix card
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.roundRect(84, 780, W - 168, 600, 32);
      ctx.fill();

      ctx.fillStyle = "#f1f5f9";
      ctx.font = '600 28px "DM Sans", sans-serif';
      ctx.fillText(L.matrixTitle, 130, 848);
      ctx.fillStyle = "#34d399";
      ctx.font = '700 28px "JetBrains Mono", monospace';
      ctx.textAlign = "right";
      ctx.fillText(`${p.yearPct.toFixed(1)}% ${L.ofYear}`, W - 130, 848);
      ctx.textAlign = "left";

      const cols = 25, cell = 24, gap = 9;
      const mx0 = 136, my0 = 890;
      const activeSet = new Set();
      p.travelRanges.forEach(([a, b]) => { for (let d = a; d <= b; d++) activeSet.add(d); });
      const revealUpTo = Math.floor(t * 365);
      for (let i = 0; i < 365; i++) {
        const c = i % cols, r = Math.floor(i / cols);
        ctx.fillStyle = activeSet.has(i) && i <= revealUpTo ? "#34d399" : "rgba(241,245,249,0.14)";
        ctx.beginPath();
        ctx.roundRect(mx0 + c * (cell + gap), my0 + r * (cell + gap), cell, cell, 6);
        ctx.fill();
      }

      ctx.fillStyle = "#090d16";
      ctx.font = '900 72px "Archivo", sans-serif';
      ctx.fillText(String(p.trips), 84, 1520);
      ctx.fillText(String(p.events), 540, 1520);
      ctx.font = '600 28px "DM Sans", sans-serif';
      ctx.fillText(L.tripsSaved, 84, 1572);
      ctx.fillText(L.eventsPlanned, 540, 1572);
      drawFooter(ctx, W, H, "rgba(9,13,22,0.68)");
      ctx.restore();
      return;
    }

    // Slide 2: Route & distance
    if (slideIdx === 2) {
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#f1f5f9", "#34d399", "rgba(241,245,249,0.22)", p.year);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = '900 84px "Archivo", sans-serif';
      ctx.fillText(L.mapLine1, 84, 340 + dy * 0.4);
      ctx.fillText(`${L.mapLine2} `, 84, 434 + dy * 0.4);
      ctx.fillStyle = "#34d399";
      ctx.font = 'italic 92px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.mapEm, 84, 526 + dy * 0.4);

      // Stylized route box
      ctx.fillStyle = "rgba(9,13,22,0.56)";
      ctx.beginPath();
      ctx.roundRect(84, 620, W - 168, 560, 28);
      ctx.fill();

      const pts = (p.routePoints || []).length ? p.routePoints : [{ x: 160, y: 100, label: "PLX" }];
      const sx = (W - 220) / 320;
      const sy = 480 / 200;
      const mapPt = (pt) => [110 + pt.x * sx, 660 + pt.y * sy];
      if (pts.length > 1) {
        const limit = Math.max(1, Math.floor(t * (pts.length - 1)));
        // Ghost dashed curves
        ctx.strokeStyle = "rgba(241,245,249,0.22)";
        ctx.setLineDash([8, 12]);
        ctx.lineWidth = 3;
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = mapPt(pts[i - 1]);
          const [x1, y1] = mapPt(pts[i]);
          const mx = (x0 + x1) / 2;
          const my = (y0 + y1) / 2 - Math.min(70, Math.hypot(x1 - x0, y1 - y0) * 0.22);
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
        }
        ctx.setLineDash([]);
        // Active emerald curves
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        for (let i = 1; i <= limit; i++) {
          const [x0, y0] = mapPt(pts[i - 1]);
          const [x1, y1] = mapPt(pts[i]);
          const mx = (x0 + x1) / 2;
          const my = (y0 + y1) / 2 - Math.min(70, Math.hypot(x1 - x0, y1 - y0) * 0.22);
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
        }
      }
      // Collision-free IATA pin labels
      const placedLabels = [];
      pts.forEach((pt) => {
        const [px, py] = mapPt(pt);
        ctx.fillStyle = "#34d399";
        ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
        const collides = placedLabels.some(([lx, ly]) => Math.hypot(px - lx, py - ly) < 68);
        if (!collides) {
          placedLabels.push([px, py]);
          ctx.fillStyle = "#f1f5f9";
          ctx.font = '700 22px "JetBrains Mono", monospace';
          ctx.textAlign = "center";
          ctx.fillText(pt.label, px, py - 20);
        }
      });
      ctx.textAlign = "left";

      ctx.fillStyle = "#34d399";
      ctx.font = '900 120px "Archivo", sans-serif';
      const kmVal = p.km > 0 ? `${Math.round(p.km * t).toLocaleString(lang)} km` : `${p.cities.length} ${L.citiesWord}`;
      ctx.fillText(kmVal, 84, 1340, W - 168);

      ctx.fillStyle = "rgba(241,245,249,0.84)";
      ctx.font = '500 32px "DM Sans", sans-serif';
      wrapLines(ctx, p.cities.join("  /  "), W - 168).slice(0, 3).forEach((ln, i) => {
        ctx.fillText(ln, 84, 1430 + i * 48);
      });
      drawFooter(ctx, W, H, "rgba(241,245,249,0.68)");
      ctx.restore();
      return;
    }

    // Slide 3: Peak month
    if (slideIdx === 3) {
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#0f172a", "#2563eb", "rgba(15,23,42,0.2)", p.year);

      ctx.fillStyle = "#0f172a";
      ctx.font = '800 54px "Archivo", sans-serif';
      ctx.fillText(L.peakHeading, 84, 340);
      ctx.fillStyle = "#2563eb";
      ctx.font = 'italic 160px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.months[p.peakMonthIdx], 84, 510 + dy * 0.4, W - 168);

      const maxM = Math.max(...p.months, 1);
      const baseY = 1280, chartH = 560, barW = 54, gap = 22, sx0 = 92;
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(84, baseY); ctx.lineTo(W - 84, baseY); ctx.stroke();

      p.months.forEach((v, i) => {
        const h = (v === 0 ? 18 : Math.max(48, (v / maxM) * chartH)) * t;
        const x = sx0 + i * (barW + gap);
        ctx.fillStyle = i === p.peakMonthIdx ? "#2563eb" : "rgba(15,23,42,0.18)";
        ctx.fillRect(x, baseY - h, barW, h);
        ctx.fillStyle = i === p.peakMonthIdx ? "#2563eb" : "rgba(15,23,42,0.52)";
        ctx.font = '700 24px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(L.mShort[i], x + barW / 2, baseY + 42);
      });
      ctx.textAlign = "left";

      ctx.fillStyle = "#0f172a";
      ctx.font = '700 36px "DM Sans", sans-serif';
      const peakLbl = L.peakDaysLbl || L.daysOut.replace(".", "");
      ctx.fillText(`${L.months[p.peakMonthIdx]} · ${p.months[p.peakMonthIdx]} ${peakLbl}`, 84, 1440);
      drawFooter(ctx, W, H, "rgba(15,23,42,0.62)");
      ctx.restore();
      return;
    }

    // Slide 4: Top category & moments
    if (slideIdx === 4) {
      ctx.fillStyle = "#0b1628";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#f1f5f9", "#ec4899", "rgba(241,245,249,0.2)", p.year);

      const catName = L.categories[p.topCategoryKey] || L.categories.experience;
      ctx.fillStyle = "#ec4899";
      ctx.font = '900 108px "Archivo", sans-serif';
      ctx.fillText(catName, 84, 420 + dy * 0.4, W - 168);

      ctx.fillStyle = "rgba(241,245,249,0.8)";
      ctx.font = '700 34px "JetBrains Mono", monospace';
      ctx.fillText(`${p.topCategoryPct}% ${L.ofItinerary}`, 84, 496);

      let my = 690;
      (p.moments || []).slice(0, 3).forEach((m, i) => {
        ctx.strokeStyle = "rgba(241,245,249,0.2)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(84, my); ctx.lineTo(W - 84, my); ctx.stroke();

        ctx.fillStyle = "#ec4899";
        ctx.font = 'italic 76px "Instrument Serif", Georgia, serif';
        ctx.fillText(String(i + 1), 84, my + 104);

        ctx.fillStyle = "#f1f5f9";
        ctx.font = '800 42px "Archivo", sans-serif';
        ctx.fillText(m.title, 180, my + 90, W - 360);

        ctx.fillStyle = "rgba(241,245,249,0.65)";
        ctx.font = '500 30px "DM Sans", sans-serif';
        ctx.fillText(m.city || "", 180, my + 140);

        ctx.font = '700 26px "JetBrains Mono", monospace';
        ctx.textAlign = "right";
        ctx.fillText(m.time || "", W - 84, my + 96);
        ctx.textAlign = "left";
        my += 210;
      });
      drawFooter(ctx, W, H, "rgba(241,245,249,0.6)");
      ctx.restore();
      return;
    }

    // Slide 5: Wallet receipt
    if (slideIdx === 5) {
      ctx.fillStyle = "#0ea5e9";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#090d16", "#090d16", "rgba(9,13,22,0.22)", p.year);

      ctx.fillStyle = "#090d16";
      ctx.font = '900 88px "Archivo", sans-serif';
      ctx.fillText(L.walletLine1, 84, 340);
      ctx.font = 'italic 98px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.walletLine2, 84, 438);

      const paperH = 660 * t;
      ctx.fillStyle = "#fcfcfa";
      ctx.beginPath();
      ctx.roundRect(108, 590, W - 216, paperH, 16);
      ctx.fill();
      if (t > 0.45) {
        ctx.fillStyle = "#475569";
        ctx.font = '700 24px "JetBrains Mono", monospace';
        ctx.fillText("PLUX", 160, 668);
        ctx.textAlign = "right";
        ctx.fillText(p.passportId, W - 160, 668);
        ctx.textAlign = "left";

        ctx.strokeStyle = "#cbd5e1";
        ctx.setLineDash([8, 8]);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(160, 696); ctx.lineTo(W - 160, 696); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = "#0f172a";
        ctx.font = '900 108px "Archivo", sans-serif';
        const formattedTotal = Math.round(p.totalSpend).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");
        const totStr = p.totalSpend > 0 ? `${p.currency} ${formattedTotal}` : L.noSpend;
        ctx.fillText(totStr, 160, 848, W - 320);

        ctx.fillStyle = "#0284c7";
        ctx.font = '700 30px "JetBrains Mono", monospace';
        ctx.fillText(p.totalSpend > 0 ? `${p.currency} ${p.avgPerDay.toLocaleString(lang)} ${L.avgDay}` : `${p.trips} ${L.tripsSaved}`, 160, 910);

        ctx.fillStyle = "#0f172a";
        ctx.font = '600 28px "DM Sans", sans-serif';
        ctx.fillText(`${L.mainCurrency}: ${p.currencyList || p.currency}`, 160, 1004);
        ctx.fillText(`${L.tripsCount}: ${p.trips} (${p.events} ${L.eventsPlanned})`, 160, 1054);

        // Crisp thermal barcode
        if (paperH > 540) {
          let bx = 160;
          let step = 0;
          ctx.fillStyle = "rgba(15,23,42,0.82)";
          while (bx < W - 168) {
            const bw = (step % 3 === 0 ? 7 : step % 2 === 0 ? 4 : 2);
            ctx.fillRect(bx, 1118, bw, 72);
            bx += bw + (step % 4 === 0 ? 9 : 6);
            step++;
          }
        }
      }
      drawFooter(ctx, W, H, "rgba(9,13,22,0.68)");
      ctx.restore();
      return;
    }

    // Slide 6: Tribe / Solo
    if (slideIdx === 6) {
      ctx.fillStyle = "#ec4899";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#090d16", "#090d16", "rgba(9,13,22,0.22)", p.year);

      const heading = p.tribeSize === 0 ? L.soloLabel : p.tribeSize === 1 ? L.onePerson : `${p.tribeSize} ${L.peopleWord}`;
      ctx.fillStyle = "#090d16";
      ctx.font = '900 112px "Archivo", sans-serif';
      ctx.fillText(heading, 84, 390, W - 168);

      const cx = W / 2, cy = 960;
      const members = p.tribeMembers || [];
      if (members.length === 0) {
        ctx.strokeStyle = "rgba(9,13,22,0.35)";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, 220, 0, Math.PI * 2); ctx.stroke();
      } else {
        const rad = 260 * t;
        members.forEach((m, i) => {
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / members.length;
          const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
          ctx.strokeStyle = "rgba(9,13,22,0.38)";
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath(); ctx.arc(x, y, 56, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5; ctx.stroke();
          ctx.fillStyle = "#090d16";
          ctx.font = '800 30px "Archivo", sans-serif';
          ctx.textAlign = "center";
          ctx.fillText(m.init, x, y + 10);
          ctx.font = '700 22px "JetBrains Mono", monospace';
          ctx.fillText(m.name, x, y + 86);
        });
      }
      ctx.fillStyle = "#090d16";
      ctx.beginPath(); ctx.arc(cx, cy, 74, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ec4899";
      ctx.font = '900 38px "Archivo", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(p.initials, cx, cy + 14);
      ctx.textAlign = "left";

      const rawMvp = p.mvpName || (p.tribeSize === 0 ? L.soloMvp : L.groupMvp);
      const niceMvp = rawMvp.charAt(0).toUpperCase() + rawMvp.slice(1);
      ctx.fillStyle = "#090d16";
      ctx.font = '900 58px "Archivo", sans-serif';
      ctx.fillText(niceMvp, 84, 1492);
      ctx.font = '600 30px "DM Sans", sans-serif';
      ctx.fillStyle = "rgba(9,13,22,0.76)";
      const mvpSubLine = p.mvpName ? `${p.mvpTrips} ${L.mvpSub}` : (p.tribeSize === 0 ? L.soloMvpSub : L.groupMvpSub);
      ctx.fillText(mvpSubLine, 84, 1544);
      drawFooter(ctx, W, H, "rgba(9,13,22,0.68)");
      ctx.restore();
      return;
    }

    // Slide 7: Next destination 2027
    if (slideIdx === 7) {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#f1f5f9", "#34d399", "rgba(241,245,249,0.2)", p.year);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = '900 84px "Archivo", sans-serif';
      ctx.fillText(L.nextLine1, 84, 340);
      ctx.fillText(`${L.nextLine2} `, 84, 434);
      ctx.fillStyle = "#34d399";
      ctx.font = 'italic 92px "Instrument Serif", Georgia, serif';
      ctx.fillText(L.nextEm, 84, 526);

      const nd = p.nextDest || { slug: "tokio", name: "Tokio", iata: "TYO" };
      const cName = (cityMap && cityMap[nd.slug]) || nd.name;
      ctx.fillStyle = "rgba(52,211,153,0.09)";
      ctx.strokeStyle = "rgba(52,211,153,0.4)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(84, 650, W - 168, 560, 32); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#34d399";
      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillText(nd.iata, 140, 740);
      ctx.textAlign = "right";
      ctx.fillStyle = "rgba(241,245,249,0.65)";
      ctx.fillText("2027", W - 140, 740);
      ctx.textAlign = "left";

      ctx.fillStyle = "#f1f5f9";
      ctx.font = 'italic 156px "Instrument Serif", Georgia, serif';
      ctx.fillText(cName, 140, 940, W - 280);

      ctx.fillStyle = "rgba(241,245,249,0.8)";
      ctx.font = '500 34px "DM Sans", sans-serif';
      wrapLines(ctx, L.nextReasons[p.topCategoryKey] || L.nextReasons.experience, W - 280).slice(0, 3).forEach((ln, i) => {
        ctx.fillText(ln, 140, 1030 + i * 48);
      });
      drawFooter(ctx, W, H, "rgba(241,245,249,0.6)");
      ctx.restore();
      return;
    }

    // Slide 8: Archetype passport card
    if (slideIdx === 8) {
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(0, 0, W, H);
      drawHeader(ctx, W, "#0f172a", "#34d399", "rgba(15,23,42,0.2)", p.year);

      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.roundRect(84, 420 + dy * 0.5, W - 168, 940, 36); ctx.fill();

      ctx.fillStyle = "#34d399";
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText(p.passportId, 144, 520 + dy * 0.5);

      const arch = L.archetypes[p.archetypeKey] || L.archetypes.architect;
      ctx.fillStyle = "#f1f5f9";
      ctx.font = '900 84px "Archivo", sans-serif';
      wrapLines(ctx, arch.title, W - 288).forEach((ln, i) => {
        ctx.fillText(ln, 144, 680 + dy * 0.5 + i * 94);
      });

      ctx.fillStyle = "rgba(241,245,249,0.78)";
      ctx.font = '500 34px "DM Sans", sans-serif';
      wrapLines(ctx, arch.desc, W - 288).slice(0, 3).forEach((ln, i) => {
        ctx.fillText(ln, 144, 920 + dy * 0.5 + i * 48);
      });

      p.traits.forEach((val, i) => {
        const y = 1120 + dy * 0.5 + i * 74;
        ctx.fillStyle = "rgba(241,245,249,0.75)";
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.fillText(`${L.traits[i]}  ${val}%`, 144, y);
        ctx.fillStyle = "rgba(241,245,249,0.16)";
        ctx.fillRect(144, y + 18, W - 288, 10);
        ctx.fillStyle = "#34d399";
        ctx.fillRect(144, y + 18, ((W - 288) * val * t) / 100, 10);
      });

      drawFooter(ctx, W, H, "rgba(15,23,42,0.62)");
      ctx.restore();
      return;
    }

    // Slide 9: Final Poster (uses chosen theme)
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);
    drawHeader(ctx, W, theme.ink, theme.accent, theme.rule, p.year);

    ctx.fillStyle = theme.muted;
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(`${p.handle.toUpperCase()}  ·  ${p.passportId}`, 84, 214);

    ctx.fillStyle = theme.ink;
    ctx.font = '900 280px "Archivo", sans-serif';
    ctx.fillText(String(p.days), 74, 510);
    ctx.fillStyle = theme.accent;
    ctx.font = 'italic 72px "Instrument Serif", Georgia, serif';
    ctx.fillText(L.posterDaysLabel.replace(".", ""), 84, 598, W - 168);

    const rows = [
      [L.posterDist, p.km > 0 ? `${p.km.toLocaleString(lang)} km` : `${p.cities.length} ${L.citiesWord}`],
      [L.posterCities, `${p.cities.length} ${L.citiesWord}`],
      [L.posterPeak, L.months[p.peakMonthIdx]],
      [L.posterTopCat, L.categories[p.topCategoryKey] || L.categories.experience]
    ];
    let ry = 820;
    rows.forEach(([lbl, val]) => {
      ctx.strokeStyle = theme.rule; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(84, ry); ctx.lineTo(W - 84, ry); ctx.stroke();
      ctx.fillStyle = theme.muted; ctx.font = '700 22px "JetBrains Mono", monospace'; ctx.fillText(lbl, 84, ry + 64);
      ctx.fillStyle = theme.ink; ctx.font = '800 44px "Archivo", sans-serif'; ctx.textAlign = "right";
      ctx.fillText(val, W - 84, ry + 68); ctx.textAlign = "left";
      ry += 116;
    });

    const arch = L.archetypes[p.archetypeKey] || L.archetypes.architect;
    ctx.strokeStyle = theme.rule;
    ctx.beginPath(); ctx.moveTo(84, ry); ctx.lineTo(W - 84, ry); ctx.stroke();
    ctx.fillStyle = theme.accent; ctx.font = 'italic 64px "Instrument Serif", Georgia, serif';
    ctx.fillText(arch.title, 84, ry + 114, W - 168);
    ctx.fillStyle = theme.muted; ctx.font = '500 28px "DM Sans", sans-serif';
    ctx.fillText(`${p.trips} ${L.tripsSaved}  ·  ${p.events} ${L.eventsPlanned}`, 84, ry + 174);

    drawFooter(ctx, W, H, theme.muted);
    ctx.restore();
  }

  function downloadSlidePng(slideIdx, p, theme, lang, L, cityMap) {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext("2d");
    drawSlide(ctx, slideIdx, p, theme, lang, 1, L, cityMap);
    return new Promise((resolve) => {
      c.toBlob((blob) => {
        if (!blob) return resolve(false);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `plux-wrapped-${p.year}-${String(slideIdx + 1).padStart(2, "0")}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        resolve(true);
      }, "image/png");
    });
  }

  function pickRecorderMime() {
    const candidates = [
      { mime: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
      { mime: "video/mp4", ext: "mp4" },
      { mime: "video/webm;codecs=vp9,opus", ext: "webm" },
      { mime: "video/webm;codecs=vp8,opus", ext: "webm" },
      { mime: "video/webm", ext: "webm" }
    ];
    if (typeof MediaRecorder === "undefined") return null;
    for (const c of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(c.mime)) return c;
      } catch (_) {}
    }
    return { mime: "", ext: "webm" };
  }

  async function exportVideo({ profile, theme, lang, L, cityMap, onProgress }) {
    const format = pickRecorderMime();
    if (!format) throw new Error("MediaRecorder no soportado en este navegador.");

    // Ensure custom fonts are loaded before drawing frame 0
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (_) {}
    }

    // 720x1280 @ 24fps: super crisp, rock-solid H.264/AAC real-time encoding
    const W = 720, H = 1280, FPS = 24;
    const FRAME_MS = 1000 / FPS;
    const SLIDE_MS = 2600;
    const TOTAL_SLIDES = 10;
    const TOTAL_MS = SLIDE_MS * TOTAL_SLIDES;
    const WIPE_MS = 320;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d", { alpha: false });

    // Offscreen cache for the previous slide during wipe transitions (avoids double-render)
    const prevCache = document.createElement("canvas");
    prevCache.width = W;
    prevCache.height = H;
    const prevCtx = prevCache.getContext("2d", { alpha: false });
    let cachedSlideIdx = -1;

    // Draw initial frame before starting recorder so frame 0 is never black/blank
    ctx.setTransform(W / 1080, 0, 0, H / 1920, 0, 0);
    drawSlide(ctx, 0, profile, theme, lang, 0.25, L, cityMap);

    // Mix real destination MP3 audio into MediaStream
    let audioCtx = null;
    let audioSource = null;
    let audioTrack = null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && profile.track?.src) {
        audioCtx = new AC();
        const resp = await fetch(profile.track.src);
        const buf = await resp.arrayBuffer();
        const decoded = await audioCtx.decodeAudioData(buf);
        const dest = audioCtx.createMediaStreamDestination();
        audioSource = audioCtx.createBufferSource();
        audioSource.buffer = decoded;
        audioSource.loop = true;

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.85, audioCtx.currentTime + 0.7);
        const endSec = TOTAL_MS / 1000;
        gain.gain.setValueAtTime(0.85, audioCtx.currentTime + Math.max(1, endSec - 1.4));
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + endSec);

        audioSource.connect(gain);
        gain.connect(dest);
        audioTrack = dest.stream.getAudioTracks()[0] || null;
      }
    } catch (_) {
      audioCtx = null;
    }

    // Use manual frame pushing when supported for exact ordered timestamps
    const hasRequestFrame = typeof CanvasCaptureMediaStreamTrack !== "undefined" &&
      "requestFrame" in CanvasCaptureMediaStreamTrack.prototype;
    const canvasStream = canvas.captureStream(hasRequestFrame ? 0 : FPS);
    const videoTrack = canvasStream.getVideoTracks()[0];
    const tracks = [videoTrack].concat(audioTrack ? [audioTrack] : []);
    const combinedStream = new MediaStream(tracks);

    const recOpts = format.mime
      ? { mimeType: format.mime, videoBitsPerSecond: 2600000 }
      : { videoBitsPerSecond: 2600000 };
    const recorder = new MediaRecorder(combinedStream, recOpts);
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const donePromise = new Promise((resolve, reject) => {
      recorder.onerror = (e) => reject(e?.error || new Error("Error al grabar video"));
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: format.mime || `video/${format.ext}` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `plux-wrapped-${profile.year}.${format.ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2500);
        resolve(format.ext);
      };
    });

    // No timeslice argument -> single contiguous muxed container (prevents Chrome timestamp jumps)
    recorder.start();
    if (audioSource) audioSource.start(0);

    const startTime = performance.now();
    await new Promise((resolve) => {
      let stopped = false;
      function renderStep() {
        if (stopped) return;
        const elapsed = performance.now() - startTime;
        const clamped = Math.min(elapsed, TOTAL_MS);
        const pct = Math.min(1, clamped / TOTAL_MS);
        const slideIdx = Math.min(TOTAL_SLIDES - 1, Math.floor(clamped / SLIDE_MS));
        const slideElapsed = clamped - slideIdx * SLIDE_MS;
        const localT = Math.min(1, slideElapsed / 1250);

        // Cache the settled previous slide once when entering a new slide
        if (slideIdx > 0 && cachedSlideIdx !== slideIdx - 1) {
          prevCtx.setTransform(W / 1080, 0, 0, H / 1920, 0, 0);
          drawSlide(prevCtx, slideIdx - 1, profile, theme, lang, 1, L, cityMap);
          cachedSlideIdx = slideIdx - 1;
        }

        ctx.setTransform(W / 1080, 0, 0, H / 1920, 0, 0);
        if (slideIdx > 0 && slideElapsed < WIPE_MS) {
          const wt = easeOutExpo(slideElapsed / WIPE_MS);
          // Draw cached outgoing slide (1 fast blit instead of full redraw!)
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.drawImage(prevCache, -Math.round(32 * wt), 0);
          ctx.fillStyle = `rgba(0,0,0,${0.32 * wt})`;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();

          // Incoming slide wipes in smoothly from right edge
          ctx.save();
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          const cutX = Math.round(W * (1 - wt));
          ctx.beginPath();
          ctx.rect(cutX, 0, W - cutX, H);
          ctx.clip();
          ctx.setTransform(W / 1080, 0, 0, H / 1920, 0, 0);
          drawSlide(ctx, slideIdx, profile, theme, lang, Math.max(0.32, localT), L, cityMap);
          ctx.restore();
        } else {
          drawSlide(ctx, slideIdx, profile, theme, lang, localT, L, cityMap);
        }

        if (hasRequestFrame && videoTrack && typeof videoTrack.requestFrame === "function") {
          try { videoTrack.requestFrame(); } catch (_) {}
        }

        if (typeof onProgress === "function") {
          onProgress(Math.round(pct * 100), slideIdx + 1, TOTAL_SLIDES);
        }

        if (elapsed >= TOTAL_MS) {
          stopped = true;
          resolve();
        } else {
          // Drift-corrected timer so background/tab slowdowns never stretch video to 100+ seconds
          const nextDue = startTime + (Math.floor(elapsed / FRAME_MS) + 1) * FRAME_MS;
          const wait = Math.max(8, nextDue - performance.now());
          setTimeout(renderStep, wait);
        }
      }
      renderStep();
    });

    if (audioSource) {
      try { audioSource.stop(); } catch (_) {}
    }
    try { recorder.stop(); } catch (_) {}
    const ext = await donePromise;
    if (audioCtx) {
      try { await audioCtx.close(); } catch (_) {}
    }
    return ext;
  }

  window.PluxWrappedExport = {
    SLIDE_KEYS,
    drawSlide,
    downloadSlidePng,
    exportVideo
  };
})();
