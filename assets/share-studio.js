// =============================================================================
// Starlight Atlas 2.0 — Share Studio (3 HD Editorial Posters + 9:16 Video Film)
// =============================================================================
(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // CANVAS DRAWING HELPERS
  // ---------------------------------------------------------------------------
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h, radius) {
    ctx.save();
    if (radius > 0) {
      roundRectPath(ctx, x, y, w, h, radius);
      ctx.clip();
    } else {
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
    }
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapLines(ctx, text, maxWidth, maxLines = 2) {
    if (!text) return [];
    const chars = Array.from(String(text));
    const lines = [];
    let cur = '';
    for (const ch of chars) {
      if (ctx.measureText(cur + ch).width > maxWidth && cur.length > 0) {
        lines.push(cur);
        cur = ch;
        if (lines.length >= maxLines) break;
      } else {
        cur += ch;
      }
    }
    if (lines.length < maxLines && cur) lines.push(cur);
    if (lines.length === maxLines && chars.join('').length > lines.join('').length) {
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + '…';
    }
    return lines;
  }

  function formatCoord(lat, lng) {
    const ns = lat >= 0 ? 'N' : 'S';
    const ew = lng >= 0 ? 'E' : 'W';
    return `${Math.abs(lat).toFixed(2)}°${ns} · ${Math.abs(lng).toFixed(2)}°${ew}`;
  }

  // Deterministic cosmic starfield backdrop for posters & video
  function drawCosmicBackdrop(ctx, w, h, seed = 42) {
    const bg = ctx.createLinearGradient(0, 0, w * 0.35, h);
    bg.addColorStop(0, '#050918');
    bg.addColorStop(0.45, '#0b1430');
    bg.addColorStop(1, '#050712');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Nebula cyan top-left
    const neb1 = ctx.createRadialGradient(w * 0.18, h * 0.16, 10, w * 0.18, h * 0.16, w * 0.58);
    neb1.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
    neb1.addColorStop(0.5, 'rgba(99, 102, 241, 0.08)');
    neb1.addColorStop(1, 'rgba(5, 8, 22, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, w, h);

    // Nebula amber bottom-right
    const neb2 = ctx.createRadialGradient(w * 0.84, h * 0.78, 10, w * 0.84, h * 0.78, w * 0.62);
    neb2.addColorStop(0, 'rgba(251, 191, 36, 0.16)');
    neb2.addColorStop(0.5, 'rgba(244, 114, 182, 0.06)');
    neb2.addColorStop(1, 'rgba(5, 8, 22, 0)');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, w, h);

    // Crisp stars
    for (let i = 0; i < 160; i++) {
      const sx = (Math.sin(i * 127.1 + seed) * 0.5 + 0.5) * w;
      const sy = (Math.cos(i * 311.7 + seed * 1.3) * 0.5 + 0.5) * h;
      const r = 0.6 + (i % 5) * 0.42;
      const a = 0.22 + (i % 7) * 0.1;
      ctx.fillStyle = i % 11 === 0 ? `rgba(254, 240, 138, ${a})` : `rgba(226, 232, 240, ${a})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Shared high-resolution 3D Globe renderer for both Posters & 9:16 Video frames!
  function drawGlobeSnapshot(ctx, opts) {
    const {
      cx, cy, radius, rotation, countries, memoriesMap, flightLegs,
      solarMode, getLevel, levelStyles, progressT, activeLegsCount, activeArcProgress,
    } = opts;

    const proj = d3.geoOrthographic()
      .clipAngle(90)
      .precision(0.35)
      .translate([cx, cy])
      .scale(radius)
      .rotate(rotation);
    const path = d3.geoPath(proj, ctx);
    const graticule = d3.geoGraticule10();

    // 1. Atmospheric outer bloom
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.32);
    halo.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
    halo.addColorStop(0.45, 'rgba(99, 102, 241, 0.12)');
    halo.addColorStop(1, 'rgba(5, 8, 22, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
    ctx.fill();

    // 2. Ocean sphere
    const ocean = ctx.createRadialGradient(
      cx - radius * 0.34, cy - radius * 0.30, radius * 0.06,
      cx, cy, radius
    );
    ocean.addColorStop(0, '#163160');
    ocean.addColorStop(0.55, '#0b1836');
    ocean.addColorStop(1, '#050b1c');
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.fillStyle = ocean;
    ctx.fill();

    // 3. Subtle graticule
    ctx.beginPath();
    path(graticule);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
    ctx.lineWidth = Math.max(0.6, radius / 340);
    ctx.stroke();

    // 4. Count lit cities per country
    const litByCountry = new Map();
    for (const mem of memoriesMap.values()) {
      if (mem.visited) litByCountry.set(mem.countryId, (litByCountry.get(mem.countryId) || 0) + 1);
    }

    // 5. Countries
    for (const c of countries) {
      const cnt = litByCountry.get(c.id) || 0;
      const lvl = getLevel(cnt);
      const st = levelStyles[lvl];
      ctx.save();
      ctx.beginPath();
      path(c.feature);
      if (lvl > 0) {
        ctx.shadowColor = lvl === 3 ? 'rgba(253, 224, 71, 0.82)' : 'rgba(251, 191, 36, 0.5)';
        ctx.shadowBlur = st.globeGlow * (radius / 250);
      }
      ctx.fillStyle = st.globeFill;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = st.globeStroke;
      ctx.lineWidth = (lvl >= 2 ? 1.15 : 0.72) * Math.max(0.85, radius / 260);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Subtle Solar Day/Night Terminator Overlay (if enabled)
    if (solarMode) {
      const now = new Date();
      const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60;
      const sunLng = (12 - utcHours) * 15;
      const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
      const sunLat = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
      const nightCircle = d3.geoCircle().center([sunLng + 180, -sunLat]).radius(90)();

      ctx.save();
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.clip();
      ctx.beginPath();
      path(nightCircle);
      ctx.fillStyle = 'rgba(2, 6, 20, 0.34)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }

    // 7. Elevated 3D Glowing Flight Arcs
    const centerGeo = [-rotation[0], -rotation[1]];
    const legs = flightLegs || [];
    const maxLegs = activeLegsCount !== undefined ? Math.min(legs.length, activeLegsCount) : legs.length;

    for (let li = 0; li < maxLegs; li++) {
      const leg = legs[li];
      const isLatest = activeLegsCount !== undefined && li === maxLegs - 1 && activeArcProgress !== undefined;
      const maxT = isLatest ? activeArcProgress : 1;
      const interp = d3.geoInterpolate([leg.from.lng, leg.from.lat], [leg.to.lng, leg.to.lat]);
      const distRad = d3.geoDistance([leg.from.lng, leg.from.lat], [leg.to.lng, leg.to.lat]);
      const peakLift = Math.min(0.32, 0.07 + distRad * 0.14);

      const steps = 42;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * maxT;
        const coord = interp(u);
        const ang = d3.geoDistance(coord, centerGeo);
        if (ang > Math.PI / 2 + 0.12) {
          pts.push(null);
          continue;
        }
        const alt = 1 + peakLift * Math.sin(Math.PI * u);
        const liftedProj = d3.geoOrthographic()
          .translate([cx, cy])
          .scale(radius * alt)
          .rotate(rotation);
        pts.push(liftedProj(coord));
      }

      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
      ctx.shadowColor = 'rgba(251, 191, 36, 0.85)';
      ctx.shadowBlur = 9;
      ctx.lineWidth = Math.max(1.6, radius / 145);
      ctx.beginPath();
      let started = false;
      for (const p of pts) {
        if (!p) { started = false; continue; }
        if (!started) { ctx.moveTo(p[0], p[1]); started = true; }
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();

      // Gliding shooting spark along each arc
      const sparkU = isLatest ? maxT : ((progressT || 0) + li * 0.27) % 1;
      const sc = interp(sparkU);
      if (d3.geoDistance(sc, centerGeo) <= Math.PI / 2 + 0.08) {
        const alt = 1 + peakLift * Math.sin(Math.PI * sparkU);
        const sp = d3.geoOrthographic().translate([cx, cy]).scale(radius * alt).rotate(rotation)(sc);
        if (sp) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#fef08a';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(sp[0], sp[1], Math.max(2.6, radius / 95), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 8. Lit city golden star beacons
    for (const mem of memoriesMap.values()) {
      if (!mem.visited || !Number.isFinite(mem.lng) || !Number.isFinite(mem.lat)) continue;
      if (d3.geoDistance([mem.lng, mem.lat], centerGeo) > Math.PI / 2 - 0.02) continue;
      const pt = proj([mem.lng, mem.lat]);
      if (!pt) continue;
      const br = Math.max(7, radius / 30);
      const gr = ctx.createRadialGradient(pt[0], pt[1], 0.5, pt[0], pt[1], br);
      gr.addColorStop(0, 'rgba(255, 253, 224, 1)');
      gr.addColorStop(0.35, 'rgba(253, 224, 71, 0.8)');
      gr.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], br, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], Math.max(2, radius / 120), 0, Math.PI * 2);
      ctx.fill();
    }

    // 9. Atmospheric glass rim
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.42)';
    ctx.lineWidth = Math.max(1.5, radius / 170);
    ctx.stroke();
  }

  // ---------------------------------------------------------------------------
  // POSTER GENERATOR (3 Editorial Templates on 1080×1440 HD Canvas)
  // ---------------------------------------------------------------------------
  async function renderPosterCanvas(canvas, cfg) {
    const W = 1080;
    const H = 1440;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    if (cfg.template === 'boarding') {
      await renderBoardingPoster(ctx, W, H, cfg);
    } else if (cfg.template === 'polaroid') {
      await renderPolaroidWallPoster(ctx, W, H, cfg);
    } else {
      await renderOrbitStatsPoster(ctx, W, H, cfg);
    }
  }

  // TEMPLATE A: 🌌 星际征服者 · 全球战绩大片
  async function renderOrbitStatsPoster(ctx, W, H, cfg) {
    const { stats, lang, travelerName, signature, countries, memoriesMap, rotation, solarMode, getLevel, levelStyles, thumbMap } = cfg;
    const isEn = lang === 'en';
    drawCosmicBackdrop(ctx, W, H, 19);

    // Subtle outer aerospace frame
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.24)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 34);
    ctx.stroke();

    // Header
    ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
    ctx.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('STARLIGHT ATLAS  ·  ORBITAL TRAVEL REPORT', 76, 102);

    const displayName = travelerName || (isEn ? 'Starlight Traveler' : '星际旅人');
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 54px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(isEn ? `${displayName}'s Globe` : `${displayName} 的星辰旅图`, 76, 174);

    // Rank Pill Badge (top-right)
    const badgeText = `${stats.rank.icon}  ${stats.rank.title}`;
    ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const bw = ctx.measureText(badgeText).width + 48;
    const bx = W - 76 - bw;
    roundRectPath(ctx, bx, 128, bw, 52, 26);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.fillText(badgeText, bx + 24, 163);

    // Center Hero: Crisp HD 3D Globe
    drawGlobeSnapshot(ctx, {
      cx: W / 2,
      cy: 492,
      radius: 256,
      rotation,
      countries,
      memoriesMap,
      flightLegs: stats.flightLegs,
      solarMode,
      getLevel,
      levelStyles,
      progressT: 0.62,
    });

    // 4 Hero Flex KPI Cards
    const cardY = 812;
    const cardW = (W - 152 - 36) / 2;
    const cardH = 128;
    const northStr = stats.northernmost
      ? `${isEn ? (stats.northernmost.cityNameEn || stats.northernmost.cityName) : stats.northernmost.cityName} (${Math.abs(stats.northernmost.lat).toFixed(1)}°${stats.northernmost.lat >= 0 ? 'N' : 'S'})`
      : (isEn ? 'Awaiting First Stop' : '待点亮首站');

    const kpis = [
      {
        label: isEn ? 'COUNTRIES & CITIES LIT' : '已点亮国家与城市',
        val: isEn ? `${stats.litCountriesCount} Countries · ${stats.litCitiesCount} Cities` : `${stats.litCountriesCount} 国 · ${stats.litCitiesCount} 城`,
        accent: '#fde047',
      },
      {
        label: isEn ? 'TOTAL FLIGHT DISTANCE' : '累计跨越飞行里程',
        val: `${stats.totalKm.toLocaleString()} km`,
        accent: '#38bdf8',
      },
      {
        label: isEn ? 'ORBITS AROUND EARTH' : '等效绕地球赤道圈数',
        val: isEn ? `${stats.earthLoops.toFixed(2)}× Earth Orbits` : `≈ 绕地球 ${stats.earthLoops.toFixed(2)} 圈`,
        accent: '#f472b6',
      },
      {
        label: isEn ? 'CONTINENTS · NORTHERNMOST' : `解锁 ${stats.continentsCount}/7 大洲 · 最北抵达`,
        val: northStr,
        accent: '#34d399',
      },
    ];

    kpis.forEach((k, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 76 + col * (cardW + 36);
      const y = cardY + row * (cardH + 22);

      roundRectPath(ctx, x, y, cardW, cardH, 22);
      ctx.fillStyle = 'rgba(15, 23, 46, 0.82)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
      ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(k.label, x + 28, y + 44);

      ctx.fillStyle = k.accent;
      ctx.font = '800 34px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      const valLines = wrapLines(ctx, k.val, cardW - 56, 1);
      ctx.fillText(valLines[0] || k.val, x + 28, y + 98);
    });

    // Bottom Photo Filmstrip (up to 4 photos from lit cities)
    const stripY = 1112;
    const stripCities = stats.orderedCities.filter((m) => thumbMap.get(m.cityKey)).slice(-4);
    if (stripCities.length) {
      const gap = 22;
      const pw = (W - 152 - gap * (stripCities.length - 1)) / stripCities.length;
      const ph = 186;
      for (let i = 0; i < stripCities.length; i++) {
        const m = stripCities[i];
        const x = 76 + i * (pw + gap);
        const img = await loadImage(thumbMap.get(m.cityKey));
        if (img) {
          drawCoverImage(ctx, img, x, stripY, pw, ph, 18);
        }
        // Subtle caption bar
        const grad = ctx.createLinearGradient(x, stripY + ph - 66, x, stripY + ph);
        grad.addColorStop(0, 'rgba(5, 8, 22, 0)');
        grad.addColorStop(1, 'rgba(5, 8, 22, 0.88)');
        roundRectPath(ctx, x, stripY, pw, ph, 18);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#fef9c3';
        ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        const cLabel = isEn ? (m.cityNameEn || m.cityName) : m.cityName;
        ctx.fillText(cLabel, x + 16, stripY + ph - 20);
      }
    } else {
      roundRectPath(ctx, 76, stripY, W - 152, 186, 22);
      ctx.fillStyle = 'rgba(15, 23, 46, 0.5)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.stroke();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
      ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(isEn ? 'Upload travel photos to fill your cosmic filmstrip ✨' : '上传旅途照片后，这里会自动铺满你的专属旅行胶片 ✨', 120, stripY + 102);
    }

    // Footer Signature
    ctx.fillStyle = 'rgba(226, 232, 240, 0.88)';
    ctx.font = 'italic 500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const sig = signature || (isEn ? 'Collecting starlight across every latitude.' : '把走过的每座城，都点亮成宇宙里的星光。');
    ctx.fillText(`“${sig}”`, 76, H - 72);

    ctx.fillStyle = 'rgba(251, 191, 36, 0.78)';
    ctx.font = '700 20px ui-monospace, Menlo, monospace';
    const tag = 'STARLIGHT ATLAS';
    ctx.fillText(tag, W - 76 - ctx.measureText(tag).width, H - 72);
  }

  // TEMPLATE B: 🎫 「星际头等舱 · 城市登机牌 & 黑胶唱片封面」
  async function renderBoardingPoster(ctx, W, H, cfg) {
    const { targetMemory, country, photoDataUrl, lang, travelerName, signature, formatSong } = cfg;
    const isEn = lang === 'en';
    drawCosmicBackdrop(ctx, W, H, 77);

    // Main Boarding Pass Card Container
    const px = 64, py = 64, pw = W - 128, ph = H - 128;
    roundRectPath(ctx, px, py, pw, ph, 38);
    ctx.fillStyle = 'rgba(11, 18, 38, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Top Boarding Pass Header
    ctx.fillStyle = '#fde047';
    ctx.font = '700 22px ui-monospace, Menlo, monospace';
    ctx.fillText('STARLIGHT AIRWAYS  ·  FIRST CLASS KEEPSAKE', px + 48, py + 68);

    const dateStr = (targetMemory && targetMemory.travelDate) || new Date().toISOString().slice(0, 7);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.9)';
    ctx.font = '600 22px ui-monospace, Menlo, monospace';
    const dw = ctx.measureText(dateStr).width;
    ctx.fillText(dateStr, px + pw - 48 - dw, py + 68);

    // Hero Travel Photo Frame
    const imgX = px + 44, imgY = py + 104, imgW = pw - 88, imgH = 590;
    const img = await loadImage(photoDataUrl);
    if (img) {
      drawCoverImage(ctx, img, imgX, imgY, imgW, imgH, 26);
    } else {
      roundRectPath(ctx, imgX, imgY, imgW, imgH, 26);
      const fb = ctx.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
      fb.addColorStop(0, '#1e293b');
      fb.addColorStop(1, '#0f172a');
      ctx.fillStyle = fb;
      ctx.fill();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(isEn ? 'No photo uploaded for this city yet' : '该城市暂未上传照片', imgX + 240, imgY + imgH / 2);
    }

    // Photo subtle vignette + border
    roundRectPath(ctx, imgX, imgY, imgW, imgH, 26);
    const vig = ctx.createLinearGradient(imgX, imgY + imgH - 180, imgX, imgY + imgH);
    vig.addColorStop(0, 'rgba(5, 8, 22, 0)');
    vig.addColorStop(1, 'rgba(5, 8, 22, 0.75)');
    ctx.fillStyle = vig;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Coordinates pill over bottom-left of photo
    if (targetMemory) {
      const coordText = `📍 ${formatCoord(targetMemory.lat, targetMemory.lng)}`;
      ctx.font = '600 20px ui-monospace, Menlo, monospace';
      const cw = ctx.measureText(coordText).width + 32;
      roundRectPath(ctx, imgX + 24, imgY + imgH - 64, cw, 42, 21);
      ctx.fillStyle = 'rgba(5, 8, 22, 0.72)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#fef9c3';
      ctx.fillText(coordText, imgX + 40, imgY + imgH - 36);
    }

    // Middle Details: City Name + Quote (Left) | Glowing Country Stamp Silhouette (Right)
    const midY = imgY + imgH + 56;
    const cName = country ? (isEn ? country.nameEn : country.nameZh) : '';
    const ctName = targetMemory ? (isEn ? (targetMemory.cityNameEn || targetMemory.cityName) : targetMemory.cityName) : 'Starlight';

    ctx.fillStyle = 'rgba(251, 191, 36, 0.9)';
    ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(cName.toUpperCase(), px + 48, midY);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 62px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(ctName, px + 48, midY + 72);

    // Mood Note (wrapped cleanly up to 3 lines)
    const note = (targetMemory && targetMemory.moodNote) || signature || (isEn ? 'A luminous moment frozen in starlight.' : '把这一刻的晚风、光影与旋律装进星辰纪念册。');
    ctx.fillStyle = 'rgba(226, 232, 240, 0.88)';
    ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const lines = wrapLines(ctx, `“${note}”`, 560, 3);
    lines.forEach((line, idx) => {
      ctx.fillText(line, px + 48, midY + 134 + idx * 40);
    });

    // Country Vector Silhouette Stamp on Right!
    if (country && country.mainlandFeature) {
      const boxX = px + pw - 292, boxY = midY - 22, boxW = 240, boxH = 230;
      roundRectPath(ctx, boxX, boxY, boxW, boxH, 24);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.26)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const fc = country.center;
      const cProj = d3.geoAzimuthalEqualArea()
        .rotate([-fc[0], -fc[1]])
        .fitExtent([[boxX + 24, boxY + 24], [boxX + boxW - 24, boxY + boxH - 24]], country.mainlandFeature);
      const cPath = d3.geoPath(cProj, ctx);
      ctx.save();
      ctx.beginPath();
      cPath(country.mainlandFeature);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
      ctx.shadowColor = 'rgba(253, 224, 71, 0.65)';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (targetMemory) {
        const pt = cProj([targetMemory.lng, targetMemory.lat]);
        if (pt && Number.isFinite(pt[0])) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#fef08a';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Perforated Boarding Pass Tear Line with Side Cutouts
    const tearY = py + ph - 260;
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([10, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + 28, tearY);
    ctx.lineTo(px + pw - 28, tearY);
    ctx.stroke();
    ctx.restore();

    // Semicircular ticket notches
    ctx.fillStyle = '#060a18';
    ctx.beginPath();
    ctx.arc(px, tearY, 22, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px + pw, tearY, 22, Math.PI / 2, (Math.PI * 3) / 2);
    ctx.fill();

    // Bottom Soundtrack Vinyl Strip + Boarding Barcode
    const vinylCx = px + 98, vinylCy = tearY + 110;
    // Vinyl record
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(vinylCx, vinylCy, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(vinylCx, vinylCy, 32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(vinylCx, vinylCy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#050816';
    ctx.beginPath();
    ctx.arc(vinylCx, vinylCy, 4, 0, Math.PI * 2);
    ctx.fill();

    const songText = targetMemory && targetMemory.song ? formatSong(targetMemory.song) : (isEn ? 'Starlight Melody' : '旅途心情配乐');
    ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
    ctx.font = '600 18px ui-monospace, Menlo, monospace';
    ctx.fillText('NOW PLAYING  ·  MOOD SOUNDTRACK', px + 170, tearY + 78);

    ctx.fillStyle = '#fef08a';
    ctx.font = '700 30px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(`♫  ${wrapLines(ctx, songText, 480, 1)[0] || songText}`, px + 170, tearY + 124);

    // Stylized audio waveform bars
    const waveX = px + 170, waveY = tearY + 150;
    for (let i = 0; i < 34; i++) {
      const h = 6 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.23)) * 22;
      ctx.fillStyle = i < 20 ? 'rgba(253, 224, 71, 0.85)' : 'rgba(148, 163, 184, 0.35)';
      roundRectPath(ctx, waveX + i * 12, waveY + (28 - h) / 2, 5, h, 2.5);
      ctx.fill();
    }

    // Boarding pass vertical barcode on bottom right
    const bcX = px + pw - 210, bcY = tearY + 62;
    for (let i = 0; i < 28; i++) {
      const bw = i % 3 === 0 ? 4 : i % 5 === 0 ? 2 : 3;
      ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.fillRect(bcX + i * 6, bcY, bw, 96);
    }
    ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
    ctx.font = '600 16px ui-monospace, Menlo, monospace';
    const passTag = (travelerName || 'STARLIGHT').slice(0, 14).toUpperCase();
    ctx.fillText(`PASSENGER · ${passTag}`, bcX, bcY + 124);
  }

  // TEMPLATE C: 🎞️ 「星光拍立得拼图墙」
  async function renderPolaroidWallPoster(ctx, W, H, cfg) {
    const { stats, lang, travelerName, signature, countries, memoriesMap, rotation, solarMode, getLevel, levelStyles, thumbMap, formatSong } = cfg;
    const isEn = lang === 'en';
    drawCosmicBackdrop(ctx, W, H, 108);

    // Top Header with Mini 3D Globe Badge
    drawGlobeSnapshot(ctx, {
      cx: 158,
      cy: 154,
      radius: 82,
      rotation,
      countries,
      memoriesMap,
      flightLegs: stats.flightLegs,
      solarMode,
      getLevel,
      levelStyles,
      progressT: 0.45,
    });

    const displayName = travelerName || (isEn ? 'Starlight Traveler' : '星际旅人');
    ctx.fillStyle = '#fde047';
    ctx.font = '700 20px ui-monospace, Menlo, monospace';
    ctx.fillText('STARLIGHT POLAROID COLLECTION', 274, 114);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 46px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(isEn ? `${displayName}'s Memories` : `${displayName} 的星光旅行墙`, 274, 174);

    ctx.fillStyle = 'rgba(203, 213, 225, 0.85)';
    ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(
      isEn
        ? `${stats.litCountriesCount} Countries · ${stats.litCitiesCount} Cities · ${stats.totalKm.toLocaleString()} km`
        : `点亮 ${stats.litCountriesCount} 国 ${stats.litCitiesCount} 城  ·  累计飞行 ${stats.totalKm.toLocaleString()} km`,
      274,
      218
    );

    // Up to 6 Scattered Polaroid Cards (2 columns × 3 rows)
    const items = stats.orderedCities.slice(-6);
    const tilts = [-0.038, 0.032, 0.025, -0.034, -0.026, 0.036];
    const cardW = 436;
    const cardH = 318;
    const startX = 82;
    const startY = 286;

    for (let i = 0; i < Math.max(items.length, 1); i++) {
      if (!items.length) {
        roundRectPath(ctx, 82, 340, W - 164, 520, 28);
        ctx.fillStyle = 'rgba(15, 23, 46, 0.65)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.stroke();
        ctx.fillStyle = 'rgba(203, 213, 225, 0.8)';
        ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.fillText(isEn ? 'Light up cities with photos to build your Polaroid wall!' : '点亮几座城市并上传照片，这里会铺满你的拍立得墙！', 165, 610);
        break;
      }
      const m = items[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = startX + col * (cardW + 44) + cardW / 2;
      const cy = startY + row * (cardH + 30) + cardH / 2;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilts[i % tilts.length]);

      // Warm dark obsidian-gold Polaroid frame
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 14;
      roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, 16);
      ctx.fillStyle = '#f8f6f0';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Photo inside Polaroid
      const photoSrc = thumbMap.get(m.cityKey);
      const img = await loadImage(photoSrc);
      const px = -cardW / 2 + 18, py = -cardH / 2 + 18, pw = cardW - 36, ph = 224;
      if (img) {
        drawCoverImage(ctx, img, px, py, pw, ph, 8);
      } else {
        roundRectPath(ctx, px, py, pw, ph, 8);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
      }

      // Handwritten-style Polaroid caption underneath
      const cLabel = isEn ? (m.cityNameEn || m.cityName) : m.cityName;
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
      ctx.fillText(cLabel, px + 4, py + ph + 34);

      const dateText = m.travelDate || '';
      ctx.fillStyle = '#64748b';
      ctx.font = '600 18px ui-monospace, Menlo, monospace';
      ctx.fillText(dateText, px + pw - ctx.measureText(dateText).width - 4, py + ph + 33);

      const songTxt = m.song ? `♫ ${formatSong(m.song)}` : '';
      if (songTxt) {
        ctx.fillStyle = '#b45309';
        ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
        ctx.fillText(wrapLines(ctx, songTxt, pw - 8, 1)[0] || songTxt, px + 4, py + ph + 62);
      }

      ctx.restore();
    }

    // Bottom Signature Bar
    const sig = signature || (isEn ? 'Every city lit is a song worth replaying.' : '每一座亮起的城，都是一段值得单曲循环的时光。');
    ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
    ctx.font = 'italic 500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(`“${sig}”`, 82, H - 54);

    ctx.fillStyle = 'rgba(253, 224, 71, 0.8)';
    ctx.font = '700 20px ui-monospace, Menlo, monospace';
    const stamp = 'STARLIGHT ATLAS';
    ctx.fillText(stamp, W - 82 - ctx.measureText(stamp).width, H - 54);
  }

  // ---------------------------------------------------------------------------
  // 9:16 VERTICAL CINEMATIC VIDEO RECORDER (WebM / MP4 with Baked-In Soundtrack!)
  // ---------------------------------------------------------------------------
  async function recordTravelMovieVideo(cfg) {
    const {
      stats, lang, travelerName, signature, countries, memoriesMap,
      solarMode, getLevel, levelStyles, thumbMap, formatSong, player,
      onProgress,
    } = cfg;
    const isEn = lang === 'en';
    const stops = stats.orderedCities;
    if (!stops.length) throw new Error(isEn ? 'Light up at least 1 city first!' : '请先点亮至少 1 座城市再录制大片哦！');
    if (typeof global.MediaRecorder === 'undefined') {
      throw new Error(isEn ? 'Your browser does not support video recording. Try Chrome or Edge!' : '当前浏览器不支持本地录屏导出，建议使用 Chrome / Edge 打开体验视频录制！');
    }

    // Preload stop images so video frames are silky smooth 30fps
    const stopImgs = new Map();
    for (const m of stops) {
      const src = thumbMap.get(m.cityKey);
      if (src) stopImgs.set(m.cityKey, await loadImage(src));
    }

    const W = 720, H = 1280;
    const vidCanvas = document.createElement('canvas');
    vidCanvas.width = W;
    vidCanvas.height = H;
    const vctx = vidCanvas.getContext('2d');

    // Pick best supported mimeType (prefer MP4 first so iPhone Photos & WeChat play natively!)
    const mimeCandidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const ext = mimeType.startsWith('video/mp4') ? 'mp4' : 'webm';

    const videoStream = vidCanvas.captureStream(30);
    const audioStream = player ? player.getAudioStream() : null;
    const combinedTracks = [...videoStream.getVideoTracks()];
    if (audioStream && audioStream.getAudioTracks().length) {
      combinedTracks.push(...audioStream.getAudioTracks());
    }
    const combinedStream = new MediaStream(combinedTracks);

    const recorder = mimeType
      ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 4200000 })
      : new MediaRecorder(combinedStream);

    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
    });

    // Start playing first stop's song so audio is baked in!
    const firstStop = stops[0];
    if (player && firstStop && firstStop.song) {
      const preset = global.MOOD_PRESETS.find((p) => p.id === firstStop.song.presetId) || global.MOOD_PRESETS[0];
      player.play({
        type: 'preset',
        presetId: preset.id,
        cityKey: firstStop.cityKey,
        title: firstStop.song.title || (isEn ? preset.nameEn : preset.name),
        artist: firstStop.song.artist || '',
        cityName: isEn ? (firstStop.cityNameEn || firstStop.cityName) : firstStop.cityName,
        emoji: preset.emoji,
      });
    }

    // Timeline: Intro (1.8s) + each stop (2.8s) + Outro (2.4s)
    const introMs = 1800;
    const perStopMs = 2800;
    const outroMs = 2400;
    const totalMs = introMs + stops.length * perStopMs + outroMs;

    recorder.start(250);
    const tStart = performance.now();

    await new Promise((resolve) => {
      function frame(now) {
        const elapsed = now - tStart;
        const pct = Math.min(1, elapsed / totalMs);
        if (onProgress) onProgress(Math.round(pct * 100));

        drawCosmicBackdrop(vctx, W, H, 55);

        let rot = [-stops[0].lng, Math.max(-55, Math.min(55, -stops[0].lat)), 0];
        let activeStop = null;
        let stopLocalT = 0;
        let activeLegs = 0;
        let arcProg = 1;
        let globeY = 470;
        let globeR = 232;

        if (elapsed < introMs) {
          const u = elapsed / introMs;
          rot = [-stops[0].lng - (1 - u) * 45, -22, 0];
          globeY = 560;
          globeR = 250;
          activeLegs = 0;
        } else if (elapsed < introMs + stops.length * perStopMs) {
          const se = elapsed - introMs;
          const idx = Math.min(stops.length - 1, Math.floor(se / perStopMs));
          stopLocalT = (se - idx * perStopMs) / perStopMs;
          activeStop = stops[idx];
          const prev = idx > 0 ? stops[idx - 1] : stops[0];

          // Smooth fly rotation during first 45% of stop
          const flyU = Math.min(1, stopLocalT / 0.45);
          const ease = 1 - Math.pow(1 - flyU, 3);
          let dLng = -activeStop.lng - -prev.lng;
          if (dLng > 180) dLng -= 360;
          if (dLng < -180) dLng += 360;
          rot = [
            -prev.lng + dLng * ease,
            Math.max(-58, Math.min(58, -prev.lat + (-activeStop.lat - -prev.lat) * ease)),
            0,
          ];
          activeLegs = idx;
          arcProg = Math.min(1, stopLocalT / 0.52);
          globeY = 395;
          globeR = 212;
        } else {
          const oe = elapsed - (introMs + stops.length * perStopMs);
          const ou = Math.min(1, oe / outroMs);
          const last = stops[stops.length - 1];
          rot = [-last.lng + ou * 32, -20, 0];
          activeLegs = stats.flightLegs.length;
          globeY = 480;
          globeR = 236;
        }

        // Draw 3D Earth
        drawGlobeSnapshot(vctx, {
          cx: W / 2,
          cy: globeY,
          radius: globeR,
          rotation: rot,
          countries,
          memoriesMap,
          flightLegs: stats.flightLegs,
          solarMode,
          getLevel,
          levelStyles,
          progressT: (elapsed * 0.00045) % 1,
          activeLegsCount: activeLegs,
          activeArcProgress: arcProg,
        });

        // Top Film Eyebrow
        vctx.fillStyle = 'rgba(253, 224, 71, 0.85)';
        vctx.font = '700 18px ui-monospace, Menlo, monospace';
        const topLabel = 'STARLIGHT ATLAS  ·  TRAVEL FILM';
        vctx.fillText(topLabel, (W - vctx.measureText(topLabel).width) / 2, 74);

        const displayName = travelerName || (isEn ? 'Starlight Traveler' : '星际旅人');

        if (elapsed < introMs) {
          // Intro Title Overlay
          vctx.fillStyle = '#ffffff';
          vctx.font = '800 44px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const title = isEn ? `${displayName}'s Journey` : `${displayName} 的星辰旅图`;
          vctx.fillText(title, (W - vctx.measureText(title).width) / 2, 920);

          vctx.fillStyle = '#fde047';
          vctx.font = '700 24px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const sub = isEn
            ? `${stats.litCountriesCount} Countries · ${stats.litCitiesCount} Cities · ${stats.totalKm.toLocaleString()} km`
            : `点亮 ${stats.litCountriesCount} 国 ${stats.litCitiesCount} 城 · 跨越 ${stats.totalKm.toLocaleString()} 公里`;
          vctx.fillText(sub, (W - vctx.measureText(sub).width) / 2, 976);
        } else if (activeStop) {
          // Floating City Polaroid Card at Bottom!
          const cardAlpha = Math.min(1, Math.max(0, (stopLocalT - 0.16) / 0.22));
          const slideY = (1 - cardAlpha) * 28;
          vctx.save();
          vctx.globalAlpha = cardAlpha;
          const cx = 56, cy = 678 + slideY, cw = W - 112, ch = 508;
          roundRectPath(vctx, cx, cy, cw, ch, 28);
          vctx.fillStyle = 'rgba(11, 18, 38, 0.92)';
          vctx.fill();
          vctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
          vctx.lineWidth = 2;
          vctx.stroke();

          const img = stopImgs.get(activeStop.cityKey);
          if (img) {
            drawCoverImage(vctx, img, cx + 22, cy + 22, cw - 44, 290, 18);
          }

          const ctLabel = isEn ? (activeStop.cityNameEn || activeStop.cityName) : activeStop.cityName;
          vctx.fillStyle = '#ffffff';
          vctx.font = '800 38px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          vctx.fillText(ctLabel, cx + 28, cy + 362);

          vctx.fillStyle = 'rgba(253, 224, 71, 0.88)';
          vctx.font = '600 18px ui-monospace, Menlo, monospace';
          const cTag = `${activeStop.travelDate || ''}  ·  ${formatCoord(activeStop.lat, activeStop.lng)}`;
          vctx.fillText(cTag, cx + 28, cy + 394);

          if (activeStop.moodNote) {
            vctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
            vctx.font = '500 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
            const ls = wrapLines(vctx, `“${activeStop.moodNote}”`, cw - 56, 2);
            ls.forEach((l, i) => vctx.fillText(l, cx + 28, cy + 432 + i * 28));
          }

          const sTxt = activeStop.song ? `♫ ${formatSong(activeStop.song)}` : '';
          if (sTxt) {
            vctx.fillStyle = '#fbbf24';
            vctx.font = '600 18px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
            vctx.fillText(wrapLines(vctx, sTxt, cw - 56, 1)[0] || sTxt, cx + 28, cy + ch - 18);
          }
          vctx.restore();
        } else {
          // Outro Flex Card
          const cx = 56, cy = 770, cw = W - 112, ch = 370;
          roundRectPath(vctx, cx, cy, cw, ch, 28);
          vctx.fillStyle = 'rgba(11, 18, 38, 0.88)';
          vctx.fill();
          vctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
          vctx.lineWidth = 2;
          vctx.stroke();

          vctx.fillStyle = '#fde047';
          vctx.font = '700 28px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const rTxt = `${stats.rank.icon}  ${stats.rank.title}`;
          vctx.fillText(rTxt, (W - vctx.measureText(rTxt).width) / 2, cy + 70);

          vctx.fillStyle = '#ffffff';
          vctx.font = '800 42px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const mTxt = `${stats.totalKm.toLocaleString()} km`;
          vctx.fillText(mTxt, (W - vctx.measureText(mTxt).width) / 2, cy + 148);

          vctx.fillStyle = '#38bdf8';
          vctx.font = '600 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const lTxt = isEn
            ? `${stats.litCountriesCount} Countries · ${stats.litCitiesCount} Cities · ${stats.earthLoops.toFixed(2)}× Earth Orbits`
            : `点亮 ${stats.litCountriesCount} 国 ${stats.litCitiesCount} 城 · 约绕地球 ${stats.earthLoops.toFixed(2)} 圈`;
          vctx.fillText(lTxt, (W - vctx.measureText(lTxt).width) / 2, cy + 204);

          const sig = signature || (isEn ? 'Still chasing starlight around the world.' : '继续奔赴下一场山海与星光。');
          vctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
          vctx.font = 'italic 500 22px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
          const sLines = wrapLines(vctx, `“${sig}”`, cw - 60, 2);
          sLines.forEach((l, i) => vctx.fillText(l, (W - vctx.measureText(l).width) / 2, cy + 276 + i * 34));
        }

        // Bottom live audio spectrum bars during video
        if (player) {
          const bars = player.getSpectrumBars(12);
          const bx0 = W / 2 - (bars.length * 14) / 2;
          bars.forEach((b, i) => {
            const bh = 4 + b * 24;
            vctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
            roundRectPath(vctx, bx0 + i * 14, H - 56 - bh / 2, 6, bh, 3);
            vctx.fill();
          });
        }

        if (elapsed < totalMs) {
          requestAnimationFrame(frame);
        } else {
          recorder.stop();
          resolve();
        }
      }
      requestAnimationFrame(frame);
    });

    const blob = await donePromise;
    return { blob, ext };
  }

  async function shareFileNative(blob, fileName, title) {
    try {
      if (!navigator.share || typeof File === 'undefined') return 'unsupported';
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      if (navigator.canShare && !navigator.canShare({ files: [file] })) return 'unsupported';
      await navigator.share({ files: [file], title: title || 'Starlight Atlas' });
      return 'shared';
    } catch (err) {
      if (err && err.name === 'AbortError') return 'cancelled';
      return 'unsupported';
    }
  }

  global.ShareStudio = {
    drawGlobeSnapshot,
    renderPosterCanvas,
    recordTravelMovieVideo,
    shareFileNative,
    formatCoord,
  };
})(window);
