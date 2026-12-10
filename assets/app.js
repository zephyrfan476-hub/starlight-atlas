// =============================================================================
// Starlight Atlas — 3D Travel Globe, Country Zoom-In, Photos, Mood Music & i18n
// =============================================================================
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. I18N DICTIONARY (中文 / English)
  // ---------------------------------------------------------------------------
  const LANG_KEY = 'starlight_atlas_lang_v1';

  const I18N = {
    zh: {
      pageTitle: '星辰旅图 · 世界旅行点亮地球',
      appTitle: '星辰旅图 · 旅行点亮地球',
      searchPlaceholder: '搜索国家飞往打卡（如 日本 / 法国）',
      myFootprints: '我的足迹',
      backup: '备份',
      legendTitle: '✨ 国家点亮亮度等级',
      legendLv0: '0 城 · 未探索',
      legendLv1: '1 城 · 微亮',
      legendLv2: '2 城 · 较亮',
      legendLv3: '3 城+ · 最高亮',
      globeGuide: '拖动旋转地球 · 滚轮缩放 · 点击任意国家放大查看并点亮城市',
      autoSpinOn: '⟳ 自动自转',
      autoSpinOff: '⏸ 已停自转',
      resetView: '重置',
      backToGlobe: '返回地球',
      pinModeBtn: '地图标点添加城市',
      pinModeBtnExit: '退出选点模式',
      pinModeBanner: '📍 <b>地图选点模式已开启</b>：直接点击下方国家地图中的任意位置，即可精准添加你去过的小镇或景点城市！',
      exitPinMode: '退出选点',
      countryMapHint: '点击任意城市光点，上传旅行照片并选择心情配乐',
      cityListTitle: '城市点亮清单',
      photoSectionTitle: '📸 旅行照片墙',
      photoSectionDesc: '上传旅途中的风景与瞬间，照片会自动压缩保存在你的电脑本地',
      uploadPhotosBtn: '＋ 上传照片',
      photoEmptyTitle: '点击右上角「上传照片」或直接把照片拖到这里',
      photoEmptySub: '支持多选 JPG / PNG / WebP，点击照片可大图浏览与写配文',
      songSectionTitle: '🎵 选择一首符合心情的歌',
      songSectionDesc: '挑一段氛围配乐并写下你当时的歌名，或直接上传本地 MP3 / M4A 歌曲',
      songTabPreset: '氛围配乐',
      songTabUpload: '上传本地歌曲',
      songTitleLabel: '这趟旅程的心情歌名（选填）',
      songTitlePlaceholder: '例如：晴天 / City of Stars / 富士山下',
      songArtistLabel: '歌手 / 备注（选填）',
      songArtistPlaceholder: '例如：周杰伦 / Ryan Gosling',
      audioUploadEmpty: '尚未选择本地音频文件',
      audioUploadLoaded: (name) => `🎵 已载入：${name}`,
      audioUploadHint: '支持 MP3 / M4A / WAV / OGG（建议 ≤ 12MB），将保存在本机浏览器中',
      previewAudioBtn: '▶ 试听',
      chooseAudioBtn: '选择音频文件',
      travelDateLabel: '🗓️ 旅行时间',
      moodNoteLabel: '✍️ 当时的心情一句话',
      moodNotePlaceholder: '写下这座城市留给你最难忘的气味、晚霞或心情…',
      cancelBtn: '取消',
      saveLightBtn: '✨ 保存并点亮城市',
      unlightPresetBtn: '取消点亮并删除回忆',
      deleteCustomBtn: '删除此自定义城市及回忆',
      lbCaptionPlaceholder: '给这张照片写一句配文…',
      customCityTitle: '📍 添加自定义城市 / 打卡地',
      customCityLabel: '城市或目的地名称',
      customCityPlaceholder: '例如：镰仓 / 稻城亚丁 / 圣米歇尔山',
      customCityConfirm: '添加并去点亮',
      drawerTitle: '✨ 我的全球旅行足迹',
      backupModalTitle: '💾 旅行记忆备份与恢复',
      backupModalDesc: '你的所有点亮记录、照片和本地配乐都私密保存在本机浏览器数据库中（无需联网）。建议定期导出一个 .json 记忆备份包，换电脑或换浏览器也能一键还原！',
      exportBackupBtn: '⬇ 导出记忆备份包 (.json)',
      importBackupBtn: '⬆ 导入备份包恢复',
      globalStats: (c, ct, p) => `已点亮 ${c} 国 · ${ct} 城 · ${p} 张旅行照片`,
      noCountryMatch: '没有找到匹配的国家',
      lvlLabel: ['未探索', 'Lv.1 微亮', 'Lv.2 较亮', 'Lv.3 最高亮'],
      lvlShort: ['未探索', '1 城 · 微亮', '2 城 · 较亮', '3 城+ · 最高亮'],
      ttUnexplored: '点击放大查看城市，点亮你的第一站 →',
      ttProgress: (rem) => `再点亮 ${rem} 座城市即可达到最高亮 · 点击进入 →`,
      ttMax: (cnt) => `已达成最高璀璨亮度（共 ${cnt} 座城市）· 点击查看 →`,
      cvHint0: '尚未点亮 · 点亮 1 城开启微光',
      cvHint1: '微亮 · 再点亮 1 城升级较亮，满 3 城达最高亮',
      cvHint2: '较亮 · 再点亮 1 城即达国家最高亮！',
      cvHint3: (cnt) => `最高璀璨亮度已达成（共点亮 ${cnt} 城）`,
      cvCityCount: (lit, total) => `已点亮 ${lit} / 共 ${total} 座城市`,
      customTag: '自定义',
      sidebarLitMeta: (photos, song) => `📸 ${photos} 张照片${song ? ` · 🎵 ${song}` : ''}`,
      sidebarUnlitMeta: '点击上传照片与心情配乐以点亮',
      viewArrow: '查看 →',
      lightArrow: '点亮 →',
      litPillOn: '✨ 已点亮',
      litPillOff: '○ 待点亮',
      photoClickCaption: '点击查看大图 / 写配文',
      photoDeleteTitle: '删除这张照片',
      ambientFallback: '氛围配乐',
      localAudioFallback: '本地旅途歌曲',
      toastLoadingPhotos: (n) => `正在优化并加载 ${n} 张旅行照片…`,
      toastPhotoFail: (name) => `照片 ${name} 读取失败`,
      toastNeedCityName: '请输入城市或目的地名称',
      toastAudioTooBig: '音频文件建议不超过 16MB 哦',
      toastAudioLoaded: (name) => `🎵 已载入本地歌曲：${name}`,
      toastLitLv1: (city, country) => `✨ 已点亮 ${city}！${country} 现已开启微亮 (Lv.1)，再点亮 2 城达最高亮`,
      toastLitLv2: (city, country) => `🌟 已点亮 ${city}！${country} 亮度升级为较亮 (Lv.2)，再点亮 1 城达最高亮！`,
      toastLitLv3: (city, country, cnt) => `👑 已点亮 ${city}！${country} 已达最高璀璨亮度 (Lv.3 · 共 ${cnt} 城)！`,
      confirmDeleteCustom: (name) => `确定要彻底删除自定义城市「${name}」及其照片与记忆吗？`,
      confirmUnlightPreset: (name) => `确定要取消点亮「${name}」并删除该城市的照片与记忆吗？`,
      toastDeletedCustom: (name) => `已彻底删除自定义城市 ${name}`,
      toastUnlitPreset: (name) => `已取消点亮 ${name}`,
      drawerSummary: (c, ct) => `共点亮 ${c} 个国家 · ${ct} 座城市`,
      drawerEmpty1: '还没有点亮任何城市哦',
      drawerEmpty2: '去点击地球上的任意国家，上传第一张旅途照片吧！',
      drawerPhotosSong: (p, s) => `📸 ${p} 张照片 · 🎵 ${s}`,
      toastExporting: '正在打包全部照片、点亮记录与心情配乐…',
      toastExportDone: '✅ 记忆备份包已导出！',
      toastExportFail: (m) => `导出失败：${m}`,
      toastImportDone: '✅ 旅行记忆备份已成功恢复！',
      toastImportFail: (m) => `导入失败：${m}`,
      backupFilePrefix: '星辰旅图备份',
      coordHint: (country, lat, lng) => `${country} · 精准坐标 ${lat}°, ${lng}°`,
    },
    en: {
      pageTitle: 'Starlight Atlas · Travel Globe & Photo Vault',
      appTitle: 'Starlight Atlas · Travel Globe',
      searchPlaceholder: 'Search country to fly (e.g. Japan / France)',
      myFootprints: 'Footprints',
      backup: 'Backup',
      legendTitle: '✨ Country Glow Levels',
      legendLv0: '0 cities · Unexplored',
      legendLv1: '1 city · Faint',
      legendLv2: '2 cities · Bright',
      legendLv3: '3+ cities · Radiant',
      globeGuide: 'Drag to spin · Scroll to zoom · Click any country to light up cities',
      autoSpinOn: '⟳ Auto-Spin',
      autoSpinOff: '⏸ Paused',
      resetView: 'Reset',
      backToGlobe: 'Back to Globe',
      pinModeBtn: 'Pin Custom City',
      pinModeBtnExit: 'Exit Pin Mode',
      pinModeBanner: '📍 <b>Map Pin Mode Active</b>: Click anywhere on the country map below to pin a custom city or destination!',
      exitPinMode: 'Done',
      countryMapHint: 'Click any city beacon to upload photos and choose a mood soundtrack',
      cityListTitle: 'Cities Checklist',
      photoSectionTitle: '📸 Travel Photos',
      photoSectionDesc: 'Upload your favorite shots—compressed and stored privately on your device',
      uploadPhotosBtn: '＋ Upload Photos',
      photoEmptyTitle: 'Click "Upload Photos" or drag & drop images here',
      photoEmptySub: 'Supports JPG / PNG / WebP · Click any photo for fullscreen & caption',
      songSectionTitle: '🎵 Mood Soundtrack',
      songSectionDesc: 'Pick an ambient track with your song title, or upload a local MP3 / M4A file',
      songTabPreset: 'Ambient Tracks',
      songTabUpload: 'Upload Audio',
      songTitleLabel: 'Song Title for This Trip (Optional)',
      songTitlePlaceholder: 'e.g. City of Stars / Yellow / Merry Christmas Mr. Lawrence',
      songArtistLabel: 'Artist / Note (Optional)',
      songArtistPlaceholder: 'e.g. Coldplay / Ryuichi Sakamoto',
      audioUploadEmpty: 'No local audio file selected yet',
      audioUploadLoaded: (name) => `🎵 Loaded: ${name}`,
      audioUploadHint: 'Supports MP3 / M4A / WAV / OGG (≤ 12MB recommended), saved locally',
      previewAudioBtn: '▶ Preview',
      chooseAudioBtn: 'Choose Audio',
      travelDateLabel: '🗓️ Travel Date',
      moodNoteLabel: '✍️ One-Line Mood Note',
      moodNotePlaceholder: 'Capture a favorite scent, sunset, or feeling from this city…',
      cancelBtn: 'Cancel',
      saveLightBtn: '✨ Save & Light Up City',
      unlightPresetBtn: 'Unlight & Delete Memories',
      deleteCustomBtn: 'Delete Custom City & Memories',
      lbCaptionPlaceholder: 'Write a caption for this photo…',
      customCityTitle: '📍 Pin Custom City / Spot',
      customCityLabel: 'City or Destination Name',
      customCityPlaceholder: 'e.g. Kamakura / Cinque Terre / Banff',
      customCityConfirm: 'Add & Light Up',
      drawerTitle: '✨ Global Travel Footprints',
      backupModalTitle: '💾 Backup & Restore Memories',
      backupModalDesc: 'All lit cities, photos, and local audio live privately in your local browser database (offline). Export a .json backup anytime to transfer or safeguard your memories.',
      exportBackupBtn: '⬇ Export Backup (.json)',
      importBackupBtn: '⬆ Import Backup',
      globalStats: (c, ct, p) => `${c} Countries · ${ct} Cities · ${p} Photos Lit`,
      noCountryMatch: 'No matching countries found',
      lvlLabel: ['Unexplored', 'Lv.1 Faint', 'Lv.2 Bright', 'Lv.3 Radiant'],
      lvlShort: ['Unexplored', '1 city · Faint', '2 cities · Bright', '3+ · Radiant'],
      ttUnexplored: 'Click to zoom in and light up your first city →',
      ttProgress: (rem) => `${rem} more ${rem === 1 ? 'city' : 'cities'} to reach max glow · Click →`,
      ttMax: (cnt) => `Max radiant glow reached (${cnt} cities) · Click →`,
      cvHint0: 'Unexplored · Light up 1 city to start glowing',
      cvHint1: 'Faint glow · Light up 2 more cities for max glow',
      cvHint2: 'Bright glow · Just 1 more city for max radiant glow!',
      cvHint3: (cnt) => `Max radiant glow unlocked (${cnt} cities lit)`,
      cvCityCount: (lit, total) => `${lit} lit / ${total} cities`,
      customTag: 'Custom',
      sidebarLitMeta: (photos, song) => `📸 ${photos} ${photos === 1 ? 'photo' : 'photos'}${song ? ` · 🎵 ${song}` : ''}`,
      sidebarUnlitMeta: 'Click to add photos & soundtrack to light up',
      viewArrow: 'View →',
      lightArrow: 'Light →',
      litPillOn: '✨ Lit',
      litPillOff: '○ Unlit',
      photoClickCaption: 'Click for fullscreen / caption',
      photoDeleteTitle: 'Remove photo',
      ambientFallback: 'Ambient Soundtrack',
      localAudioFallback: 'Local Song',
      toastLoadingPhotos: (n) => `Optimizing & loading ${n} photo(s)…`,
      toastPhotoFail: (name) => `Failed to read photo: ${name}`,
      toastNeedCityName: 'Please enter a city or destination name',
      toastAudioTooBig: 'Please choose an audio file under 16MB',
      toastAudioLoaded: (name) => `🎵 Loaded audio: ${name}`,
      toastLitLv1: (city, country) => `✨ Lit up ${city}! ${country} is now Faint (Lv.1) — 2 more cities for max glow`,
      toastLitLv2: (city, country) => `🌟 Lit up ${city}! ${country} upgraded to Bright (Lv.2) — 1 more for max glow!`,
      toastLitLv3: (city, country, cnt) => `👑 Lit up ${city}! ${country} reached Max Radiant Glow (Lv.3 · ${cnt} cities)!`,
      confirmDeleteCustom: (name) => `Permanently delete custom city "${name}" along with its photos and memories?`,
      confirmUnlightPreset: (name) => `Unlight "${name}" and delete its stored photos and memories?`,
      toastDeletedCustom: (name) => `Deleted custom city "${name}"`,
      toastUnlitPreset: (name) => `Unlit "${name}"`,
      drawerSummary: (c, ct) => `${c} Countries · ${ct} Cities Lit`,
      drawerEmpty1: 'No cities lit up yet',
      drawerEmpty2: 'Click any country on the globe to upload your first travel memory!',
      drawerPhotosSong: (p, s) => `📸 ${p} photos · 🎵 ${s}`,
      toastExporting: 'Packaging all photos, cities, and soundtracks…',
      toastExportDone: '✅ Backup file exported!',
      toastExportFail: (m) => `Export failed: ${m}`,
      toastImportDone: '✅ Travel backup restored successfully!',
      toastImportFail: (m) => `Import failed: ${m}`,
      backupFilePrefix: 'starlight-atlas-backup',
      coordHint: (country, lat, lng) => `${country} · Pinned at ${lat}°, ${lng}°`,
    },
  };

  // ---------------------------------------------------------------------------
  // 2. GLOBAL STATE
  // ---------------------------------------------------------------------------
  const store = new window.TravelStore();
  const player = new window.MoodPlayer();

  function loadSavedLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === 'zh' || v === 'en') return v;
    } catch (_) {}
    return 'zh';
  }

  const state = {
    lang: loadSavedLang(),
    view: 'globe', // 'globe' | 'country'
    countries: [],
    countryById: new Map(),
    memories: new Map(),
    customCitiesByCountry: new Map(),

    // Globe state
    rotation: [-105, -24, 0],
    scaleFactor: 1.0,
    autoSpin: true,
    isDragging: false,
    dragStart: null,
    dragMoved: 0,
    velocity: [0, 0],
    hoveredCountry: null,
    flyAnim: null,
    stars: [],

    // Country zoom state
    activeCountry: null,
    countryProjection: null,
    addPinMode: false,
    pendingPinCoord: null,

    // City modal draft state
    editingCity: null,
    draftPhotos: [],
    draftRemovedBlobIds: [],
    draftSongTab: 'preset',
    draftPresetId: window.MOOD_PRESETS[0].id,
    draftUploadAudio: null,
    lightboxIdx: 0,
  };

  function t(key, ...args) {
    const dict = I18N[state.lang] || I18N.zh;
    const val = dict[key];
    return typeof val === 'function' ? val(...args) : val;
  }

  function countryLabel(country) {
    if (!country) return '';
    return state.lang === 'en' ? (country.nameEn || country.nameZh) : country.nameZh;
  }

  function countrySubLabel(country) {
    if (!country) return '';
    return state.lang === 'en' ? country.nameZh : country.nameEn;
  }

  function cityLabel(city) {
    if (!city) return '';
    return state.lang === 'en' ? (city.en || city.name) : city.name;
  }

  function presetLabel(preset) {
    if (!preset) return '';
    return state.lang === 'en' ? (preset.nameEn || preset.name) : preset.name;
  }

  // Brightness tier visual styles (0 = unvisited, 1 = faint, 2 = medium, 3 = max radiant)
  const LEVEL_STYLES = {
    0: {
      globeFill: '#17223a',
      globeStroke: 'rgba(148, 163, 184, 0.26)',
      globeGlow: 0,
      mapFill: '#18243f',
      mapStroke: 'rgba(148, 163, 184, 0.45)',
      badgeCls: 'bg-slate-700/80 text-slate-300',
    },
    1: {
      globeFill: 'rgba(251, 191, 36, 0.30)',
      globeStroke: 'rgba(251, 191, 36, 0.68)',
      globeGlow: 7,
      mapFill: 'rgba(251, 191, 36, 0.19)',
      mapStroke: 'rgba(251, 191, 36, 0.72)',
      badgeCls: 'bg-amber-500/20 text-amber-200 border border-amber-400/40',
    },
    2: {
      globeFill: 'rgba(251, 191, 36, 0.58)',
      globeStroke: 'rgba(252, 211, 77, 0.92)',
      globeGlow: 16,
      mapFill: 'rgba(251, 191, 36, 0.34)',
      mapStroke: 'rgba(252, 211, 77, 0.92)',
      badgeCls: 'bg-amber-400/30 text-amber-100 border border-amber-300/60',
    },
    3: {
      globeFill: 'rgba(253, 224, 71, 0.90)',
      globeStroke: '#fef08a',
      globeGlow: 28,
      mapFill: 'rgba(253, 224, 71, 0.48)',
      mapStroke: '#fef08a',
      badgeCls: 'bg-yellow-300 text-slate-950 font-bold shadow-[0_0_12px_rgba(253,224,71,0.7)]',
    },
  };

  function getBrightnessLevel(cityCount) {
    if (cityCount >= 3) return 3;
    if (cityCount === 2) return 2;
    if (cityCount === 1) return 1;
    return 0;
  }

  function makeCityKey(countryId, cityId) {
    return `${countryId}::${cityId}`;
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  let toastTimer = null;
  function showToast(msg, duration = 3200) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
  }

  // ---------------------------------------------------------------------------
  // 3. LANGUAGE APPLICATION
  // ---------------------------------------------------------------------------
  function applyLanguageUI() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.title = t('pageTitle');

    // Language toggle buttons
    const zhBtn = document.getElementById('lang-btn-zh');
    const enBtn = document.getElementById('lang-btn-en');
    if (zhBtn && enBtn) {
      zhBtn.className =
        state.lang === 'zh'
          ? 'px-2.5 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
          : 'px-2.5 py-1.5 rounded-lg font-medium text-slate-300 hover:text-white transition';
      enBtn.className =
        state.lang === 'en'
          ? 'px-2.5 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
          : 'px-2.5 py-1.5 rounded-lg font-medium text-slate-300 hover:text-white transition';
    }

    // Static i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[state.lang][k] !== undefined) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang][k] !== undefined) el.setAttribute('placeholder', t(k));
    });

    // Pin mode banner HTML
    const pinBannerText = document.getElementById('pin-mode-banner-text');
    if (pinBannerText) pinBannerText.innerHTML = t('pinModeBanner');

    // Dynamic controls
    updateAutoSpinUI();
    updatePinModeUI();
    updateGlobalStats();

    if (state.view === 'country' && state.activeCountry) {
      document.getElementById('cv-title').textContent = countryLabel(state.activeCountry);
      document.getElementById('cv-en').textContent = countrySubLabel(state.activeCountry);
      renderCountryView();
    }

    if (state.editingCity) {
      const country = state.countryById.get(state.editingCity.countryId);
      document.getElementById('cm-city-name').textContent = cityLabel(state.editingCity);
      document.getElementById('cm-country-sub').textContent = country ? countryLabel(country) : '';
      updateCityModalDynamicLabels(state.editingCity);
      renderDraftPhotos();
      renderMoodPresets();
      updateUploadAudioUI();
    }

    if (!document.getElementById('memories-drawer').classList.contains('hidden')) {
      openMemoriesDrawer();
    }
  }

  window.setLanguage = function (lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    state.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyLanguageUI();
  };

  // ---------------------------------------------------------------------------
  // 4. GEO DATA PREPARATION (Merge & Filter Mainland for Crisp Country Zoom)
  // ---------------------------------------------------------------------------
  function degDist(a, b) {
    let dlng = Math.abs(a[0] - b[0]);
    if (dlng > 180) dlng = 360 - dlng;
    const dlat = Math.abs(a[1] - b[1]);
    return Math.hypot(dlng, dlat);
  }

  function buildMainlandFeature(id, feature) {
    const focus = window.MAINLAND_FOCUS[id];
    if (!focus || !feature.geometry || feature.geometry.type !== 'MultiPolygon') {
      return feature;
    }
    const kept = feature.geometry.coordinates.filter((polyCoords) => {
      const polyFeat = { type: 'Feature', geometry: { type: 'Polygon', coordinates: polyCoords } };
      const c = d3.geoCentroid(polyFeat);
      return Number.isFinite(c[0]) && degDist(c, focus.center) <= focus.maxDistDeg;
    });
    if (!kept.length) return feature;
    return {
      type: 'Feature',
      id: feature.id,
      properties: feature.properties,
      geometry: { type: 'MultiPolygon', coordinates: kept },
    };
  }

  function initGeoData() {
    const rawFeatures = topojson.feature(
      window.WORLD_TOPOJSON,
      window.WORLD_TOPOJSON.objects.countries
    ).features;

    const chinaFeat = rawFeatures.find((f) => String(f.id) === '156');
    const twFeat = rawFeatures.find((f) => String(f.id) === '158');
    if (chinaFeat && twFeat && chinaFeat.geometry && twFeat.geometry) {
      const toPolys = (geom) =>
        geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
      chinaFeat.geometry = {
        type: 'MultiPolygon',
        coordinates: [...toPolys(chinaFeat.geometry), ...toPolys(twFeat.geometry)],
      };
    }

    const list = [];
    for (const f of rawFeatures) {
      const rawId = String(f.id || (f.properties && f.properties.name) || '');
      if (rawId === '158') continue;
      const nameEn = (f.properties && f.properties.name) || rawId;
      const nameZh = window.getCountryNameZh(rawId, nameEn);
      const mainlandFeature = buildMainlandFeature(rawId, f);
      const focus = window.MAINLAND_FOCUS[rawId];
      const centroid = focus ? focus.center : d3.geoCentroid(mainlandFeature);
      const entry = {
        id: rawId,
        nameZh,
        nameEn,
        feature: f,
        mainlandFeature,
        center: Number.isFinite(centroid[0]) ? centroid : [0, 0],
      };
      list.push(entry);
      state.countryById.set(rawId, entry);
    }

    list.sort((a, b) => a.nameZh.localeCompare(b.nameZh, 'zh-CN'));
    state.countries = list;
  }

  // ---------------------------------------------------------------------------
  // 5. MEMORY & STATS HELPERS
  // ---------------------------------------------------------------------------
  function getCountryMemories(countryId) {
    const res = [];
    for (const mem of state.memories.values()) {
      if (mem.countryId === countryId && mem.visited) res.push(mem);
    }
    return res;
  }

  function getCountryCities(country) {
    const presets = window.getPresetCities(country.id, country.mainlandFeature, d3);
    const customs = state.customCitiesByCountry.get(country.id) || [];
    return [...presets, ...customs].map((c) => {
      const cityKey = makeCityKey(country.id, c.cityId);
      const mem = state.memories.get(cityKey) || null;
      return {
        ...c,
        countryId: country.id,
        cityKey,
        visited: Boolean(mem && mem.visited),
        memory: mem,
      };
    });
  }

  function updateGlobalStats() {
    const litCountries = new Set();
    let litCities = 0;
    let totalPhotos = 0;
    for (const mem of state.memories.values()) {
      if (mem.visited) {
        litCountries.add(mem.countryId);
        litCities++;
        totalPhotos += (mem.photos || []).length;
      }
    }
    document.getElementById('global-stats').textContent =
      t('globalStats', litCountries.size, litCities, totalPhotos);
  }

  // ---------------------------------------------------------------------------
  // 6. 3D DRAGGABLE EARTH GLOBE (Canvas + d3.geoOrthographic)
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('globe-canvas');
  const ctx = canvas.getContext('2d');
  const globeProjection = d3.geoOrthographic().clipAngle(90).precision(0.4);
  const globePath = d3.geoPath(globeProjection, ctx);
  const graticule = d3.geoGraticule10();
  let canvasW = window.innerWidth;
  let canvasH = window.innerHeight;
  let baseRadius = 260;

  function initStars() {
    state.stars = Array.from({ length: 220 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.35 + 0.35,
      baseAlpha: Math.random() * 0.55 + 0.2,
      speed: Math.random() * 0.002 + 0.0006,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resizeGlobe() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    canvas.style.width = `${canvasW}px`;
    canvas.style.height = `${canvasH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseRadius = Math.min(canvasW, canvasH) * 0.365;
    baseRadius = Math.max(150, Math.min(baseRadius, 360));
  }

  function renderGlobe(now) {
    ctx.clearRect(0, 0, canvasW, canvasH);

    // 1. Twinkling starfield
    for (const s of state.stars) {
      const alpha = s.baseAlpha + Math.sin(now * s.speed + s.phase) * 0.2;
      ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(0.08, alpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * canvasW, s.y * canvasH, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const cx = canvasW / 2;
    const cy = canvasH / 2 + 8;
    const radius = baseRadius * state.scaleFactor;

    globeProjection
      .translate([cx, cy])
      .scale(radius)
      .rotate(state.rotation);

    // 2. Outer atmosphere halo
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.92, cx, cy, radius * 1.24);
    halo.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    halo.addColorStop(0.5, 'rgba(59, 130, 246, 0.08)');
    halo.addColorStop(1, 'rgba(5, 8, 22, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // 3. Ocean sphere
    const oceanGrad = ctx.createRadialGradient(
      cx - radius * 0.32,
      cy - radius * 0.28,
      radius * 0.08,
      cx,
      cy,
      radius
    );
    oceanGrad.addColorStop(0, '#13274d');
    oceanGrad.addColorStop(0.55, '#0b1834');
    oceanGrad.addColorStop(1, '#060c1d');

    ctx.beginPath();
    globePath({ type: 'Sphere' });
    ctx.fillStyle = oceanGrad;
    ctx.fill();

    // 4. Graticule
    ctx.beginPath();
    globePath(graticule);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // 5. Countries (3-tier illumination)
    for (const c of state.countries) {
      const litCount = getCountryMemories(c.id).length;
      const lvl = getBrightnessLevel(litCount);
      const st = LEVEL_STYLES[lvl];
      const isHovered = state.hoveredCountry && state.hoveredCountry.id === c.id;

      ctx.save();
      ctx.beginPath();
      globePath(c.feature);

      if (lvl > 0) {
        ctx.shadowColor = lvl === 3 ? 'rgba(253, 224, 71, 0.75)' : 'rgba(251, 191, 36, 0.45)';
        ctx.shadowBlur = st.globeGlow;
      }

      ctx.fillStyle = isHovered && lvl === 0 ? '#253558' : st.globeFill;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = isHovered ? '#fef08a' : st.globeStroke;
      ctx.lineWidth = isHovered ? 1.55 : lvl >= 2 ? 1.05 : 0.7;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Lit city starlight beacons visible from orbit
    const centerGeo = [-state.rotation[0], -state.rotation[1]];
    const pulse = 0.85 + 0.15 * Math.sin(now * 0.004);

    for (const mem of state.memories.values()) {
      if (!mem.visited || !Number.isFinite(mem.lng) || !Number.isFinite(mem.lat)) continue;
      if (d3.geoDistance([mem.lng, mem.lat], centerGeo) > Math.PI / 2 - 0.03) continue;
      const pt = globeProjection([mem.lng, mem.lat]);
      if (!pt) continue;

      const g = ctx.createRadialGradient(pt[0], pt[1], 0.5, pt[0], pt[1], 8.5 * pulse);
      g.addColorStop(0, 'rgba(255, 251, 210, 1)');
      g.addColorStop(0.35, 'rgba(253, 224, 71, 0.72)');
      g.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 8.5 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 1.85, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Rim highlight
    ctx.beginPath();
    globePath({ type: 'Sphere' });
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  function animateLoop(now) {
    if (state.view === 'globe') {
      if (state.flyAnim) {
        const anim = state.flyAnim;
        const tVal = Math.min(1, (now - anim.start) / anim.duration);
        const ease = 1 - Math.pow(1 - tVal, 3);
        state.rotation[0] = anim.fromRot[0] + anim.dLng * ease;
        state.rotation[1] = anim.fromRot[1] + (anim.toRot[1] - anim.fromRot[1]) * ease;
        state.scaleFactor = anim.fromScale + (anim.toScale - anim.fromScale) * ease;
        if (tVal >= 1) {
          const cb = anim.onDone;
          state.flyAnim = null;
          if (cb) cb();
        }
      } else if (!state.isDragging) {
        if (Math.abs(state.velocity[0]) > 0.01 || Math.abs(state.velocity[1]) > 0.01) {
          state.rotation[0] += state.velocity[0];
          state.rotation[1] = Math.max(-68, Math.min(68, state.rotation[1] + state.velocity[1]));
          state.velocity[0] *= 0.92;
          state.velocity[1] *= 0.92;
        } else if (state.autoSpin && !state.hoveredCountry) {
          state.rotation[0] += 0.11;
        }
      }
      renderGlobe(now);
    }
    requestAnimationFrame(animateLoop);
  }

  function pickCountryAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const cx = canvasW / 2;
    const cy = canvasH / 2 + 8;
    const radius = baseRadius * state.scaleFactor;
    if (Math.hypot(x - cx, y - cy) > radius) return null;

    const coords = globeProjection.invert([x, y]);
    if (!coords || !Number.isFinite(coords[0])) return null;
    for (const c of state.countries) {
      if (d3.geoContains(c.feature, coords)) return c;
    }
    return null;
  }

  function updateGlobeTooltip(country, x, y) {
    const tt = document.getElementById('globe-tooltip');
    if (!country || state.isDragging || state.view !== 'globe') {
      tt.classList.add('hidden');
      return;
    }
    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    const st = LEVEL_STYLES[lvl];

    document.getElementById('tt-name').textContent = countryLabel(country);
    const badge = document.getElementById('tt-badge');
    badge.textContent = I18N[state.lang].lvlShort[lvl];
    badge.className = `text-xs px-2 py-0.5 rounded-full font-semibold ${st.badgeCls}`;
    document.getElementById('tt-sub').textContent =
      litCount === 0
        ? t('ttUnexplored')
        : litCount < 3
        ? t('ttProgress', 3 - litCount)
        : t('ttMax', litCount);

    tt.classList.remove('hidden');
    const pad = 16;
    const tw = tt.offsetWidth || 200;
    const th = tt.offsetHeight || 70;
    const left = x + pad + tw > window.innerWidth ? x - tw - pad : x + pad;
    const top = y + pad + th > window.innerHeight ? y - th - pad : y + pad;
    tt.style.left = `${Math.max(8, left)}px`;
    tt.style.top = `${Math.max(8, top)}px`;
  }

  function bindGlobeEvents() {
    canvas.addEventListener('pointerdown', (e) => {
      if (state.view !== 'globe') return;
      state.flyAnim = null;
      state.isDragging = true;
      state.dragMoved = 0;
      state.velocity = [0, 0];
      state.dragStart = { x: e.clientX, y: e.clientY, rot: [...state.rotation] };
      canvas.setPointerCapture(e.pointerId);
      updateGlobeTooltip(null, 0, 0);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (state.view !== 'globe') return;
      if (state.isDragging && state.dragStart) {
        const dx = e.clientX - state.dragStart.x;
        const dy = e.clientY - state.dragStart.y;
        state.dragMoved = Math.max(state.dragMoved, Math.hypot(dx, dy));
        const sens = 0.28 / Math.sqrt(state.scaleFactor);
        const nextLng = state.dragStart.rot[0] + dx * sens;
        const nextLat = Math.max(-68, Math.min(68, state.dragStart.rot[1] - dy * sens));
        state.velocity = [(nextLng - state.rotation[0]) * 0.65, (nextLat - state.rotation[1]) * 0.65];
        state.rotation[0] = nextLng;
        state.rotation[1] = nextLat;
        return;
      }
      const hit = pickCountryAt(e.clientX, e.clientY);
      state.hoveredCountry = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      updateGlobeTooltip(hit, e.clientX, e.clientY);
    });

    const endDrag = (e) => {
      if (!state.isDragging) return;
      const moved = state.dragMoved;
      state.isDragging = false;
      state.dragStart = null;
      if (moved < 6) {
        const hit = pickCountryAt(e.clientX, e.clientY);
        if (hit) flyToCountry(hit, true);
      }
    };

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', () => {
      if (!state.isDragging) {
        state.hoveredCountry = null;
        updateGlobeTooltip(null, 0, 0);
      }
    });

    canvas.addEventListener(
      'wheel',
      (e) => {
        if (state.view !== 'globe') return;
        e.preventDefault();
        state.flyAnim = null;
        const factor = e.deltaY < 0 ? 1.09 : 0.92;
        state.scaleFactor = Math.max(0.65, Math.min(2.6, state.scaleFactor * factor));
      },
      { passive: false }
    );
  }

  function flyToCountry(country, openAfter = true) {
    state.hoveredCountry = null;
    updateGlobeTooltip(null, 0, 0);

    const targetLng = -country.center[0];
    const targetLat = Math.max(-62, Math.min(62, -country.center[1]));
    let curLng = ((state.rotation[0] % 360) + 540) % 360 - 180;
    let dLng = targetLng - curLng;
    if (dLng > 180) dLng -= 360;
    if (dLng < -180) dLng += 360;

    state.rotation[0] = curLng;
    state.velocity = [0, 0];
    state.flyAnim = {
      start: performance.now(),
      duration: 520,
      fromRot: [curLng, state.rotation[1]],
      toRot: [curLng + dLng, targetLat],
      dLng,
      fromScale: state.scaleFactor,
      toScale: openAfter ? Math.min(2.1, Math.max(state.scaleFactor, 1.48)) : 1.05,
      onDone: openAfter ? () => enterCountryView(country) : null,
    };
  }

  function updateAutoSpinUI() {
    const btn = document.getElementById('btn-autospin');
    if (!btn) return;
    btn.className = state.autoSpin
      ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-400/15 transition'
      : 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 transition';
    btn.textContent = state.autoSpin ? t('autoSpinOn') : t('autoSpinOff');
  }

  window.toggleAutoSpin = function () {
    state.autoSpin = !state.autoSpin;
    updateAutoSpinUI();
  };

  window.zoomGlobe = function (mult) {
    state.flyAnim = null;
    state.scaleFactor = Math.max(0.65, Math.min(2.6, state.scaleFactor * mult));
  };

  window.resetGlobeView = function () {
    state.flyAnim = null;
    state.scaleFactor = 1.0;
    state.rotation = [-105, -24, 0];
    state.velocity = [0, 0];
  };

  // ---------------------------------------------------------------------------
  // 7. COUNTRY SEARCH BAR
  // ---------------------------------------------------------------------------
  function initSearch() {
    const input = document.getElementById('country-search');
    const dd = document.getElementById('search-dropdown');
    const clearBtn = document.getElementById('search-clear');

    const renderMatches = () => {
      const q = input.value.trim().toLowerCase();
      clearBtn.classList.toggle('hidden', !q);
      if (!q) {
        dd.classList.add('hidden');
        return;
      }
      const matches = state.countries
        .filter((c) => c.nameZh.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q))
        .slice(0, 12);

      if (!matches.length) {
        dd.innerHTML = `<div class="px-3.5 py-3 text-xs text-slate-400">${escHtml(t('noCountryMatch'))}</div>`;
      } else {
        dd.innerHTML = matches
          .map((c) => {
            const cnt = getCountryMemories(c.id).length;
            const lvl = getBrightnessLevel(cnt);
            const st = LEVEL_STYLES[lvl];
            return `
              <button data-cid="${escHtml(c.id)}" class="search-item w-full text-left px-3.5 py-2.5 hover:bg-amber-400/15 border-b border-slate-700/40 last:border-b-0 flex items-center justify-between gap-2 transition">
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-slate-100 truncate">${escHtml(countryLabel(c))}</div>
                  <div class="text-xs text-slate-400 truncate">${escHtml(countrySubLabel(c))}</div>
                </div>
                <span class="text-xs px-2 py-0.5 rounded-full shrink-0 ${st.badgeCls}">${escHtml(I18N[state.lang].lvlShort[lvl])}</span>
              </button>`;
          })
          .join('');
      }
      dd.classList.remove('hidden');
    };

    input.addEventListener('input', renderMatches);
    input.addEventListener('focus', renderMatches);

    dd.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-item');
      if (!btn) return;
      const country = state.countryById.get(btn.dataset.cid);
      if (country) {
        input.value = '';
        clearBtn.classList.add('hidden');
        dd.classList.add('hidden');
        flyToCountry(country, true);
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#country-search') && !e.target.closest('#search-dropdown')) {
        dd.classList.add('hidden');
      }
    });
  }

  window.clearSearch = function () {
    document.getElementById('country-search').value = '';
    document.getElementById('search-clear').classList.add('hidden');
    document.getElementById('search-dropdown').classList.add('hidden');
  };

  // ---------------------------------------------------------------------------
  // 8. MAGNIFIED COUNTRY VIEW (SVG MAP + CITY PINS + SIDEBAR)
  // ---------------------------------------------------------------------------
  function enterCountryView(country) {
    state.activeCountry = country;
    state.view = 'country';
    state.addPinMode = false;
    updatePinModeUI();

    document.getElementById('globe-view').classList.add('view-hidden');
    document.getElementById('country-view').classList.remove('country-view-hidden');

    document.getElementById('cv-title').textContent = countryLabel(country);
    document.getElementById('cv-en').textContent = countrySubLabel(country);

    renderCountryView();
  }

  window.exitCountryView = function () {
    if (state.view !== 'country') return;
    const prevCountry = state.activeCountry;
    state.view = 'globe';
    state.addPinMode = false;
    updatePinModeUI();

    document.getElementById('country-view').classList.add('country-view-hidden');
    document.getElementById('globe-view').classList.remove('view-hidden');

    if (prevCountry) {
      const targetLng = -prevCountry.center[0];
      const targetLat = Math.max(-62, Math.min(62, -prevCountry.center[1]));
      state.rotation[0] = targetLng;
      state.rotation[1] = targetLat;
      state.flyAnim = {
        start: performance.now(),
        duration: 460,
        fromRot: [targetLng, targetLat],
        toRot: [targetLng, targetLat],
        dLng: 0,
        fromScale: Math.max(state.scaleFactor, 1.4),
        toScale: 1.0,
        onDone: null,
      };
    }
  };

  function renderCountryHeaderProgress(country) {
    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    const st = LEVEL_STYLES[lvl];

    const orbs = [1, 2, 3]
      .map((step) => {
        const on = litCount >= step;
        return `<span class="inline-block w-2.5 h-2.5 rounded-full transition ${
          on
            ? step === 3
              ? 'bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.95)]'
              : 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]'
            : 'bg-slate-700 border border-slate-600'
        }"></span>`;
      })
      .join('');

    const hintText =
      litCount === 0
        ? t('cvHint0')
        : litCount === 1
        ? t('cvHint1')
        : litCount === 2
        ? t('cvHint2')
        : t('cvHint3', litCount);

    document.getElementById('cv-level-bar').innerHTML = `
      <div class="flex items-center gap-1">${orbs}</div>
      <span class="px-2 py-0.5 rounded-full text-xs ${st.badgeCls}">${escHtml(I18N[state.lang].lvlLabel[lvl])}</span>
      <span class="text-slate-400 hidden md:inline">${escHtml(hintText)}</span>
    `;
  }

  function renderCountryView() {
    const country = state.activeCountry;
    if (!country) return;

    renderCountryHeaderProgress(country);
    const cities = getCountryCities(country);
    renderCountryMapSvg(country, cities);
    renderCountrySidebar(country, cities);
  }

  function renderCountryMapSvg(country, cities) {
    const wrap = document.getElementById('country-map-wrap');
    const svg = document.getElementById('country-svg');
    const w = Math.max(320, wrap.clientWidth);
    const h = Math.max(320, wrap.clientHeight);

    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    const st = LEVEL_STYLES[lvl];

    const focusCenter = country.center;
    const padX = Math.max(44, w * 0.11);
    const padY = Math.max(44, h * 0.12);

    const proj = d3
      .geoAzimuthalEqualArea()
      .rotate([-focusCenter[0], -focusCenter[1]])
      .fitExtent(
        [
          [padX, padY],
          [w - padX, h - padY],
        ],
        country.mainlandFeature
      );

    state.countryProjection = proj;
    const pathGen = d3.geoPath(proj);
    const dPath = pathGen(country.mainlandFeature) || '';

    const cityPinsHtml = cities
      .map((city) => {
        const pt = proj([city.lng, city.lat]);
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return '';
        if (pt[0] < -20 || pt[0] > w + 20 || pt[1] < -20 || pt[1] > h + 20) return '';

        const x = pt[0].toFixed(1);
        const y = pt[1].toFixed(1);
        const photoCount = city.memory ? (city.memory.photos || []).length : 0;
        const hasSong = Boolean(city.memory && city.memory.song);
        const label = cityLabel(city);

        if (city.visited) {
          return `
            <g class="city-pin-group" data-citykey="${escHtml(city.cityKey)}" transform="translate(${x}, ${y})">
              <circle class="city-pulse-ring" r="10" fill="rgba(253, 224, 71, 0.32)" />
              <circle r="11" fill="rgba(251, 191, 36, 0.22)" />
              <circle r="5.8" fill="#fef08a" stroke="#ffffff" stroke-width="1.6" filter="url(#city-glow)" />
              <text class="city-label" x="11" y="4" fill="#fef9c3" font-size="13" font-weight="700"
                paint-order="stroke" stroke="#070d1f" stroke-width="3.5" stroke-linejoin="round">
                ${escHtml(label)}${photoCount > 0 ? ` · 📷${photoCount}` : ''}${hasSong ? ' 🎵' : ''}
              </text>
            </g>`;
        }
        return `
          <g class="city-pin-group" data-citykey="${escHtml(city.cityKey)}" transform="translate(${x}, ${y})">
            <circle r="11" fill="transparent" />
            <circle r="4.5" fill="rgba(148, 163, 184, 0.45)" stroke="rgba(226, 232, 240, 0.85)" stroke-width="1.3" />
            <text class="city-label" x="9" y="4" fill="#cbd5e1" font-size="12.5" font-weight="500"
              paint-order="stroke" stroke="#070d1f" stroke-width="3.2" stroke-linejoin="round">
              ${escHtml(label)}
            </text>
          </g>`;
      })
      .join('');

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `
      <defs>
        <filter id="country-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="${lvl === 3 ? 11 : lvl === 2 ? 7 : lvl === 1 ? 4 : 2}" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="city-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="map-bg-halo" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="${lvl > 0 ? 'rgba(251, 191, 36, 0.12)' : 'rgba(56, 189, 248, 0.08)'}" />
          <stop offset="100%" stop-color="rgba(5, 8, 22, 0)" />
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#map-bg-halo)" />
      <path d="${dPath}"
        fill="${st.mapFill}"
        stroke="${st.mapStroke}"
        stroke-width="${lvl >= 2 ? 2.2 : 1.5}"
        stroke-linejoin="round"
        filter="url(#country-glow)"
      />
      <g id="svg-cities-layer">${cityPinsHtml}</g>
    `;
  }

  function renderCountrySidebar(country, cities) {
    const litCities = cities.filter((c) => c.visited);
    const unlitCities = cities.filter((c) => !c.visited);
    const sorted = [...litCities, ...unlitCities];

    document.getElementById('cv-city-count').textContent =
      t('cvCityCount', litCities.length, cities.length);

    const listEl = document.getElementById('cv-city-list');
    listEl.innerHTML = sorted
      .map((city) => {
        const mem = city.memory;
        const photosCount = mem ? (mem.photos || []).length : 0;
        const songLabel = mem && mem.song ? formatSongLabel(mem.song) : '';
        return `
          <button data-citykey="${escHtml(city.cityKey)}" class="sidebar-city-btn w-full text-left rounded-xl p-3 border transition flex items-center justify-between gap-2.5 ${
            city.visited
              ? 'bg-amber-400/12 border-amber-400/45 hover:bg-amber-400/20'
              : 'bg-slate-900/55 border-slate-700/60 hover:border-amber-400/45 hover:bg-slate-800/70'
          }">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full shrink-0 ${
                  city.visited ? 'bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.9)]' : 'bg-slate-600'
                }"></span>
                <span class="text-sm font-semibold ${city.visited ? 'text-amber-100' : 'text-slate-200'} truncate">${escHtml(cityLabel(city))}</span>
                ${city.isCustom ? `<span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-700/80 text-slate-300 shrink-0">${escHtml(t('customTag'))}</span>` : ''}
              </div>
              <div class="text-xs text-slate-400 mt-1 truncate">
                ${
                  city.visited
                    ? escHtml(t('sidebarLitMeta', photosCount, songLabel))
                    : escHtml(t('sidebarUnlitMeta'))
                }
              </div>
            </div>
            <span class="text-xs ${city.visited ? 'text-amber-300 font-semibold' : 'text-slate-500'} shrink-0">
              ${escHtml(city.visited ? t('viewArrow') : t('lightArrow'))}
            </span>
          </button>`;
      })
      .join('');
  }

  function formatSongLabel(song) {
    if (!song) return '';
    if (song.title) return song.artist ? `${song.title} - ${song.artist}` : song.title;
    if (song.type === 'upload' && song.fileName) return song.fileName.replace(/\.[^.]+$/, '');
    const preset = window.MOOD_PRESETS.find((p) => p.id === song.presetId);
    return preset ? presetLabel(preset) : t('ambientFallback');
  }

  function bindCountryViewEvents() {
    const svg = document.getElementById('country-svg');
    svg.addEventListener('click', (e) => {
      if (!state.activeCountry) return;
      const pin = e.target.closest('.city-pin-group');
      if (pin && !state.addPinMode) {
        openCityModalByKey(pin.dataset.citykey);
        return;
      }
      if (state.addPinMode && state.countryProjection) {
        const rect = svg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const coord = state.countryProjection.invert([x, y]);
        if (coord && Number.isFinite(coord[0]) && Number.isFinite(coord[1])) {
          openCustomCityModal(coord);
        }
      }
    });

    document.getElementById('cv-city-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.sidebar-city-btn');
      if (!btn) return;
      openCityModalByKey(btn.dataset.citykey);
    });
  }

  // Custom City Pin-Drop Mode (exact map coordinates only)
  function updatePinModeUI() {
    const banner = document.getElementById('pin-mode-banner');
    const btn = document.getElementById('btn-pin-mode');
    const label = document.getElementById('btn-pin-mode-label');
    const svg = document.getElementById('country-svg');

    banner.classList.toggle('hidden', !state.addPinMode);
    if (state.addPinMode) {
      btn.className = 'px-3 py-2 rounded-xl border border-amber-400 bg-amber-400/20 text-xs font-bold text-amber-200 transition flex items-center gap-1.5';
      label.textContent = t('pinModeBtnExit');
      svg.style.cursor = 'crosshair';
    } else {
      btn.className = 'px-3 py-2 rounded-xl border border-slate-600/70 bg-slate-800/80 hover:border-amber-400/70 text-xs font-medium text-slate-100 transition flex items-center gap-1.5';
      label.textContent = t('pinModeBtn');
      svg.style.cursor = 'default';
    }
  }

  window.toggleAddCityPinMode = function (force) {
    state.addPinMode = typeof force === 'boolean' ? force : !state.addPinMode;
    updatePinModeUI();
  };

  function openCustomCityModal(coord) {
    state.pendingPinCoord = [Number(coord[0].toFixed(3)), Number(coord[1].toFixed(3))];
    document.getElementById('cc-coord-hint').textContent =
      t('coordHint', countryLabel(state.activeCountry), state.pendingPinCoord[1], state.pendingPinCoord[0]);
    const input = document.getElementById('cc-name-input');
    input.value = '';
    document.getElementById('custom-city-modal').classList.remove('hidden');
    setTimeout(() => input.focus(), 50);
  }

  window.closeCustomCityModal = function () {
    document.getElementById('custom-city-modal').classList.add('hidden');
  };

  window.confirmAddCustomCity = async function () {
    const name = document.getElementById('cc-name-input').value.trim();
    if (!name) {
      showToast(t('toastNeedCityName'));
      return;
    }
    const country = state.activeCountry;
    const cityId = uid('custom');
    const cityKey = makeCityKey(country.id, cityId);
    const cityObj = {
      cityKey,
      countryId: country.id,
      cityId,
      name,
      en: '',
      lng: state.pendingPinCoord[0],
      lat: state.pendingPinCoord[1],
      isCustom: true,
    };

    await store.saveCustomCity(cityObj);
    const arr = state.customCitiesByCountry.get(country.id) || [];
    arr.push(cityObj);
    state.customCitiesByCountry.set(country.id, arr);

    closeCustomCityModal();
    toggleAddCityPinMode(false);
    renderCountryView();
    openCityModalByKey(cityKey);
  };

  // ---------------------------------------------------------------------------
  // 9. CITY TRAVEL MEMORY STUDIO MODAL (PHOTOS + MOOD SONG + JOURNAL)
  // ---------------------------------------------------------------------------
  function updateCityModalDynamicLabels(city) {
    const litPill = document.getElementById('cm-lit-pill');
    if (city.visited) {
      litPill.textContent = t('litPillOn');
      litPill.className = 'text-xs px-2.5 py-0.5 rounded-full font-semibold bg-amber-400/25 text-amber-200 border border-amber-400/50 shrink-0';
    } else {
      litPill.textContent = t('litPillOff');
      litPill.className = 'text-xs px-2.5 py-0.5 rounded-full font-medium bg-slate-800 text-slate-400 border border-slate-700 shrink-0';
    }

    const delBtn = document.getElementById('btn-unlight-city');
    const canDelete = Boolean(city.visited || city.isCustom);
    delBtn.classList.toggle('hidden', !canDelete);
    delBtn.textContent = city.isCustom ? t('deleteCustomBtn') : t('unlightPresetBtn');
  }

  async function openCityModalByKey(cityKey) {
    const [countryId] = cityKey.split('::');
    const country = state.countryById.get(countryId);
    if (!country) return;
    const cities = getCountryCities(country);
    const city = cities.find((c) => c.cityKey === cityKey);
    if (!city) return;

    state.editingCity = city;
    state.draftPhotos = [];
    state.draftRemovedBlobIds = [];
    state.draftUploadAudio = null;

    const mem = city.memory;
    document.getElementById('cm-city-name').textContent = cityLabel(city);
    document.getElementById('cm-country-sub').textContent =
      state.lang === 'zh'
        ? `${country.nameZh}${city.en ? ` · ${city.en}` : ''}`
        : `${country.nameEn}${city.name && city.en ? ` · ${city.name}` : ''}`;

    updateCityModalDynamicLabels(city);

    document.getElementById('cm-date').value = (mem && mem.travelDate) || new Date().toISOString().slice(0, 7);
    document.getElementById('cm-note').value = (mem && mem.moodNote) || '';

    const song = mem && mem.song;
    document.getElementById('cm-song-title').value = (song && song.title) || '';
    document.getElementById('cm-song-artist').value = (song && song.artist) || '';
    state.draftPresetId = (song && song.presetId) || window.MOOD_PRESETS[0].id;
    state.draftSongTab = (song && song.type === 'upload') ? 'upload' : 'preset';

    if (song && song.type === 'upload' && song.audioId) {
      const audioRec = await store.getBlob(song.audioId);
      if (audioRec && audioRec.dataUrl) {
        state.draftUploadAudio = {
          id: song.audioId,
          fileName: song.fileName || t('localAudioFallback'),
          dataUrl: audioRec.dataUrl,
          isNew: false,
        };
      }
    }

    if (mem && mem.photos && mem.photos.length) {
      for (const p of mem.photos) {
        const blobRec = await store.getBlob(p.id);
        if (blobRec) {
          state.draftPhotos.push({
            id: p.id,
            caption: p.caption || '',
            thumbUrl: blobRec.thumbUrl || blobRec.dataUrl,
            dataUrl: blobRec.dataUrl,
            isNew: false,
          });
        }
      }
    }

    renderDraftPhotos();
    renderMoodPresets();
    switchSongTab(state.draftSongTab);
    updateUploadAudioUI();

    document.getElementById('city-modal').classList.remove('hidden');

    if (city.visited && song) {
      playCitySong(country, city, song);
    }
  }

  window.closeCityModal = function () {
    document.getElementById('city-modal').classList.add('hidden');
    state.editingCity = null;
  };

  function renderDraftPhotos() {
    const emptyEl = document.getElementById('cm-photo-empty');
    const gridEl = document.getElementById('cm-photo-grid');
    if (!state.draftPhotos.length) {
      emptyEl.classList.remove('hidden');
      gridEl.classList.add('hidden');
      gridEl.innerHTML = '';
      return;
    }
    emptyEl.classList.add('hidden');
    gridEl.classList.remove('hidden');
    gridEl.innerHTML = state.draftPhotos
      .map(
        (p, idx) => `
        <div class="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-700/70 aspect-[4/3]">
          <img src="${p.thumbUrl}" alt="travel photo" onclick="openLightbox(${idx})" class="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition duration-300" />
          <button onclick="removeDraftPhoto(${idx})" title="${escHtml(t('photoDeleteTitle'))}" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-rose-500 text-white text-xs flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition">✕</button>
          <div onclick="openLightbox(${idx})" class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2.5 py-2 cursor-pointer">
            <div class="text-xs text-slate-100 truncate">${p.caption ? escHtml(p.caption) : escHtml(t('photoClickCaption'))}</div>
          </div>
        </div>`
      )
      .join('');
  }

  window.removeDraftPhoto = function (idx) {
    const removed = state.draftPhotos.splice(idx, 1)[0];
    if (removed && !removed.isNew) {
      state.draftRemovedBlobIds.push(removed.id);
    }
    renderDraftPhotos();
  };

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    showToast(t('toastLoadingPhotos', files.length), 1800);
    for (const file of files) {
      try {
        const { dataUrl, thumbUrl } = await window.compressImage(file);
        state.draftPhotos.push({
          id: uid('photo'),
          caption: '',
          thumbUrl,
          dataUrl,
          isNew: true,
        });
      } catch (err) {
        showToast(t('toastPhotoFail', file.name));
      }
    }
    renderDraftPhotos();
  }

  // Clean mood soundtrack cards — NO prescriptive subtitle line!
  function renderMoodPresets() {
    const container = document.getElementById('song-panel-preset');
    container.innerHTML = window.MOOD_PRESETS.map((p) => {
      const selected = state.draftPresetId === p.id;
      const isPlayingThis =
        player.isPlaying &&
        player.currentTrack &&
        player.currentTrack.type === 'preset' &&
        player.currentTrack.presetId === p.id;
      return `
        <div onclick="selectMoodPreset('${p.id}')" class="cursor-pointer rounded-xl px-3 py-2.5 border transition flex items-center justify-between gap-2.5 ${
          selected
            ? 'bg-amber-400/15 border-amber-400/70 shadow-lg shadow-amber-500/10'
            : 'bg-slate-900/60 border-slate-700/70 hover:border-slate-500'
        }">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0" style="background:${p.color}24;border:1px solid ${p.color}55">${p.emoji}</span>
            <div class="text-sm font-semibold ${selected ? 'text-amber-200' : 'text-slate-100'} truncate">${escHtml(presetLabel(p))}</div>
          </div>
          <button onclick="event.stopPropagation(); previewPreset('${p.id}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 transition ${
            isPlayingThis
              ? 'bg-amber-400 text-slate-950'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600/70'
          }">
            ${isPlayingThis ? '⏸' : '▶'}
          </button>
        </div>`;
    }).join('');
  }

  window.switchSongTab = function (tab) {
    state.draftSongTab = tab;
    const presetBtn = document.getElementById('song-tab-preset');
    const uploadBtn = document.getElementById('song-tab-upload');
    presetBtn.className =
      tab === 'preset'
        ? 'px-3 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg font-medium text-slate-400 hover:text-slate-200 transition';
    uploadBtn.className =
      tab === 'upload'
        ? 'px-3 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg font-medium text-slate-400 hover:text-slate-200 transition';

    document.getElementById('song-panel-preset').classList.toggle('hidden', tab !== 'preset');
    document.getElementById('song-panel-upload').classList.toggle('hidden', tab !== 'upload');
  };

  window.selectMoodPreset = function (presetId) {
    state.draftPresetId = presetId;
    renderMoodPresets();
  };

  window.previewPreset = function (presetId) {
    state.draftPresetId = presetId;
    const isSame =
      player.isPlaying &&
      player.currentTrack &&
      player.currentTrack.type === 'preset' &&
      player.currentTrack.presetId === presetId;
    if (isSame) {
      player.pause();
    } else {
      const preset = window.MOOD_PRESETS.find((p) => p.id === presetId);
      const customTitle = document.getElementById('cm-song-title').value.trim();
      const customArtist = document.getElementById('cm-song-artist').value.trim();
      player.play({
        type: 'preset',
        presetId,
        cityKey: state.editingCity ? state.editingCity.cityKey : '',
        title: customTitle || presetLabel(preset),
        artist: customArtist || t('ambientFallback'),
        cityName: state.editingCity ? cityLabel(state.editingCity) : '',
        emoji: preset.emoji,
      });
    }
    renderMoodPresets();
  };

  function updateUploadAudioUI() {
    const nameEl = document.getElementById('cm-upload-audio-name');
    const previewBtn = document.getElementById('btn-preview-upload-audio');
    if (state.draftUploadAudio) {
      nameEl.textContent = t('audioUploadLoaded', state.draftUploadAudio.fileName);
      previewBtn.classList.remove('hidden');
    } else {
      nameEl.textContent = t('audioUploadEmpty');
      previewBtn.classList.add('hidden');
    }
  }

  window.previewUploadedSong = function () {
    if (!state.draftUploadAudio) return;
    const customTitle = document.getElementById('cm-song-title').value.trim();
    const customArtist = document.getElementById('cm-song-artist').value.trim();
    player.play({
      type: 'upload',
      cityKey: state.editingCity ? state.editingCity.cityKey : '',
      audioBlob: state.draftUploadAudio.dataUrl,
      title: customTitle || state.draftUploadAudio.fileName.replace(/\.[^.]+$/, ''),
      artist: customArtist || t('localAudioFallback'),
      cityName: state.editingCity ? cityLabel(state.editingCity) : '',
      emoji: '💿',
    });
  };

  async function playCitySong(country, city, song) {
    if (!song) return;
    const cLabel = countryLabel(country);
    const ctLabel = cityLabel(city);
    if (song.type === 'upload' && song.audioId) {
      const rec = await store.getBlob(song.audioId);
      if (rec && rec.dataUrl) {
        player.play({
          type: 'upload',
          cityKey: city.cityKey,
          audioBlob: rec.dataUrl,
          title: song.title || (song.fileName || t('localAudioFallback')).replace(/\.[^.]+$/, ''),
          artist: song.artist || `${cLabel} · ${ctLabel}`,
          cityName: ctLabel,
          emoji: '💿',
        });
        return;
      }
    }
    const preset = window.MOOD_PRESETS.find((p) => p.id === song.presetId) || window.MOOD_PRESETS[0];
    player.play({
      type: 'preset',
      presetId: preset.id,
      cityKey: city.cityKey,
      title: song.title || presetLabel(preset),
      artist: song.artist || `${cLabel} · ${ctLabel}`,
      cityName: ctLabel,
      emoji: preset.emoji,
    });
  }

  window.saveCityMemory = async function () {
    const city = state.editingCity;
    if (!city) return;
    const country = state.countryById.get(city.countryId);

    for (const p of state.draftPhotos) {
      if (p.isNew) {
        await store.saveBlob(p.id, { kind: 'photo', dataUrl: p.dataUrl, thumbUrl: p.thumbUrl });
        p.isNew = false;
      }
    }
    for (const oldId of state.draftRemovedBlobIds) {
      await store.deleteBlob(oldId);
    }

    const songTitle = document.getElementById('cm-song-title').value.trim();
    const songArtist = document.getElementById('cm-song-artist').value.trim();
    let songObj;
    if (state.draftSongTab === 'upload' && state.draftUploadAudio) {
      if (state.draftUploadAudio.isNew) {
        await store.saveBlob(state.draftUploadAudio.id, {
          kind: 'audio',
          fileName: state.draftUploadAudio.fileName,
          dataUrl: state.draftUploadAudio.dataUrl,
        });
        state.draftUploadAudio.isNew = false;
      }
      songObj = {
        type: 'upload',
        audioId: state.draftUploadAudio.id,
        fileName: state.draftUploadAudio.fileName,
        title: songTitle,
        artist: songArtist,
      };
    } else {
      songObj = {
        type: 'preset',
        presetId: state.draftPresetId,
        title: songTitle,
        artist: songArtist,
      };
    }

    const memory = {
      cityKey: city.cityKey,
      countryId: city.countryId,
      cityId: city.cityId,
      cityName: city.name,
      cityNameEn: city.en || '',
      lng: city.lng,
      lat: city.lat,
      isCustom: Boolean(city.isCustom),
      visited: true,
      travelDate: document.getElementById('cm-date').value || '',
      moodNote: document.getElementById('cm-note').value.trim(),
      song: songObj,
      photos: state.draftPhotos.map((p) => ({ id: p.id, caption: p.caption || '' })),
      updatedAt: Date.now(),
    };

    await store.saveMemory(memory);
    state.memories.set(city.cityKey, memory);

    closeCityModal();
    updateGlobalStats();
    if (state.view === 'country' && state.activeCountry && state.activeCountry.id === country.id) {
      renderCountryView();
    }

    playCitySong(country, city, songObj);

    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    const ctLabel = cityLabel(city);
    const cLabel = countryLabel(country);
    if (lvl === 1) showToast(t('toastLitLv1', ctLabel, cLabel), 3800);
    else if (lvl === 2) showToast(t('toastLitLv2', ctLabel, cLabel), 3800);
    else showToast(t('toastLitLv3', ctLabel, cLabel, litCount), 4200);
  };

  // BUG FIX: Completely sync removal of custom cities from BOTH map & sidebar & IndexedDB!
  window.unlightCurrentCity = async function () {
    const city = state.editingCity;
    if (!city) return;
    const label = cityLabel(city);
    const confirmMsg = city.isCustom ? t('confirmDeleteCustom', label) : t('confirmUnlightPreset', label);
    if (!window.confirm(confirmMsg)) return;

    // 1. Delete travel memory & media blobs if present
    await store.deleteMemory(city.cityKey);
    state.memories.delete(city.cityKey);

    // 2. If it's a custom user-added city, ALSO delete its pin from customCities store & in-memory map!
    if (city.isCustom) {
      await store.deleteCustomCity(city.cityKey);
      const list = state.customCitiesByCountry.get(city.countryId) || [];
      const nextList = list.filter((c) => c.cityKey !== city.cityKey);
      if (nextList.length) state.customCitiesByCountry.set(city.countryId, nextList);
      else state.customCitiesByCountry.delete(city.countryId);
    }

    // 3. Stop audio if it belongs to the deleted city
    if (player.currentTrack && player.currentTrack.cityKey === city.cityKey) {
      player.stop();
    }

    // 4. Close modal and synchronously refresh all views (map pins, sidebar, header level, stats, globe)
    closeCityModal();
    updateGlobalStats();
    if (state.view === 'country' && state.activeCountry) {
      renderCountryView();
    } else {
      renderGlobe(performance.now());
    }
    if (!document.getElementById('memories-drawer').classList.contains('hidden')) {
      openMemoriesDrawer();
    }

    showToast(city.isCustom ? t('toastDeletedCustom', label) : t('toastUnlitPreset', label));
  };

  // ---------------------------------------------------------------------------
  // 10. FULLSCREEN PHOTO LIGHTBOX
  // ---------------------------------------------------------------------------
  window.openLightbox = function (idx) {
    if (!state.draftPhotos.length) return;
    state.lightboxIdx = Math.max(0, Math.min(idx, state.draftPhotos.length - 1));
    updateLightboxUI();
    document.getElementById('lightbox-modal').classList.remove('hidden');
  };

  function updateLightboxUI() {
    const p = state.draftPhotos[state.lightboxIdx];
    if (!p) return;
    document.getElementById('lb-img').src = p.dataUrl;
    document.getElementById('lb-caption').value = p.caption || '';
    document.getElementById('lb-counter').textContent =
      `${state.lightboxIdx + 1} / ${state.draftPhotos.length}`;
  }

  window.stepLightbox = function (delta) {
    if (!state.draftPhotos.length) return;
    state.lightboxIdx = (state.lightboxIdx + delta + state.draftPhotos.length) % state.draftPhotos.length;
    updateLightboxUI();
  };

  window.closeLightbox = function () {
    document.getElementById('lightbox-modal').classList.add('hidden');
    renderDraftPhotos();
  };

  // ---------------------------------------------------------------------------
  // 11. ALL FOOTPRINTS DRAWER & BACKUP / RESTORE
  // ---------------------------------------------------------------------------
  window.openMemoriesDrawer = function () {
    const allLit = [...state.memories.values()]
      .filter((m) => m.visited)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

    const countriesSet = new Set(allLit.map((m) => m.countryId));
    document.getElementById('drawer-summary').textContent =
      t('drawerSummary', countriesSet.size, allLit.length);

    const listEl = document.getElementById('drawer-list');
    if (!allLit.length) {
      listEl.innerHTML = `
        <div class="py-16 text-center space-y-2 text-xs text-slate-400">
          <div class="text-3xl">🌍</div>
          <div>${escHtml(t('drawerEmpty1'))}</div>
          <div>${escHtml(t('drawerEmpty2'))}</div>
        </div>`;
    } else {
      listEl.innerHTML = allLit
        .map((m) => {
          const c = state.countryById.get(m.countryId);
          const cName = c ? countryLabel(c) : m.countryId;
          const cnt = getCountryMemories(m.countryId).length;
          const lvl = getBrightnessLevel(cnt);
          const st = LEVEL_STYLES[lvl];
          const displayCity = state.lang === 'en' ? (m.cityNameEn || m.cityName) : m.cityName;
          return `
            <button data-cid="${escHtml(m.countryId)}" data-citykey="${escHtml(m.cityKey)}" class="drawer-mem-btn w-full text-left rounded-xl p-3.5 bg-slate-900/70 hover:bg-amber-400/12 border border-slate-700/70 hover:border-amber-400/50 transition space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div class="text-sm font-bold text-amber-100 truncate">${escHtml(displayCity)} <span class="text-xs font-normal text-slate-400">· ${escHtml(cName)}</span></div>
                <span class="text-[11px] px-2 py-0.5 rounded-full shrink-0 ${st.badgeCls}">${escHtml(I18N[state.lang].lvlLabel[lvl])}</span>
              </div>
              ${m.moodNote ? `<div class="text-xs text-slate-300 line-clamp-2">“${escHtml(m.moodNote)}”</div>` : ''}
              <div class="flex items-center justify-between text-xs text-slate-400 pt-0.5">
                <span>${escHtml(t('drawerPhotosSong', (m.photos || []).length, formatSongLabel(m.song)))}</span>
                <span>${escHtml(m.travelDate || '')}</span>
              </div>
            </button>`;
        })
        .join('');
    }

    document.getElementById('memories-drawer').classList.remove('hidden');
  };

  window.closeMemoriesDrawer = function () {
    document.getElementById('memories-drawer').classList.add('hidden');
  };

  window.openBackupModal = function () {
    document.getElementById('backup-modal').classList.remove('hidden');
  };
  window.closeBackupModal = function () {
    document.getElementById('backup-modal').classList.add('hidden');
  };

  window.exportTravelBackup = async function () {
    try {
      showToast(t('toastExporting'), 2400);
      const bundle = await store.exportAll();
      const blob = new Blob([JSON.stringify(bundle)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${t('backupFilePrefix')}_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t('toastExportDone'));
    } catch (err) {
      showToast(t('toastExportFail', err.message));
    }
  };

  // ---------------------------------------------------------------------------
  // 12. FLOATING MINI VINYL PLAYER
  // ---------------------------------------------------------------------------
  function initPlayerUI() {
    player.onChange(({ isPlaying, track }) => {
      const mp = document.getElementById('mini-player');
      if (!track) {
        mp.classList.add('hidden');
        return;
      }
      mp.classList.remove('hidden');
      document.getElementById('mp-title').textContent = track.title || t('ambientFallback');
      document.getElementById('mp-sub').textContent =
        track.cityName ? `${track.cityName} · ${track.artist || ''}` : (track.artist || '');
      document.getElementById('mp-toggle').textContent = isPlaying ? '⏸' : '▶';
      const vinyl = document.getElementById('mp-vinyl');
      vinyl.textContent = track.emoji || '🎵';
      vinyl.classList.toggle('vinyl-paused', !isPlaying);
      if (state.editingCity) renderMoodPresets();
    });
  }

  window.toggleGlobalPlayer = function () { player.toggle(); };
  window.stopGlobalPlayer = function () { player.stop(); };

  // ---------------------------------------------------------------------------
  // 13. EVENT WIRING & BOOTSTRAP
  // ---------------------------------------------------------------------------
  function bindGlobalInputs() {
    document.getElementById('photo-upload-input').addEventListener('change', (e) => {
      handlePhotoFiles(e.target.files);
      e.target.value = '';
    });

    const dz = document.getElementById('photo-dropzone');
    dz.addEventListener('dragover', (e) => {
      e.preventDefault();
      dz.classList.add('border-amber-400');
    });
    dz.addEventListener('dragleave', () => dz.classList.remove('border-amber-400'));
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      dz.classList.remove('border-amber-400');
      handlePhotoFiles(e.dataTransfer.files);
    });

    document.getElementById('audio-upload-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      if (file.size > 16 * 1024 * 1024) {
        showToast(t('toastAudioTooBig'));
        return;
      }
      try {
        const dataUrl = await window.readFileAsDataUrl(file);
        state.draftUploadAudio = {
          id: uid('audio'),
          fileName: file.name,
          dataUrl,
          isNew: true,
        };
        const titleInput = document.getElementById('cm-song-title');
        if (!titleInput.value.trim()) {
          titleInput.value = file.name.replace(/\.[^.]+$/, '');
        }
        updateUploadAudioUI();
        showToast(t('toastAudioLoaded', file.name));
      } catch (err) {
        showToast(err.message);
      }
    });

    document.getElementById('lb-caption').addEventListener('input', (e) => {
      const p = state.draftPhotos[state.lightboxIdx];
      if (p) p.caption = e.target.value;
    });

    document.getElementById('drawer-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.drawer-mem-btn');
      if (!btn) return;
      const country = state.countryById.get(btn.dataset.cid);
      const cityKey = btn.dataset.citykey;
      closeMemoriesDrawer();
      if (country) {
        enterCountryView(country);
        setTimeout(() => openCityModalByKey(cityKey), 120);
      }
    });

    document.getElementById('backup-import-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const bundle = JSON.parse(text);
        await store.importAll(bundle);
        await reloadStoreCache();
        closeBackupModal();
        showToast(t('toastImportDone'));
      } catch (err) {
        showToast(t('toastImportFail', err.message));
      }
    });

    document.getElementById('cc-name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmAddCustomCity();
    });

    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('lightbox-modal').classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (e.key === 'Escape') {
        if (!document.getElementById('custom-city-modal').classList.contains('hidden')) {
          closeCustomCityModal();
        } else if (!document.getElementById('city-modal').classList.contains('hidden')) {
          closeCityModal();
        } else if (!document.getElementById('memories-drawer').classList.contains('hidden')) {
          closeMemoriesDrawer();
        } else if (!document.getElementById('backup-modal').classList.contains('hidden')) {
          closeBackupModal();
        } else if (state.view === 'country') {
          exitCountryView();
        }
      }
    });

    window.addEventListener('resize', () => {
      resizeGlobe();
      if (state.view === 'country' && state.activeCountry) {
        renderCountryView();
      }
    });
  }

  async function reloadStoreCache() {
    state.memories.clear();
    state.customCitiesByCountry.clear();

    const allMems = await store.getAllMemories();
    for (const m of allMems) state.memories.set(m.cityKey, m);

    const allCustom = await store.getAllCustomCities();
    for (const c of allCustom) {
      const arr = state.customCitiesByCountry.get(c.countryId) || [];
      arr.push(c);
      state.customCitiesByCountry.set(c.countryId, arr);
    }

    updateGlobalStats();
    if (state.view === 'country' && state.activeCountry) {
      renderCountryView();
    }
  }

  async function bootstrap() {
    initGeoData();
    initStars();
    resizeGlobe();
    await store.init();
    await reloadStoreCache();

    bindGlobeEvents();
    bindCountryViewEvents();
    bindGlobalInputs();
    initSearch();
    initPlayerUI();
    applyLanguageUI();

    requestAnimationFrame(animateLoop);
  }

  bootstrap();
})();
