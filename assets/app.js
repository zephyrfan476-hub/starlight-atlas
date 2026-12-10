// =============================================================================
// Starlight Atlas 2.0 — Cinematic Cosmic 3D Travel Globe & Flex Share Studio
// =============================================================================
(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. I18N DICTIONARY (中文 / English)
  // ---------------------------------------------------------------------------
  const LANG_KEY = 'starlight_atlas_lang_v1';
  const PROFILE_KEY = 'starlight_atlas_profile_v1';

  const I18N = {
    zh: {
      pageTitle: '星辰旅图 · 3D 星空旅行点亮地球',
      appTitle: '星辰旅图',
      searchPlaceholder: '搜索国家飞往打卡（如 日本 / 法国）',
      smartGpsBtn: '选照点亮',
      shareStudioBtn: '炫耀工坊',
      travelMovieBtn: '旅行电影',
      fateGlobeBtn: '下一站',
      myFootprints: '足迹',
      backup: '备份',
      demoInviteText: '先体验 3 档点亮与炫耀大片？',
      demoLoadBtn: '✨ 载入示范',
      demoLoadShort: '✨ 载入 7 城示范旅程',
      demoClearShort: '🧹 仅清除示范数据',
      exitZenBtn: '退出净屏截屏',
      fateCardEyebrow: '🎲 命运地球仪 · 你的下一站',
      fateAgainBtn: '🎲 再抽一次',
      fateEnterBtn: '✈️ 飞进去看看',
      mLv0: '未点亮',
      mLv1: '1城微亮',
      mLv2: '2城较亮',
      mLv3: '3城+最高亮',
      dockPhoto: '选照点亮',
      dockShare: '炫耀工坊',
      dockFilm: '旅行电影',
      dockFate: '下一站',
      dockMore: '更多',
      mToggleArcs: '3D 飞行航线',
      mToggleSolar: '实时昼夜光影',
      mToggleSpin: '地球自动自转',
      mToggleZen: '净屏截屏模式',
      mFootprints: '查看我的全球旅行足迹',
      mBackupDemo: '备份记忆 / 示范旅程管理',
      mIosInstall: '添加到 iPhone 桌面（变身原生 App）',
      gpsModalTitle: '📸 照片拍摄位置智能识别',
      gpsConfirmBtn: '一键全部点亮到地球',
      iosGuideTitle: '安装「星辰旅图」到 iPhone 桌面',
      iosGuideSub: '全屏无地址栏 · 永久不过期 · 飞行模式离线可用',
      iosStep1: '在 iPhone Safari 浏览器打开本页面，点击屏幕底部中间的 分享按钮 ⎙',
      iosStep2: '向上滑动菜单，点击「添加到主屏幕」，再点右上角「添加」即可！',
      gotItBtn: '知道了',
      smartSharePosterBtn: '一键分享 / 存相册',
      shareReadyVideoBtn: '视频已就绪！点此存进相册 / 分享给好友',
      longPressTip: '👇 长按下方高清海报即可「存储到照片」',
      closeBtn: '关闭',
      gpsParsingToast: (n) => `正在读取 ${n} 张照片的 GPS 经纬度与拍摄时间…`,
      gpsFoundSub: (ok, total) => `已自动识别 ${ok} / ${total} 张照片的拍摄地点（可微调城市名后一键点亮）`,
      gpsNoExifTag: '未含 GPS 位置（可手动选择国家）',
      gpsMatchedTag: (c) => `精准匹配：${c}`,
      gpsNewPinTag: '将精准新建此坐标打卡点',
      gpsLitSuccess: (n) => `✨ 太爽了！已通过照片 GPS 自动点亮 ${n} 座城市！`,
      gpsNeedOne: '请至少保留 1 张已选择国家的照片哦',
      onLabel: '开',
      offLabel: '关',
      legendTitle: '✨ 国家点亮亮度等级',
      legendLv0: '0 城 · 未探索',
      legendLv1: '1 城 · 微亮',
      legendLv2: '2 城 · 较亮',
      legendLv3: '3 城+ · 最高亮',
      globeGuide: '拖动旋转地球 · 滚轮缩放 · 点击任意国家放大点亮城市',
      arcsOn: '✈️ 航线',
      arcsOff: '✈️ 隐航线',
      solarOn: '☀️ 昼夜',
      solarOff: '🌌 永夜',
      zenBtn: '🎭 净屏',
      autoSpinOn: '⟳ 自转',
      autoSpinOff: '⏸ 停转',
      resetView: '重置',
      exportVideoShort: '导出炫耀短视频',
      exitCinemaBtn: '退出放映',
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
      cityBoardingBtn: '生成本城登机牌',
      unlightPresetBtn: '取消点亮并删除回忆',
      deleteCustomBtn: '删除此自定义城市及回忆',
      shareStudioTitle: '✨ 炫耀工坊 · 一键生成朋友圈/小红书大片',
      shareStudioSub: '3 款 1080×1440 高清海报模板 + 9:16 含配乐环游短视频，一键复制直发微信',
      chooseTemplateLabel: '1. 选择炫耀海报风格',
      tplOrbitName: '全球战绩大片',
      tplBoardingName: '城市登机牌',
      tplPolaroidName: '星光拍立得墙',
      selectCityBoarding: '选择要制作登机牌的城市',
      travelerNameLabel: '你的旅行家昵称',
      travelerNamePh: '例如：星际旅人',
      signatureLabel: '海报个性签名金句',
      signaturePh: '例如：把世界走成自己的一首诗',
      exportActionsLabel: '2. 一键导出发朋友圈 / 小红书',
      copyPosterBtn: '复制海报（直接粘微信）',
      downloadPosterBtn: '保存高清 PNG 海报',
      videoCardTitle: '🎥 9:16 电影级环游地球炫耀短视频',
      videoCardSub: '自动串联你走过的所有城市，画出 3D 发光航线 + 浮现照片 + 混录你的心情配乐',
      videoRecordingLabel: '正在渲染 9:16 高清大片（请勿切换标签页）…',
      recordVideoBtn: '一键录制并下载 9:16 炫耀短视频',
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
      globalStats: (c, ct, km, loops) =>
        km > 0
          ? `已点亮 ${c} 国 · ${ct} 城 · ${km.toLocaleString()} km (≈${loops.toFixed(2)}圈)`
          : `已点亮 ${c} 国 · ${ct} 城 · 0 km`,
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
      drawerSummary: (c, ct, km) => `共点亮 ${c} 国 · ${ct} 城 · 累计跨越 ${km.toLocaleString()} km`,
      drawerEmpty1: '还没有点亮任何城市哦',
      drawerEmpty2: '点击地球上的任意国家，或载入示范旅程立刻体验炫耀大片！',
      drawerPhotosSong: (p, s) => `📸 ${p} 张照片 · 🎵 ${s}`,
      toastExporting: '正在打包全部照片、点亮记录与心情配乐…',
      toastExportDone: '✅ 记忆备份包已导出！',
      toastExportFail: (m) => `导出失败：${m}`,
      toastImportDone: '✅ 旅行记忆备份已成功恢复！',
      toastImportFail: (m) => `导入失败：${m}`,
      backupFilePrefix: '星辰旅图备份',
      coordHint: (country, lat, lng) => `${country} · 精准坐标 ${lat}°, ${lng}°`,
      toastCopiedPoster: '✅ 高清海报已复制到剪贴板！直接去微信/小红书粘贴发送吧',
      toastCopyFallback: '浏览器限制自动复制，已为你直接下载高清 PNG 海报！',
      toastPosterSaved: '✅ 1080×1440 高清海报已保存！',
      toastNeedCityMovie: '请先点亮至少 1 座城市（或点底部「载入示范旅程」立刻体验大片）！',
      toastVideoDone: '🎬 9:16 炫耀短视频已导出！直接发朋友圈/小红书/视频号吧',
      toastDemoLoaded: '✨ 已载入 7 城跨洲示范旅程！快去试试「炫耀工坊」和「旅行电影」吧',
      toastDemoCleared: '🧹 已清空全部示范旅程数据，你的真实旅行记录完好保留',
      toastAllExplored: '👑 太强了！地球上所有国家都被你点亮啦！',
      zenEnteredToast: '🎭 已进入净屏模式，方便截图录屏（按 Esc 退出）',
    },
    en: {
      pageTitle: 'Starlight Atlas · 3D Cosmic Travel Globe',
      appTitle: 'Starlight Atlas',
      searchPlaceholder: 'Search country to fly (e.g. Japan / France)',
      smartGpsBtn: 'GPS Auto-Light',
      shareStudioBtn: 'Share Studio',
      travelMovieBtn: 'Travel Film',
      fateGlobeBtn: 'Fate Spin',
      myFootprints: 'Footprints',
      backup: 'Backup',
      demoInviteText: 'Preview 3-tier glow & Share Studio?',
      demoLoadBtn: '✨ Load Demo',
      demoLoadShort: '✨ Load 7-City Demo Trip',
      demoClearShort: '🧹 Clear Demo Data Only',
      exitZenBtn: 'Exit Clean Mode',
      fateCardEyebrow: '🎲 Fate Globe · Your Next Destination',
      fateAgainBtn: '🎲 Spin Again',
      fateEnterBtn: '✈️ Explore Now',
      mLv0: 'Unlit',
      mLv1: '1·Faint',
      mLv2: '2·Bright',
      mLv3: '3+·Max',
      dockPhoto: 'GPS Photo',
      dockShare: 'Share',
      dockFilm: 'Film',
      dockFate: 'Fate',
      dockMore: 'More',
      mToggleArcs: '3D Flight Arcs',
      mToggleSolar: 'Day/Night Shading',
      mToggleSpin: 'Auto-Spin Globe',
      mToggleZen: 'Clean Screenshot Mode',
      mFootprints: 'View Global Footprints',
      mBackupDemo: 'Backup & Demo Journey',
      mIosInstall: 'Add to iPhone Home Screen',
      gpsModalTitle: '📸 Smart Photo GPS Detection',
      gpsConfirmBtn: 'Light Up All on Globe',
      iosGuideTitle: 'Install Starlight Atlas on iPhone',
      iosGuideSub: 'Fullscreen · Never Expires · Offline Ready',
      iosStep1: 'Open this page in iPhone Safari and tap the Share icon ⎙ at the bottom.',
      iosStep2: 'Scroll down, tap "Add to Home Screen", then tap "Add" in the top-right!',
      gotItBtn: 'Got it',
      smartSharePosterBtn: 'Share / Save to Photos',
      shareReadyVideoBtn: 'Video Ready! Tap to Save / Share',
      longPressTip: '👇 Long-press the HD poster below to Save to Photos',
      closeBtn: 'Close',
      gpsParsingToast: (n) => `Reading GPS & capture date from ${n} photo(s)…`,
      gpsFoundSub: (ok, total) => `Detected GPS for ${ok} / ${total} photo(s) — review city names & light up!`,
      gpsNoExifTag: 'No GPS in photo (choose country below)',
      gpsMatchedTag: (c) => `Matched: ${c}`,
      gpsNewPinTag: 'Will pin exact GPS coordinates',
      gpsLitSuccess: (n) => `✨ Awesome! Lit up ${n} destination(s) straight from photo GPS!`,
      gpsNeedOne: 'Please assign a country to at least 1 photo',
      onLabel: 'ON',
      offLabel: 'OFF',
      legendTitle: '✨ Country Glow Levels',
      legendLv0: '0 cities · Unexplored',
      legendLv1: '1 city · Faint',
      legendLv2: '2 cities · Bright',
      legendLv3: '3+ cities · Radiant',
      globeGuide: 'Drag to spin · Scroll to zoom · Click any country to light up cities',
      arcsOn: '✈️ Arcs',
      arcsOff: '✈️ No Arcs',
      solarOn: '☀️ Day/Night',
      solarOff: '🌌 Night',
      zenBtn: '🎭 Clean',
      autoSpinOn: '⟳ Spin',
      autoSpinOff: '⏸ Static',
      resetView: 'Reset',
      exportVideoShort: 'Export 9:16 Video',
      exitCinemaBtn: 'Exit Cinema',
      backToGlobe: 'Back to Globe',
      pinModeBtn: 'Pin Custom City',
      pinModeBtnExit: 'Exit Pin Mode',
      pinModeBanner: '📍 <b>Map Pin Mode Active</b>: Click anywhere on the country map below to pin a custom city or spot!',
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
      songTitlePlaceholder: 'e.g. City of Stars / Yellow',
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
      cityBoardingBtn: 'City Boarding Pass',
      unlightPresetBtn: 'Unlight & Delete Memories',
      deleteCustomBtn: 'Delete Custom City & Memories',
      shareStudioTitle: '✨ Share Studio · Social Posters & 9:16 Film',
      shareStudioSub: '3 HD 1080×1440 poster templates + 9:16 travel film with baked-in soundtrack',
      chooseTemplateLabel: '1. Choose Editorial Poster Style',
      tplOrbitName: 'Global Orbit Card',
      tplBoardingName: 'City Boarding Pass',
      tplPolaroidName: 'Polaroid Collage',
      selectCityBoarding: 'Choose City for Boarding Pass',
      travelerNameLabel: 'Traveler Name',
      travelerNamePh: 'e.g. Starlight Traveler',
      signatureLabel: 'Custom Signature Quote',
      signaturePh: 'e.g. Collecting starlight across every latitude.',
      exportActionsLabel: '2. One-Click Share & Export',
      copyPosterBtn: 'Copy Image to Clipboard',
      downloadPosterBtn: 'Download HD PNG Poster',
      videoCardTitle: '🎥 9:16 Cinematic 3D Travel Film',
      videoCardSub: 'Flies city-to-city with glowing 3D arcs, Polaroids & your soundtrack',
      videoRecordingLabel: 'Rendering 9:16 HD film (keep tab open)…',
      recordVideoBtn: 'Record & Download 9:16 Video',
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
      globalStats: (c, ct, km, loops) =>
        km > 0
          ? `${c} Countries · ${ct} Cities · ${km.toLocaleString()} km (${loops.toFixed(2)}× Earth)`
          : `${c} Countries · ${ct} Cities · 0 km`,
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
      drawerSummary: (c, ct, km) => `${c} Countries · ${ct} Cities · ${km.toLocaleString()} km`,
      drawerEmpty1: 'No cities lit up yet',
      drawerEmpty2: 'Click any country on the globe or load the demo trip to preview Share Studio!',
      drawerPhotosSong: (p, s) => `📸 ${p} photos · 🎵 ${s}`,
      toastExporting: 'Packaging all photos, cities, and soundtracks…',
      toastExportDone: '✅ Backup file exported!',
      toastExportFail: (m) => `Export failed: ${m}`,
      toastImportDone: '✅ Travel backup restored successfully!',
      toastImportFail: (m) => `Import failed: ${m}`,
      backupFilePrefix: 'starlight-atlas-backup',
      coordHint: (country, lat, lng) => `${country} · Pinned at ${lat}°, ${lng}°`,
      toastCopiedPoster: '✅ HD poster copied! Paste directly into WeChat / socials!',
      toastCopyFallback: 'Clipboard blocked; downloaded HD PNG poster directly!',
      toastPosterSaved: '✅ 1080×1440 HD poster downloaded!',
      toastNeedCityMovie: 'Light up at least 1 city first (or click "Load Demo Trip" to preview)!',
      toastVideoDone: '🎬 9:16 travel film exported! Ready to share!',
      toastDemoLoaded: '✨ Loaded 7-city demo journey! Try Share Studio & Travel Film now!',
      toastDemoCleared: '🧹 Demo journey cleared — your real memories are untouched!',
      toastAllExplored: '👑 Incredible! You have illuminated every country on Earth!',
      zenEnteredToast: '🎭 Clean screenshot mode enabled (press Esc to exit)',
    },
  };

  // ---------------------------------------------------------------------------
  // 2. GLOBAL STATE
  // ---------------------------------------------------------------------------
  const store = new window.TravelStore();
  const player = new window.MoodPlayer();

  function loadSavedLang() {
    try { const v = localStorage.getItem(LANG_KEY); if (v === 'zh' || v === 'en') return v; } catch (_) {}
    return 'zh';
  }
  function loadProfile() {
    try { const raw = localStorage.getItem(PROFILE_KEY); if (raw) return JSON.parse(raw); } catch (_) {}
    return { name: '', signature: '' };
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (_) {}
  }

  const savedProfile = loadProfile();

  const state = {
    lang: loadSavedLang(),
    view: 'globe',
    countries: [],
    countryById: new Map(),
    memories: new Map(),
    customCitiesByCountry: new Map(),
    coverThumbCache: new Map(), // cityKey -> thumbUrl (for instant Hover Polaroids & Share Studio!)
    stats: null,

    // Globe visual state
    rotation: [-105, -24, 0],
    scaleFactor: 1.0,
    autoSpin: true,
    showFlightArcs: true,
    solarMode: true,
    zenMode: false,
    isDragging: false,
    dragStart: null,
    dragMoved: 0,
    velocity: [0, 0],
    hoveredCountry: null,
    flyAnim: null,
    stars: [],
    meteors: [],

    // Stardust particle burst FX
    particles: [],

    // Live Cinema Cruise state
    cinemaActive: false,
    cinemaStops: [],
    cinemaIdx: 0,
    cinemaTimer: null,

    // Fate Globe state
    fateCountry: null,

    // Share Studio state
    shareTemplate: 'orbit', // 'orbit' | 'boarding' | 'polaroid'
    shareCityKey: null,
    travelerName: savedProfile.name || '',
    signature: savedProfile.signature || '',
    isRecordingVideo: false,
    lastRecordedVideo: null, // { blob, fileName }

    // Smart GPS Batch Import draft
    gpsDraftItems: [],

    // Multi-touch pinch state
    activePointers: new Map(),
    pinchStartDist: 0,
    pinchStartScale: 1,
    wasPinching: false,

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

  function countryLabel(c) { return !c ? '' : (state.lang === 'en' ? (c.nameEn || c.nameZh) : c.nameZh); }
  function countrySubLabel(c) { return !c ? '' : (state.lang === 'en' ? c.nameZh : c.nameEn); }
  function cityLabel(c) { return !c ? '' : (state.lang === 'en' ? (c.en || c.cityNameEn || c.name || c.cityName) : (c.name || c.cityName)); }
  function presetLabel(p) { return !p ? '' : (state.lang === 'en' ? (p.nameEn || p.name) : p.name); }

  const LEVEL_STYLES = {
    0: {
      globeFill: '#17223a',
      globeStroke: 'rgba(148, 163, 184, 0.25)',
      globeGlow: 0,
      mapFill: '#18243f',
      mapStroke: 'rgba(148, 163, 184, 0.45)',
      badgeCls: 'bg-slate-700/80 text-slate-300',
    },
    1: {
      globeFill: 'rgba(251, 191, 36, 0.30)',
      globeStroke: 'rgba(251, 191, 36, 0.70)',
      globeGlow: 8,
      mapFill: 'rgba(251, 191, 36, 0.19)',
      mapStroke: 'rgba(251, 191, 36, 0.72)',
      badgeCls: 'bg-amber-500/20 text-amber-200 border border-amber-400/40',
    },
    2: {
      globeFill: 'rgba(251, 191, 36, 0.58)',
      globeStroke: 'rgba(252, 211, 77, 0.94)',
      globeGlow: 17,
      mapFill: 'rgba(251, 191, 36, 0.34)',
      mapStroke: 'rgba(252, 211, 77, 0.92)',
      badgeCls: 'bg-amber-400/30 text-amber-100 border border-amber-300/60',
    },
    3: {
      globeFill: 'rgba(253, 224, 71, 0.92)',
      globeStroke: '#fef08a',
      globeGlow: 30,
      mapFill: 'rgba(253, 224, 71, 0.48)',
      mapStroke: '#fef08a',
      badgeCls: 'bg-yellow-300 text-slate-950 font-bold shadow-[0_0_12px_rgba(253,224,71,0.75)]',
    },
  };

  function getBrightnessLevel(cnt) { return cnt >= 3 ? 3 : cnt === 2 ? 2 : cnt === 1 ? 1 : 0; }
  function makeCityKey(cid, cityId) { return `${cid}::${cityId}`; }
  function escHtml(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function uid(prefix) { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`; }

  let toastTimer = null;
  function showToast(msg, duration = 3200) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), duration);
  }

  // ---------------------------------------------------------------------------
  // 3. STARDUST CELEBRATION PARTICLE FX
  // ---------------------------------------------------------------------------
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxW = window.innerWidth, fxH = window.innerHeight;

  function resizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxW = window.innerWidth; fxH = window.innerHeight;
    fxCanvas.width = Math.round(fxW * dpr);
    fxCanvas.height = Math.round(fxH * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnStardustBurst(x = fxW / 2, y = fxH / 2, big = false) {
    const count = big ? 75 : 42;
    const colors = ['#fef08a', '#fbbf24', '#38bdf8', '#ffffff', '#f472b6'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const spd = (big ? 2.6 : 1.8) + Math.random() * (big ? 6.5 : 4.2);
      state.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        r: 1.8 + Math.random() * 2.8,
        life: 1,
        decay: 0.013 + Math.random() * 0.014,
        color: colors[i % colors.length],
      });
    }
  }

  function renderFxParticles() {
    if (!state.particles.length) {
      fxCtx.clearRect(0, 0, fxW, fxH);
      return;
    }
    fxCtx.clearRect(0, 0, fxW, fxH);
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy = p.vy * 0.97 + 0.05;
      p.life -= p.decay;
      if (p.life <= 0) { state.particles.splice(i, 1); continue; }
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.shadowColor = p.color;
      fxCtx.shadowBlur = 10;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }
  }

  // ---------------------------------------------------------------------------
  // 4. LANGUAGE APPLICATION
  // ---------------------------------------------------------------------------
  function applyLanguageUI() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.title = t('pageTitle');

    const zhBtn = document.getElementById('lang-btn-zh');
    const enBtn = document.getElementById('lang-btn-en');
    if (zhBtn && enBtn) {
      zhBtn.className = state.lang === 'zh'
        ? 'px-2 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
        : 'px-2 py-1.5 rounded-lg font-medium text-slate-300 hover:text-white transition';
      enBtn.className = state.lang === 'en'
        ? 'px-2 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
        : 'px-2 py-1.5 rounded-lg font-medium text-slate-300 hover:text-white transition';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[state.lang][k] !== undefined) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang][k] !== undefined) el.setAttribute('placeholder', t(k));
    });

    const pinBannerText = document.getElementById('pin-mode-banner-text');
    if (pinBannerText) pinBannerText.innerHTML = t('pinModeBanner');

    updateControlButtonsUI();
    updatePinModeUI();
    refreshTravelStats();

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
    if (!document.getElementById('share-modal').classList.contains('hidden')) {
      refreshSharePoster();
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
  // 5. GEO DATA PREPARATION
  // ---------------------------------------------------------------------------
  function degDist(a, b) {
    let dlng = Math.abs(a[0] - b[0]);
    if (dlng > 180) dlng = 360 - dlng;
    return Math.hypot(dlng, Math.abs(a[1] - b[1]));
  }

  function buildMainlandFeature(id, feature) {
    const focus = window.MAINLAND_FOCUS[id];
    if (!focus || !feature.geometry || feature.geometry.type !== 'MultiPolygon') return feature;
    const kept = feature.geometry.coordinates.filter((polyCoords) => {
      const c = d3.geoCentroid({ type: 'Feature', geometry: { type: 'Polygon', coordinates: polyCoords } });
      return Number.isFinite(c[0]) && degDist(c, focus.center) <= focus.maxDistDeg;
    });
    return kept.length
      ? { type: 'Feature', id: feature.id, properties: feature.properties, geometry: { type: 'MultiPolygon', coordinates: kept } }
      : feature;
  }

  function initGeoData() {
    const rawFeatures = topojson.feature(window.WORLD_TOPOJSON, window.WORLD_TOPOJSON.objects.countries).features;
    const chinaFeat = rawFeatures.find((f) => String(f.id) === '156');
    const twFeat = rawFeatures.find((f) => String(f.id) === '158');
    if (chinaFeat && twFeat && chinaFeat.geometry && twFeat.geometry) {
      const toPolys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
      chinaFeat.geometry = { type: 'MultiPolygon', coordinates: [...toPolys(chinaFeat.geometry), ...toPolys(twFeat.geometry)] };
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
        id: rawId, nameZh, nameEn, feature: f, mainlandFeature,
        center: Number.isFinite(centroid[0]) ? centroid : [0, 0],
      };
      list.push(entry);
      state.countryById.set(rawId, entry);
    }
    list.sort((a, b) => a.nameZh.localeCompare(b.nameZh, 'zh-CN'));
    state.countries = list;
  }

  // ---------------------------------------------------------------------------
  // 6. MEMORY, THUMBNAIL CACHE & STATS HELPERS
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
      return { ...c, countryId: country.id, cityKey, visited: Boolean(mem && mem.visited), memory: mem };
    });
  }

  function refreshTravelStats() {
    state.stats = window.computeTravelStats([...state.memories.values()], state.countryById, d3, state.lang);
    const s = state.stats;
    document.getElementById('global-stats').textContent =
      t('globalStats', s.litCountriesCount, s.litCitiesCount, s.totalKm, s.earthLoops);
    document.getElementById('rank-pill').textContent = `${s.rank.icon} ${s.rank.title}`;
    document.getElementById('demo-invite-pill').classList.toggle('hidden', s.litCitiesCount > 0);
  }

  async function hydrateCoverThumbs() {
    state.coverThumbCache.clear();
    for (const mem of state.memories.values()) {
      if (mem.visited && mem.photos && mem.photos.length) {
        const rec = await store.getBlob(mem.photos[0].id);
        if (rec) state.coverThumbCache.set(mem.cityKey, rec.thumbUrl || rec.dataUrl);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 7. CINEMATIC 3D EARTH GLOBE (Parallax Stars, Meteors, Solar, 3D Flight Arcs)
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('globe-canvas');
  const ctx = canvas.getContext('2d');
  const globeProjection = d3.geoOrthographic().clipAngle(90).precision(0.4);
  const globePath = d3.geoPath(globeProjection, ctx);
  const graticule = d3.geoGraticule10();
  let canvasW = window.innerWidth, canvasH = window.innerHeight, baseRadius = 260;

  function initStars() {
    state.stars = Array.from({ length: 280 }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.35 + Math.random() * 0.9,
      r: Math.random() * 1.45 + 0.3,
      baseAlpha: Math.random() * 0.55 + 0.2,
      speed: Math.random() * 0.002 + 0.0005,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.14,
    }));
  }

  function maybeSpawnMeteor() {
    if (state.meteors.length < 2 && Math.random() < 0.0045) {
      state.meteors.push({
        x: Math.random() * canvasW * 0.8 + canvasW * 0.1,
        y: Math.random() * canvasH * 0.35,
        vx: 7 + Math.random() * 5,
        vy: 3.5 + Math.random() * 3,
        life: 1,
      });
    }
  }

  function resizeGlobe() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth; canvasH = window.innerHeight;
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    canvas.style.width = `${canvasW}px`;
    canvas.style.height = `${canvasH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (canvasW < 768) {
      baseRadius = Math.max(132, Math.min(canvasW * 0.43, canvasH * 0.29));
    } else {
      baseRadius = Math.max(150, Math.min(Math.min(canvasW, canvasH) * 0.37, 365));
    }
  }

  function renderGlobe(now) {
    ctx.clearRect(0, 0, canvasW, canvasH);

    // 1. Parallax Starfield
    const parX = (state.rotation[0] / 360) * 90;
    const parY = (state.rotation[1] / 180) * 45;
    for (const s of state.stars) {
      const alpha = s.baseAlpha + Math.sin(now * s.speed + s.phase) * 0.22;
      const sx = (((s.x * canvasW + parX * s.depth) % canvasW) + canvasW) % canvasW;
      const sy = (((s.y * canvasH + parY * s.depth) % canvasH) + canvasH) % canvasH;
      ctx.fillStyle = s.warm
        ? `rgba(254, 240, 138, ${Math.max(0.08, alpha).toFixed(2)})`
        : `rgba(226, 232, 240, ${Math.max(0.08, alpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Occasional deep-space shooting stars
    maybeSpawnMeteor();
    for (let i = state.meteors.length - 1; i >= 0; i--) {
      const m = state.meteors[i];
      m.x += m.vx; m.y += m.vy; m.life -= 0.025;
      if (m.life <= 0) { state.meteors.splice(i, 1); continue; }
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
      grad.addColorStop(0, `rgba(255, 253, 230, ${m.life})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * 8, m.y - m.vy * 8);
      ctx.stroke();
    }

    const cx = canvasW / 2;
    const cy = canvasH / 2 + 8;
    const radius = baseRadius * state.scaleFactor;

    globeProjection.translate([cx, cy]).scale(radius).rotate(state.rotation);

    // 2. Cosmic Atmosphere Glow
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.90, cx, cy, radius * 1.28);
    halo.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
    halo.addColorStop(0.45, 'rgba(99, 102, 241, 0.10)');
    halo.addColorStop(1, 'rgba(4, 7, 20, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
    ctx.fill();

    // 3. Ocean Sphere
    const oceanGrad = ctx.createRadialGradient(cx - radius * 0.34, cy - radius * 0.30, radius * 0.06, cx, cy, radius);
    oceanGrad.addColorStop(0, '#163160');
    oceanGrad.addColorStop(0.55, '#0b1836');
    oceanGrad.addColorStop(1, '#050b1c');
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
        ctx.shadowColor = lvl === 3 ? 'rgba(253, 224, 71, 0.80)' : 'rgba(251, 191, 36, 0.48)';
        ctx.shadowBlur = st.globeGlow;
      }
      ctx.fillStyle = isHovered && lvl === 0 ? '#273a61' : st.globeFill;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = isHovered ? '#fef08a' : st.globeStroke;
      ctx.lineWidth = isHovered ? 1.65 : lvl >= 2 ? 1.1 : 0.7;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Real-Time Solar Day/Night Terminator Overlay
    if (state.solarMode) {
      const dt = new Date();
      const utcHours = dt.getUTCHours() + dt.getUTCMinutes() / 60;
      const sunLng = (12 - utcHours) * 15;
      const dayOfYear = Math.floor((dt - new Date(dt.getFullYear(), 0, 0)) / 86400000);
      const sunLat = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
      const nightCircle = d3.geoCircle().center([sunLng + 180, -sunLat]).radius(90)();

      ctx.save();
      ctx.beginPath();
      globePath({ type: 'Sphere' });
      ctx.clip();
      ctx.beginPath();
      globePath(nightCircle);
      ctx.fillStyle = 'rgba(2, 6, 20, 0.34)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }

    // 7. 3D Elevated Glowing Great-Circle Flight Arcs
    const centerGeo = [-state.rotation[0], -state.rotation[1]];
    if (state.showFlightArcs && state.stats && state.stats.flightLegs.length) {
      const legs = state.stats.flightLegs;
      const maxLegs = state.cinemaActive ? Math.min(legs.length, state.cinemaIdx) : legs.length;
      const flowT = (now * 0.00028) % 1;

      for (let li = 0; li < maxLegs; li++) {
        const leg = legs[li];
        const interp = d3.geoInterpolate([leg.from.lng, leg.from.lat], [leg.to.lng, leg.to.lat]);
        const distRad = d3.geoDistance([leg.from.lng, leg.from.lat], [leg.to.lng, leg.to.lat]);
        const peakLift = Math.min(0.32, 0.07 + distRad * 0.14);

        const steps = 38;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.66)';
        ctx.shadowColor = 'rgba(251, 191, 36, 0.85)';
        ctx.shadowBlur = 9;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const coord = interp(u);
          if (d3.geoDistance(coord, centerGeo) > Math.PI / 2 + 0.1) { started = false; continue; }
          const alt = 1 + peakLift * Math.sin(Math.PI * u);
          const p = d3.geoOrthographic().translate([cx, cy]).scale(radius * alt).rotate(state.rotation)(coord);
          if (!p) { started = false; continue; }
          if (!started) { ctx.moveTo(p[0], p[1]); started = true; }
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();

        // Gliding golden comet spark along arc
        const sparkU = (flowT + li * 0.23) % 1;
        const sc = interp(sparkU);
        if (d3.geoDistance(sc, centerGeo) <= Math.PI / 2 + 0.06) {
          const alt = 1 + peakLift * Math.sin(Math.PI * sparkU);
          const sp = d3.geoOrthographic().translate([cx, cy]).scale(radius * alt).rotate(state.rotation)(sc);
          if (sp) {
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = '#fef08a';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(sp[0], sp[1], 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    }

    // 8. Lit City Golden Beacons Visible from Orbit
    const pulse = 0.84 + 0.16 * Math.sin(now * 0.0045);
    for (const mem of state.memories.values()) {
      if (!mem.visited || !Number.isFinite(mem.lng) || !Number.isFinite(mem.lat)) continue;
      if (d3.geoDistance([mem.lng, mem.lat], centerGeo) > Math.PI / 2 - 0.02) continue;
      const pt = globeProjection([mem.lng, mem.lat]);
      if (!pt) continue;

      const g = ctx.createRadialGradient(pt[0], pt[1], 0.5, pt[0], pt[1], 9.2 * pulse);
      g.addColorStop(0, 'rgba(255, 253, 224, 1)');
      g.addColorStop(0.35, 'rgba(253, 224, 71, 0.78)');
      g.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 9.2 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 9. Crisp Glass Rim
    ctx.beginPath();
    globePath({ type: 'Sphere' });
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.38)';
    ctx.lineWidth = 1.45;
    ctx.stroke();
  }

  function updateSpectrumBars() {
    const el = document.getElementById('mp-spectrum');
    if (!el || document.getElementById('mini-player').classList.contains('hidden')) return;
    const bars = player.getSpectrumBars(6);
    if (el.children.length !== bars.length) {
      el.innerHTML = bars.map(() => `<span class="w-[3px] rounded-full bg-amber-300/90 transition-all duration-75" style="height:3px"></span>`).join('');
    }
    bars.forEach((v, i) => {
      el.children[i].style.height = `${Math.round(3 + v * 10)}px`;
    });
  }

  function animateLoop(now) {
    renderFxParticles();
    updateSpectrumBars();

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
      } else if (!state.isDragging && !state.cinemaActive) {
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
    // Register offline Service Worker cleanly (HTTPS / localhost only, never error on file://)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    requestAnimationFrame(animateLoop);
  }

  function pickCountryAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const cx = canvasW / 2, cy = canvasH / 2 + 8;
    if (Math.hypot(x - cx, y - cy) > baseRadius * state.scaleFactor) return null;
    const coords = globeProjection.invert([x, y]);
    if (!coords || !Number.isFinite(coords[0])) return null;
    for (const c of state.countries) {
      if (d3.geoContains(c.feature, coords)) return c;
    }
    return null;
  }

  function updateGlobeTooltip(country, x, y) {
    const tt = document.getElementById('globe-tooltip');
    if (!country || state.isDragging || state.view !== 'globe' || state.cinemaActive || state.zenMode) {
      tt.classList.add('hidden');
      return;
    }
    const mems = getCountryMemories(country.id);
    const litCount = mems.length;
    const lvl = getBrightnessLevel(litCount);
    const st = LEVEL_STYLES[lvl];

    // Show Polaroid photo preview right on the globe tooltip if this country has photos!
    const photoWrap = document.getElementById('tt-photo-wrap');
    const memWithPhoto = mems.find((m) => state.coverThumbCache.get(m.cityKey));
    if (memWithPhoto) {
      document.getElementById('tt-photo').src = state.coverThumbCache.get(memWithPhoto.cityKey);
      const songStr = memWithPhoto.song ? ` · ♫ ${formatSongLabel(memWithPhoto.song)}` : '';
      document.getElementById('tt-photo-label').textContent = `${cityLabel(memWithPhoto)}${songStr}`;
      photoWrap.classList.remove('hidden');
    } else {
      photoWrap.classList.add('hidden');
    }

    document.getElementById('tt-name').textContent = countryLabel(country);
    const badge = document.getElementById('tt-badge');
    badge.textContent = I18N[state.lang].lvlShort[lvl];
    badge.className = `text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 ${st.badgeCls}`;
    document.getElementById('tt-sub').textContent =
      litCount === 0 ? t('ttUnexplored') : litCount < 3 ? t('ttProgress', 3 - litCount) : t('ttMax', litCount);

    tt.classList.remove('hidden');
    const pad = 16;
    const tw = tt.offsetWidth || 228;
    const th = tt.offsetHeight || 160;
    const left = x + pad + tw > window.innerWidth ? x - tw - pad : x + pad;
    const top = y + pad + th > window.innerHeight ? y - th - pad : y + pad;
    tt.style.left = `${Math.max(8, left)}px`;
    tt.style.top = `${Math.max(8, top)}px`;
  }

  function bindGlobeEvents() {
    const getPinchDist = () => {
      const pts = [...state.activePointers.values()];
      if (pts.length < 2) return 0;
      return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (state.view !== 'globe' || state.cinemaActive) return;
      state.flyAnim = null;
      state.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      canvas.setPointerCapture(e.pointerId);
      updateGlobeTooltip(null, 0, 0);

      if (state.activePointers.size === 2) {
        // Enter 2-finger pinch-to-zoom!
        state.isDragging = false;
        state.dragStart = null;
        state.wasPinching = true;
        state.pinchStartDist = getPinchDist() || 1;
        state.pinchStartScale = state.scaleFactor;
        state.velocity = [0, 0];
      } else if (state.activePointers.size === 1) {
        state.wasPinching = false;
        state.isDragging = true;
        state.dragMoved = 0;
        state.velocity = [0, 0];
        state.dragStart = { x: e.clientX, y: e.clientY, rot: [...state.rotation] };
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (state.view !== 'globe' || state.cinemaActive) return;
      if (state.activePointers.has(e.pointerId)) {
        state.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (state.activePointers.size === 2) {
        const curDist = getPinchDist();
        if (state.pinchStartDist > 0 && curDist > 0) {
          state.scaleFactor = Math.max(0.65, Math.min(2.6, state.pinchStartScale * (curDist / state.pinchStartDist)));
        }
        return;
      }
      if (state.isDragging && state.dragStart && state.activePointers.size === 1) {
        const dx = e.clientX - state.dragStart.x;
        const dy = e.clientY - state.dragStart.y;
        state.dragMoved = Math.max(state.dragMoved, Math.hypot(dx, dy));
        const sens = (canvasW < 768 ? 0.36 : 0.28) / Math.sqrt(state.scaleFactor);
        const nextLng = state.dragStart.rot[0] + dx * sens;
        const nextLat = Math.max(-68, Math.min(68, state.dragStart.rot[1] - dy * sens));
        state.velocity = [(nextLng - state.rotation[0]) * 0.65, (nextLat - state.rotation[1]) * 0.65];
        state.rotation[0] = nextLng;
        state.rotation[1] = nextLat;
        return;
      }
      if (e.pointerType === 'mouse') {
        const hit = pickCountryAt(e.clientX, e.clientY);
        state.hoveredCountry = hit;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        updateGlobeTooltip(hit, e.clientX, e.clientY);
      }
    });

    const endPointer = (e) => {
      const wasSingle = state.activePointers.size === 1 && !state.wasPinching;
      const moved = state.dragMoved;
      state.activePointers.delete(e.pointerId);

      if (state.activePointers.size < 2) {
        state.pinchStartDist = 0;
      }
      if (state.activePointers.size === 0) {
        state.isDragging = false;
        state.dragStart = null;
        if (wasSingle && moved < 8 && !state.zenMode) {
          const hit = pickCountryAt(e.clientX, e.clientY);
          if (hit) flyToCountry(hit, true);
        }
        state.wasPinching = false;
      }
    };

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('pointerleave', () => {
      if (!state.isDragging) { state.hoveredCountry = null; updateGlobeTooltip(null, 0, 0); }
    });
    canvas.addEventListener('wheel', (e) => {
      if (state.view !== 'globe' || state.cinemaActive) return;
      e.preventDefault();
      state.flyAnim = null;
      state.scaleFactor = Math.max(0.65, Math.min(2.6, state.scaleFactor * (e.deltaY < 0 ? 1.09 : 0.92)));
    }, { passive: false });
  }

  function flyToCoords(lng, lat, targetScale, duration, onDone, extraSpins = 0) {
    const targetLng = -lng;
    const targetLat = Math.max(-62, Math.min(62, -lat));
    let curLng = ((state.rotation[0] % 360) + 540) % 360 - 180;
    let dLng = targetLng - curLng;
    if (dLng > 180) dLng -= 360;
    if (dLng < -180) dLng += 360;
    dLng += extraSpins * 360;

    state.rotation[0] = curLng;
    state.velocity = [0, 0];
    state.flyAnim = {
      start: performance.now(),
      duration,
      fromRot: [curLng, state.rotation[1]],
      toRot: [curLng + dLng, targetLat],
      dLng,
      fromScale: state.scaleFactor,
      toScale: targetScale,
      onDone,
    };
  }

  function flyToCountry(country, openAfter = true) {
    state.hoveredCountry = null;
    updateGlobeTooltip(null, 0, 0);
    closeFateCard();
    const scale = openAfter ? Math.min(2.1, Math.max(state.scaleFactor, 1.48)) : 1.08;
    flyToCoords(country.center[0], country.center[1], scale, 520, openAfter ? () => enterCountryView(country) : null);
  }

  function updateControlButtonsUI() {
    const spinBtn = document.getElementById('btn-autospin');
    if (spinBtn) {
      spinBtn.className = state.autoSpin
        ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-400/15 transition'
        : 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 transition';
      spinBtn.textContent = state.autoSpin ? t('autoSpinOn') : t('autoSpinOff');
    }
    const arcsBtn = document.getElementById('btn-arcs');
    if (arcsBtn) {
      arcsBtn.className = state.showFlightArcs
        ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-400/15 transition'
        : 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 transition';
      arcsBtn.textContent = state.showFlightArcs ? t('arcsOn') : t('arcsOff');
    }
    const solarBtn = document.getElementById('btn-solar');
    if (solarBtn) {
      solarBtn.className = state.solarMode
        ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-sky-300 bg-sky-400/15 transition'
        : 'px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 transition';
      solarBtn.textContent = state.solarMode ? t('solarOn') : t('solarOff');
    }
    // Sync mobile More Sheet toggle states
    const mArcs = document.getElementById('m-arcs-state');
    const mSolar = document.getElementById('m-solar-state');
    const mSpin = document.getElementById('m-spin-state');
    if (mArcs) mArcs.textContent = state.showFlightArcs ? t('onLabel') : t('offLabel');
    if (mSolar) mSolar.textContent = state.solarMode ? t('onLabel') : t('offLabel');
    if (mSpin) mSpin.textContent = state.autoSpin ? t('onLabel') : t('offLabel');
  }

  // Mobile UI Helpers (Search Toggle, More Sheet, iPhone Add-to-Home Guide)
  window.toggleMobileSearch = function () {
    const box = document.getElementById('search-box-wrap');
    const wasHidden = box.classList.contains('hidden');
    box.classList.toggle('hidden', !wasHidden);
    if (wasHidden) setTimeout(() => document.getElementById('country-search').focus(), 40);
  };

  window.openMobileMoreSheet = function () {
    if (state.stats) {
      document.getElementById('more-rank-title').textContent = `${state.stats.rank.icon} ${state.stats.rank.title}`;
    }
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    const guideBtn = document.getElementById('btn-ios-install-guide');
    if (guideBtn) guideBtn.classList.toggle('hidden', isStandalone);
    updateControlButtonsUI();
    document.getElementById('mobile-more-sheet').classList.remove('hidden');
  };
  window.closeMobileMoreSheet = function () { document.getElementById('mobile-more-sheet').classList.add('hidden'); };
  window.openIosInstallModal = function () { document.getElementById('ios-install-modal').classList.remove('hidden'); };
  window.closeIosInstallModal = function () { document.getElementById('ios-install-modal').classList.add('hidden'); };

  // ---------------------------------------------------------------------------
  // SMART EXIF GPS AUTO-LIGHT (iPhone Photo Library -> Auto Locate & Light Up!)
  // ---------------------------------------------------------------------------
  window.triggerSmartGpsUpload = function () {
    document.getElementById('smart-gps-input').click();
  };

  async function handleSmartGpsFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/')).slice(0, 15);
    if (!files.length) return;
    showToast(t('gpsParsingToast', files.length), 2400);

    const items = [];
    let gpsFoundCount = 0;
    for (const file of files) {
      const exif = window.ExifGPS ? await window.ExifGPS.parseFile(file) : { hasGps: false };
      let imgPair = null;
      try { imgPair = await window.compressImage(file); } catch (_) { continue; }

      let match = null;
      if (exif.hasGps) {
        match = window.ExifGPS.matchGeoLocation(exif.lng, exif.lat, state.countries, state.customCitiesByCountry, d3);
        if (match) gpsFoundCount++;
      }

      const country = match ? match.country : null;
      const matchedCity = match ? match.matchedCity : null;
      items.push({
        id: uid('gps'),
        include: true,
        dataUrl: imgPair.dataUrl,
        thumbUrl: imgPair.thumbUrl,
        hasGps: Boolean(exif.hasGps && country),
        lat: exif.lat,
        lng: exif.lng,
        travelDate: exif.travelDate || new Date().toISOString().slice(0, 7),
        countryId: country ? country.id : '',
        matchedCityId: matchedCity ? matchedCity.cityId : null,
        cityName: matchedCity
          ? cityLabel(matchedCity)
          : country
          ? `${countryLabel(country)} · ${Math.abs(exif.lat).toFixed(1)}°${exif.lat >= 0 ? 'N' : 'S'}`
          : '',
        isCustomPin: Boolean(exif.hasGps && country && !matchedCity),
        matchedLabel: matchedCity ? cityLabel(matchedCity) : '',
      });
    }

    if (!items.length) return;
    state.gpsDraftItems = items;
    document.getElementById('gps-modal-sub').textContent = t('gpsFoundSub', gpsFoundCount, items.length);
    renderGpsImportList();
    document.getElementById('gps-import-modal').classList.remove('hidden');
  }

  function renderGpsImportList() {
    const listEl = document.getElementById('gps-import-list');
    const countryOpts = state.countries
      .map((c) => `<option value="${escHtml(c.id)}">${escHtml(countryLabel(c))}</option>`)
      .join('');

    listEl.innerHTML = state.gpsDraftItems.map((it, idx) => {
      const c = it.countryId ? state.countryById.get(it.countryId) : null;
      const statusHtml = it.hasGps
        ? (it.matchedCityId
            ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/40">${escHtml(t('gpsMatchedTag', it.matchedLabel))}</span>`
            : `<span class="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">${escHtml(t('gpsNewPinTag'))}</span>`)
        : `<span class="text-[11px] px-2 py-0.5 rounded-full bg-slate-700/80 text-slate-300">${escHtml(t('gpsNoExifTag'))}</span>`;

      return `
        <div class="rounded-2xl bg-slate-900/75 border border-slate-700/70 p-3 flex gap-3 items-start">
          <img src="${it.thumbUrl}" class="w-20 h-20 rounded-xl object-cover shrink-0 border border-amber-300/30" />
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              ${statusHtml}
              <button onclick="removeGpsDraftItem(${idx})" class="text-xs text-slate-400 hover:text-rose-300 px-1">✕</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              <select onchange="updateGpsDraftField(${idx}, 'countryId', this.value)" class="rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none">
                <option value="">${state.lang === 'en' ? 'Choose country…' : '选择国家…'}</option>
                ${countryOpts.replace(`value="${escHtml(it.countryId)}"`, `value="${escHtml(it.countryId)}" selected`)}
              </select>
              <input type="text" value="${escHtml(it.cityName)}" oninput="updateGpsDraftField(${idx}, 'cityName', this.value)" placeholder="${state.lang === 'en' ? 'City name' : '城市名称（可修改）'}" class="rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none" />
              <input type="month" value="${escHtml(it.travelDate)}" onchange="updateGpsDraftField(${idx}, 'travelDate', this.value)" class="rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none" />
            </div>
            ${c && it.hasGps ? `<div class="text-[11px] font-mono text-slate-400">📍 ${escHtml(countryLabel(c))} · ${window.ShareStudio.formatCoord(it.lat, it.lng)}</div>` : ''}
          </div>
        </div>`;
    }).join('');
  }

  window.updateGpsDraftField = function (idx, field, val) {
    const it = state.gpsDraftItems[idx];
    if (!it) return;
    it[field] = val;
    if (field === 'countryId' && val) {
      const c = state.countryById.get(val);
      if (c && !it.cityName) {
        const presets = window.getPresetCities(c.id, c.mainlandFeature, d3);
        if (presets.length) {
          it.matchedCityId = presets[0].cityId;
          it.cityName = cityLabel(presets[0]);
          it.lng = presets[0].lng;
          it.lat = presets[0].lat;
          renderGpsImportList();
        }
      }
    }
    if (field === 'cityName' && it.matchedLabel && val.trim() !== it.matchedLabel) {
      it.matchedCityId = null; // User typed a custom city name at this GPS coordinate!
      it.isCustomPin = true;
    }
  };

  window.removeGpsDraftItem = function (idx) {
    state.gpsDraftItems.splice(idx, 1);
    if (!state.gpsDraftItems.length) closeGpsImportModal();
    else renderGpsImportList();
  };

  window.closeGpsImportModal = function () {
    document.getElementById('gps-import-modal').classList.add('hidden');
    state.gpsDraftItems = [];
  };

  window.confirmGpsAutoLight = async function () {
    const valid = state.gpsDraftItems.filter((it) => it.countryId && it.cityName.trim());
    if (!valid.length) { showToast(t('gpsNeedOne')); return; }

    let litNewCount = 0;
    let lastCoord = null;
    for (const it of valid) {
      const country = state.countryById.get(it.countryId);
      if (!country) continue;
      const presets = window.getPresetCities(country.id, country.mainlandFeature, d3);
      let targetCity = it.matchedCityId ? presets.find((p) => p.cityId === it.matchedCityId) : null;
      if (!targetCity) {
        targetCity = presets.find((p) => p.name === it.cityName.trim() || (p.en && p.en.toLowerCase() === it.cityName.trim().toLowerCase()));
      }

      let cityId, cityName, cityNameEn, lng, lat, isCustom;
      if (targetCity) {
        cityId = targetCity.cityId;
        cityName = targetCity.name;
        cityNameEn = targetCity.en || '';
        lng = targetCity.lng;
        lat = targetCity.lat;
        isCustom = false;
      } else {
        cityId = uid('custom');
        cityName = it.cityName.trim();
        cityNameEn = '';
        lng = Number.isFinite(it.lng) ? it.lng : country.center[0];
        lat = Number.isFinite(it.lat) ? it.lat : country.center[1];
        isCustom = true;
        const customObj = { cityKey: makeCityKey(country.id, cityId), countryId: country.id, cityId, name: cityName, en: '', lng, lat, isCustom: true };
        await store.saveCustomCity(customObj);
      }

      const cityKey = makeCityKey(country.id, cityId);
      const photoId = uid('photo');
      await store.saveBlob(photoId, { kind: 'photo', dataUrl: it.dataUrl, thumbUrl: it.thumbUrl });

      const existing = state.memories.get(cityKey);
      const photos = existing ? [...(existing.photos || []), { id: photoId, caption: '' }] : [{ id: photoId, caption: '' }];
      const mem = {
        cityKey, countryId: country.id, cityId, cityName, cityNameEn, lng, lat, isCustom, isDemo: false,
        visited: true,
        travelDate: (existing && existing.travelDate) || it.travelDate || new Date().toISOString().slice(0, 7),
        moodNote: (existing && existing.moodNote) || '',
        song: (existing && existing.song) || { type: 'preset', presetId: window.MOOD_PRESETS[litNewCount % window.MOOD_PRESETS.length].id, title: '', artist: '' },
        photos,
        updatedAt: Date.now(),
      };
      await store.saveMemory(mem);
      litNewCount++;
      lastCoord = [lng, lat];
    }

    closeGpsImportModal();
    await reloadStoreCache();
    spawnStardustBurst(canvasW / 2, canvasH / 2, true);
    if (lastCoord && state.view === 'globe') {
      flyToCoords(lastCoord[0], lastCoord[1], 1.18, 850, null);
    }
    showToast(t('gpsLitSuccess', litNewCount), 4200);
  };

  window.toggleAutoSpin = function () { state.autoSpin = !state.autoSpin; updateControlButtonsUI(); };
  window.toggleFlightArcs = function () { state.showFlightArcs = !state.showFlightArcs; updateControlButtonsUI(); };
  window.toggleSolarMode = function () { state.solarMode = !state.solarMode; updateControlButtonsUI(); };
  window.zoomGlobe = function (m) { state.flyAnim = null; state.scaleFactor = Math.max(0.65, Math.min(2.6, state.scaleFactor * m)); };
  window.resetGlobeView = function () { state.flyAnim = null; state.scaleFactor = 1.0; state.rotation = [-105, -24, 0]; state.velocity = [0, 0]; };

  window.toggleZenMode = function (force) {
    state.zenMode = typeof force === 'boolean' ? force : !state.zenMode;
    document.body.classList.toggle('zen-mode', state.zenMode);
    document.getElementById('btn-exit-zen').classList.toggle('hidden', !state.zenMode);
    if (state.zenMode) {
      updateGlobeTooltip(null, 0, 0);
      closeFateCard();
      showToast(t('zenEnteredToast'), 2600);
    }
  };

  // ---------------------------------------------------------------------------
  // 8. FATE GLOBE ROULETTE (🎲 随机抽下一站)
  // ---------------------------------------------------------------------------
  window.spinFateGlobe = function () {
    if (state.view !== 'globe') exitCountryView();
    const unlit = state.countries.filter((c) => c.id !== '010' && c.id !== '260' && getCountryMemories(c.id).length === 0);
    if (!unlit.length) { showToast(t('toastAllExplored')); return; }
    // Prefer popular destinations 65% of the time so spins feel inspiring!
    const popular = unlit.filter((c) => window.COUNTRY_CITIES[c.id]);
    const pool = popular.length && Math.random() < 0.7 ? popular : unlit;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    state.fateCountry = pick;
    closeFateCard();
    flyToCoords(pick.center[0], pick.center[1], 1.24, 1550, () => {
      spawnStardustBurst(canvasW / 2, canvasH / 2, false);
      document.getElementById('fate-country-name').textContent = countryLabel(pick);
      document.getElementById('fate-coord').textContent =
        `${countrySubLabel(pick)} · ${window.ShareStudio.formatCoord(pick.center[1], pick.center[0])}`;
      document.getElementById('fate-card').classList.remove('hidden');
    }, 1);
  };

  window.closeFateCard = function () {
    document.getElementById('fate-card').classList.add('hidden');
  };

  window.enterFateCountry = function () {
    if (!state.fateCountry) return;
    const target = state.fateCountry;
    closeFateCard();
    flyToCountry(target, true);
  };

  // ---------------------------------------------------------------------------
  // 9. LIVE CINEMATIC TRAVEL MOVIE CRUISE (🎬 全屏放映旅行电影)
  // ---------------------------------------------------------------------------
  window.startCinematicCruise = function () {
    const stops = state.stats ? state.stats.orderedCities : [];
    if (!stops.length) {
      showToast(t('toastNeedCityMovie'), 3600);
      return;
    }
    if (state.view !== 'globe') exitCountryView();
    closeFateCard();
    state.cinemaActive = true;
    state.cinemaStops = stops;
    state.cinemaIdx = 0;
    state.showFlightArcs = true;
    updateControlButtonsUI();

    document.body.classList.add('cinema-active');
    document.getElementById('cinema-overlay').classList.remove('hidden');
    runCinemaStop(0);
  };

  function runCinemaStop(idx) {
    if (!state.cinemaActive) return;
    const stops = state.cinemaStops;
    if (idx >= stops.length) {
      // Loop smoothly from the beginning after a brief panoramic spin
      state.cinemaIdx = stops.length;
      state.cinemaTimer = setTimeout(() => {
        if (state.cinemaActive) runCinemaStop(0);
      }, 2600);
      return;
    }
    state.cinemaIdx = idx;
    const mem = stops[idx];
    const country = state.countryById.get(mem.countryId);

    document.getElementById('cinema-progress-label').textContent =
      `STARLIGHT CINEMA  ·  ${idx + 1} / ${stops.length}`;

    // Fly globe smoothly to this stop
    flyToCoords(mem.lng, mem.lat, 1.38, 1100, () => {
      if (!state.cinemaActive) return;
      spawnStardustBurst(canvasW / 2, canvasH / 2, false);
    });

    // Update Polaroid cinema card
    const photoSrc = state.coverThumbCache.get(mem.cityKey);
    const photoWrap = document.getElementById('cinema-photo-wrap');
    if (photoSrc) {
      document.getElementById('cinema-photo').src = photoSrc;
      photoWrap.classList.remove('hidden');
    } else {
      photoWrap.classList.add('hidden');
    }

    const legBadge = document.getElementById('cinema-leg-badge');
    if (idx > 0 && state.stats.flightLegs[idx - 1]) {
      legBadge.textContent = `✈️ +${state.stats.flightLegs[idx - 1].km.toLocaleString()} km`;
      legBadge.classList.remove('hidden');
    } else {
      legBadge.classList.add('hidden');
    }

    document.getElementById('cinema-city').textContent = cityLabel(mem);
    document.getElementById('cinema-date').textContent = mem.travelDate || '';
    document.getElementById('cinema-country-coord').textContent =
      `${country ? countryLabel(country) : ''} · ${window.ShareStudio.formatCoord(mem.lat, mem.lng)}`;
    document.getElementById('cinema-note').textContent = mem.moodNote ? `“${mem.moodNote}”` : '';
    document.getElementById('cinema-song').textContent = mem.song ? `♫ ${formatSongLabel(mem.song)}` : '';

    // Auto-switch soundtrack to this city's mood song!
    if (mem.song && country) {
      playCitySong(country, { ...mem, name: mem.cityName, en: mem.cityNameEn }, mem.song);
    }

    state.cinemaTimer = setTimeout(() => {
      if (state.cinemaActive) runCinemaStop(idx + 1);
    }, 4400);
  }

  window.stopCinematicCruise = function () {
    state.cinemaActive = false;
    if (state.cinemaTimer) { clearTimeout(state.cinemaTimer); state.cinemaTimer = null; }
    document.body.classList.remove('cinema-active');
    document.getElementById('cinema-overlay').classList.add('hidden');
    state.scaleFactor = 1.0;
  };

  window.openShareStudioAndRecord = function () {
    stopCinematicCruise();
    openShareStudio('orbit');
    setTimeout(() => exportTravelVideo(), 280);
  };

  // ---------------------------------------------------------------------------
  // 10. SHARE STUDIO (✨ 炫耀工坊 — 3 HD POSTERS + COPY + 9:16 VIDEO)
  // ---------------------------------------------------------------------------
  window.openShareStudio = function (initialTemplate = 'orbit', targetCityKey = null) {
    state.shareTemplate = initialTemplate;
    state.lastRecordedVideo = null;
    const readyBtn = document.getElementById('btn-share-ready-video');
    if (readyBtn) readyBtn.classList.add('hidden');
    document.getElementById('share-name-input').value = state.travelerName;
    document.getElementById('share-sig-input').value = state.signature;

    // Populate city dropdown for Boarding Pass template
    const sel = document.getElementById('share-city-select');
    const ordered = state.stats ? state.stats.orderedCities : [];
    sel.innerHTML = ordered.length
      ? ordered.map((m) => {
          const c = state.countryById.get(m.countryId);
          return `<option value="${escHtml(m.cityKey)}">${escHtml(cityLabel(m))} · ${escHtml(countryLabel(c))}</option>`;
        }).join('')
      : `<option value="">${state.lang === 'en' ? 'No lit cities yet' : '暂未点亮城市'}</option>`;

    if (targetCityKey && ordered.some((m) => m.cityKey === targetCityKey)) {
      sel.value = targetCityKey;
      state.shareCityKey = targetCityKey;
    } else if (ordered.length) {
      sel.value = ordered[ordered.length - 1].cityKey;
      state.shareCityKey = sel.value;
    }

    document.getElementById('share-modal').classList.remove('hidden');
    setShareTemplate(initialTemplate);
  };

  window.closeShareStudio = function () {
    if (state.isRecordingVideo) return;
    document.getElementById('share-modal').classList.add('hidden');
  };

  window.setShareTemplate = function (tpl) {
    state.shareTemplate = tpl;
    ['orbit', 'boarding', 'polaroid'].forEach((k) => {
      const btn = document.getElementById(`tpl-${k}`);
      const active = k === tpl;
      btn.className = active
        ? 'p-2.5 rounded-xl border border-amber-400 bg-amber-400/20 text-amber-100 text-left transition space-y-1 shadow-lg shadow-amber-500/15'
        : 'p-2.5 rounded-xl border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500 text-left transition space-y-1';
    });
    document.getElementById('share-city-select-wrap').classList.toggle('hidden', tpl !== 'boarding');
    refreshSharePoster();
  };

  window.refreshSharePoster = async function () {
    state.travelerName = document.getElementById('share-name-input').value.trim();
    state.signature = document.getElementById('share-sig-input').value.trim();
    saveProfile({ name: state.travelerName, signature: state.signature });

    const sel = document.getElementById('share-city-select');
    const chosenKey = sel ? sel.value : null;
    const targetMemory = chosenKey ? state.memories.get(chosenKey) : null;
    const targetCountry = targetMemory ? state.countryById.get(targetMemory.countryId) : null;

    // Fetch full-res photo for Boarding Pass hero
    let heroPhotoUrl = null;
    if (targetMemory && targetMemory.photos && targetMemory.photos.length) {
      const rec = await store.getBlob(targetMemory.photos[0].id);
      if (rec) heroPhotoUrl = rec.dataUrl || rec.thumbUrl;
    }

    const posterCanvas = document.getElementById('share-preview-canvas');
    await window.ShareStudio.renderPosterCanvas(posterCanvas, {
      template: state.shareTemplate,
      stats: state.stats,
      lang: state.lang,
      travelerName: state.travelerName,
      signature: state.signature,
      countries: state.countries,
      memoriesMap: state.memories,
      rotation: [...state.rotation],
      solarMode: state.solarMode,
      getLevel: getBrightnessLevel,
      levelStyles: LEVEL_STYLES,
      thumbMap: state.coverThumbCache,
      targetMemory,
      country: targetCountry,
      photoDataUrl: heroPhotoUrl,
      formatSong: formatSongLabel,
    });
  };

  window.downloadPosterPng = function () {
    const posterCanvas = document.getElementById('share-preview-canvas');
    const dataUrl = posterCanvas.toDataURL('image/png');
    // On iOS Safari standalone PWA, opening long-press preview ensures reliable Save-to-Photos!
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIos) {
      document.getElementById('poster-save-img').src = dataUrl;
      document.getElementById('poster-save-modal').classList.remove('hidden');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `星辰旅图_${state.shareTemplate}_${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
    showToast(t('toastPosterSaved'));
  };

  window.closePosterSaveModal = function () {
    document.getElementById('poster-save-modal').classList.add('hidden');
  };

  // Smart Share: iPhone Native Share Sheet first -> Desktop Clipboard -> Long-Press/Download fallback
  window.smartSharePoster = async function () {
    const posterCanvas = document.getElementById('share-preview-canvas');
    const fileName = `starlight-atlas-${state.shareTemplate}-${new Date().toISOString().slice(0, 10)}.png`;
    const blob = await new Promise((res) => posterCanvas.toBlob(res, 'image/png'));
    if (!blob) return;

    // 1. Try iOS/Android Native Share Sheet (Save to Photos / WeChat / Xiaohongshu in 1 tap!)
    const nativeStatus = await window.ShareStudio.shareFileNative(blob, fileName, t('appTitle'));
    if (nativeStatus === 'shared' || nativeStatus === 'cancelled') return;

    // 2. Desktop clipboard copy
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast(t('toastCopiedPoster'), 3800);
        return;
      }
    } catch (_) {}

    // 3. Fallback: iOS long-press sheet or desktop download
    downloadPosterPng();
  };

  window.shareLastRecordedVideo = async function () {
    if (!state.lastRecordedVideo) return;
    const { blob, fileName } = state.lastRecordedVideo;
    const status = await window.ShareStudio.shareFileNative(blob, fileName, t('appTitle'));
    if (status === 'unsupported') {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      showToast(t('toastVideoDone'), 4000);
    }
  };

  window.exportTravelVideo = async function () {
    if (state.isRecordingVideo) return;
    if (!state.stats || !state.stats.orderedCities.length) {
      showToast(t('toastNeedCityMovie'), 3600);
      return;
    }
    state.isRecordingVideo = true;
    state.lastRecordedVideo = null;
    const btn = document.getElementById('btn-record-video');
    const readyBtn = document.getElementById('btn-share-ready-video');
    const wrap = document.getElementById('video-progress-wrap');
    const bar = document.getElementById('video-progress-bar');
    const pctEl = document.getElementById('video-progress-pct');

    if (readyBtn) readyBtn.classList.add('hidden');
    btn.disabled = true;
    btn.classList.add('opacity-50', 'cursor-not-allowed');
    wrap.classList.remove('hidden');

    try {
      const { blob, ext } = await window.ShareStudio.recordTravelMovieVideo({
        stats: state.stats,
        lang: state.lang,
        travelerName: state.travelerName,
        signature: state.signature,
        countries: state.countries,
        memoriesMap: state.memories,
        solarMode: state.solarMode,
        getLevel: getBrightnessLevel,
        levelStyles: LEVEL_STYLES,
        thumbMap: state.coverThumbCache,
        formatSong: formatSongLabel,
        player,
        onProgress: (p) => {
          bar.style.width = `${p}%`;
          pctEl.textContent = `${p}%`;
        },
      });
      const fileName = `starlight-atlas-film-${new Date().toISOString().slice(0, 10)}.${ext}`;
      state.lastRecordedVideo = { blob, fileName };
      if (readyBtn) readyBtn.classList.remove('hidden');

      const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (!isIos) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      }
      spawnStardustBurst(window.innerWidth / 2, window.innerHeight / 2, true);
      showToast(t('toastVideoDone'), 4500);
    } catch (err) {
      showToast(err.message || String(err), 4200);
    } finally {
      state.isRecordingVideo = false;
      btn.disabled = false;
      btn.classList.remove('opacity-50', 'cursor-not-allowed');
      wrap.classList.add('hidden');
      bar.style.width = '0%';
    }
  };

  window.shareCurrentCityBoarding = function () {
    if (!state.editingCity) return;
    const key = state.editingCity.cityKey;
    closeCityModal();
    openShareStudio('boarding', key);
  };

  // ---------------------------------------------------------------------------
  // 11. DEMO JOURNEY LOADER / CLEANER (Never touches real user trips!)
  // ---------------------------------------------------------------------------
  window.loadDemoJourney = async function () {
    const specs = window.getDemoJourneySpecs();
    for (const sp of specs) {
      const cityKey = makeCityKey(sp.countryId, sp.cityId);
      if (state.memories.has(cityKey)) continue; // Don't overwrite user's real memory!
      const photoId = `demo_photo_${sp.cityId}`;
      const { dataUrl, thumbUrl } = window.makeScenicCardDataUrl(sp.art);
      await store.saveBlob(photoId, { kind: 'photo', dataUrl, thumbUrl });
      const mem = {
        cityKey,
        countryId: sp.countryId,
        cityId: sp.cityId,
        cityName: sp.name,
        cityNameEn: sp.en,
        lng: sp.lng,
        lat: sp.lat,
        isCustom: false,
        isDemo: true,
        visited: true,
        travelDate: sp.travelDate,
        moodNote: sp.moodNote,
        song: sp.song,
        photos: [{ id: photoId, caption: sp.caption }],
        updatedAt: Date.now(),
      };
      await store.saveMemory(mem);
    }
    await reloadStoreCache();
    spawnStardustBurst(canvasW / 2, canvasH / 2, true);
    showToast(t('toastDemoLoaded'), 4200);
  };

  window.clearDemoJourney = async function () {
    let removed = 0;
    for (const [k, mem] of [...state.memories.entries()]) {
      if (mem.isDemo) {
        await store.deleteMemory(k);
        state.memories.delete(k);
        removed++;
      }
    }
    await reloadStoreCache();
    closeBackupModal();
    showToast(removed ? t('toastDemoCleared') : (state.lang === 'en' ? 'No demo data found.' : '当前没有示范数据'));
  };

  // ---------------------------------------------------------------------------
  // 12. COUNTRY SEARCH BAR
  // ---------------------------------------------------------------------------
  function initSearch() {
    const input = document.getElementById('country-search');
    const dd = document.getElementById('search-dropdown');
    const clearBtn = document.getElementById('search-clear');

    const renderMatches = () => {
      const q = input.value.trim().toLowerCase();
      clearBtn.classList.toggle('hidden', !q);
      if (!q) { dd.classList.add('hidden'); return; }
      const matches = state.countries
        .filter((c) => c.nameZh.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q))
        .slice(0, 12);

      dd.innerHTML = !matches.length
        ? `<div class="px-3.5 py-3 text-xs text-slate-400">${escHtml(t('noCountryMatch'))}</div>`
        : matches.map((c) => {
            const lvl = getBrightnessLevel(getCountryMemories(c.id).length);
            const st = LEVEL_STYLES[lvl];
            return `
              <button data-cid="${escHtml(c.id)}" class="search-item w-full text-left px-3.5 py-2.5 hover:bg-amber-400/15 border-b border-slate-700/40 last:border-b-0 flex items-center justify-between gap-2 transition">
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-slate-100 truncate">${escHtml(countryLabel(c))}</div>
                  <div class="text-xs text-slate-400 truncate">${escHtml(countrySubLabel(c))}</div>
                </div>
                <span class="text-xs px-2 py-0.5 rounded-full shrink-0 ${st.badgeCls}">${escHtml(I18N[state.lang].lvlShort[lvl])}</span>
              </button>`;
          }).join('');
      dd.classList.remove('hidden');
    };

    input.addEventListener('input', renderMatches);
    input.addEventListener('focus', renderMatches);
    dd.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-item');
      if (!btn) return;
      const country = state.countryById.get(btn.dataset.cid);
      if (country) {
        input.value = ''; clearBtn.classList.add('hidden'); dd.classList.add('hidden');
        flyToCountry(country, true);
      }
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#country-search') && !e.target.closest('#search-dropdown')) dd.classList.add('hidden');
    });
  }

  window.clearSearch = function () {
    document.getElementById('country-search').value = '';
    document.getElementById('search-clear').classList.add('hidden');
    document.getElementById('search-dropdown').classList.add('hidden');
  };

  // ---------------------------------------------------------------------------
  // 13. MAGNIFIED COUNTRY VIEW (SVG MAP + CITY PINS + SIDEBAR)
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
      flyToCoords(prevCountry.center[0], prevCountry.center[1], 1.0, 460, null);
    }
  };

  function renderCountryHeaderProgress(country) {
    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    const st = LEVEL_STYLES[lvl];
    const orbs = [1, 2, 3].map((step) => {
      const on = litCount >= step;
      return `<span class="inline-block w-2.5 h-2.5 rounded-full transition ${
        on ? (step === 3 ? 'bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.95)]' : 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]')
           : 'bg-slate-700 border border-slate-600'
      }"></span>`;
    }).join('');
    const hintText = litCount === 0 ? t('cvHint0') : litCount === 1 ? t('cvHint1') : litCount === 2 ? t('cvHint2') : t('cvHint3', litCount);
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
    const lvl = getBrightnessLevel(getCountryMemories(country.id).length);
    const st = LEVEL_STYLES[lvl];

    const fc = country.center;
    const padX = Math.max(44, w * 0.11), padY = Math.max(44, h * 0.12);
    const proj = d3.geoAzimuthalEqualArea()
      .rotate([-fc[0], -fc[1]])
      .fitExtent([[padX, padY], [w - padX, h - padY]], country.mainlandFeature);
    state.countryProjection = proj;
    const dPath = d3.geoPath(proj)(country.mainlandFeature) || '';

    const cityPinsHtml = cities.map((city) => {
      const pt = proj([city.lng, city.lat]);
      if (!pt || !Number.isFinite(pt[0]) || pt[0] < -20 || pt[0] > w + 20 || pt[1] < -20 || pt[1] > h + 20) return '';
      const x = pt[0].toFixed(1), y = pt[1].toFixed(1);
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
    }).join('');

    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = `
      <defs>
        <filter id="country-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="${lvl === 3 ? 11 : lvl === 2 ? 7 : lvl === 1 ? 4 : 2}" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="city-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="map-bg-halo" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="${lvl > 0 ? 'rgba(251, 191, 36, 0.12)' : 'rgba(56, 189, 248, 0.08)'}" />
          <stop offset="100%" stop-color="rgba(5, 8, 22, 0)" />
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#map-bg-halo)" />
      <path d="${dPath}" fill="${st.mapFill}" stroke="${st.mapStroke}" stroke-width="${lvl >= 2 ? 2.2 : 1.5}" stroke-linejoin="round" filter="url(#country-glow)" />
      <g id="svg-cities-layer">${cityPinsHtml}</g>
    `;
  }

  function renderCountrySidebar(country, cities) {
    const litCities = cities.filter((c) => c.visited);
    const sorted = [...litCities, ...cities.filter((c) => !c.visited)];
    document.getElementById('cv-city-count').textContent = t('cvCityCount', litCities.length, cities.length);
    document.getElementById('cv-city-list').innerHTML = sorted.map((city) => {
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
              <span class="w-2.5 h-2.5 rounded-full shrink-0 ${city.visited ? 'bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.9)]' : 'bg-slate-600'}"></span>
              <span class="text-sm font-semibold ${city.visited ? 'text-amber-100' : 'text-slate-200'} truncate">${escHtml(cityLabel(city))}</span>
              ${city.isCustom ? `<span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-700/80 text-slate-300 shrink-0">${escHtml(t('customTag'))}</span>` : ''}
            </div>
            <div class="text-xs text-slate-400 mt-1 truncate">
              ${city.visited ? escHtml(t('sidebarLitMeta', photosCount, songLabel)) : escHtml(t('sidebarUnlitMeta'))}
            </div>
          </div>
          <span class="text-xs ${city.visited ? 'text-amber-300 font-semibold' : 'text-slate-500'} shrink-0">
            ${escHtml(city.visited ? t('viewArrow') : t('lightArrow'))}
          </span>
        </button>`;
    }).join('');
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
      if (pin && !state.addPinMode) { openCityModalByKey(pin.dataset.citykey); return; }
      if (state.addPinMode && state.countryProjection) {
        const rect = svg.getBoundingClientRect();
        const coord = state.countryProjection.invert([e.clientX - rect.left, e.clientY - rect.top]);
        if (coord && Number.isFinite(coord[0]) && Number.isFinite(coord[1])) openCustomCityModal(coord);
      }
    });
    document.getElementById('cv-city-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.sidebar-city-btn');
      if (btn) openCityModalByKey(btn.dataset.citykey);
    });
  }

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

  window.closeCustomCityModal = function () { document.getElementById('custom-city-modal').classList.add('hidden'); };

  window.confirmAddCustomCity = async function () {
    const name = document.getElementById('cc-name-input').value.trim();
    if (!name) { showToast(t('toastNeedCityName')); return; }
    const country = state.activeCountry;
    const cityId = uid('custom');
    const cityKey = makeCityKey(country.id, cityId);
    const cityObj = {
      cityKey, countryId: country.id, cityId, name, en: '',
      lng: state.pendingPinCoord[0], lat: state.pendingPinCoord[1], isCustom: true,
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
  // 14. CITY TRAVEL MEMORY MODAL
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
    delBtn.classList.toggle('hidden', !Boolean(city.visited || city.isCustom));
    delBtn.textContent = city.isCustom ? t('deleteCustomBtn') : t('unlightPresetBtn');
    document.getElementById('btn-city-boarding').classList.toggle('hidden', !city.visited);
  }

  async function openCityModalByKey(cityKey) {
    const [countryId] = cityKey.split('::');
    const country = state.countryById.get(countryId);
    if (!country) return;
    const city = getCountryCities(country).find((c) => c.cityKey === cityKey);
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
          id: song.audioId, fileName: song.fileName || t('localAudioFallback'),
          dataUrl: audioRec.dataUrl, isNew: false,
        };
      }
    }

    if (mem && mem.photos && mem.photos.length) {
      for (const p of mem.photos) {
        const blobRec = await store.getBlob(p.id);
        if (blobRec) {
          state.draftPhotos.push({
            id: p.id, caption: p.caption || '',
            thumbUrl: blobRec.thumbUrl || blobRec.dataUrl, dataUrl: blobRec.dataUrl, isNew: false,
          });
        }
      }
    }

    renderDraftPhotos();
    renderMoodPresets();
    switchSongTab(state.draftSongTab);
    updateUploadAudioUI();

    document.getElementById('city-modal').classList.remove('hidden');
    if (city.visited && song) playCitySong(country, city, song);
  }

  window.closeCityModal = function () {
    document.getElementById('city-modal').classList.add('hidden');
    state.editingCity = null;
  };

  function renderDraftPhotos() {
    const emptyEl = document.getElementById('cm-photo-empty');
    const gridEl = document.getElementById('cm-photo-grid');
    if (!state.draftPhotos.length) {
      emptyEl.classList.remove('hidden'); gridEl.classList.add('hidden'); gridEl.innerHTML = ''; return;
    }
    emptyEl.classList.add('hidden'); gridEl.classList.remove('hidden');
    gridEl.innerHTML = state.draftPhotos.map((p, idx) => `
      <div class="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-700/70 aspect-[4/3]">
        <img src="${p.thumbUrl}" alt="" onclick="openLightbox(${idx})" class="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition duration-300" />
        <button onclick="removeDraftPhoto(${idx})" title="${escHtml(t('photoDeleteTitle'))}" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-rose-500 text-white text-xs flex items-center justify-center opacity-85 sm:opacity-0 group-hover:opacity-100 transition">✕</button>
        <div onclick="openLightbox(${idx})" class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2.5 py-2 cursor-pointer">
          <div class="text-xs text-slate-100 truncate">${p.caption ? escHtml(p.caption) : escHtml(t('photoClickCaption'))}</div>
        </div>
      </div>`).join('');
  }

  window.removeDraftPhoto = function (idx) {
    const removed = state.draftPhotos.splice(idx, 1)[0];
    if (removed && !removed.isNew) state.draftRemovedBlobIds.push(removed.id);
    renderDraftPhotos();
  };

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    showToast(t('toastLoadingPhotos', files.length), 1800);
    let detectedMonth = '';
    for (const file of files) {
      try {
        if (!detectedMonth && window.ExifGPS) {
          const ex = await window.ExifGPS.parseFile(file);
          if (ex && ex.travelDate) detectedMonth = ex.travelDate;
        }
        const { dataUrl, thumbUrl } = await window.compressImage(file);
        state.draftPhotos.push({ id: uid('photo'), caption: '', thumbUrl, dataUrl, isNew: true });
      } catch (_) { showToast(t('toastPhotoFail', file.name)); }
    }
    if (detectedMonth) {
      const dateInput = document.getElementById('cm-date');
      const curDefault = new Date().toISOString().slice(0, 7);
      if (dateInput && (!dateInput.value || dateInput.value === curDefault)) {
        dateInput.value = detectedMonth;
      }
    }
    renderDraftPhotos();
  }

  function renderMoodPresets() {
    document.getElementById('song-panel-preset').innerHTML = window.MOOD_PRESETS.map((p) => {
      const selected = state.draftPresetId === p.id;
      const isPlayingThis = player.isPlaying && player.currentTrack && player.currentTrack.type === 'preset' && player.currentTrack.presetId === p.id;
      return `
        <div onclick="selectMoodPreset('${p.id}')" class="cursor-pointer rounded-xl px-3 py-2.5 border transition flex items-center justify-between gap-2.5 ${
          selected ? 'bg-amber-400/15 border-amber-400/70 shadow-lg shadow-amber-500/10' : 'bg-slate-900/60 border-slate-700/70 hover:border-slate-500'
        }">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0" style="background:${p.color}24;border:1px solid ${p.color}55">${p.emoji}</span>
            <div class="text-sm font-semibold ${selected ? 'text-amber-200' : 'text-slate-100'} truncate">${escHtml(presetLabel(p))}</div>
          </div>
          <button onclick="event.stopPropagation(); previewPreset('${p.id}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 transition ${
            isPlayingThis ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600/70'
          }">${isPlayingThis ? '⏸' : '▶'}</button>
        </div>`;
    }).join('');
  }

  window.switchSongTab = function (tab) {
    state.draftSongTab = tab;
    document.getElementById('song-tab-preset').className = tab === 'preset' ? 'px-3 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition' : 'px-3 py-1.5 rounded-lg font-medium text-slate-400 hover:text-slate-200 transition';
    document.getElementById('song-tab-upload').className = tab === 'upload' ? 'px-3 py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition' : 'px-3 py-1.5 rounded-lg font-medium text-slate-400 hover:text-slate-200 transition';
    document.getElementById('song-panel-preset').classList.toggle('hidden', tab !== 'preset');
    document.getElementById('song-panel-upload').classList.toggle('hidden', tab !== 'upload');
  };

  window.selectMoodPreset = function (id) { state.draftPresetId = id; renderMoodPresets(); };

  window.previewPreset = function (presetId) {
    state.draftPresetId = presetId;
    const isSame = player.isPlaying && player.currentTrack && player.currentTrack.type === 'preset' && player.currentTrack.presetId === presetId;
    if (isSame) { player.pause(); }
    else {
      const preset = window.MOOD_PRESETS.find((p) => p.id === presetId);
      player.play({
        type: 'preset', presetId,
        cityKey: state.editingCity ? state.editingCity.cityKey : '',
        title: document.getElementById('cm-song-title').value.trim() || presetLabel(preset),
        artist: document.getElementById('cm-song-artist').value.trim() || t('ambientFallback'),
        cityName: state.editingCity ? cityLabel(state.editingCity) : '',
        emoji: preset.emoji,
      });
    }
    renderMoodPresets();
  };

  function updateUploadAudioUI() {
    const nameEl = document.getElementById('cm-upload-audio-name');
    const btn = document.getElementById('btn-preview-upload-audio');
    if (state.draftUploadAudio) { nameEl.textContent = t('audioUploadLoaded', state.draftUploadAudio.fileName); btn.classList.remove('hidden'); }
    else { nameEl.textContent = t('audioUploadEmpty'); btn.classList.add('hidden'); }
  }

  window.previewUploadedSong = function () {
    if (!state.draftUploadAudio) return;
    player.play({
      type: 'upload', cityKey: state.editingCity ? state.editingCity.cityKey : '',
      audioBlob: state.draftUploadAudio.dataUrl,
      title: document.getElementById('cm-song-title').value.trim() || state.draftUploadAudio.fileName.replace(/\.[^.]+$/, ''),
      artist: document.getElementById('cm-song-artist').value.trim() || t('localAudioFallback'),
      cityName: state.editingCity ? cityLabel(state.editingCity) : '',
      emoji: '💿',
    });
  };

  async function playCitySong(country, city, song) {
    if (!song) return;
    const cLabel = countryLabel(country), ctLabel = cityLabel(city);
    if (song.type === 'upload' && song.audioId) {
      const rec = await store.getBlob(song.audioId);
      if (rec && rec.dataUrl) {
        player.play({
          type: 'upload', cityKey: city.cityKey, audioBlob: rec.dataUrl,
          title: song.title || (song.fileName || t('localAudioFallback')).replace(/\.[^.]+$/, ''),
          artist: song.artist || `${cLabel} · ${ctLabel}`, cityName: ctLabel, emoji: '💿',
        });
        return;
      }
    }
    const preset = window.MOOD_PRESETS.find((p) => p.id === song.presetId) || window.MOOD_PRESETS[0];
    player.play({
      type: 'preset', presetId: preset.id, cityKey: city.cityKey,
      title: song.title || presetLabel(preset),
      artist: song.artist || `${cLabel} · ${ctLabel}`, cityName: ctLabel, emoji: preset.emoji,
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
    for (const oldId of state.draftRemovedBlobIds) await store.deleteBlob(oldId);

    const songTitle = document.getElementById('cm-song-title').value.trim();
    const songArtist = document.getElementById('cm-song-artist').value.trim();
    let songObj;
    if (state.draftSongTab === 'upload' && state.draftUploadAudio) {
      if (state.draftUploadAudio.isNew) {
        await store.saveBlob(state.draftUploadAudio.id, {
          kind: 'audio', fileName: state.draftUploadAudio.fileName, dataUrl: state.draftUploadAudio.dataUrl,
        });
        state.draftUploadAudio.isNew = false;
      }
      songObj = { type: 'upload', audioId: state.draftUploadAudio.id, fileName: state.draftUploadAudio.fileName, title: songTitle, artist: songArtist };
    } else {
      songObj = { type: 'preset', presetId: state.draftPresetId, title: songTitle, artist: songArtist };
    }

    const memory = {
      cityKey: city.cityKey, countryId: city.countryId, cityId: city.cityId,
      cityName: city.name, cityNameEn: city.en || '', lng: city.lng, lat: city.lat,
      isCustom: Boolean(city.isCustom), isDemo: false, visited: true,
      travelDate: document.getElementById('cm-date').value || '',
      moodNote: document.getElementById('cm-note').value.trim(),
      song: songObj,
      photos: state.draftPhotos.map((p) => ({ id: p.id, caption: p.caption || '' })),
      updatedAt: Date.now(),
    };

    await store.saveMemory(memory);
    state.memories.set(city.cityKey, memory);
    if (state.draftPhotos.length) state.coverThumbCache.set(city.cityKey, state.draftPhotos[0].thumbUrl || state.draftPhotos[0].dataUrl);
    else state.coverThumbCache.delete(city.cityKey);

    closeCityModal();
    refreshTravelStats();
    if (state.view === 'country' && state.activeCountry && state.activeCountry.id === country.id) renderCountryView();

    playCitySong(country, city, songObj);

    const litCount = getCountryMemories(country.id).length;
    const lvl = getBrightnessLevel(litCount);
    spawnStardustBurst(window.innerWidth / 2, window.innerHeight / 2, lvl >= 3);
    const ctLabel = cityLabel(city), cLabel = countryLabel(country);
    if (lvl === 1) showToast(t('toastLitLv1', ctLabel, cLabel), 3800);
    else if (lvl === 2) showToast(t('toastLitLv2', ctLabel, cLabel), 3800);
    else showToast(t('toastLitLv3', ctLabel, cLabel, litCount), 4200);
  };

  window.unlightCurrentCity = async function () {
    const city = state.editingCity;
    if (!city) return;
    const label = cityLabel(city);
    if (!window.confirm(city.isCustom ? t('confirmDeleteCustom', label) : t('confirmUnlightPreset', label))) return;

    await store.deleteMemory(city.cityKey);
    state.memories.delete(city.cityKey);
    state.coverThumbCache.delete(city.cityKey);

    if (city.isCustom) {
      await store.deleteCustomCity(city.cityKey);
      const list = state.customCitiesByCountry.get(city.countryId) || [];
      const nextList = list.filter((c) => c.cityKey !== city.cityKey);
      if (nextList.length) state.customCitiesByCountry.set(city.countryId, nextList);
      else state.customCitiesByCountry.delete(city.countryId);
    }

    if (player.currentTrack && player.currentTrack.cityKey === city.cityKey) player.stop();

    closeCityModal();
    refreshTravelStats();
    if (state.view === 'country' && state.activeCountry) renderCountryView();
    else renderGlobe(performance.now());
    if (!document.getElementById('memories-drawer').classList.contains('hidden')) openMemoriesDrawer();
    showToast(city.isCustom ? t('toastDeletedCustom', label) : t('toastUnlitPreset', label));
  };

  // ---------------------------------------------------------------------------
  // 15. LIGHTBOX, FOOTPRINTS DRAWER & BACKUP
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
    document.getElementById('lb-counter').textContent = `${state.lightboxIdx + 1} / ${state.draftPhotos.length}`;
  }
  window.stepLightbox = function (d) {
    if (!state.draftPhotos.length) return;
    state.lightboxIdx = (state.lightboxIdx + d + state.draftPhotos.length) % state.draftPhotos.length;
    updateLightboxUI();
  };
  window.closeLightbox = function () { document.getElementById('lightbox-modal').classList.add('hidden'); renderDraftPhotos(); };

  window.openMemoriesDrawer = function () {
    const s = state.stats;
    document.getElementById('drawer-summary').textContent = t('drawerSummary', s.litCountriesCount, s.litCitiesCount, s.totalKm);

    // Mini Cosmic Achievement Stats Banner inside Drawer
    document.getElementById('drawer-stats-banner').innerHTML = s.litCitiesCount ? `
      <div class="rounded-xl bg-gradient-to-r from-amber-400/15 to-sky-400/10 border border-amber-400/35 p-3 flex items-center justify-between gap-2 text-xs">
        <div>
          <div class="font-bold text-amber-200">${s.rank.icon} ${escHtml(s.rank.title)}</div>
          <div class="text-slate-300 mt-0.5">${s.continentsCount}/7 ${state.lang === 'en' ? 'Continents' : '大洲'} · ≈ ${s.earthLoops.toFixed(2)}${state.lang === 'en' ? '× Earth' : ' 圈地球'}</div>
        </div>
        <button onclick="closeMemoriesDrawer(); openShareStudio('orbit');" class="px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold shrink-0">✨ ${escHtml(t('shareStudioBtn'))}</button>
      </div>` : '';

    const allLit = [...state.memories.values()].filter((m) => m.visited).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const listEl = document.getElementById('drawer-list');
    listEl.innerHTML = !allLit.length
      ? `<div class="py-16 text-center space-y-2 text-xs text-slate-400"><div class="text-3xl">🌍</div><div>${escHtml(t('drawerEmpty1'))}</div><div>${escHtml(t('drawerEmpty2'))}</div></div>`
      : allLit.map((m) => {
          const c = state.countryById.get(m.countryId);
          const lvl = getBrightnessLevel(getCountryMemories(m.countryId).length);
          const st = LEVEL_STYLES[lvl];
          const thumb = state.coverThumbCache.get(m.cityKey);
          return `
            <button data-cid="${escHtml(m.countryId)}" data-citykey="${escHtml(m.cityKey)}" class="drawer-mem-btn w-full text-left rounded-xl p-3 bg-slate-900/70 hover:bg-amber-400/12 border border-slate-700/70 hover:border-amber-400/50 transition flex items-center gap-3">
              ${thumb ? `<img src="${thumb}" class="w-16 h-14 rounded-lg object-cover shrink-0 border border-amber-300/30" />` : ''}
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-sm font-bold text-amber-100 truncate">${escHtml(cityLabel(m))} <span class="text-xs font-normal text-slate-400">· ${escHtml(c ? countryLabel(c) : '')}</span></div>
                  <span class="text-[11px] px-2 py-0.5 rounded-full shrink-0 ${st.badgeCls}">${escHtml(I18N[state.lang].lvlLabel[lvl])}</span>
                </div>
                ${m.moodNote ? `<div class="text-xs text-slate-300 truncate">“${escHtml(m.moodNote)}”</div>` : ''}
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span class="truncate">${escHtml(t('drawerPhotosSong', (m.photos || []).length, formatSongLabel(m.song)))}</span>
                  <span class="shrink-0 ml-2">${escHtml(m.travelDate || '')}</span>
                </div>
              </div>
            </button>`;
        }).join('');
    document.getElementById('memories-drawer').classList.remove('hidden');
  };

  window.closeMemoriesDrawer = function () { document.getElementById('memories-drawer').classList.add('hidden'); };
  window.openBackupModal = function () { document.getElementById('backup-modal').classList.remove('hidden'); };
  window.closeBackupModal = function () { document.getElementById('backup-modal').classList.add('hidden'); };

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
    } catch (err) { showToast(t('toastExportFail', err.message)); }
  };

  function initPlayerUI() {
    player.onChange(({ isPlaying, track }) => {
      const mp = document.getElementById('mini-player');
      if (!track) { mp.classList.add('hidden'); return; }
      mp.classList.remove('hidden');
      document.getElementById('mp-title').textContent = track.title || t('ambientFallback');
      document.getElementById('mp-sub').textContent = track.cityName ? `${track.cityName} · ${track.artist || ''}` : (track.artist || '');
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
  // 16. EVENT WIRING & BOOTSTRAP
  // ---------------------------------------------------------------------------
  function bindGlobalInputs() {
    document.getElementById('smart-gps-input').addEventListener('change', (e) => {
      handleSmartGpsFiles(e.target.files);
      e.target.value = '';
    });

    document.getElementById('photo-upload-input').addEventListener('change', (e) => { handlePhotoFiles(e.target.files); e.target.value = ''; });
    const dz = document.getElementById('photo-dropzone');
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('border-amber-400'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('border-amber-400'));
    dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('border-amber-400'); handlePhotoFiles(e.dataTransfer.files); });

    document.getElementById('audio-upload-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      if (file.size > 16 * 1024 * 1024) { showToast(t('toastAudioTooBig')); return; }
      try {
        const dataUrl = await window.readFileAsDataUrl(file);
        state.draftUploadAudio = { id: uid('audio'), fileName: file.name, dataUrl, isNew: true };
        const ti = document.getElementById('cm-song-title');
        if (!ti.value.trim()) ti.value = file.name.replace(/\.[^.]+$/, '');
        updateUploadAudioUI();
        showToast(t('toastAudioLoaded', file.name));
      } catch (err) { showToast(err.message); }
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
      if (country) { enterCountryView(country); setTimeout(() => openCityModalByKey(cityKey), 120); }
    });

    document.getElementById('backup-import-input').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        const bundle = JSON.parse(await file.text());
        await store.importAll(bundle);
        await reloadStoreCache();
        closeBackupModal();
        showToast(t('toastImportDone'));
      } catch (err) { showToast(t('toastImportFail', err.message)); }
    });

    document.getElementById('cc-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') confirmAddCustomCity(); });

    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('lightbox-modal').classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (e.key === 'Escape') {
        if (state.cinemaActive) stopCinematicCruise();
        else if (state.zenMode) toggleZenMode(false);
        else if (!document.getElementById('share-modal').classList.contains('hidden')) closeShareStudio();
        else if (!document.getElementById('custom-city-modal').classList.contains('hidden')) closeCustomCityModal();
        else if (!document.getElementById('city-modal').classList.contains('hidden')) closeCityModal();
        else if (!document.getElementById('memories-drawer').classList.contains('hidden')) closeMemoriesDrawer();
        else if (!document.getElementById('backup-modal').classList.contains('hidden')) closeBackupModal();
        else if (!document.getElementById('fate-card').classList.contains('hidden')) closeFateCard();
        else if (state.view === 'country') exitCountryView();
      }
    });

    window.addEventListener('resize', () => {
      resizeGlobe();
      resizeFx();
      if (state.view === 'country' && state.activeCountry) renderCountryView();
    });
  }

  async function reloadStoreCache() {
    state.memories.clear();
    state.customCitiesByCountry.clear();
    for (const m of await store.getAllMemories()) state.memories.set(m.cityKey, m);
    for (const c of await store.getAllCustomCities()) {
      const arr = state.customCitiesByCountry.get(c.countryId) || [];
      arr.push(c);
      state.customCitiesByCountry.set(c.countryId, arr);
    }
    await hydrateCoverThumbs();
    refreshTravelStats();
    if (state.view === 'country' && state.activeCountry) renderCountryView();
  }

  async function bootstrap() {
    initGeoData();
    initStars();
    resizeGlobe();
    resizeFx();
    await store.init();
    await reloadStoreCache();

    bindGlobeEvents();
    bindCountryViewEvents();
    bindGlobalInputs();
    initSearch();
    initPlayerUI();
    applyLanguageUI();

    // Register offline Service Worker cleanly (HTTPS / localhost only, never error on file://)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    requestAnimationFrame(animateLoop);
  }

  bootstrap();
})();
