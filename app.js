/**
 * Vadim Netesov — V6 Interactive Portfolio
 * - 4-in-a-row uncaptioned 16:9 visual portfolio grid in 100% original colors
 * - Decoupled UI clicks from background crystal shockwaves
 * - Neutral header menu when viewing Hero screen (no active tab on start)
 * - Restrained Litvitskyi contrast-inverting cursor + global cursor light
 * - Strictly 2 font families (Unbounded 800 + Manrope 400/500/700)
 */
(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Pure-Black Artworks for Non-Image Showcase Categories (Zero Guarantees, Unbounded + Manrope only)
  // -------------------------------------------------------------------------
  function makeChannelArtwork(channelName, tagline, formatInfo, accentHex, variant) {
    return `
      <svg class="case-artwork" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${channelName}">
        <defs>
          <radialGradient id="yglow_${variant}" cx="50%" cy="28%" r="55%">
            <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="#050505"/>
        <rect x="44" y="34" width="712" height="382" rx="22" fill="#080808" stroke="rgba(255,255,255,0.12)"/>
        <rect x="64" y="54" width="672" height="154" rx="14" fill="#0d0d0d" stroke="${accentHex}" stroke-opacity="0.55" stroke-width="1.5"/>
        <rect x="64" y="54" width="672" height="154" rx="14" fill="url(#yglow_${variant})"/>
        <text x="400" y="126" text-anchor="middle" fill="#ffffff" font-family="Unbounded, sans-serif" font-size="28" font-weight="800" letter-spacing="2">${channelName}</text>
        <text x="400" y="158" text-anchor="middle" fill="#bdbdbd" font-family="Manrope, sans-serif" font-size="12" font-weight="500" letter-spacing="1.5">${tagline}</text>
        <circle cx="116" cy="264" r="32" fill="#0e0e0e" stroke="${accentHex}" stroke-width="2"/>
        <text x="116" y="270" text-anchor="middle" fill="#ffffff" font-family="Unbounded, sans-serif" font-size="14" font-weight="800">YT</text>
        <text x="166" y="258" fill="#ffffff" font-family="Manrope, sans-serif" font-size="18" font-weight="700">${channelName}</text>
        <text x="166" y="280" fill="#8e8e8e" font-family="Manrope, sans-serif" font-size="13" font-weight="400">${formatInfo}</text>
        <rect x="592" y="245" width="140" height="36" rx="18" fill="${accentHex}"/>
        <text x="662" y="268" text-anchor="middle" fill="#050505" font-family="Manrope, sans-serif" font-size="13" font-weight="700">Подписаться</text>
        <rect x="68" y="318" width="208" height="76" rx="10" fill="#0e0e0e" stroke="rgba(255,255,255,0.10)"/>
        <rect x="296" y="318" width="208" height="76" rx="10" fill="#0e0e0e" stroke="rgba(255,255,255,0.10)"/>
        <rect x="524" y="318" width="208" height="76" rx="10" fill="#0e0e0e" stroke="rgba(255,255,255,0.10)"/>
      </svg>`;
  }

  function makePromoBannerArtwork(offer, sub, cta, accentHex, variant) {
    return `
      <svg class="case-artwork" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${offer}">
        <defs>
          <radialGradient id="bglow_${variant}" cx="78%" cy="32%" r="52%">
            <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="#050505"/>
        <rect width="800" height="450" fill="url(#bglow_${variant})"/>
        <rect x="54" y="42" width="692" height="366" rx="24" fill="rgba(9,9,9,0.82)" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>
        <rect x="90" y="76" width="136" height="28" rx="7" fill="rgba(255,255,255,0.06)" stroke="${accentHex}" stroke-opacity="0.65"/>
        <text x="106" y="95" fill="#ffffff" font-family="Manrope, sans-serif" font-size="12" font-weight="700" letter-spacing="1">CREATIVE #0${variant}</text>
        <text x="90" y="174" fill="#ffffff" font-family="Unbounded, sans-serif" font-size="34" font-weight="800">${offer}</text>
        <text x="90" y="214" fill="#a6a6a6" font-family="Manrope, sans-serif" font-size="16" font-weight="400">${sub}</text>
        <rect x="90" y="316" width="192" height="46" rx="12" fill="${accentHex}"/>
        <text x="186" y="344" text-anchor="middle" fill="#050505" font-family="Manrope, sans-serif" font-size="14" font-weight="700">${cta}</text>
        <g transform="translate(590, 230)">
          <rect x="-78" y="-78" width="156" height="156" rx="26" fill="rgba(255,255,255,0.03)" stroke="${accentHex}" stroke-opacity="0.45" transform="rotate(14)"/>
          <rect x="-60" y="-60" width="120" height="120" rx="18" fill="#0d0d0d" stroke="#ffffff" stroke-width="1.5" transform="rotate(-8)"/>
          <text x="0" y="10" text-anchor="middle" fill="#ffffff" font-family="Unbounded, sans-serif" font-size="26" font-weight="800">PRO</text>
        </g>
      </svg>`;
  }

  function makeAvatarArtwork(monogram, brand, formatLabel, accentHex, variant) {
    return `
      <svg class="case-artwork" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${brand}">
        <defs>
          <radialGradient id="aglow_${variant}" cx="50%" cy="50%" r="45%">
            <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="#050505"/>
        <rect width="800" height="450" fill="url(#aglow_${variant})"/>
        <g stroke="rgba(255,255,255,0.04)" stroke-width="1">
          <circle cx="400" cy="216" r="175" fill="none"/>
          <circle cx="400" cy="216" r="134" fill="none"/>
        </g>
        <rect x="278" y="94" width="244" height="244" rx="${variant === 1 ? 58 : 122}" fill="#0a0a0a" stroke="${accentHex}" stroke-opacity="0.7" stroke-width="2"/>
        <circle cx="400" cy="216" r="94" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)"/>
        <text x="400" y="234" text-anchor="middle" fill="#ffffff" font-family="Unbounded, sans-serif" font-size="48" font-weight="800" letter-spacing="-2">${monogram}</text>
        <text x="400" y="396" text-anchor="middle" fill="#b0b0b0" font-family="Manrope, sans-serif" font-size="13" font-weight="500" letter-spacing="1.5">${brand} • ${formatLabel}</text>
      </svg>`;
  }

  // -------------------------------------------------------------------------
  // 2. Portfolio Format Registry & Majestic Categories (Easy to Edit / Extend)
  // -------------------------------------------------------------------------
  // Supported formats for future uploads: set `format` on any item or `defaultFormat` on any folder.
  // Built-in keys: '16:9', '1:1', '4:3', '4:5', '9:16', 'wide' (custom 'W:H' strings also auto-work).
  const PORTFOLIO_FORMATS = {
    '16:9':      { aspect: '16 / 9',     ratio: 16 / 9,     fit: 'cover' },
    '1:1':       { aspect: '1 / 1',      ratio: 1,          fit: 'cover' },
    '3:4':       { aspect: '3 / 4',      ratio: 3 / 4,      fit: 'cover' },
    '4:3':       { aspect: '4 / 3',      ratio: 4 / 3,      fit: 'cover' },
    '4:5':       { aspect: '4 / 5',      ratio: 4 / 5,      fit: 'cover' },
    '9:16':      { aspect: '9 / 16',     ratio: 9 / 16,     fit: 'cover' },
    'wide':      { aspect: '16 / 9',     ratio: 16 / 9,     fit: 'contain' },
    'yt-banner': { aspect: '1920 / 318', ratio: 1920 / 318, fit: 'cover', ultrawide: true },
    'vk-banner': { aspect: '1920 / 641', ratio: 1920 / 641, fit: 'cover', ultrawide: true }
  };

  function resolveItemFormat(item, folderMeta) {
    const rawKey = item?.format || (item?.wideContain ? 'wide' : null) || folderMeta?.defaultFormat || '16:9';
    if (PORTFOLIO_FORMATS[rawKey]) {
      return { key: rawKey, ...PORTFOLIO_FORMATS[rawKey] };
    }
    const match = typeof rawKey === 'string' && rawKey.match(/^\s*(\d+(?:\.\d+)?)\s*[:/]\s*(\d+(?:\.\d+)?)\s*$/);
    if (match) {
      const w = parseFloat(match[1]);
      const h = parseFloat(match[2]);
      if (w > 0 && h > 0) {
        return { key: rawKey, aspect: `${w} / ${h}`, ratio: w / h, fit: 'cover' };
      }
    }
    return { key: '16:9', ...PORTFOLIO_FORMATS['16:9'] };
  }

  // @PORTFOLIO_FOLDERS_START
  const PORTFOLIO_FOLDERS = [
    {
      id: "previews",
      name: "Превью",
      subtitle: "Обложки для видео",
      defaultFormat: "16:9",
      gridColumns: 4,
      accentRgb: "34, 197, 94",
      accentHex: "#22c55e",
      tabBlur: 0.7,
      tabThumb: "./portfolio/previews/danil1-dum.webp"
    },
    {
      id: "youtube",
      name: "Оформление Ютуба",
      subtitle: "Шапки каналов",
      defaultFormat: "yt-banner",
      gridColumns: 2,
      accentRgb: "236, 72, 153",
      accentHex: "#ec4899",
      tabBlur: 0.7,
      tabThumb: "./portfolio/youtube/yt-3-elfin4ik.webp"
    },
    {
      id: "vk",
      name: "Оформление ВК",
      subtitle: "Дизайн групп",
      defaultFormat: "vk-banner",
      gridColumns: 2,
      accentRgb: "89, 0, 255",
      accentHex: "#5900ff",
      tabBlur: 0.7,
      tabThumb: "./portfolio/vk/vk-9.webp"
    },
    {
      id: "banners",
      name: "Рекламные баннеры",
      subtitle: "Посты и креативы",
      defaultFormat: "16:9",
      gridColumns: 4,
      accentRgb: "250, 204, 21",
      accentHex: "#facc15",
      tabBlur: 0.7,
      tabThumb: "./portfolio/banners/banner-4-pila.webp"
    },
    {
      id: "avatars",
      name: "Аватарки",
      subtitle: "Для соцсетей",
      defaultFormat: "16:9",
      gridColumns: 5,
      accentRgb: "255, 255, 255",
      accentHex: "#ffffff",
      tabBlur: 0.7,
      tabThumb: "./portfolio/avatars/8.webp"
    }
  ];
  // @PORTFOLIO_FOLDERS_END

  const FOLDER_MAP = Object.fromEntries(PORTFOLIO_FOLDERS.map((f) => [f.id, f]));

  // -------------------------------------------------------------------------
  // 3. Portfolio Items — 4 Real Uploaded Previews First (Fit in 1 Row of 4!)
  // -------------------------------------------------------------------------
  // @PORTFOLIO_ITEMS_START
  const PORTFOLIO_ITEMS = [
    {
      id: "previews-upload-1797754580025-bb0t",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Данил1 Дум",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/danil1-dum.webp"
    },
    {
      id: "previews-upload-1798361635704-g86w",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Артём Ериден2",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/arte-m-eriden2.webp"
    },
    {
      id: "previews-upload-1797754608778-uaoo",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "без антены",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/bez-anteny.webp"
    },
    {
      id: "previews-upload-1797754580146-m687",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "пожиратель сваги 15",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/pozhiratel-svagi-15.webp"
    },
    {
      id: "previews-upload-1797754599751-7obi",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Колда копия",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/kolda-kopiya.webp"
    },
    {
      id: "previews-upload-1797754621188-rmfc",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "АндрейПомидор3",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/andrei-pomidor3.webp"
    },
    {
      id: "previews-upload-1797754650214-g7wz",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "ytCorzon18.1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/ytcorzon18-1.webp"
    },
    {
      id: "previews-upload-1797754093437-ff51",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "avitopozitiv4",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/avitopozitiv4.webp"
    },
    {
      id: "previews-upload-1797753534953-9hh0",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "АндрейПомидор1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/andrei-pomidor1.webp"
    },
    {
      id: "previews-upload-1797753534183-93in",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Памич7",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/pamich7.webp"
    },
    {
      id: "previews-upload-1797754626736-v9py",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "КИВИ5",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/kivi5.webp"
    },
    {
      id: "previews-upload-1797753644833-wo47",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "пожиратель сваги 13",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/pozhiratel-svagi-13.webp"
    },
    {
      id: "previews-upload-1797753534398-xha0",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "BlackSpal6",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/blackspal6.webp"
    },
    {
      id: "prev-real-12",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Превью «Глазами старичка»",
      badge: "1920×1080 • APEX LEGENDS",
      imageUrl: "./portfolio/previews/preview-12-apex.webp",
      story: "Насыщенная игровая обложка с трёхуровневой композицией героев, неоновыми акцентами и фактурным заголовком во всю ширину кадра.",
      deliverables: [
        "Сборка героев и динамичных элементов переднего плана",
        "Неоновое освещение и работа с глубиной кадра",
        "Фактурная типографика с объёмной тенью"
      ]
    },
    {
      id: "previews-upload-1797753451827-fwvh",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Каракуля1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/karakulya1.webp"
    },
    {
      id: "previews-upload-1797753776217-0si5",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "avitopozitiv9",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/avitopozitiv9.webp"
    },
    {
      id: "prev-real-10",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Превью «Самая быстрая BMW в мире!»",
      badge: "1920×1080 • AUTO",
      imageUrl: "./portfolio/previews/preview-10-bmw.webp",
      story: "Автомобильное превью с динамикой трека, дымом из-под колёс, портретами ведущих по краям и крупным заголовком в центре.",
      deliverables: [
        "Ретушь автомобиля и проработка движения трека",
        "Интеграция портретов ведущих в единое освещение",
        "Контрастная двухцветная типографика"
      ]
    },
    {
      id: "previews-upload-1797753534507-vat2",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "МихаилР1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/mihailr1.webp"
    },
    {
      id: "previews-upload-1797753534728-rtxg",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "BlackSpal5",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/blackspal5.webp"
    },
    {
      id: "previews-upload-1797753534614-u3c1",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "avitopozitiv11",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/avitopozitiv11.webp"
    },
    {
      id: "previews-upload-1797753644724-m033",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Вальха2.1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/valha2-1.webp"
    },
    {
      id: "previews-upload-1797753776360-hr81",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Савелий1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/savelii-1.webp"
    },
    {
      id: "previews-upload-1797753800810-u3tg",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Кирилл2",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/kirill2.webp"
    },
    {
      id: "previews-upload-1797753645166-43rl",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "апс",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/aps.webp"
    },
    {
      id: "previews-upload-1797754347460-9vbi",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "Чифтейн4201 мир танков1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/chiftei-n4201-mir-tankov1.webp"
    },
    {
      id: "previews-upload-1797754397071-o29m",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "avitoVladimir1.1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/avitovladimir1-1.webp"
    },
    {
      id: "previews-upload-1797754347681-d8g8",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "вышибулкин3 не заходи 1",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/vyshibulkin3-ne-zahodi-1.webp"
    },
    {
      id: "previews-upload-1797753700822-6w4b",
      folderId: "previews",
      folderLabel: "ПРЕВЬЮ",
      year: "2026",
      title: "пожиратель сваги 14",
      badge: "16:9",
      format: "16:9",
      imageUrl: "./portfolio/previews/pozhiratel-svagi-14.webp"
    },
    {
      id: "vk-real-1",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #1",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-1.webp"
    },
    {
      id: "vk-real-2",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #2",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-2.webp"
    },
    {
      id: "vk-real-7",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #7",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-7.webp"
    },
    {
      id: "vk-real-3",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #3",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-3.webp"
    },
    {
      id: "vk-real-5",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #5",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-5.webp"
    },
    {
      id: "vk-real-6",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #6",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-6.webp"
    },
    {
      id: "vk-real-4",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #4",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-4.webp"
    },
    {
      id: "vk-real-8",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #8",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-8.webp"
    },
    {
      id: "vk-real-9",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #9",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-9.webp"
    },
    {
      id: "vk-real-10",
      folderId: "vk",
      folderLabel: "ОФОРМЛЕНИЕ ВК",
      year: "2026",
      title: "Оформление сообщества ВК — Кейс #10",
      badge: "VK COVER",
      format: "vk-banner",
      imageUrl: "./portfolio/vk/vk-10.webp"
    },
    {
      id: "yt-real-1-vrusher",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала VRUSHER — Большие челленджи",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-1-vrusher.webp"
    },
    {
      id: "yt-real-2-billiard",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала «Анатомия Бильярда»",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-2-billiard.webp"
    },
    {
      id: "yt-real-3-elfin4ik",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала ELFIN4IK — Игровые стримы",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-3-elfin4ik.webp"
    },
    {
      id: "yt-real-4-vladoos",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала VLADOOS",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-4-vladoos.webp"
    },
    {
      id: "yt-real-5-already",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала ALREADY",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-5-already.webp"
    },
    {
      id: "yt-real-6-saru",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала SARU",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-6-saru.webp"
    },
    {
      id: "yt-real-7-snova-sasha",
      folderId: "youtube",
      folderLabel: "ОФОРМЛЕНИЕ ЮТУБА",
      year: "2026",
      title: "Шапка YouTube-канала «Снова Саша»",
      badge: "YOUTUBE BANNER",
      format: "yt-banner",
      imageUrl: "./portfolio/youtube/yt-7-snova-sasha.webp"
    },
    {
      id: "banners-upload-1797753316076-wg2j",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "avitoMihailAuto2",
      badge: "9:16",
      format: "9:16",
      matchHeight34: true,
      imageUrl: "./portfolio/banners/avitomihailauto2.webp"
    },
    {
      id: "banners-split-1797753275761-0",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Рекламный баннер — Дмитрий Науменко #1",
      badge: "3:4",
      format: "3:4",
      imageUrl: "./portfolio/banners/banner-1-naumenko.webp"
    },
    {
      id: "banner-real-4-pila",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Инфографика товара — Мини-пила",
      badge: "INFOGRAPHICS • 3:4",
      format: "3:4",
      imageUrl: "./portfolio/banners/banner-4-pila.webp"
    },
    {
      id: "banner-real-7-malushev",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Вертикальный рекламный баннер — Роман Малушев",
      badge: "BANNER • 9:16",
      format: "9:16",
      matchHeight34: true,
      imageUrl: "./portfolio/banners/banner-7-malushev.webp"
    },
    {
      id: "banners-upload-1797754873634-v31s",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "розыгрыш ко дню 14 февраля",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/banners/rozygrysh-ko-dnyu-14-fevralya.webp"
    },
    {
      id: "banner-real-6-ardor-mouse",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Инфографика товара — Мышь Ardor",
      badge: "INFOGRAPHICS • 3:4",
      format: "3:4",
      imageUrl: "./portfolio/banners/banner-6-ardor-mouse.webp"
    },
    {
      id: "banner-real-2-zeekr-gtarp",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Рекламный баннер — Конкурс Zeekr GTA RP",
      badge: "BANNER • 3:4",
      format: "3:4",
      imageUrl: "./portfolio/banners/banner-2-zeekr-gtarp.webp"
    },
    {
      id: "banner-real-10-shootersound",
      folderId: "banners",
      folderLabel: "РЕКЛАМНЫЕ БАННЕРЫ",
      year: "2026",
      title: "Рекламный баннер — ShooterSound",
      badge: "BANNER • 1:1",
      format: "1:1",
      imageUrl: "./portfolio/banners/banner-10-shootersound.webp"
    },
    {
      id: "avatars-upload-1797745944677-qajy",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "8",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/8.webp"
    },
    {
      id: "avatars-upload-1797745944826-44da",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "7",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/7.webp"
    },
    {
      id: "avatars-upload-1797745945205-b415",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "4",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/4.webp"
    },
    {
      id: "avatars-upload-1797745945318-h7wv",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "3",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/3.webp"
    },
    {
      id: "avatars-upload-1797745944971-spa6",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "6",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/6.webp"
    },
    {
      id: "avatars-upload-1797746272016-1k9j",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "Забелин1.1",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/zabelin1-1.webp"
    },
    {
      id: "avatars-upload-1797745868812-1aeh",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "Арсентий11 копия",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/arsentii-11-kopiya.webp"
    },
    {
      id: "avatars-upload-1797746348621-5b6w",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "DZe474iAHjKMliDDUdPlmcCkmNMCo2MRu1wRboRrAdVn8xdyRO6xTXHSKhOCONftv4kJ4O295MLtC5 MWq8n2jTIaiaMZw",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/dze474iahjkmliddudplmcckmnmco2mru1wrborradvn8xdy.webp"
    },
    {
      id: "avatars-upload-1797745945090-4t3u",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "5",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/5.webp"
    },
    {
      id: "avatars-upload-1797745945431-aknr",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "2",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/2.webp"
    },
    {
      id: "avatars-upload-1797745869282-d9vz",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "Максим Колесников2",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/maksim-kolesnikov2.webp"
    },
    {
      id: "avatars-upload-1797746317974-2yzf",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "Марат о4карик3",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/marat-o4karik3.webp"
    },
    {
      id: "avatars-upload-1797745945554-vu6e",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "1",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/1.webp"
    },
    {
      id: "avatars-upload-1797745869400-cn06",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "Маятник4",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/mayatnik4.webp"
    },
    {
      id: "avatars-upload-1797746348720-mqq1",
      folderId: "avatars",
      folderLabel: "АВАТАРКИ",
      year: "2026",
      title: "uE9Zb8ZrASu736p95pZuPe7kGAqK6RdV2kXq1iWcLE3zKqILEmn15f3063nbiA7qGFZjfAiSkdHra8NEIw1tKdlEOGdp Q",
      badge: "1:1",
      format: "1:1",
      imageUrl: "./portfolio/avatars/ue9zb8zrasu736p95pzupe7kgaqk6rdv2kxq1iwcle3zkqil.webp"
    }
  ];
  // @PORTFOLIO_ITEMS_END

  // -------------------------------------------------------------------------
  // 4. Render Sculpted Majestic Tabs & Collapsible 4-Column Uncaptioned Works Grid
  // -------------------------------------------------------------------------
  const foldersGrid = document.getElementById('folders-grid');
  const portfolioDrawer = document.getElementById('portfolio-drawer');
  const portfolioDrawerMask = document.getElementById('portfolio-drawer-mask');
  const portfolioDrawerInner = document.getElementById('portfolio-drawer-inner');
  const portfolioGrid = document.getElementById('portfolio-grid');
  const portfolioSectionEl = document.getElementById('portfolio');

  // All portfolio categories start closed by default
  let activeFolderId = null;
  let switchTimer = null;
  let settleTimer = null;
  let portfolioBatchObserver = null;
  const PORTFOLIO_BATCH_SIZE = 36;

  const DRAWER_EASE_OPEN = 'cubic-bezier(0.28, 0.08, 0.22, 1)';
  const DRAWER_EASE_ROW = 'cubic-bezier(0.28, 0.06, 0.2, 1)';
  const DRAWER_EASE_REVIEWS_OPEN = 'cubic-bezier(0.32, 0.04, 0.2, 1)';
  const DRAWER_EASE_REVIEWS_ROW = 'cubic-bezier(0.32, 0.04, 0.2, 1)';
  const DRAWER_EASE_CLOSE = 'cubic-bezier(0.32, 0.04, 0.22, 1)';
  const DRAWER_EASE_REVIEWS_CLOSE = 'cubic-bezier(0.36, 0, 0.22, 1)';
  const DRAWER_EASE_FADE_OUT = 'cubic-bezier(0.32, 0, 0.24, 1)';

  function makeCubicBezierEasing(x1, y1, x2, y2) {
    const sampleX = (t) => (((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t + 3 * x1) * t;
    const sampleDX = (t) => (3 * (1 - 3 * x2 + 3 * x1) * t + 2 * (3 * x2 - 6 * x1)) * t + 3 * x1;
    const sampleY = (t) => (((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t + 3 * y1) * t;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const dx = sampleDX(t);
        if (Math.abs(dx) < 1e-6) break;
        t -= (sampleX(t) - x) / dx;
      }
      if (t < 0 || t > 1) {
        let lo = 0;
        let hi = 1;
        t = x;
        for (let i = 0; i < 12; i++) {
          const sx = sampleX(t);
          if (Math.abs(sx - x) < 1e-5) break;
          if (sx < x) lo = t;
          else hi = t;
          t = (lo + hi) * 0.5;
        }
      }
      return sampleY(Math.max(0, Math.min(1, t)));
    };
  }

  const easeReviewsCloseScroll = makeCubicBezierEasing(0.36, 0, 0.22, 1);

  function collectVisualRows(gridEl, cardSelector) {
    if (!gridEl) return { rows: [], avgRowH: 180 };
    const cards = Array.from(gridEl.querySelectorAll(cardSelector));
    if (!cards.length) return { rows: [], avgRowH: 180 };
    // Single batched layout read to group cards into exact visual rows (works across mobile tail rows too)
    const rects = new Array(cards.length);
    for (let i = 0; i < cards.length; i++) {
      rects[i] = cards[i].getBoundingClientRect();
    }
    const rows = [];
    const rowTops = [];
    let heightSum = 0;
    for (let i = 0; i < cards.length; i++) {
      const top = rects[i].top;
      let rowIdx = -1;
      for (let r = rows.length - 1; r >= 0; r--) {
        if (Math.abs(top - rowTops[r]) <= 14) {
          rowIdx = r;
          break;
        }
      }
      if (rowIdx === -1) {
        rowIdx = rows.length;
        rows.push([]);
        rowTops.push(top);
        heightSum += rects[i].height;
      }
      rows[rowIdx].push(cards[i]);
    }
    const avgRowH = rows.length > 0 ? Math.max(48, heightSum / rows.length) : 180;
    return { rows, avgRowH };
  }

  const MAX_STAGGER_ROWS = 12;

  function computeRowStaggerPlan(heightPx, rowCount, isMob, isReviews = false) {
    const safeH = Math.max(0, heightPx);
    const safeRows = Math.max(1, rowCount);
    const cappedRows = Math.min(safeRows, MAX_STAGGER_ROWS);

    // Strictly uniform per-row cadence across every folder regardless of item count or card aspect ratio
    const rowStepMs = isReviews ? (isMob ? 130 : 135) : 115;
    const rowFadeDur = isReviews ? (isMob ? 780 : 760) : (isMob ? 660 : 640);
    const lastRowStart = (cappedRows - 1) * rowStepMs;
    const lastRowEnd = lastRowStart + rowFadeDur;

    const pxPerSec = isReviews ? (isMob ? 680 : 1180) : (isMob ? 640 : 1150);
    const baseMs = isReviews ? (isMob ? 560 : 540) : (isMob ? 420 : 380);
    const byHeight = baseMs + (safeH / pxPerSec) * 1000;
    const minOpen = isReviews ? (isMob ? 1050 : 1080) : (isMob ? 600 : 560);
    const maxOpen = isReviews ? (isMob ? 1850 : 1820) : (isMob ? 1720 : 1680);
    const drawerDur = Math.round(
      Math.max(minOpen, Math.min(maxOpen, Math.max(byHeight, lastRowStart + Math.round(rowFadeDur * 0.92))))
    );
    return { drawerDur, rowStepMs, rowFadeDur, lastRowEnd };
  }

  function computeSwitchHeightDuration(deltaAbsPx) {
    const safeD = Math.max(0, deltaAbsPx);
    return Math.round(Math.max(540, Math.min(1380, 400 + (safeD / 1150) * 1000)));
  }

  function computeDrawerCloseDuration(heightPx, isMob, isReviews = false) {
    const safeH = Math.max(0, heightPx);
    if (isReviews) {
      const base = isMob ? 480 : 500;
      const pxPerSec = isMob ? 1320 : 1800;
      return Math.round(Math.max(isMob ? 780 : 840, Math.min(isMob ? 1320 : 1380, base + (safeH / pxPerSec) * 1000)));
    }
    const base = isMob ? 320 : 290;
    const pxPerSec = isMob ? 880 : 1520;
    return Math.round(Math.max(isMob ? 460 : 420, Math.min(isMob ? 1180 : 1100, base + (safeH / pxPerSec) * 1000)));
  }

  function computeMobilePortfolioOpenDuration(heightPx) {
    const safeH = Math.max(0, heightPx);
    return Math.round(Math.max(480, Math.min(1180, 340 + (safeH / 820) * 1000)));
  }

  function snapshotCardPoses(gridEl, cardSelector) {
    if (!gridEl) return [];
    const cards = gridEl.querySelectorAll(cardSelector);
    if (!cards.length) return [];
    const poses = new Array(cards.length);
    for (let i = 0; i < cards.length; i++) {
      const el = cards[i];
      const cs = getComputedStyle(el);
      const op = parseFloat(cs.opacity);
      const tr = cs.transform;
      poses[i] = {
        el,
        opacity: Number.isFinite(op) ? op : 1,
        transform: tr && tr !== 'none' ? tr : 'translate3d(0, 0px, 0)'
      };
    }
    return poses;
  }

  function animateSnapshotIn(cardPoses, duration, animsOut) {
    if (!cardPoses || !cardPoses.length) return;
    const dur = Math.max(180, Math.round(duration * 0.78));
    for (let i = 0; i < cardPoses.length; i++) {
      const p = cardPoses[i];
      if (p.opacity >= 0.99 && p.transform === 'translate3d(0, 0px, 0)') continue;
      animsOut.push(
        p.el.animate(
          [
            { opacity: p.opacity, transform: p.transform },
            { opacity: 1, transform: 'translate3d(0, 0px, 0)' }
          ],
          { duration: dur, easing: DRAWER_EASE_ROW, fill: 'forwards' }
        )
      );
    }
  }

  function animateSnapshotOut(cardPoses, duration, isMob, animsOut, easingStr) {
    if (!cardPoses || !cardPoses.length) return;
    const fadeDur = Math.max(200, Math.round(duration * 0.74));
    const liftPx = isMob ? -8 : -10;
    for (let i = 0; i < cardPoses.length; i++) {
      const p = cardPoses[i];
      if (p.opacity <= 0.01) {
        animsOut.push(
          p.el.animate([{ opacity: 0 }, { opacity: 0 }], { duration, fill: 'forwards' })
        );
      } else {
        animsOut.push(
          p.el.animate(
            [
              { opacity: p.opacity, transform: p.transform },
              { opacity: 0, transform: `translate3d(0, ${liftPx}px, 0)` }
            ],
            { duration: fadeDur, easing: easingStr, fill: 'forwards' }
          )
        );
      }
    }
  }

  function animateRowsStaggerIn(rows, plan, isMob, animsOut, isReviews = false) {
    let lastAnim = null;
    if (!rows || !rows.length) return lastAnim;
    const yOffset = isReviews ? (isMob ? 22 : 26) : (isMob ? 20 : 24);
    const startScale = isReviews ? 0.985 : (isMob ? 0.982 : 0.978);
    const rowEase = isReviews ? DRAWER_EASE_REVIEWS_ROW : DRAWER_EASE_ROW;
    const maxIdx = MAX_STAGGER_ROWS - 1;
    for (let r = 0; r < rows.length; r++) {
      const delay = Math.min(r, maxIdx) * plan.rowStepMs;
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        const anim = row[c].animate(
          [
            { opacity: 0, transform: `translate3d(0, ${yOffset}px, 0) scale(${startScale})` },
            { opacity: 1, transform: 'translate3d(0, 0px, 0) scale(1)' }
          ],
          {
            duration: plan.rowFadeDur,
            delay,
            easing: rowEase,
            fill: 'both'
          }
        );
        animsOut.push(anim);
        lastAnim = anim;
      }
    }
    return lastAnim;
  }

  function animateRowsStaggerOut(rows, duration, isMob, animsOut, easingStr) {
    if (!rows || rows.length <= 1) return;
    const totalRows = rows.length;
    const spread = Math.min(isMob ? 240 : 260, Math.round(duration * 0.28));
    const fadeDur = Math.max(220, Math.round(duration * 0.56));
    const liftPx = isMob ? -8 : -10;
    for (let r = 0; r < totalRows; r++) {
      const revIdx = totalRows - 1 - r;
      const delay = totalRows > 1 ? Math.round((revIdx / (totalRows - 1)) * spread) : 0;
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        const anim = row[c].animate(
          [
            { opacity: 1, transform: 'translate3d(0, 0px, 0)' },
            { opacity: 0, transform: `translate3d(0, ${liftPx}px, 0)` }
          ],
          {
            duration: fadeDur,
            delay,
            easing: easingStr,
            fill: 'forwards'
          }
        );
        animsOut.push(anim);
      }
    }
  }

  let activePortfolioAnims = [];
  let activePortfolioBelowEls = [];
  let isPortfolioAnimating = false;
  let activeReviewsAnims = [];
  let activeReviewsBelowEls = [];
  let isReviewsAnimating = false;
  let isBodyScrollLocked = false;
  let crystalResumeTimer = null;
  let folderSwitchToken = 0;
  let reviewsDrawerToken = 0;

  function isAnyDrawerAnimating() {
    return isPortfolioAnimating || isReviewsAnimating;
  }

  function getComputedTranslateY(el) {
    if (!el) return 0;
    const tr = getComputedStyle(el).transform;
    if (!tr || tr === 'none') return 0;
    if (typeof DOMMatrixReadOnly === 'function') {
      try {
        return new DOMMatrixReadOnly(tr).m42 || 0;
      } catch (_) {}
    }
    const m3d = tr.match(/^matrix3d\(([^)]+)\)$/);
    if (m3d) {
      const parts = m3d[1].split(',');
      return parseFloat(parts[13]) || 0;
    }
    const m2d = tr.match(/^matrix\(([^)]+)\)$/);
    if (m2d) {
      const parts = m2d[1].split(',');
      return parseFloat(parts[5]) || 0;
    }
    return 0;
  }

  function getComputedOpacity(el) {
    if (!el) return 1;
    const val = parseFloat(getComputedStyle(el).opacity);
    return Number.isFinite(val) ? val : 1;
  }

  function getElementsBelowPortfolioDrawer() {
    const list = [];
    if (portfolioDrawer && portfolioDrawer.parentElement === foldersGrid) {
      let sib = portfolioDrawer.nextElementSibling;
      while (sib) {
        list.push(sib);
        sib = sib.nextElementSibling;
      }
    }
    let sec = portfolioSectionEl ? portfolioSectionEl.nextElementSibling : null;
    while (sec) {
      list.push(sec);
      sec = sec.nextElementSibling;
    }
    return list;
  }

  function clearInlineDrawerPose(maskEl, innerEl, belowEls) {
    if (maskEl) {
      maskEl.style.transform = '';
      maskEl.style.willChange = '';
    }
    if (innerEl) {
      innerEl.style.transform = '';
      innerEl.style.opacity = '';
      innerEl.style.willChange = '';
    }
    if (belowEls) {
      for (let i = 0; i < belowEls.length; i++) {
        belowEls[i].style.transform = '';
        belowEls[i].style.willChange = '';
      }
    }
  }

  function cancelPortfolioAnimations(finalizeState = false) {
    clearTimeout(switchTimer);
    clearTimeout(settleTimer);
    if (finalizeState) {
      folderSwitchToken += 1;
    }
    for (let i = 0; i < activePortfolioAnims.length; i++) {
      try {
        activePortfolioAnims[i].cancel();
      } catch (_) {}
    }
    activePortfolioAnims = [];
    clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, activePortfolioBelowEls);
    activePortfolioBelowEls = [];
    isPortfolioAnimating = false;
    if (portfolioDrawer) {
      portfolioDrawer.style.minHeight = '';
      portfolioDrawer.classList.remove('is-animating');
      if (finalizeState) {
        if (activeFolderId !== null) {
          if (portfolioGrid && portfolioGrid.dataset.folderId !== activeFolderId) {
            syncPortfolioDrawerPosition();
            renderPortfolioItems();
          }
          portfolioDrawer.classList.add('is-open', 'is-settled');
          portfolioDrawer.setAttribute('aria-hidden', 'false');
          portfolioDrawer.inert = false;
        } else {
          portfolioDrawer.classList.remove('is-open', 'is-settled');
          portfolioDrawer.setAttribute('aria-hidden', 'true');
          portfolioDrawer.inert = true;
          disconnectPortfolioBatchObserver();
          if (foldersGrid && portfolioDrawer.parentElement === foldersGrid) {
            foldersGrid.insertAdjacentElement('afterend', portfolioDrawer);
          }
          if (portfolioGrid) {
            portfolioGrid.innerHTML = '';
            portfolioGrid.dataset.folderId = '';
          }
        }
      }
    }
  }

  function waitBriefTopDecode(containerEl, maxCount = 6, timeoutMs = 42) {
    if (!containerEl) return Promise.resolve();
    const imgs = containerEl.querySelectorAll('.case-preview img');
    const limit = Math.min(imgs.length, maxCount);
    const pending = [];
    for (let i = 0; i < limit; i++) {
      const img = imgs[i];
      if (typeof img.decode === 'function') {
        pending.push(img.decode().catch(() => {}));
      }
    }
    if (!pending.length) return Promise.resolve();
    return Promise.race([
      Promise.all(pending),
      new Promise((resolve) => setTimeout(resolve, timeoutMs))
    ]);
  }

  function waitNextPaintFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }

  function disconnectPortfolioBatchObserver() {
    if (portfolioBatchObserver) {
      portfolioBatchObserver.disconnect();
      portfolioBatchObserver = null;
    }
  }

  let itemsByFolderMap = new Map();
  let itemByIdMap = new Map();
  let indexedItemsLength = -1;

  function rebuildPortfolioIndexes() {
    itemsByFolderMap = new Map();
    itemByIdMap = new Map();
    for (let i = 0; i < PORTFOLIO_ITEMS.length; i++) {
      const item = PORTFOLIO_ITEMS[i];
      itemByIdMap.set(item.id, item);
      let bucket = itemsByFolderMap.get(item.folderId);
      if (!bucket) {
        bucket = [];
        itemsByFolderMap.set(item.folderId, bucket);
      }
      bucket.push(item);
    }
    indexedItemsLength = PORTFOLIO_ITEMS.length;
  }

  function ensurePortfolioIndexes() {
    if (indexedItemsLength !== PORTFOLIO_ITEMS.length) {
      rebuildPortfolioIndexes();
    }
  }

  function getVisibleItems() {
    if (!activeFolderId) return [];
    ensurePortfolioIndexes();
    return itemsByFolderMap.get(activeFolderId) || [];
  }

  function escapeFolderHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function syncPortfolioDrawerPosition() {
    if (!portfolioDrawer || !foldersGrid) return;
    if (isMobileViewport() && activeFolderId) {
      const activeTab = foldersGrid.querySelector(`.majestic-tab[data-folder-id="${activeFolderId}"]`);
      if (activeTab && portfolioDrawer.previousElementSibling !== activeTab) {
        const wasOpen = portfolioDrawer.classList.contains('is-open');
        const prevTop = wasOpen ? activeTab.getBoundingClientRect().top : 0;
        activeTab.insertAdjacentElement('afterend', portfolioDrawer);
        if (wasOpen) {
          const deltaY = activeTab.getBoundingClientRect().top - prevTop;
          if (Math.abs(deltaY) > 1) {
            window.scrollBy(0, deltaY);
          }
        }
      }
      return;
    }
    if (!isMobileViewport() && portfolioDrawer.parentElement === foldersGrid) {
      foldersGrid.insertAdjacentElement('afterend', portfolioDrawer);
    }
  }

  function renderFolders() {
    if (!foldersGrid) return;
    rebuildPortfolioIndexes();
    if (portfolioDrawer && portfolioDrawer.parentElement === foldersGrid) {
      foldersGrid.insertAdjacentElement('afterend', portfolioDrawer);
    }
    foldersGrid.innerHTML = PORTFOLIO_FOLDERS.map((folder) => {
      const isActive = activeFolderId === folder.id;
      const tabBlur = Number.isFinite(Number(folder.tabBlur)) ? Math.max(0, Math.min(20, Number(folder.tabBlur))) : 2;
      return `
        <button
          type="button"
          class="majestic-tab spotlight-surface ${isActive ? 'active' : ''}"
          style="--accent-rgb: ${folder.accentRgb}; --tab-art-blur: ${tabBlur}px;"
          role="tab"
          aria-selected="${isActive}"
          aria-expanded="${isActive}"
          data-folder-id="${folder.id}"
        >
          <img src="${toPortfolioThumbUrl(folder.tabThumb)}" alt="" class="majestic-tab-art" aria-hidden="true" draggable="false" loading="lazy" decoding="async" fetchpriority="low" />
          <div class="majestic-tab-body">
            <div class="majestic-tab-title">${escapeFolderHtml(folder.name)}</div>
            <div class="majestic-tab-sub">${escapeFolderHtml(folder.subtitle)}</div>
          </div>
          <span class="majestic-tab-ring" aria-hidden="true"></span>
        </button>
      `;
    }).join('');
    syncPortfolioDrawerPosition();
  }

  function updateFolderActiveStates() {
    if (!foldersGrid) return;
    foldersGrid.querySelectorAll('.majestic-tab').forEach((tab) => {
      const isActive = tab.dataset.folderId === activeFolderId;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('aria-expanded', String(isActive));
    });
  }

  const prewarmedThumbUrls = new Set();
  const prewarmedFolders = new Set();
  let tabHoverPrewarmTimer = null;

  function isConstrainedNetwork() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    if (conn.saveData) return true;
    const type = conn.effectiveType;
    return type === 'slow-2g' || type === '2g';
  }

  function toPortfolioThumbUrl(url) {
    if (typeof url === 'string' && url.startsWith('./portfolio/')) {
      return url.replace('./portfolio/', './portfolio-thumbs/');
    }
    return url;
  }

  let lastScrollActivityTs = 0;
  let activeFolderWarmingCount = 0;
  const prewarmedThumbImages = new Map();
  const MAX_PREWARMED_THUMBS = 120;

  function runWhenScrollIdle(fn, minIdleMs = 240) {
    if (isAnyDrawerAnimating() || isBodyScrollLocked) {
      setTimeout(() => runWhenScrollIdle(fn, minIdleMs), 140);
      return;
    }
    const elapsed = performance.now() - lastScrollActivityTs;
    if (elapsed >= minIdleMs) {
      fn();
      return;
    }
    setTimeout(() => runWhenScrollIdle(fn, minIdleMs), Math.max(40, minIdleMs - elapsed + 24));
  }

  function prewarmThumbUrl(url, onDone, highPriority = false) {
    const thumb = toPortfolioThumbUrl(url);
    if (!thumb || prewarmedThumbUrls.has(thumb)) return false;
    prewarmedThumbUrls.add(thumb);
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) img.fetchPriority = highPriority ? 'high' : 'low';
    let finished = false;
    let safetyTimer = null;
    const done = () => {
      if (finished) return;
      finished = true;
      clearTimeout(safetyTimer);
      if (img.naturalWidth > 0 && prewarmedThumbImages.size < MAX_PREWARMED_THUMBS) {
        prewarmedThumbImages.set(thumb, img);
      }
      if (typeof onDone === 'function') onDone();
    };
    safetyTimer = setTimeout(done, 8000);
    img.src = thumb;
    if (typeof img.decode === 'function') {
      img.decode().then(done, done);
    } else {
      img.onload = done;
      img.onerror = done;
    }
    return true;
  }

  function prewarmThumbQueue(urls, concurrency, backgroundOnly = false) {
    let qIdx = 0;
    let activeWorkers = concurrency;
    let queueReleased = false;
    let waitingForVis = 0;
    function releaseQueue() {
      if (queueReleased || backgroundOnly) return;
      queueReleased = true;
      activeFolderWarmingCount = Math.max(0, activeFolderWarmingCount - 1);
    }
    function onVisResume() {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisResume);
      const count = waitingForVis;
      waitingForVis = 0;
      for (let i = 0; i < count; i++) pump();
    }
    function scheduleNext() {
      if (document.hidden) {
        if (waitingForVis === 0) {
          document.addEventListener('visibilitychange', onVisResume);
        }
        waitingForVis += 1;
        return;
      }
      const invokePump = () => {
        if (isAnyDrawerAnimating() || isBodyScrollLocked || (backgroundOnly && activeFolderWarmingCount > 0)) {
          setTimeout(scheduleNext, 160);
          return;
        }
        if (backgroundOnly && performance.now() - lastScrollActivityTs < 160) {
          setTimeout(scheduleNext, 120);
          return;
        }
        setTimeout(pump, backgroundOnly ? 16 : 8);
      };
      invokePump();
    }
    function pump() {
      if (document.hidden) {
        scheduleNext();
        return;
      }
      if (isAnyDrawerAnimating() || isBodyScrollLocked || (backgroundOnly && activeFolderWarmingCount > 0)) {
        setTimeout(scheduleNext, 160);
        return;
      }
      if (backgroundOnly && performance.now() - lastScrollActivityTs < 160) {
        setTimeout(scheduleNext, 120);
        return;
      }
      while (qIdx < urls.length) {
        const url = urls[qIdx++];
        if (prewarmThumbUrl(url, scheduleNext, !backgroundOnly)) return;
      }
      activeWorkers = Math.max(0, activeWorkers - 1);
      if (activeWorkers === 0) {
        releaseQueue();
      }
    }
    if (!backgroundOnly) {
      activeFolderWarmingCount++;
    }
    for (let i = 0; i < concurrency; i++) {
      pump();
    }
  }

  function prewarmFolderThumbs(folderId, urgent = false) {
    if (!folderId || (!urgent && prewarmedFolders.has(folderId))) return;
    if (isMobileViewport() && isAnyDrawerAnimating()) return;
    prewarmedFolders.add(folderId);
    ensurePortfolioIndexes();
    const items = itemsByFolderMap.get(folderId) || [];
    if (!items.length) return;
    const queue = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.imageUrl) queue.push(item.imageUrl);
      if (Array.isArray(item.albumSlides)) {
        const extra = item.albumSlides.slice(1, 5);
        for (let j = 0; j < extra.length; j++) queue.push(extra[j]);
      }
    }
    if (queue.length && !isConstrainedNetwork()) {
      const concurrency = urgent
        ? (isMobileViewport() ? 3 : 4)
        : (isMobileViewport() ? 2 : 3);
      prewarmThumbQueue(queue, concurrency, false);
    }
  }

  function buildPortfolioCardHTML(item, idx, gridCols) {
    const folderMeta = FOLDER_MAP[item.folderId] || PORTFOLIO_FOLDERS[0];
    const fmt = resolveItemFormat(item, folderMeta);
    const isContain = item.wideContain || fmt.fit === 'contain';
    const lowPriorityLimit = gridCols === 2 ? 6 : 12;
    const isImmediate = idx < lowPriorityLimit;
    const loadingAttr = isImmediate ? ' fetchpriority="high"' : ' loading="lazy"';
    const safeTitle = escapeFolderHtml(item.title);
    const previewMedia = item.imageUrl
      ? `<img src="${toPortfolioThumbUrl(item.imageUrl)}" alt="${safeTitle}" class="${isContain ? 'wide-banner-showcase' : ''}" draggable="false" decoding="async"${loadingAttr} />`
      : item.svg;
    const colSpan = item.colSpan && item.colSpan > 1 ? Math.min(item.colSpan, gridCols) : 1;
    const spanStyle = colSpan > 1 ? ` grid-column: span ${colSpan};` : '';
    const matchHeightAttr = item.matchHeight34 ? ' data-match-height="3:4"' : '';
    const albumSlides = Array.isArray(item.albumSlides) && item.albumSlides.length > 1 ? item.albumSlides : null;
    const albumStripHTML = albumSlides
      ? `<div class="case-album-strip" data-album-open="true" title="Открыть альбом (${albumSlides.length} слайдов)">
          ${albumSlides.slice(1, 5).map((slideUrl, i) => {
            const slideIdx = i + 1;
            const remaining = albumSlides.length - 5;
            const showMore = i === 3 && remaining > 0;
            return `<div class="case-album-mini" data-album-slide-index="${slideIdx}">
              <img src="${toPortfolioThumbUrl(slideUrl)}" alt="" loading="lazy" decoding="async" draggable="false" />
              ${showMore ? `<span class="case-album-more">+${remaining + 1}</span>` : ''}
            </div>`;
          }).join('')}
        </div>`
      : '';
    return `
          <article
            class="case-card spotlight-surface${albumSlides ? ' case-card--album' : ''}"
            style="--accent-rgb: ${folderMeta.accentRgb}; --card-aspect: ${fmt.aspect};${spanStyle}"
            data-case-id="${item.id}"
            data-format="${fmt.key}"${matchHeightAttr}
            tabindex="0"
            role="button"
            aria-label="${safeTitle}${albumSlides ? ` (альбом, ${albumSlides.length} слайдов)` : ''}"
          >
            <div class="case-preview">
              ${previewMedia}
            </div>
            ${albumStripHTML}
          </article>
        `;
  }

  const MOBILE_PORTFOLIO_COLUMNS = {
    previews: 3,
    youtube: 1,
    vk: 2,
    banners: 4,
    avatars: 4
  };

  function balanceMobilePortfolioLastRow(isFreshRender) {
    if (!portfolioGrid) return;
    const cols = MOBILE_PORTFOLIO_COLUMNS[activeFolderId] ?? 3;
    if (!isFreshRender) {
      portfolioGrid.querySelectorAll('.portfolio-mobile-tail-row').forEach((row) => {
        while (row.firstChild) {
          portfolioGrid.insertBefore(row.firstChild, row);
        }
        row.remove();
      });
    }

    if (cols <= 1) {
      if (!isFreshRender) {
        portfolioGrid.querySelectorAll('.case-card').forEach((card) => {
          card.style.removeProperty('--mobile-bal-w');
          card.style.removeProperty('--mobile-bal-g');
        });
      }
      return;
    }

    const cards = Array.from(portfolioGrid.querySelectorAll('.case-card'));
    if (!isFreshRender) {
      for (let i = 0; i < cards.length; i++) {
        cards[i].style.removeProperty('--mobile-bal-w');
        cards[i].style.removeProperty('--mobile-bal-g');
      }
    }
    if (cards.length === 0) return;
    const rem = cards.length % cols;
    if (rem === 0) return;

    // If exactly 1 orphan remains and there is a full row above it (e.g. 28 previews in 3 cols),
    // merge the last (cols + 1) cards into one full-width mobile row (e.g. 4 cards in 1 row).
    if (rem === 1 && cards.length > cols) {
      const tailCount = cols + 1;
      const tailStartIdx = cards.length - tailCount;
      const tailRow = document.createElement('div');
      tailRow.className = 'portfolio-mobile-tail-row';
      tailRow.style.setProperty('--mobile-tail-cols', String(tailCount));
      portfolioGrid.insertBefore(tailRow, cards[tailStartIdx]);
      for (let i = tailStartIdx; i < cards.length; i++) {
        tailRow.appendChild(cards[i]);
      }
      return;
    }

    const startIdx = cards.length - rem;
    for (let i = 0; i < rem; i++) {
      const card = cards[startIdx + i];
      const wFactor = ((i + 1) * (cols - rem)) / (rem + 1);
      const gFactor = ((i + 1) * (cols - 1)) / (rem + 1) - i;
      card.style.setProperty('--mobile-bal-w', wFactor.toFixed(6));
      card.style.setProperty('--mobile-bal-g', gFactor.toFixed(6));
    }
  }

  function renderPortfolioItems() {
    if (!portfolioGrid) return;
    disconnectPortfolioBatchObserver();
    ensurePortfolioIndexes();

    const items = getVisibleItems();
    const activeFolder = activeFolderId ? FOLDER_MAP[activeFolderId] : null;
    const gridCols = Math.max(1, Math.min(10, Number(activeFolder?.gridColumns) || 4));
    portfolioGrid.dataset.folderId = activeFolderId || '';
    portfolioGrid.style.setProperty('--grid-cols', String(gridCols));
    portfolioGrid.classList.toggle('portfolio-grid--2col', gridCols === 2);
    portfolioGrid.classList.toggle('portfolio-grid--5col', gridCols === 5);
    portfolioGrid.classList.toggle('portfolio-grid--custom-cols', gridCols !== 4 && gridCols !== 2);

    // Pure visual cards without text captions or corner badges (per-folder columns, per-item format)
    if (items.length <= PORTFOLIO_BATCH_SIZE) {
      portfolioGrid.innerHTML = items
        .map((item, idx) => buildPortfolioCardHTML(item, idx, gridCols))
        .join('');
      balanceMobilePortfolioLastRow(true);
      bindSpotlightSurfaces();
      return;
    }

    let renderedCount = PORTFOLIO_BATCH_SIZE;
    portfolioGrid.innerHTML =
      items
        .slice(0, renderedCount)
        .map((item, idx) => buildPortfolioCardHTML(item, idx, gridCols))
        .join('') +
      '<div class="portfolio-batch-sentinel" aria-hidden="true" style="grid-column: 1 / -1; height: 1px; pointer-events: none;"></div>';
    balanceMobilePortfolioLastRow(true);

    const sentinel = portfolioGrid.querySelector('.portfolio-batch-sentinel');
    if (sentinel && 'IntersectionObserver' in window) {
      const targetFolderId = activeFolderId;
      portfolioBatchObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          if (activeFolderId !== targetFolderId || !sentinel.isConnected) {
            disconnectPortfolioBatchObserver();
            return;
          }
          const nextSlice = items.slice(renderedCount, renderedCount + PORTFOLIO_BATCH_SIZE);
          if (nextSlice.length > 0) {
            const chunkHtml = nextSlice
              .map((item, offset) => buildPortfolioCardHTML(item, renderedCount + offset, gridCols))
              .join('');
            sentinel.insertAdjacentHTML('beforebegin', chunkHtml);
            renderedCount += nextSlice.length;
            balanceMobilePortfolioLastRow(false);
          }
          if (renderedCount >= items.length) {
            sentinel.remove();
            disconnectPortfolioBatchObserver();
          } else if (portfolioBatchObserver) {
            portfolioBatchObserver.unobserve(sentinel);
            portfolioBatchObserver.observe(sentinel);
          }
        },
        { rootMargin: '640px 0px' }
      );
      portfolioBatchObserver.observe(sentinel);
    }

    bindSpotlightSurfaces();
  }

  function canUseWaapi(el) {
    return Boolean(el && typeof el.animate === 'function' && !cachedReducedMotion);
  }

  function runPortfolioOpenAnimation(token, isMob, initialPose = null) {
    if (!portfolioDrawer || !portfolioDrawerMask || !portfolioDrawerInner) return;
    if (isReviewsAnimating) cancelReviewsAnimations(true);

    const H = portfolioDrawer.offsetHeight;
    if (H <= 1 || !canUseWaapi(portfolioDrawerMask)) {
      isPortfolioAnimating = false;
      portfolioDrawer.classList.remove('is-animating');
      portfolioDrawer.classList.add('is-settled');
      spotlightRectsDirty = true;
      return;
    }

    const hasCustomStart = Boolean(initialPose && initialPose.startMaskY <= 0 && initialPose.startMaskY > -H);
    const customCardPoses = hasCustomStart ? (initialPose.cardPoses || []) : [];
    if (
      hasCustomStart &&
      initialPose.startMaskY >= -0.5 &&
      initialPose.startOpacity >= 0.99 &&
      customCardPoses.every((p) => p.opacity >= 0.99 && p.transform === 'translate3d(0, 0px, 0)')
    ) {
      isPortfolioAnimating = false;
      portfolioDrawer.classList.remove('is-animating');
      portfolioDrawer.classList.add('is-settled');
      spotlightRectsDirty = true;
      return;
    }

    const { rows } = hasCustomStart || isMob
      ? { rows: [] }
      : collectVisualRows(portfolioGrid, '.case-card');
    const plan = isMob ? null : computeRowStaggerPlan(H, rows.length, false, false);
    const baseDrawerDur = isMob ? computeMobilePortfolioOpenDuration(H) : plan.drawerDur;
    const mobileSlidePx = 14;

    const startMaskY = hasCustomStart ? initialPose.startMaskY : -H;
    const startInnerY = hasCustomStart ? initialPose.startInnerY : (isMob ? H - mobileSlidePx : H);
    const startOpacity = hasCustomStart ? initialPose.startOpacity : (isMob ? 0 : 1);
    const remainRatio = Math.max(0.24, Math.min(1, Math.abs(startMaskY) / Math.max(1, H)));
    const drawerDur = hasCustomStart ? Math.round(baseDrawerDur * remainRatio) : baseDrawerDur;
    const belowEls = getElementsBelowPortfolioDrawer();
    activePortfolioBelowEls = belowEls;
    isPortfolioAnimating = true;
    portfolioDrawer.classList.remove('is-settled');
    portfolioDrawer.classList.add('is-animating');

    // Synchronously invert before paint so Frame 0 matches exact prior pose (zero flash)
    portfolioDrawerMask.style.transform = `translate3d(0, ${startMaskY.toFixed(2)}px, 0)`;
    portfolioDrawerInner.style.transform = `translate3d(0, ${startInnerY.toFixed(2)}px, 0)`;
    portfolioDrawerInner.style.opacity = String(startOpacity);
    for (let i = 0; i < belowEls.length; i++) {
      belowEls[i].style.willChange = 'transform';
      belowEls[i].style.transform = `translate3d(0, ${startMaskY.toFixed(2)}px, 0)`;
    }

    const readyPromise = hasCustomStart
      ? Promise.resolve()
      : isMob
        ? waitBriefTopDecode(portfolioGrid, 36, 140).then(waitNextPaintFrame)
        : waitBriefTopDecode(portfolioGrid, 8, 36);

    readyPromise.then(() => {
      if (token !== folderSwitchToken || activeFolderId === null) return;
      const anims = [];
      const opts = { duration: drawerDur, easing: DRAWER_EASE_OPEN, fill: 'forwards' };

      const maskAnim = portfolioDrawerMask.animate(
        [
          { transform: `translate3d(0, ${startMaskY.toFixed(2)}px, 0)` },
          { transform: 'translate3d(0, 0px, 0)' }
        ],
        opts
      );
      anims.push(maskAnim);

      anims.push(
        portfolioDrawerInner.animate(
          [
            { transform: `translate3d(0, ${startInnerY.toFixed(2)}px, 0)` },
            { transform: 'translate3d(0, 0px, 0)' }
          ],
          opts
        )
      );

      if (startOpacity < 0.999) {
        anims.push(
          portfolioDrawerInner.animate(
            [{ opacity: startOpacity }, { opacity: 1 }],
            { duration: Math.round(drawerDur * (isMob ? 0.78 : 0.72)), easing: DRAWER_EASE_OPEN, fill: 'forwards' }
          )
        );
      }

      if (hasCustomStart && customCardPoses.length) {
        animateSnapshotIn(customCardPoses, drawerDur, anims);
      }

      for (let i = 0; i < belowEls.length; i++) {
        anims.push(
          belowEls[i].animate(
            [
              { transform: `translate3d(0, ${startMaskY.toFixed(2)}px, 0)` },
              { transform: 'translate3d(0, 0px, 0)' }
            ],
            opts
          )
        );
      }

      const lastRowAnim = !hasCustomStart && !isMob ? animateRowsStaggerIn(rows, plan, false, anims) : null;
      const totalDuration = !hasCustomStart && !isMob ? Math.max(drawerDur, plan.lastRowEnd) : drawerDur;
      const finishAnim = !hasCustomStart && !isMob && lastRowAnim && plan.lastRowEnd > drawerDur ? lastRowAnim : maskAnim;

      // Clear temporary inline pose while WAAPI holds the composited keyframes
      portfolioDrawerMask.style.transform = '';
      portfolioDrawerInner.style.transform = '';
      portfolioDrawerInner.style.opacity = '';
      for (let i = 0; i < belowEls.length; i++) {
        belowEls[i].style.transform = '';
      }

      activePortfolioAnims = anims;
      if (reviewsFloatActive && reviewsDrawer?.classList.contains('is-open')) {
        syncReviewsFloatFor(totalDuration + 60);
      }

      finishAnim.onfinish = () => {
        if (token !== folderSwitchToken) return;
        for (let i = 0; i < anims.length; i++) {
          try { anims[i].cancel(); } catch (_) {}
        }
        activePortfolioAnims = [];
        clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, belowEls);
        activePortfolioBelowEls = [];
        isPortfolioAnimating = false;
        portfolioDrawer.classList.remove('is-animating');
        if (activeFolderId !== null) {
          portfolioDrawer.classList.add('is-settled');
          spotlightRectsDirty = true;
          if (isMob && !prewarmedFolders.has(activeFolderId)) {
            prewarmFolderThumbs(activeFolderId, false);
          }
        }
      };
    });
  }

  function selectFolder(folderId) {
    if (isReviewsAnimating) cancelReviewsAnimations(true);
    const token = ++folderSwitchToken;
    const isMob = isMobileViewport();

    const wasAnimating = isPortfolioAnimating;
    const curMaskY = wasAnimating ? getComputedTranslateY(portfolioDrawerMask) : 0;
    const curInnerY = wasAnimating ? getComputedTranslateY(portfolioDrawerInner) : 0;
    const curOpacity = wasAnimating ? getComputedOpacity(portfolioDrawerInner) : 1;
    const curBelowY = wasAnimating && activePortfolioBelowEls.length ? getComputedTranslateY(activePortfolioBelowEls[0]) : 0;
    const curMinH = portfolioDrawer ? (parseFloat(portfolioDrawer.style.minHeight) || 0) : 0;
    const curRenderedFolderId = portfolioGrid ? (portfolioGrid.dataset.folderId || '') : '';
    const rawOldH = portfolioDrawer ? portfolioDrawer.offsetHeight : 0;
    const effectiveOldH = wasAnimating
      ? Math.max(0, (curMinH || rawOldH) + (curMinH ? curBelowY : curMaskY))
      : rawOldH;
    const shouldSnapshotCards =
      !isMob &&
      wasAnimating &&
      (activeFolderId === folderId || (activeFolderId === null && curRenderedFolderId === folderId));
    const curCardPoses = shouldSnapshotCards ? snapshotCardPoses(portfolioGrid, '.case-card') : [];

    // Clicking the currently open tab smoothly closes it via 100% GPU compositor animation
    if (activeFolderId === folderId) {
      const closingRows = isMob || wasAnimating ? [] : collectVisualRows(portfolioGrid, '.case-card').rows;
      disconnectPortfolioBatchObserver();
      cancelPortfolioAnimations(false);

      activeFolderId = null;
      updateFolderActiveStates();

      if (!portfolioDrawer || !portfolioDrawerMask || !portfolioDrawerInner) return;
      portfolioDrawer.classList.remove('is-settled');
      portfolioDrawer.setAttribute('aria-hidden', 'true');
      portfolioDrawer.inert = true;

      const H = curMinH > 0 ? portfolioDrawer.offsetHeight : rawOldH;
      const finalizeClose = () => {
        if (token !== folderSwitchToken || activeFolderId !== null) return;
        for (let i = 0; i < activePortfolioAnims.length; i++) {
          try { activePortfolioAnims[i].cancel(); } catch (_) {}
        }
        activePortfolioAnims = [];
        clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, activePortfolioBelowEls);
        activePortfolioBelowEls = [];
        isPortfolioAnimating = false;
        portfolioDrawer.style.minHeight = '';
        portfolioDrawer.classList.remove('is-open', 'is-animating', 'is-settled');
        if (foldersGrid && portfolioDrawer.parentElement === foldersGrid) {
          foldersGrid.insertAdjacentElement('afterend', portfolioDrawer);
        }
        if (portfolioGrid) {
          portfolioGrid.innerHTML = '';
          portfolioGrid.dataset.folderId = '';
          bindSpotlightSurfaces();
        }
        spotlightRectsDirty = true;
      };

      if (H <= 1 || !canUseWaapi(portfolioDrawerMask) || (isMob && wasAnimating && curMaskY <= -H + 0.5 && curOpacity <= 0.02)) {
        finalizeClose();
        return;
      }

      const startBelowY = curMinH > 0 ? (curMinH + curBelowY) - H : curMaskY;
      const openRatio = Math.max(0.15, Math.min(1, 1 + curMaskY / Math.max(1, H)));
      const duration = Math.round(computeDrawerCloseDuration(H, isMob, false) * openRatio);
      const slidePx = isMob ? 14 : 18;
      const belowEls = getElementsBelowPortfolioDrawer();
      activePortfolioBelowEls = belowEls;
      isPortfolioAnimating = true;
      portfolioDrawer.classList.add('is-animating');
      for (let i = 0; i < belowEls.length; i++) {
        belowEls[i].style.willChange = 'transform';
      }

      const opts = { duration, easing: DRAWER_EASE_CLOSE, fill: 'forwards' };
      const anims = [];
      const maskAnim = portfolioDrawerMask.animate(
        [
          { transform: `translate3d(0, ${curMaskY.toFixed(2)}px, 0)` },
          { transform: `translate3d(0, ${(-H).toFixed(2)}px, 0)` }
        ],
        opts
      );
      anims.push(maskAnim);

      anims.push(
        portfolioDrawerInner.animate(
          [
            { transform: `translate3d(0, ${curInnerY.toFixed(2)}px, 0)` },
            { transform: `translate3d(0, ${(H - slidePx).toFixed(2)}px, 0)` }
          ],
          opts
        )
      );

      anims.push(
        portfolioDrawerInner.animate(
          [{ opacity: curOpacity }, { opacity: 0 }],
          { duration: Math.round(duration * 0.86), easing: DRAWER_EASE_CLOSE, fill: 'forwards' }
        )
      );

      if (wasAnimating && curCardPoses.length) {
        animateSnapshotOut(curCardPoses, duration, isMob, anims, DRAWER_EASE_CLOSE);
      } else if (closingRows.length > 1) {
        animateRowsStaggerOut(closingRows, duration, isMob, anims, DRAWER_EASE_CLOSE);
      }

      for (let i = 0; i < belowEls.length; i++) {
        anims.push(
          belowEls[i].animate(
            [
              { transform: `translate3d(0, ${startBelowY.toFixed(2)}px, 0)` },
              { transform: `translate3d(0, ${(-H).toFixed(2)}px, 0)` }
            ],
            opts
          )
        );
      }

      activePortfolioAnims = anims;
      if (reviewsFloatActive && reviewsDrawer?.classList.contains('is-open')) {
        syncReviewsFloatFor(duration + 60);
      }
      maskAnim.onfinish = finalizeClose;
      return;
    }

    const wasClosed = activeFolderId === null;
    const preCancelTargetTabTop =
      isMob && wasAnimating && !wasClosed
        ? foldersGrid?.querySelector(`.majestic-tab[data-folder-id="${folderId}"]`)?.getBoundingClientRect().top ?? null
        : null;
    if (wasAnimating) {
      cancelPortfolioAnimations(false);
    }

    activeFolderId = folderId;
    if (!isMob) {
      prewarmFolderThumbs(folderId, true);
    }
    updateFolderActiveStates();

    if (wasClosed) {
      // Smoothly reverse mid-close when user re-clicks the exact same closing folder
      if (wasAnimating && curRenderedFolderId === folderId && portfolioDrawer?.classList.contains('is-open')) {
        portfolioDrawer.classList.remove('is-settled');
        portfolioDrawer.setAttribute('aria-hidden', 'false');
        portfolioDrawer.inert = false;
        runPortfolioOpenAnimation(token, isMob, {
          startMaskY: curMaskY,
          startInnerY: curInnerY,
          startOpacity: curOpacity,
          cardPoses: curCardPoses
        });
        return;
      }
      if (!isMob && wasAnimating && portfolioDrawer?.classList.contains('is-open')) {
        portfolioDrawer.setAttribute('aria-hidden', 'false');
        portfolioDrawer.inert = false;
      } else {
        if (isMob && portfolioDrawer) {
          portfolioDrawer.classList.remove('is-open', 'is-settled', 'is-animating');
        }
        syncPortfolioDrawerPosition();
        renderPortfolioItems();
        if (portfolioDrawer) {
          portfolioDrawer.classList.add('is-open');
          portfolioDrawer.classList.remove('is-settled');
          portfolioDrawer.setAttribute('aria-hidden', 'false');
          portfolioDrawer.inert = false;
          runPortfolioOpenAnimation(token, isMob);
        }
        return;
      }
    }

    // Switching smoothly from one open tab to another (100% GPU compositor, zero reflow per frame)
    if (!portfolioDrawer || !portfolioDrawerMask || !portfolioDrawerInner) {
      syncPortfolioDrawerPosition();
      renderPortfolioItems();
      return;
    }

    const oldH = effectiveOldH;
    portfolioDrawer.classList.remove('is-settled');

    const performSwitchSwap = () => {
      if (token !== folderSwitchToken || activeFolderId !== folderId) return;
      for (let i = 0; i < activePortfolioAnims.length; i++) {
        try { activePortfolioAnims[i].cancel(); } catch (_) {}
      }
      activePortfolioAnims = [];
      clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, activePortfolioBelowEls);
      activePortfolioBelowEls = [];
      isPortfolioAnimating = false;

      if (isMob) {
        const targetTab = foldersGrid?.querySelector(`.majestic-tab[data-folder-id="${folderId}"]`);
        const tabTopBefore =
          preCancelTargetTabTop !== null && Number.isFinite(preCancelTargetTabTop)
            ? preCancelTargetTabTop
            : targetTab
              ? targetTab.getBoundingClientRect().top
              : 0;
        portfolioDrawer.classList.remove('is-open', 'is-animating', 'is-settled');
        if (targetTab) {
          targetTab.insertAdjacentElement('afterend', portfolioDrawer);
        }
        renderPortfolioItems();
        portfolioDrawer.classList.add('is-open');
        portfolioDrawer.setAttribute('aria-hidden', 'false');
        portfolioDrawer.inert = false;
        if (targetTab) {
          const deltaY = targetTab.getBoundingClientRect().top - tabTopBefore;
          if (Math.abs(deltaY) > 1) {
            window.scrollBy(0, deltaY);
          }
        }
        runPortfolioOpenAnimation(token, true);
        return;
      }

      // Desktop switch: drawer stays in place; glide height delta & content purely on GPU
      syncPortfolioDrawerPosition();
      renderPortfolioItems();
      portfolioDrawer.style.minHeight = '';
      const newH = portfolioDrawer.offsetHeight;
      const deltaH = newH - oldH;

      if (!canUseWaapi(portfolioDrawerMask)) {
        portfolioDrawer.classList.remove('is-animating');
        portfolioDrawer.classList.add('is-settled');
        spotlightRectsDirty = true;
        return;
      }

      const { rows } = collectVisualRows(portfolioGrid, '.case-card');
      // Identical row-by-row reveal cadence as initial open, decoupled from deltaH
      const plan = computeRowStaggerPlan(newH, rows.length, false, false);
      const heightDur = Math.abs(deltaH) > 2 ? Math.min(plan.drawerDur, computeSwitchHeightDuration(Math.abs(deltaH))) : 0;
      const belowEls = getElementsBelowPortfolioDrawer();
      activePortfolioBelowEls = belowEls;
      isPortfolioAnimating = true;
      portfolioDrawer.classList.add('is-animating');

      const opts = { duration: heightDur, easing: DRAWER_EASE_OPEN, fill: 'forwards' };

      if (deltaH > 2) {
        portfolioDrawerMask.style.transform = `translate3d(0, ${(-deltaH).toFixed(2)}px, 0)`;
        portfolioDrawerInner.style.transform = `translate3d(0, ${deltaH.toFixed(2)}px, 0)`;
        portfolioDrawerInner.style.opacity = '0';
        for (let i = 0; i < belowEls.length; i++) {
          belowEls[i].style.willChange = 'transform';
          belowEls[i].style.transform = `translate3d(0, ${(-deltaH).toFixed(2)}px, 0)`;
        }
      } else if (deltaH < -2) {
        portfolioDrawer.style.minHeight = `${oldH}px`;
        portfolioDrawerInner.style.opacity = '0';
        for (let i = 0; i < belowEls.length; i++) {
          belowEls[i].style.willChange = 'transform';
        }
      } else {
        portfolioDrawerInner.style.opacity = '0';
      }

      waitBriefTopDecode(portfolioGrid, 8, 36).then(() => {
        if (token !== folderSwitchToken || activeFolderId !== folderId) return;
        const anims = [];
        let primaryAnim = null;

        if (deltaH > 2) {
          primaryAnim = portfolioDrawerMask.animate(
            [
              { transform: `translate3d(0, ${(-deltaH).toFixed(2)}px, 0)` },
              { transform: 'translate3d(0, 0px, 0)' }
            ],
            opts
          );
          anims.push(primaryAnim);
          anims.push(
            portfolioDrawerInner.animate(
              [
                { transform: `translate3d(0, ${deltaH.toFixed(2)}px, 0)` },
                { transform: 'translate3d(0, 0px, 0)' }
              ],
              opts
            )
          );
          for (let i = 0; i < belowEls.length; i++) {
            anims.push(
              belowEls[i].animate(
                [
                  { transform: `translate3d(0, ${(-deltaH).toFixed(2)}px, 0)` },
                  { transform: 'translate3d(0, 0px, 0)' }
                ],
                opts
              )
            );
          }
        } else if (deltaH < -2) {
          for (let i = 0; i < belowEls.length; i++) {
            const bAnim = belowEls[i].animate(
              [
                { transform: 'translate3d(0, 0px, 0)' },
                { transform: `translate3d(0, ${deltaH.toFixed(2)}px, 0)` }
              ],
              opts
            );
            anims.push(bAnim);
            if (!primaryAnim) primaryAnim = bAnim;
          }
        }

        const lastRowAnim = animateRowsStaggerIn(rows, plan, false, anims, false);
        const totalDuration = Math.max(heightDur, plan.lastRowEnd);
        const finishAnim =
          !primaryAnim || (lastRowAnim && plan.lastRowEnd >= heightDur) ? (lastRowAnim || primaryAnim) : primaryAnim;

        portfolioDrawerMask.style.transform = '';
        portfolioDrawerInner.style.transform = '';
        portfolioDrawerInner.style.opacity = '';
        for (let i = 0; i < belowEls.length; i++) {
          belowEls[i].style.transform = '';
        }

        if (!finishAnim) {
          portfolioDrawer.style.minHeight = '';
          activePortfolioAnims = [];
          clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, belowEls);
          activePortfolioBelowEls = [];
          isPortfolioAnimating = false;
          portfolioDrawer.classList.remove('is-animating');
          if (activeFolderId !== null) {
            portfolioDrawer.classList.add('is-settled');
            spotlightRectsDirty = true;
          }
          return;
        }

        activePortfolioAnims = anims;
        if (reviewsFloatActive && reviewsDrawer?.classList.contains('is-open')) {
          syncReviewsFloatFor(totalDuration + 60);
        }

        finishAnim.onfinish = () => {
          if (token !== folderSwitchToken) return;
          portfolioDrawer.style.minHeight = '';
          for (let i = 0; i < anims.length; i++) {
            try { anims[i].cancel(); } catch (_) {}
          }
          activePortfolioAnims = [];
          clearInlineDrawerPose(portfolioDrawerMask, portfolioDrawerInner, belowEls);
          activePortfolioBelowEls = [];
          isPortfolioAnimating = false;
          portfolioDrawer.classList.remove('is-animating');
          if (activeFolderId !== null) {
            portfolioDrawer.classList.add('is-settled');
            spotlightRectsDirty = true;
          }
        };
      });
    };

    if (wasAnimating || !canUseWaapi(portfolioDrawerInner)) {
      performSwitchSwap();
      return;
    }

    isPortfolioAnimating = true;
    portfolioDrawer.classList.add('is-animating');
    const fadeOutDur = isMob ? 180 : 210;
    const fadeAnim = portfolioDrawerInner.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0px, 0)' },
        { opacity: 0, transform: 'translate3d(0, -6px, 0)' }
      ],
      { duration: fadeOutDur, easing: DRAWER_EASE_FADE_OUT, fill: 'forwards' }
    );
    activePortfolioAnims = [fadeAnim];
    fadeAnim.onfinish = performSwitchSwap;
  }

  foldersGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.majestic-tab');
    if (btn && btn.dataset.folderId) {
      selectFolder(btn.dataset.folderId);
    }
  });

  function handleTabIntentPrewarm(e) {
    if (isMobileViewport() || isAnyDrawerAnimating() || isBodyScrollLocked) return;
    if (e.type === 'pointerenter' && e.pointerType && e.pointerType !== 'mouse') return;
    const btn = e.target.closest?.('.majestic-tab');
    const folderId = btn?.dataset?.folderId;
    if (!folderId || prewarmedFolders.has(folderId)) return;
    if (e.type === 'pointerenter') {
      clearTimeout(tabHoverPrewarmTimer);
      tabHoverPrewarmTimer = setTimeout(() => {
        tabHoverPrewarmTimer = null;
        prewarmFolderThumbs(folderId);
      }, 65);
      return;
    }
    clearTimeout(tabHoverPrewarmTimer);
    prewarmFolderThumbs(folderId);
  }
  foldersGrid?.addEventListener('pointerenter', handleTabIntentPrewarm, true);
  foldersGrid?.addEventListener('pointerleave', (e) => {
    if (e.target.closest?.('.majestic-tab')) {
      clearTimeout(tabHoverPrewarmTimer);
    }
  }, true);
  foldersGrid?.addEventListener('pointerdown', handleTabIntentPrewarm, { passive: true });
  foldersGrid?.addEventListener('focusin', handleTabIntentPrewarm);

  // -------------------------------------------------------------------------
  // 5. Minimalist Fullscreen Lightbox Modal with Seamless Dual-Layer Slide
  // -------------------------------------------------------------------------
  const modal = document.getElementById('case-modal');
  const modalStageCol = document.getElementById('modal-stage-col');
  const modalDialog = modal?.querySelector('.modal-dialog');
  const modalArtworkSlot = document.getElementById('modal-artwork-slot');
  const modalAlbumBar = document.getElementById('modal-album-bar');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');

  let activeModalCase = null;
  let isAlbumMode = false;
  let activeAlbumSlideIdx = 0;
  let modalSlideTimer = null;
  let modalSlideToken = 0;
  let modalPrewarmTimer = null;
  const modalDecodedCache = new Map();
  const MAX_MODAL_DECODED_CACHE = 8;

  function cacheDecodedModalImage(url, onDone) {
    if (!url) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (modalDecodedCache.has(url)) {
      const existing = modalDecodedCache.get(url);
      modalDecodedCache.delete(url);
      modalDecodedCache.set(url, existing);
      if (typeof onDone === 'function') onDone();
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) img.fetchPriority = 'low';
    const finish = () => {
      if (img.naturalWidth > 0) {
        modalDecodedCache.set(url, img);
        if (modalDecodedCache.size > MAX_MODAL_DECODED_CACHE) {
          const oldestKey = modalDecodedCache.keys().next().value;
          modalDecodedCache.delete(oldestKey);
        }
      }
      if (typeof onDone === 'function') onDone();
    };
    img.src = url;
    if (typeof img.decode === 'function') {
      img.decode().then(finish, finish);
    } else {
      img.onload = finish;
      img.onerror = finish;
    }
  }

  function getAlbumSlides(item) {
    return Array.isArray(item?.albumSlides) && item.albumSlides.length > 1 ? item.albumSlides : null;
  }

  function buildModalMediaHTML(item, overrideImageUrl) {
    const folderMeta = FOLDER_MAP[item.folderId] || PORTFOLIO_FOLDERS[0];
    const fmt = resolveItemFormat(item, folderMeta);
    const isContain = item.wideContain || fmt.fit === 'contain';
    const srcUrl = overrideImageUrl || item.imageUrl;
    if (!srcUrl) return item.svg;
    if (isContain) {
      return `<div class="modal-media-contain"><img src="${srcUrl}" alt="${escapeFolderHtml(item.title)}" decoding="async" draggable="false" /></div>`;
    }
    const isAlreadyDecoded = modalDecodedCache.has(srcUrl);
    if (isAlreadyDecoded) {
      return `<img src="${srcUrl}" alt="${escapeFolderHtml(item.title)}" decoding="async" draggable="false" class="modal-media-img" />`;
    }
    const thumbUrl = toPortfolioThumbUrl(srcUrl);
    const safeCssThumbUrl = encodeURI(thumbUrl).replace(/['"()\\]/g, (ch) => `%${ch.charCodeAt(0).toString(16)}`);
    return `<img src="${srcUrl}" alt="${escapeFolderHtml(item.title)}" decoding="async" draggable="false" class="modal-media-img" style="background:#050505 url('${safeCssThumbUrl}') center/cover no-repeat;" />`;
  }

  function prewarmModalNeighbors(currentItem) {
    clearTimeout(modalPrewarmTimer);
    if (!currentItem) return;
    const urlsToWarm = [];
    const slides = getAlbumSlides(currentItem);
    if (isAlbumMode && slides) {
      for (const offset of [1, -1, 2, -2]) {
        const u = slides[(activeAlbumSlideIdx + offset + slides.length * 2) % slides.length];
        if (u && !urlsToWarm.includes(u)) urlsToWarm.push(u);
      }
    } else {
      const list = getVisibleItems();
      if (list.length > 1) {
        const idx = list.findIndex((i) => i.id === currentItem.id);
        if (idx >= 0) {
          for (const offset of [1, -1, 2, -2]) {
            const u = list[(idx + offset + list.length * 2) % list.length]?.imageUrl;
            if (u && !urlsToWarm.includes(u)) urlsToWarm.push(u);
          }
        }
      }
      if (slides) {
        slides.slice(1, 3).forEach((u) => {
          if (u && !urlsToWarm.includes(u)) urlsToWarm.push(u);
        });
      }
    }
    if (!urlsToWarm.length) return;
    modalPrewarmTimer = setTimeout(() => {
      if (!modal?.classList.contains('open')) return;
      let idx = 0;
      const warmNext = () => {
        if (!modal?.classList.contains('open')) return;
        while (idx < urlsToWarm.length) {
          const url = urlsToWarm[idx++];
          if (!url) continue;
          if (modalDecodedCache.has(url)) {
            cacheDecodedModalImage(url);
            continue;
          }
          cacheDecodedModalImage(url, warmNext);
          return;
        }
      };
      warmNext();
    }, 45);
  }

  function renderModalAlbumBar() {
    if (!modalAlbumBar || !modalStageCol) return;
    const slides = getAlbumSlides(activeModalCase);
    if (!slides) {
      modalAlbumBar.classList.remove('is-visible');
      modalAlbumBar.setAttribute('aria-hidden', 'true');
      modalAlbumBar.innerHTML = '';
      modalStageCol.classList.remove('has-album-bar');
      return;
    }
    modalStageCol.classList.add('has-album-bar');
    modalAlbumBar.classList.add('is-visible');
    modalAlbumBar.setAttribute('aria-hidden', 'false');

    const metaHTML = isAlbumMode
      ? `<button type="button" class="modal-album-action-btn" data-modal-album-action="exit">← К работам</button>
         <span class="modal-album-counter">${activeAlbumSlideIdx + 1} / ${slides.length}</span>`
      : `<button type="button" class="modal-album-action-btn" data-modal-album-action="enter">Открыть альбом (${slides.length})</button>`;

    const thumbsHTML = slides
      .map((url, idx) => `
        <button
          type="button"
          class="modal-album-thumb${isAlbumMode && idx === activeAlbumSlideIdx ? ' is-active' : (!isAlbumMode && idx === 0 ? ' is-active' : '')}"
          data-modal-album-slide="${idx}"
          aria-label="Слайд ${idx + 1} из ${slides.length}"
        >
          <img src="${toPortfolioThumbUrl(url)}" alt="" decoding="async" draggable="false" />
        </button>
      `)
      .join('');

    modalAlbumBar.innerHTML = `
      <div class="modal-album-meta">${metaHTML}</div>
      <div class="modal-album-thumbs">${thumbsHTML}</div>
    `;
  }

  function applyModalAspect(item) {
    if (!modalDialog) return;
    const folderMeta = FOLDER_MAP[item.folderId] || PORTFOLIO_FOLDERS[0];
    const fmt = resolveItemFormat(item, folderMeta);
    modalDialog.style.setProperty('--modal-aspect', fmt.aspect);
    modalDialog.style.setProperty('--modal-aspect-num', fmt.ratio.toFixed(6));
    modalDialog.classList.toggle('modal-dialog--ultrawide', Boolean(fmt.ultrawide));
  }

  function renderModalMediaInstant(item, overrideUrl) {
    activeModalCase = item;
    applyModalAspect(item);
    if (!modalArtworkSlot) return;
    const layer = document.createElement('div');
    layer.className = 'modal-slide-layer is-active';
    layer.innerHTML = buildModalMediaHTML(item, overrideUrl);
    modalArtworkSlot.innerHTML = '';
    modalArtworkSlot.appendChild(layer);
    renderModalAlbumBar();
  }

  let lockedScrollY = 0;
  let lockedTouchStartX = 0;
  let lockedTouchStartY = 0;
  const SCROLL_LOCK_KEYS = new Set([
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Home',
    'End',
    ' '
  ]);

  function findScrollableModalContainer(target) {
    if (!target || typeof target.closest !== 'function') return null;
    const container = target.closest(
      '.modal-backdrop.open .modal-dialog--contacts, .modal-backdrop.open .review-modal-scroll, .modal-backdrop.open .modal-album-thumbs'
    );
    if (!container) return null;
    if (container.classList.contains('modal-album-thumbs')) {
      return container.scrollWidth > container.clientWidth + 1 ? container : null;
    }
    return container.scrollHeight > container.clientHeight + 1 ? container : null;
  }

  function canContainerScroll(el, deltaY, deltaX = 0) {
    if (el.classList.contains('modal-album-thumbs')) {
      if (deltaX < 0) return el.scrollLeft > 0;
      if (deltaX > 0) return el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      return false;
    }
    if (deltaY < 0) return el.scrollTop > 0;
    if (deltaY > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    return false;
  }

  function onLockedWheel(e) {
    if (!isBodyScrollLocked || e.ctrlKey) return;
    const scroller = findScrollableModalContainer(e.target);
    if (scroller && canContainerScroll(scroller, e.deltaY, e.deltaX)) return;
    e.preventDefault();
  }

  function onLockedTouchStart(e) {
    if (!isBodyScrollLocked || !e.touches || !e.touches.length) return;
    lockedTouchStartX = e.touches[0].clientX;
    lockedTouchStartY = e.touches[0].clientY;
  }

  function onLockedTouchMove(e) {
    if (!isBodyScrollLocked || !e.touches || e.touches.length !== 1) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = lockedTouchStartX - currentX;
    const deltaY = lockedTouchStartY - currentY;
    lockedTouchStartX = currentX;
    lockedTouchStartY = currentY;
    const scroller = findScrollableModalContainer(e.target);
    if (scroller && canContainerScroll(scroller, deltaY, deltaX)) return;
    e.preventDefault();
  }

  function onLockedKeyDown(e) {
    if (!isBodyScrollLocked || !SCROLL_LOCK_KEYS.has(e.key)) return;
    if (
      e.key === ' ' &&
      e.target?.closest?.('.modal-backdrop.open button, .modal-backdrop.open a, .modal-backdrop.open input, .modal-backdrop.open textarea, .modal-backdrop.open select, .modal-backdrop.open [role="button"]')
    ) {
      return;
    }
    const scroller =
      findScrollableModalContainer(e.target) ||
      findScrollableModalContainer(document.activeElement);
    if (scroller && !scroller.classList.contains('modal-album-thumbs')) return;
    const activeModalScroller = document.querySelector(
      '.modal-backdrop.open .review-modal-scroll, .modal-backdrop.open .modal-dialog--contacts'
    );
    if (activeModalScroller && activeModalScroller.scrollHeight > activeModalScroller.clientHeight + 1) {
      const step =
        e.key === 'ArrowDown' ? 60
        : e.key === 'ArrowUp' ? -60
        : e.key === 'PageDown' || e.key === ' ' ? activeModalScroller.clientHeight * 0.85
        : e.key === 'PageUp' ? -activeModalScroller.clientHeight * 0.85
        : e.key === 'Home' ? -activeModalScroller.scrollTop
        : e.key === 'End' ? activeModalScroller.scrollHeight
        : 0;
      if (step !== 0) {
        activeModalScroller.scrollTop += step;
      }
    }
    e.preventDefault();
  }

  function onLockedScroll() {
    if (!isBodyScrollLocked) return;
    const currentY = window.scrollY || window.pageYOffset || 0;
    if (Math.abs(currentY - lockedScrollY) > 0.5) {
      window.scrollTo(0, lockedScrollY);
    }
  }

  function lockBodyScroll() {
    clearTimeout(crystalResumeTimer);
    if (isBodyScrollLocked) return;
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    isBodyScrollLocked = true;
    window.ObsidianCrystals?.pause?.();
    window.addEventListener('wheel', onLockedWheel, { passive: false });
    window.addEventListener('touchstart', onLockedTouchStart, { passive: true });
    window.addEventListener('touchmove', onLockedTouchMove, { passive: false });
    window.addEventListener('keydown', onLockedKeyDown);
    window.addEventListener('scroll', onLockedScroll, { passive: true });
  }

  function unlockBodyScroll() {
    if (
      modal?.classList.contains('open') ||
      reviewModal?.classList.contains('open') ||
      contactsModal?.classList.contains('open')
    ) {
      return;
    }
    if (!isBodyScrollLocked) return;
    isBodyScrollLocked = false;
    window.removeEventListener('wheel', onLockedWheel);
    window.removeEventListener('touchstart', onLockedTouchStart);
    window.removeEventListener('touchmove', onLockedTouchMove);
    window.removeEventListener('keydown', onLockedKeyDown);
    window.removeEventListener('scroll', onLockedScroll);
    clearTimeout(crystalResumeTimer);
    crystalResumeTimer = setTimeout(() => {
      if (!isBodyScrollLocked) {
        window.ObsidianCrystals?.resume?.();
      }
    }, isMobileViewport() ? 260 : 380);
  }

  function transitionModalMedia(item, isNext, overrideUrl) {
    if (!modalArtworkSlot) return;
    clearTimeout(modalSlideTimer);
    const token = ++modalSlideToken;

    const existingLayers = Array.from(modalArtworkSlot.querySelectorAll('.modal-slide-layer'));
    const activeLayers = existingLayers.filter((el) => el.classList.contains('is-active'));
    const outgoingLayer = activeLayers[activeLayers.length - 1] || existingLayers[existingLayers.length - 1] || null;
    for (let i = 0; i < existingLayers.length; i++) {
      if (existingLayers[i] !== outgoingLayer) existingLayers[i].remove();
    }

    activeModalCase = item;
    applyModalAspect(item);

    const incomingLayer = document.createElement('div');
    incomingLayer.className = `modal-slide-layer ${isNext ? 'is-incoming-next' : 'is-incoming-prev'}`;
    incomingLayer.innerHTML = buildModalMediaHTML(item, overrideUrl);
    modalArtworkSlot.appendChild(incomingLayer);

    requestAnimationFrame(() => {
      if (token !== modalSlideToken) return;
      requestAnimationFrame(() => {
        if (token !== modalSlideToken) return;
        if (outgoingLayer) {
          outgoingLayer.classList.remove('is-active', 'is-incoming-next', 'is-incoming-prev');
          outgoingLayer.classList.add(isNext ? 'is-leaving-next' : 'is-leaving-prev');
        }
        incomingLayer.classList.remove('is-incoming-next', 'is-incoming-prev');
        incomingLayer.classList.add('is-active');
      });
    });

    modalSlideTimer = setTimeout(() => {
      if (token !== modalSlideToken) return;
      if (outgoingLayer && outgoingLayer.parentNode === modalArtworkSlot) {
        outgoingLayer.remove();
      }
    }, isMobileViewport() ? 360 : 580);

    renderModalAlbumBar();
    prewarmModalNeighbors(item);
  }

  function openCaseModal(caseId, options = {}) {
    ensurePortfolioIndexes();
    const item = itemByIdMap.get(caseId);
    if (!item || !modal) return;
    cancelSmoothScroll();
    clearTimeout(modalSlideTimer);
    modalSlideToken += 1;

    const slides = getAlbumSlides(item);
    isAlbumMode = Boolean(options.openAlbum && slides);
    activeAlbumSlideIdx = slides
      ? Math.max(0, Math.min(slides.length - 1, Number(options.slideIndex) || 0))
      : 0;
    const initialUrl = isAlbumMode && slides ? slides[activeAlbumSlideIdx] : item.imageUrl;

    renderModalMediaInstant(item, initialUrl);
    modal.classList.add('open');
    if (reviewModal?.classList.contains('open')) closeReviewModal();
    if (contactsModal?.classList.contains('open')) closeContactsModal();
    if (document.activeElement && !modal.contains(document.activeElement)) {
      document.activeElement.blur?.();
    }
    lockBodyScroll();
    prewarmModalNeighbors(item);
  }

  function jumpToAlbumSlide(targetIdx) {
    const slides = getAlbumSlides(activeModalCase);
    if (!slides) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    const wasAlbumMode = isAlbumMode;
    const prevIdx = activeAlbumSlideIdx;
    isAlbumMode = true;
    activeAlbumSlideIdx = clamped;
    if ((wasAlbumMode && clamped === prevIdx) || (!wasAlbumMode && clamped === 0 && slides[0] === activeModalCase.imageUrl)) {
      renderModalAlbumBar();
      prewarmModalNeighbors(activeModalCase);
      return;
    }
    const isNext = clamped >= prevIdx;
    transitionModalMedia(activeModalCase, isNext, slides[clamped]);
  }

  function exitAlbumMode() {
    if (!isAlbumMode || !activeModalCase) return;
    const slides = getAlbumSlides(activeModalCase);
    const needResetSlide = slides && activeAlbumSlideIdx !== 0;
    isAlbumMode = false;
    activeAlbumSlideIdx = 0;
    if (needResetSlide) {
      transitionModalMedia(activeModalCase, false, activeModalCase.imageUrl);
    } else {
      renderModalAlbumBar();
      prewarmModalNeighbors(activeModalCase);
    }
  }

  function stepModal(delta) {
    if (!activeModalCase || !modalArtworkSlot) return;
    const slides = getAlbumSlides(activeModalCase);
    if (isAlbumMode && slides) {
      const nextSlideIdx = (activeAlbumSlideIdx + delta + slides.length) % slides.length;
      activeAlbumSlideIdx = nextSlideIdx;
      transitionModalMedia(activeModalCase, delta >= 0, slides[nextSlideIdx]);
      return;
    }

    const list = getVisibleItems();
    if (list.length <= 1) return;
    const idx = list.findIndex((i) => i.id === activeModalCase.id);
    const nextIdx = ((idx >= 0 ? idx : 0) + delta + list.length) % list.length;
    const nextItem = list[nextIdx];
    isAlbumMode = false;
    activeAlbumSlideIdx = 0;
    transitionModalMedia(nextItem, delta >= 0, nextItem.imageUrl);
  }

  function closeCaseModal() {
    if (!modal) return;
    clearTimeout(modalSlideTimer);
    clearTimeout(modalPrewarmTimer);
    const token = ++modalSlideToken;
    isAlbumMode = false;
    activeAlbumSlideIdx = 0;
    modal.classList.remove('open');
    unlockBodyScroll();
    modalSlideTimer = setTimeout(() => {
      if (token !== modalSlideToken || modal.classList.contains('open')) return;
      if (modalArtworkSlot) modalArtworkSlot.innerHTML = '';
    }, 450);
  }

  portfolioGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('.case-card');
    if (!card) return;
    const mini = e.target.closest('.case-album-mini');
    if (mini) {
      openCaseModal(card.dataset.caseId, {
        openAlbum: true,
        slideIndex: Number(mini.dataset.albumSlideIndex) || 0
      });
      return;
    }
    if (e.target.closest('.case-album-strip')) {
      openCaseModal(card.dataset.caseId, { openAlbum: true, slideIndex: 0 });
      return;
    }
    openCaseModal(card.dataset.caseId);
  });

  modalAlbumBar?.addEventListener('click', (e) => {
    const thumb = e.target.closest('.modal-album-thumb');
    if (thumb) {
      jumpToAlbumSlide(Number(thumb.dataset.modalAlbumSlide) || 0);
      return;
    }
    const actionBtn = e.target.closest('[data-modal-album-action]');
    if (!actionBtn) return;
    if (actionBtn.dataset.modalAlbumAction === 'enter') {
      jumpToAlbumSlide(0);
    } else if (actionBtn.dataset.modalAlbumAction === 'exit') {
      exitAlbumMode();
    }
  });

  portfolioGrid?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.case-card');
      if (card) {
        e.preventDefault();
        openCaseModal(card.dataset.caseId);
      }
    }
  });

  modalPrevBtn?.addEventListener('click', () => stepModal(-1));
  modalNextBtn?.addEventListener('click', () => stepModal(1));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target === modalStageCol) closeCaseModal();
  });

  function bindModalSwipe(backdropEl, { onPrev, onNext, ignoreSelector }) {
    if (!backdropEl) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    backdropEl.addEventListener(
      'touchstart',
      (e) => {
        if (!backdropEl.classList.contains('open') || !e.touches || e.touches.length !== 1) {
          tracking = false;
          return;
        }
        if (ignoreSelector && e.target?.closest?.(ignoreSelector)) {
          tracking = false;
          return;
        }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
      },
      { passive: true }
    );

    backdropEl.addEventListener(
      'touchend',
      (e) => {
        if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0) onNext();
          else onPrev();
        }
      },
      { passive: true }
    );

    backdropEl.addEventListener(
      'touchcancel',
      () => {
        tracking = false;
      },
      { passive: true }
    );
  }

  bindModalSwipe(modal, {
    onPrev: () => stepModal(-1),
    onNext: () => stepModal(1),
    ignoreSelector: '.modal-album-thumbs, .modal-album-bar, button'
  });

  window.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeCaseModal();
    else if (e.key === 'ArrowLeft') stepModal(-1);
    else if (e.key === 'ArrowRight') stepModal(1);
  });

  // -------------------------------------------------------------------------
  // 5b. Client Reviews Grid, Expandable Drawer & Full Review Modal
  // -------------------------------------------------------------------------
  // @CLIENT_REVIEWS_START
  const CLIENT_REVIEWS = [
    {
      id: "review-1",
      name: "Андрей",
      avatar: "./assets/reviews/avatar-1-andrey.webp",
      rating: 5,
      text: "Заказываю второй раз, в выходные очень срочно нужна была пикча, очень оперативно и качественно была сделана превьюшка.\nМаксимум профессионализма/все детали и поправки учтены - лучший в мире за работой!"
    },
    {
      id: "review-2",
      name: "Маргарита",
      avatar: "./assets/reviews/avatar-2-margarita.webp",
      rating: 5,
      text: "Благодарна Вадиму за работу! Выполнение качественное, все пожелания были учтены! А самое главное работа выполнена супер оперативно, за что у меня отдельная благодарность! Буду обращаться еще!"
    },
    {
      id: "review-3",
      name: "Alexander Ivanov",
      avatar: "./assets/reviews/avatar-3-alexander.webp",
      rating: 5,
      text: "Все сделали быстро, качественно и в срок. Учтены все пожелания по стилистике канала. Соотношение цена/качество — отличное. Рекомендую как надежного специалиста по оформлению YouTube. Спасибо огромное Вам !"
    },
    {
      id: "review-4",
      name: "Бицан",
      avatar: "./assets/reviews/avatar-4-bitsan.webp",
      rating: 5,
      text: "Рекомендую! Прекрасный специалист и порядочный человек. Списались, договорились о сотрудничестве. Дал понять какое превью мне нужно и человек сразу схватил то, что я хотел передать. По итогу произвёл оплату и спустя обговоренное время получил превью. Оно получилось намного лучше, чем я себе представлял. Превью просто шикарно. Качество и самое главное оперативность - это про этого дизайнера. Обязательно обращусь ещё и всем советую. Высокое качество и приятная цена. Выше всяких похвал!"
    },
    {
      id: "review-23",
      name: "Владислав Воевудский",
      avatar: "./assets/reviews/avatar-23-vladislav-voevudskiy.webp",
      rating: 5,
      text: "Всё Топ! Заказываю на постоянку, если что-то не нравится, моментально переделывают! ;)",
      reply: "Сотрудничаем уже больше 3 лет. Оформил более 380 превью только для его канала"
    },
    {
      id: "review-8",
      name: "Rotaletr Rot",
      avatar: "./assets/reviews/avatar-8-rotaletr.webp",
      rating: 5,
      text: "заказал превью, сделал всё очень быстро и качественно. сразу обговорили все детали и они были на превью. буду заказывать ещё, спасибо огромное дизайнеру! Всем советую!"
    },
    {
      id: "review-5",
      name: "Владислав",
      avatar: "./assets/reviews/avatar-5-vladislav.webp",
      rating: 5,
      text: "Очень классный дизайнер, получилась шикарная работа, всё быстро и чётко делал, если просил что то передалть или что то добавить, он не спорил с мнением и просто выполнял свою работу, результат работы скидывал очень быстро, ко всем требованиям и изменениям относился с пониманием. Дизайнер очень добрый по общению, цена не высокая, по этому рекомендую!"
    },
    {
      id: "review-6",
      name: "Никита Халев Павлович",
      avatar: "",
      rating: 5,
      text: "Превью ролика сделал в срочном порядке, был один день и даже за такой срок, исполнитель, смог реализовать во всей мере мою идею:) Все сделал четко, быстро, без обмана, безумно благодарен за оказанную мне услугу. Уточнял в деталях пожелания, отвечал на любой вопрос, всегда был на связь, отвечал также быстро, все прошло просто огонь!❤️‍🔥 Буду обязательно брать еще, всем советую!"
    },
    {
      id: "review-7",
      name: "Дмитрий Науменко",
      avatar: "./assets/reviews/avatar-7-dmitry.webp",
      rating: 5,
      text: "Случайно наткнулся на сообщество, просмотрев несколько работ решил довериться и не прогадал!\nДолго не пришлось объяснять, Вадим профессионал своего дела, сразу понял и предложил варианты. Работа была выполнена также быстро и качественно.\nРезультатом полностью доволен, будем сотрудничать дальше!\n\nРекомендую!!!!"
    },
    {
      id: "review-9",
      name: "Матвей Ширин",
      avatar: "./assets/reviews/avatar-9-matvey-shirin.webp",
      rating: 5,
      text: "списались, сразу понял мой запрос и быстро сделал превью как и быстро выполнил все правки. Идеально выполненная работа, мне всё понравилось"
    },
    {
      id: "review-10",
      name: "Денис",
      avatar: "",
      rating: 5,
      text: "Все было сделано на высшем уровне. Принял к сведению мои пожелания и реализовал их в лучшем виде. Если у вас нет идей по превью можете спокойно довериться его опыту. По срокам получилось даже быстрей моих ожиданий.Однозначно рекомендую его услуги."
    },
    {
      id: "review-11",
      name: "Данил",
      avatar: "./assets/reviews/avatar-11-danil.webp",
      rating: 5,
      text: "Дизайнер отвечает быстро, прислушивается к пожеланиям, а главное делает свою работу в срок и качественно. Еще и цены на услуги не кусаются, всем доволен"
    },
    {
      id: "review-12",
      name: "Алексей | RE.TRADESPB",
      avatar: "./assets/reviews/avatar-12-aleksey.webp",
      rating: 5,
      text: "Заказывал превью у Вадима, получилось отлично, даже лучше чем ожидал. С первого раза сделал грамотно и по тз. Можно смело обращаться 🤝"
    },
    {
      id: "review-13",
      name: "Владислав Цепелев",
      avatar: "./assets/reviews/avatar-13-vladislav.webp",
      rating: 5,
      text: "Идеально выполненная работа! Передал мысль и идею превью и прислал пару ориентиров референсов. По итогу получил прекрасный итог!\n\nВадим, сразу слышит и чувствует ваш запрос, поэтому я полностью рекомендую работу в ним и гарантирую вам, что результат вас безумно порадует!\n\nЕсли выбираете себе дизайнера, обязательно обращайтесь к Вадиму!"
    },
    {
      id: "review-22",
      name: "Павел Храмков",
      avatar: "./assets/reviews/avatar-22-pavel-khramkov.webp",
      rating: 5,
      text: "несомненно 5! Супер качество, офигенные продуманные до мелочей идеи. Вежливый и понимающий дизайнер и крутейшие работы. всегда заказываю только у них. спасибо вам за ваш труд! как раз вот на следующий ролик превью заказал."
    },
    {
      id: "review-15",
      name: "Андрей",
      avatar: "./assets/reviews/avatar-15-andrey.webp",
      rating: 5,
      text: "Срочно нужно было превью, из многих объявлений удалось связаться только с ним!\nРабота сделана была быстро и качественно!\nСпасибо!"
    },
    {
      id: "review-16",
      name: "Сергей Логинов",
      avatar: "./assets/reviews/avatar-16-sergey.webp",
      rating: 5,
      text: "Сделал все так как нужно. Оформлением я остался доволен. Сделал все профессионально, результатом я доволен, буду заказывать вновь. Так-же хочу подметить культурное общение с клиентом, полное сопровождение по дизайну, оперативное выполнение работы, буквально 3 дня и дизайн готов. Рекомендую!"
    },
    {
      id: "review-17",
      name: "Павел Пермяков",
      avatar: "./assets/reviews/avatar-17-pavel-permyakov.webp",
      rating: 5,
      text: "Задача такая: необходимо было взять детали одного референса и перенести на другой с некоторыми доработками. Результатом доволен более чем, поскольку первый раз подобной услугой пользовался и немного переживал. Думаю продолжить сотрудничество с данным сообществом, поскольку есть еще задачи)"
    },
    {
      id: "review-18",
      name: "Константин Кондратьев",
      avatar: "./assets/reviews/avatar-18-konstantin.webp",
      rating: 5,
      text: "Сделали все по красоте, заказываю тут не первый раз, и уверен что не последний. Всем рекомендую, снова и снова выдает шикарный результат 🔥"
    },
    {
      id: "review-19",
      name: "Максим Игоревич",
      avatar: "./assets/reviews/avatar-19-maksim.webp",
      rating: 5,
      text: "отвечают довольно быстро , все обговорили и перед оформлением спросили детали ( все сделали по деталям как и обговаривали ) да и еще и скидку сделали👍 сделали быстро и одного дня не прошло , буду еще заказывать 🫶"
    },
    {
      id: "review-20",
      name: "Кирилл Московский",
      avatar: "./assets/reviews/avatar-20-kirill.webp",
      rating: 5,
      text: "Все очень понравилось ⚡ Отзывчивые ребята работают, быстро и качественно все оформили за небольшую цену. Буду чаще тут заказывать!🙂↕️"
    },
    {
      id: "review-14",
      name: "Андрей",
      avatar: "",
      rating: 5,
      text: "Работа была проведена в лучшем виде.\nМой запрос был реализован в полной мере :)\nВсе очень быстро и в срок :)"
    },
    {
      id: "review-21",
      name: "Truesound Routin'a",
      avatar: "",
      rating: 5,
      text: "чувак просто имба, общение на высшем уровне, понимание, бдительный, и вкус хороший, сделал вот такую вот аватарку понравилась не только мне но и моим товарищам, красава"
    },
    {
      id: "review-24",
      name: "Сергей Королев",
      avatar: "./assets/reviews/avatar-24-sergey-korolev.webp",
      rating: 5,
      text: "Заказал несколько привью, шапку, аватарку на канал. Всем доволен более чем. Получилось интересно сочно и со вкусом. Очень нравиться отдача и результат)"
    }
  ];
  // @CLIENT_REVIEWS_END

  const REVIEWS_INITIAL_COUNT = 3;
  const reviewsSection = document.getElementById('reviews');
  const reviewsGrid = document.getElementById('reviews-grid');
  const reviewsDrawer = document.getElementById('reviews-drawer');
  const reviewsDrawerMask = document.getElementById('reviews-drawer-mask');
  const reviewsDrawerInner = document.getElementById('reviews-drawer-inner');
  const reviewsDrawerGrid = document.getElementById('reviews-drawer-grid');
  const reviewsActions = document.getElementById('reviews-actions');
  const reviewsToggleBtn = document.getElementById('reviews-toggle-btn');
  const reviewsToggleLabel = document.getElementById('reviews-toggle-label');

  const reviewModal = document.getElementById('review-modal');
  const reviewModalStage = document.getElementById('review-modal-stage');
  const reviewModalPrevBtn = document.getElementById('review-modal-prev-btn');
  const reviewModalNextBtn = document.getElementById('review-modal-next-btn');

  let activeReviewIndex = -1;
  let reviewsDrawerSettleTimer = null;
  let reviewSlideTimer = null;
  let reviewSlideToken = 0;

  function escapeReviewHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getReviewerInitials(name) {
    const parts = String(name)
      .trim()
      .split(/\s+/)
      .filter((part) => /[\p{L}\p{N}]/u.test(part));
    if (parts.length === 0) return '•';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function buildReviewStarsHTML(count = 5) {
    const starSvg = '<svg class="review-star-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z"/></svg>';
    return `<span class="review-stars" role="img" aria-label="Оценка ${count} из 5">${starSvg.repeat(count)}</span>`;
  }

  function buildReviewerAvatarHTML(review) {
    if (review.avatar) {
      return `<img src="${escapeReviewHtml(review.avatar)}" alt="${escapeReviewHtml(review.name)}" width="42" height="42" loading="lazy" decoding="async" draggable="false" />`;
    }
    return escapeReviewHtml(getReviewerInitials(review.name));
  }

  function buildReviewCardHTML(review, index) {
    const replyText = typeof review.reply === 'string' ? review.reply.trim() : '';
    const replyHTML = replyText
      ? `
          <div class="review-card-reply">
            <div class="review-card-reply-label">О клиенте:</div>
            <div class="review-card-reply-text">${escapeReviewHtml(replyText)}</div>
          </div>
        `
      : '';

    return `
      <button
        type="button"
        class="glass-card spotlight-surface review-card"
        data-review-index="${index}"
        aria-label="Открыть отзыв от ${escapeReviewHtml(review.name)}"
      >
        <div class="review-card-top">
          <div class="review-header">
            <div class="reviewer-info">
              <div class="reviewer-avatar">${buildReviewerAvatarHTML(review)}</div>
              <div class="reviewer-meta">
                <div class="reviewer-name">${escapeReviewHtml(review.name)}</div>
                ${buildReviewStarsHTML(review.rating)}
              </div>
            </div>
          </div>
          <p class="review-text">${escapeReviewHtml(review.text)}</p>
          ${replyHTML}
        </div>
        <div class="review-footer">
          <span class="review-read-more">Читать полностью</span>
        </div>
      </button>
    `;
  }

  let extraReviewsRendered = false;

  function ensureExtraReviewsRendered() {
    if (extraReviewsRendered || !reviewsDrawerGrid) return;
    extraReviewsRendered = true;
    const extraReviews = CLIENT_REVIEWS.slice(REVIEWS_INITIAL_COUNT);
    reviewsDrawerGrid.innerHTML = extraReviews
      .map((rev, idx) => buildReviewCardHTML(rev, idx + REVIEWS_INITIAL_COUNT))
      .join('');
    bindSpotlightSurfaces();
  }

  function renderReviews() {
    if (!reviewsGrid) return;
    const primaryReviews = CLIENT_REVIEWS.slice(0, REVIEWS_INITIAL_COUNT);
    const extraReviews = CLIENT_REVIEWS.slice(REVIEWS_INITIAL_COUNT);

    reviewsGrid.innerHTML = primaryReviews
      .map((rev, idx) => buildReviewCardHTML(rev, idx))
      .join('');

    extraReviewsRendered = false;
    if (reviewsDrawerGrid) {
      if (reviewsDrawer?.classList.contains('is-open')) {
        ensureExtraReviewsRendered();
      } else {
        reviewsDrawerGrid.innerHTML = '';
      }
    }

    if (reviewsActions) {
      reviewsActions.style.display = extraReviews.length > 0 ? '' : 'none';
    }
    if (reviewsToggleLabel) {
      reviewsToggleLabel.textContent = 'Больше отзывов';
    }
  }

  function smoothScrollToY(destY, customDuration, easingFn) {
    cancelSmoothScroll();
    const startY = window.scrollY || window.pageYOffset;
    const clampedDest = Math.max(0, destY);
    const distance = clampedDest - startY;
    if (Math.abs(distance) < 4) return;

    if (cachedReducedMotion) {
      window.scrollTo(0, clampedDest);
      return;
    }

    const duration =
      typeof customDuration === 'number'
        ? customDuration
        : Math.min(1100, Math.max(620, Math.abs(distance) * 0.55));
    const ease = typeof easingFn === 'function' ? easingFn : easeInOutQuint;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = ease(progress);
      window.scrollTo(0, startY + distance * eased);
      if (progress < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = null;
        onScroll(false);
      }
    }

    scrollAnimId = requestAnimationFrame(step);
  }

  const reviewsTopPark = document.getElementById('reviews-top-park');
  const reviewsFixedBar = document.getElementById('reviews-fixed-bar');
  const reviewsToggleBtnTop = document.getElementById('reviews-toggle-btn-top');
  const reviewsToggleBtnFixed = document.getElementById('reviews-toggle-btn-fixed');
  let reviewsFloatActive = false;
  let reviewsFloatMode = 'bottom';
  let reviewsFloatTransitionRaf = null;
  let cachedReviewsBtnHeight = 0;
  let lastFloatSyncTs = 0;

  function setReviewsToggleMode(mode) {
    if (reviewsFloatMode === mode) return;
    reviewsFloatMode = mode;

    const showFixed = mode === 'fixed';
    const showTop = mode === 'top';
    const hideBottom = showFixed || showTop;

    if (reviewsFixedBar) {
      reviewsFixedBar.classList.toggle('is-visible', showFixed);
      reviewsFixedBar.setAttribute('aria-hidden', String(!showFixed));
      reviewsFixedBar.inert = !showFixed;
    }

    if (reviewsTopPark) {
      reviewsTopPark.classList.toggle('is-visible', showTop);
      reviewsTopPark.setAttribute('aria-hidden', String(!showTop));
      reviewsTopPark.inert = !showTop;
    }

    if (reviewsActions) {
      reviewsActions.classList.toggle('is-parked-elsewhere', hideBottom);
      reviewsActions.setAttribute('aria-hidden', String(hideBottom));
      reviewsActions.inert = hideBottom;
    }
  }

  // Pure layout READ so onScroll() can batch all reads strictly before DOM writes
  function measureReviewsToggleMode() {
    if (!reviewsActions || !reviewsTopPark || !reviewsFixedBar) return null;
    if (!reviewsFloatActive) return 'bottom';

    if (!cachedReviewsBtnHeight) {
      cachedReviewsBtnHeight = reviewsToggleBtn?.offsetHeight || 50;
    }
    const btnH = cachedReviewsBtnHeight;
    const bottomGap = isMobileViewport() ? 68 : 26;
    const fixedTopY = window.innerHeight - bottomGap - btnH;
    const topParkY = reviewsTopPark.getBoundingClientRect().top;
    const bottomParkY = reviewsActions.getBoundingClientRect().top;

    if (bottomParkY <= fixedTopY) return 'bottom';
    if (topParkY >= fixedTopY) return 'top';
    return 'fixed';
  }

  function updateReviewsToggleFloat() {
    lastFloatSyncTs = performance.now();
    const nextMode = measureReviewsToggleMode();
    if (nextMode) setReviewsToggleMode(nextMode);
  }

  function syncReviewsFloatFor(durationMs, onComplete) {
    if (reviewsFloatTransitionRaf) {
      cancelAnimationFrame(reviewsFloatTransitionRaf);
      reviewsFloatTransitionRaf = null;
    }
    const start = performance.now();
    function tick(now) {
      if (!document.hidden && now - lastFloatSyncTs >= 64) {
        updateReviewsToggleFloat();
      }
      if (now - start < durationMs) {
        reviewsFloatTransitionRaf = requestAnimationFrame(tick);
      } else {
        reviewsFloatTransitionRaf = null;
        if (!document.hidden) updateReviewsToggleFloat();
        if (typeof onComplete === 'function') onComplete();
      }
    }
    reviewsFloatTransitionRaf = requestAnimationFrame(tick);
  }

  function getElementsBelowReviewsDrawer() {
    const list = [];
    if (reviewsActions) list.push(reviewsActions);
    let sec = reviewsSection ? reviewsSection.nextElementSibling : null;
    while (sec) {
      list.push(sec);
      sec = sec.nextElementSibling;
    }
    return list;
  }

  function cancelReviewsAnimations(finalizeState = false) {
    clearTimeout(reviewsDrawerSettleTimer);
    if (finalizeState) {
      reviewsDrawerToken += 1;
      cancelSmoothScroll();
      if (reviewsFloatTransitionRaf) {
        cancelAnimationFrame(reviewsFloatTransitionRaf);
        reviewsFloatTransitionRaf = null;
      }
    }
    for (let i = 0; i < activeReviewsAnims.length; i++) {
      try { activeReviewsAnims[i].cancel(); } catch (_) {}
    }
    activeReviewsAnims = [];
    clearInlineDrawerPose(reviewsDrawerMask, reviewsDrawerInner, activeReviewsBelowEls);
    activeReviewsBelowEls = [];
    isReviewsAnimating = false;
    if (reviewsDrawer) {
      reviewsDrawer.classList.remove('is-animating');
      if (finalizeState) {
        const shouldBeOpen = reviewsToggleBtn?.getAttribute('aria-expanded') === 'true';
        if (shouldBeOpen) {
          reviewsDrawer.classList.add('is-open', 'is-settled');
          reviewsDrawer.setAttribute('aria-hidden', 'false');
          reviewsDrawer.inert = false;
          updateReviewsToggleFloat();
        } else {
          reviewsDrawer.classList.remove('is-open', 'is-settled');
          reviewsDrawer.setAttribute('aria-hidden', 'true');
          reviewsDrawer.inert = true;
          reviewsFloatActive = false;
          updateReviewsToggleFloat();
        }
      }
    }
  }

  function toggleReviewsDrawer() {
    if (!reviewsDrawer || !reviewsToggleBtn) return;
    if (isPortfolioAnimating) cancelPortfolioAnimations(true);
    const isOpening = reviewsToggleBtn.getAttribute('aria-expanded') !== 'true';
    const token = ++reviewsDrawerToken;
    const isMob = isMobileViewport();

    const wasReviewsAnimating = isReviewsAnimating;
    const curMaskY = wasReviewsAnimating ? getComputedTranslateY(reviewsDrawerMask) : 0;
    const curInnerY = wasReviewsAnimating ? getComputedTranslateY(reviewsDrawerInner) : 0;
    const curOpacity = wasReviewsAnimating ? getComputedOpacity(reviewsDrawerInner) : 1;
    const curReviewCardPoses = wasReviewsAnimating
      ? snapshotCardPoses(reviewsDrawerGrid, '.review-card')
      : [];
    const closingReviewRows =
      !isOpening && !wasReviewsAnimating ? collectVisualRows(reviewsDrawerGrid, '.review-card').rows : [];
    cancelReviewsAnimations(false);

    if (isOpening) {
      cancelSmoothScroll();
      if (!extraReviewsRendered) {
        ensureExtraReviewsRendered();
      }
      reviewsFloatActive = true;
      reviewsDrawer.inert = false;
      reviewsDrawer.classList.add('is-open');
      reviewsDrawer.classList.remove('is-settled');
      reviewsDrawer.setAttribute('aria-hidden', 'false');
      reviewsToggleBtn.setAttribute('aria-expanded', 'true');
      if (reviewsToggleLabel) reviewsToggleLabel.textContent = 'Свернуть отзывы';

      const H = reviewsDrawer.offsetHeight;
      cachedReviewsBtnHeight = reviewsToggleBtn.offsetHeight || 50;
      if (H <= 1 || !canUseWaapi(reviewsDrawerMask)) {
        reviewsDrawer.classList.add('is-settled');
        updateReviewsToggleFloat();
        spotlightRectsDirty = true;
        return;
      }

      const isReversing = wasReviewsAnimating && curMaskY <= 0 && curMaskY > -H;
      if (
        isReversing &&
        curMaskY >= -0.5 &&
        curOpacity >= 0.99 &&
        curReviewCardPoses.every((p) => p.opacity >= 0.99 && p.transform === 'translate3d(0, 0px, 0)')
      ) {
        reviewsDrawer.classList.add('is-settled');
        updateReviewsToggleFloat();
        spotlightRectsDirty = true;
        return;
      }

      const { rows } = isReversing
        ? { rows: [] }
        : collectVisualRows(reviewsDrawerGrid, '.review-card');
      const plan = computeRowStaggerPlan(H, rows.length, isMob, true);

      const startMaskY = isReversing ? curMaskY : -H;
      const startInnerY = isReversing ? curInnerY : H;
      const remainRatio = Math.max(0.24, Math.min(1, Math.abs(startMaskY) / Math.max(1, H)));
      const drawerDur = isReversing ? Math.round(plan.drawerDur * remainRatio) : plan.drawerDur;
      const belowEls = getElementsBelowReviewsDrawer();
      activeReviewsBelowEls = belowEls;
      isReviewsAnimating = true;
      reviewsDrawer.classList.add('is-animating');
      for (let i = 0; i < belowEls.length; i++) {
        belowEls[i].style.willChange = 'transform';
      }

      const opts = { duration: drawerDur, easing: DRAWER_EASE_REVIEWS_OPEN, fill: 'forwards' };
      const anims = [];
      const maskAnim = reviewsDrawerMask.animate(
        [
          { transform: `translate3d(0, ${startMaskY.toFixed(2)}px, 0)` },
          { transform: 'translate3d(0, 0px, 0)' }
        ],
        opts
      );
      anims.push(maskAnim);

      anims.push(
        reviewsDrawerInner.animate(
          [
            { transform: `translate3d(0, ${startInnerY.toFixed(2)}px, 0)` },
            { transform: 'translate3d(0, 0px, 0)' }
          ],
          opts
        )
      );

      if (isReversing && curOpacity < 0.999) {
        anims.push(
          reviewsDrawerInner.animate(
            [{ opacity: curOpacity }, { opacity: 1 }],
            { duration: Math.round(drawerDur * 0.78), easing: DRAWER_EASE_REVIEWS_OPEN, fill: 'forwards' }
          )
        );
      }

      if (isReversing && curReviewCardPoses.length) {
        animateSnapshotIn(curReviewCardPoses, drawerDur, anims);
      }

      for (let i = 0; i < belowEls.length; i++) {
        anims.push(
          belowEls[i].animate(
            [
              { transform: `translate3d(0, ${startMaskY.toFixed(2)}px, 0)` },
              { transform: 'translate3d(0, 0px, 0)' }
            ],
            opts
          )
        );
      }

      const lastRowAnim = !isReversing ? animateRowsStaggerIn(rows, plan, isMob, anims, true) : null;
      const totalDuration = !isReversing ? Math.max(drawerDur, plan.lastRowEnd) : drawerDur;
      const finishAnim = !isReversing && lastRowAnim && plan.lastRowEnd > drawerDur ? lastRowAnim : maskAnim;

      activeReviewsAnims = anims;
      syncReviewsFloatFor(totalDuration + 60);
      finishAnim.onfinish = () => {
        if (token !== reviewsDrawerToken) return;
        for (let i = 0; i < anims.length; i++) {
          try { anims[i].cancel(); } catch (_) {}
        }
        activeReviewsAnims = [];
        clearInlineDrawerPose(reviewsDrawerMask, reviewsDrawerInner, belowEls);
        activeReviewsBelowEls = [];
        isReviewsAnimating = false;
        reviewsDrawer.classList.remove('is-animating');
        if (reviewsToggleBtn.getAttribute('aria-expanded') === 'true') {
          reviewsDrawer.classList.add('is-settled');
          spotlightRectsDirty = true;
        }
      };
    } else {
      const startY = window.scrollY || window.pageYOffset;
      const drawerHeight = reviewsDrawer.offsetHeight;
      let targetScrollY = null;

      if (reviewsSection) {
        const sectionTop = reviewsSection.getBoundingClientRect().top + startY;
        const compactSectionHeight = Math.max(0, reviewsSection.offsetHeight - drawerHeight);
        const centerOffset = Math.max(
          94,
          Math.min(180, Math.round((window.innerHeight - compactSectionHeight) / 2))
        );
        const futureMaxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - drawerHeight - window.innerHeight
        );
        targetScrollY = Math.min(futureMaxScroll, Math.max(0, sectionTop - centerOffset));
      }

      reviewsDrawer.classList.remove('is-settled');
      reviewsDrawer.setAttribute('aria-hidden', 'true');
      reviewsDrawer.inert = true;
      reviewsToggleBtn.setAttribute('aria-expanded', 'false');
      if (reviewsToggleLabel) {
        reviewsToggleLabel.textContent = 'Больше отзывов';
      }

      const finalizeReviewsClose = () => {
        if (token !== reviewsDrawerToken) return;
        for (let i = 0; i < activeReviewsAnims.length; i++) {
          try { activeReviewsAnims[i].cancel(); } catch (_) {}
        }
        activeReviewsAnims = [];
        clearInlineDrawerPose(reviewsDrawerMask, reviewsDrawerInner, activeReviewsBelowEls);
        activeReviewsBelowEls = [];
        isReviewsAnimating = false;
        reviewsDrawer.classList.remove('is-open', 'is-animating', 'is-settled');
        reviewsFloatActive = false;
        updateReviewsToggleFloat();
        spotlightRectsDirty = true;
      };

      if (drawerHeight <= 1 || !canUseWaapi(reviewsDrawerMask)) {
        finalizeReviewsClose();
        if (targetScrollY !== null && Math.abs(targetScrollY - startY) > 12) {
          window.scrollTo(0, targetScrollY);
        }
        return;
      }

      const openRatio = Math.max(0.15, Math.min(1, 1 + curMaskY / Math.max(1, drawerHeight)));
      const duration = Math.round(computeDrawerCloseDuration(drawerHeight, isMob, true) * openRatio);
      const slidePx = isMob ? 18 : 26;
      const belowEls = getElementsBelowReviewsDrawer();
      activeReviewsBelowEls = belowEls;
      isReviewsAnimating = true;
      reviewsDrawer.classList.add('is-animating');
      for (let i = 0; i < belowEls.length; i++) {
        belowEls[i].style.willChange = 'transform';
      }

      const opts = { duration, easing: DRAWER_EASE_REVIEWS_CLOSE, fill: 'forwards' };
      const anims = [];
      const maskAnim = reviewsDrawerMask.animate(
        [
          { transform: `translate3d(0, ${curMaskY.toFixed(2)}px, 0)` },
          { transform: `translate3d(0, ${(-drawerHeight).toFixed(2)}px, 0)` }
        ],
        opts
      );
      anims.push(maskAnim);

      anims.push(
        reviewsDrawerInner.animate(
          [
            { transform: `translate3d(0, ${curInnerY.toFixed(2)}px, 0)` },
            { transform: `translate3d(0, ${(drawerHeight - slidePx).toFixed(2)}px, 0)` }
          ],
          opts
        )
      );

      anims.push(
        reviewsDrawerInner.animate(
          [{ opacity: curOpacity }, { opacity: 0 }],
          { duration: Math.round(duration * 0.84), easing: DRAWER_EASE_REVIEWS_CLOSE, fill: 'forwards' }
        )
      );

      if (wasReviewsAnimating && curReviewCardPoses.length) {
        animateSnapshotOut(curReviewCardPoses, duration, isMob, anims, DRAWER_EASE_REVIEWS_CLOSE);
      } else if (closingReviewRows.length > 1) {
        animateRowsStaggerOut(closingReviewRows, duration, isMob, anims, DRAWER_EASE_REVIEWS_CLOSE);
      }

      for (let i = 0; i < belowEls.length; i++) {
        anims.push(
          belowEls[i].animate(
            [
              { transform: `translate3d(0, ${curMaskY.toFixed(2)}px, 0)` },
              { transform: `translate3d(0, ${(-drawerHeight).toFixed(2)}px, 0)` }
            ],
            opts
          )
        );
      }

      activeReviewsAnims = anims;

      if (targetScrollY !== null && Math.abs(targetScrollY - startY) > 12) {
        smoothScrollToY(targetScrollY, duration, easeReviewsCloseScroll);
      }

      syncReviewsFloatFor(duration + 50);
      maskAnim.onfinish = finalizeReviewsClose;
    }
  }

  function buildReviewSlideInnerHTML(index) {
    const review = CLIENT_REVIEWS[index];
    if (!review) return '';
    const replyText = typeof review.reply === 'string' ? review.reply.trim() : '';
    const replyHTML = replyText
      ? `
          <div class="review-modal-reply">
            <div class="review-modal-reply-label">О клиенте:</div>
            <div class="review-modal-reply-text">${escapeReviewHtml(replyText)}</div>
          </div>
        `
      : '';

    return `
      <div class="review-modal-body">
        <div class="review-modal-header">
          <div class="reviewer-avatar">${buildReviewerAvatarHTML(review)}</div>
          <div class="reviewer-meta">
            <div class="reviewer-name">${escapeReviewHtml(review.name)}</div>
            ${buildReviewStarsHTML(review.rating)}
          </div>
        </div>
        <div class="review-modal-scroll">
          <div class="review-modal-text">${escapeReviewHtml(review.text)}</div>
          ${replyHTML}
        </div>
      </div>
    `;
  }

  function openReviewModal(index) {
    if (!reviewModal || !reviewModalStage || !CLIENT_REVIEWS.length) return;
    clearTimeout(reviewSlideTimer);
    reviewSlideToken += 1;

    const normalized = ((index % CLIENT_REVIEWS.length) + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length;
    activeReviewIndex = normalized;
    cancelSmoothScroll();

    reviewModalStage.innerHTML = `<div class="review-slide-layer is-active">${buildReviewSlideInnerHTML(activeReviewIndex)}</div>`;
    reviewModal.classList.add('open');
    if (modal?.classList.contains('open')) closeCaseModal();
    if (contactsModal?.classList.contains('open')) closeContactsModal();
    if (document.activeElement && !reviewModal.contains(document.activeElement)) {
      document.activeElement.blur?.();
    }
    lockBodyScroll();
  }

  function stepReviewModal(delta) {
    if (!reviewModalStage || !CLIENT_REVIEWS.length || activeReviewIndex < 0) return;

    const nextIndex = (activeReviewIndex + delta + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length;
    if (nextIndex === activeReviewIndex) return;

    const isNext = delta > 0;
    clearTimeout(reviewSlideTimer);
    const token = ++reviewSlideToken;

    const existingLayers = Array.from(reviewModalStage.querySelectorAll('.review-slide-layer'));
    const activeLayers = existingLayers.filter((el) => el.classList.contains('is-active'));
    const outgoingLayer = activeLayers[activeLayers.length - 1] || existingLayers[existingLayers.length - 1] || null;
    for (let i = 0; i < existingLayers.length; i++) {
      if (existingLayers[i] !== outgoingLayer) existingLayers[i].remove();
    }

    activeReviewIndex = nextIndex;

    const incomingLayer = document.createElement('div');
    incomingLayer.className = `review-slide-layer ${isNext ? 'is-incoming-next' : 'is-incoming-prev'}`;
    incomingLayer.innerHTML = buildReviewSlideInnerHTML(activeReviewIndex);
    reviewModalStage.appendChild(incomingLayer);

    requestAnimationFrame(() => {
      if (token !== reviewSlideToken) return;
      requestAnimationFrame(() => {
        if (token !== reviewSlideToken) return;
        if (outgoingLayer) {
          outgoingLayer.classList.remove('is-active', 'is-incoming-next', 'is-incoming-prev');
          outgoingLayer.classList.add(isNext ? 'is-leaving-next' : 'is-leaving-prev');
        }
        incomingLayer.classList.remove('is-incoming-next', 'is-incoming-prev');
        incomingLayer.classList.add('is-active');
      });
    });

    reviewSlideTimer = setTimeout(() => {
      if (token !== reviewSlideToken) return;
      if (outgoingLayer && outgoingLayer.parentNode === reviewModalStage) {
        outgoingLayer.remove();
      }
    }, 420);
  }

  function closeReviewModal() {
    if (!reviewModal) return;
    clearTimeout(reviewSlideTimer);
    reviewSlideToken += 1;
    reviewModal.classList.remove('open');
    unlockBodyScroll();
    activeReviewIndex = -1;
  }

  function handleReviewGridClick(e) {
    const card = e.target.closest('.review-card');
    if (!card) return;
    const idx = Number(card.dataset.reviewIndex);
    if (Number.isInteger(idx)) openReviewModal(idx);
  }

  reviewsGrid?.addEventListener('click', handleReviewGridClick);
  reviewsDrawerGrid?.addEventListener('click', handleReviewGridClick);
  reviewsToggleBtn?.addEventListener('pointerenter', ensureExtraReviewsRendered, { once: true, passive: true });
  reviewsToggleBtn?.addEventListener('focusin', ensureExtraReviewsRendered, { once: true });
  reviewsToggleBtn?.addEventListener('click', toggleReviewsDrawer);
  reviewsToggleBtnTop?.addEventListener('click', () => {
    if (reviewsToggleBtn?.getAttribute('aria-expanded') === 'true') toggleReviewsDrawer();
  });
  reviewsToggleBtnFixed?.addEventListener('click', () => {
    if (reviewsToggleBtn?.getAttribute('aria-expanded') === 'true') toggleReviewsDrawer();
  });

  reviewModalPrevBtn?.addEventListener('click', () => stepReviewModal(-1));
  reviewModalNextBtn?.addEventListener('click', () => stepReviewModal(1));
  reviewModal?.addEventListener('click', (e) => {
    if (e.target === reviewModal) closeReviewModal();
  });

  bindModalSwipe(reviewModal, {
    onPrev: () => stepReviewModal(-1),
    onNext: () => stepReviewModal(1),
    ignoreSelector: 'button'
  });

  window.addEventListener('keydown', (e) => {
    if (!reviewModal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeReviewModal();
    else if (e.key === 'ArrowLeft') stepReviewModal(-1);
    else if (e.key === 'ArrowRight') stepReviewModal(1);
  });

  // -------------------------------------------------------------------------
  // 6. Silky Custom Inertial Smooth Scroll
  // -------------------------------------------------------------------------
  let scrollAnimId = null;
  let cachedBelowHeroPullPx = null;
  let cachedBridgeDocTop = 0;

  const PULL_SCROLL_RANGE = 420;
  // Minimal air kept between hero content bottom and portfolio title while both move
  const PULL_MIN_AIR = 56;
  const heroSectionEl = document.querySelector('.hero-section');
  const heroGridEl = document.querySelector('.hero-grid');
  const portfolioTitleEl =
    document.querySelector('#portfolio .section-header') || document.getElementById('portfolio');
  // Hero lifts slower than portfolio pulls in, so the gap visibly tightens without abrupt lift
  let heroLiftRatio = 0.65;

  // Transform-independent document offset (offsetTop ignores CSS transforms)
  function docOffsetTop(el) {
    let y = 0;
    while (el) {
      y += el.offsetTop;
      el = el.offsetParent;
    }
    return y;
  }

  function getPortfolioTargetTop() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    return Math.round(Math.min(176, Math.max(120, vh * 0.165)));
  }

  const mobileViewportQuery = window.matchMedia('(max-width: 820px)');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let cachedIsMobile = mobileViewportQuery.matches;
  let cachedReducedMotion = reducedMotionQuery.matches;

  function syncMediaQueryCaches() {
    cachedIsMobile = mobileViewportQuery.matches;
    cachedReducedMotion = reducedMotionQuery.matches;
  }
  if (mobileViewportQuery.addEventListener) {
    mobileViewportQuery.addEventListener('change', syncMediaQueryCaches);
  }
  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', syncMediaQueryCaches);
  }

  function isMobileViewport() {
    return cachedIsMobile;
  }

  function computeAdaptivePull() {
    if (isMobileViewport()) {
      heroLiftRatio = 0.65;
      return 0;
    }
    if (!heroGridEl || !portfolioTitleEl) return null;
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const titleY = docOffsetTop(portfolioTitleEl);
    const heroContentBottom = docOffsetTop(heroGridEl) + heroGridEl.offsetHeight;
    // Where the portfolio title rests once the pull completes (upper part of viewport, with air)
    const targetTop = getPortfolioTargetTop();
    const maxPull = vh * 0.78;
    const pull = Math.max(0, Math.min(maxPull, titleY - PULL_SCROLL_RANGE - targetTop));
    // Keep hero slower than portfolio (<= 0.82) while clearing hero labels on #portfolio landing
    const freeGap = Math.max(0, titleY - heroContentBottom - PULL_MIN_AIR);
    const minLiftForAir = pull > 0 ? 1 - freeGap / pull : 0.65;
    const portfolioDestY = Math.max(PULL_SCROLL_RANGE, titleY - targetTop - pull);
    const minLiftForClear = pull > 0 ? (heroContentBottom - portfolioDestY + 24) / pull : 0.65;
    heroLiftRatio = Math.min(0.82, Math.max(0.65, minLiftForAir, minLiftForClear));
    return Math.round(pull);
  }

  function refreshScrollMetrics() {
    if (bridgeWrap) {
      cachedBridgeDocTop = docOffsetTop(bridgeWrap);
    }
    // Adaptive pull: portfolio title lands near the top (with air) after a short scroll
    const adaptivePull = computeAdaptivePull();
    if (adaptivePull !== null) {
      if (adaptivePull !== cachedBelowHeroPullPx) {
        document.documentElement.style.setProperty('--below-hero-pull', `${adaptivePull}px`);
        cachedBelowHeroPullPx = adaptivePull;
      }
      lastAppliedPullPx = -1;
      return;
    }
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--below-hero-pull');
    const parsed = parseFloat(raw);
    cachedBelowHeroPullPx = Number.isFinite(parsed) ? parsed : 340;
    lastAppliedPullPx = -1;
  }

  function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function cancelSmoothScroll() {
    if (scrollAnimId) {
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = null;
    }
  }

  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function getBelowHeroPullPx() {
    if (cachedBelowHeroPullPx === null) {
      refreshScrollMetrics();
    }
    return cachedBelowHeroPullPx;
  }

  function smoothScrollToSelector(selector, options = {}) {
    const target = selector === '#top' ? document.body : document.querySelector(selector);
    if (!target) return;

    cancelSmoothScroll();
    const startY = window.scrollY || window.pageYOffset;
    const isMobile = isMobileViewport();
    const headerOffset = selector === '#top' ? 0 : isMobile ? 16 : 94;
    const isInsideBelowHero =
      selector !== '#top' &&
      sectionsBelowHero &&
      sectionsBelowHero.contains(target);
    const maxPull = isMobile ? 0 : getBelowHeroPullPx();
    const remainingPull = isInsideBelowHero ? Math.max(0, maxPull - currentBelowHeroPull) : 0;
    let rawTargetY;
    if (selector === '#top') {
      rawTargetY = 0;
    } else if (!isMobile && selector === '#portfolio' && portfolioTitleEl) {
      // Align portfolio title directly to targetTop so pull completes and hero metrics clear viewport
      rawTargetY = docOffsetTop(portfolioTitleEl) - getPortfolioTargetTop() - maxPull;
    } else if (isMobile && selector === '#portfolio' && portfolioTitleEl) {
      rawTargetY = docOffsetTop(portfolioTitleEl) - 88;
    } else {
      rawTargetY = target.getBoundingClientRect().top + startY - headerOffset - remainingPull;
    }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = Math.min(maxScroll, Math.max(0, rawTargetY));
    const distance = destY - startY;

    if (Math.abs(distance) < 4) return;

    if (cachedReducedMotion) {
      window.scrollTo(0, destY);
      onScroll(true);
      return;
    }

    if (isMobile) {
      window.scrollTo({ top: destY, behavior: 'smooth' });
      return;
    }

    const absDist = Math.abs(distance);
    const isGentle = Boolean(options.gentle);
    const duration = isGentle
      ? Math.min(2800, Math.max(1450, 520 + absDist * 0.72))
      : Math.min(2650, Math.max(850, 420 + absDist * 0.68));
    const easeFn = easeInOutCubic;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeFn(progress);
      window.scrollTo(0, startY + distance * eased);
      if (progress < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = null;
        onScroll(false);
      }
    }

    scrollAnimId = requestAnimationFrame(step);
  }

  document.querySelectorAll('.js-smooth-scroll').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        if (isMobileViewport() && link.classList.contains('hero-photo-link')) {
          return;
        }
        smoothScrollToSelector(href, {
          gentle:
            link.classList.contains('hero-photo-link') ||
            link.classList.contains('portfolio-bridge') ||
            Boolean(link.closest('.hero-cta-row'))
        });
      }
    });
  });

  // -------------------------------------------------------------------------
  // 7. FAQ Accordion & Handle Copy
  // -------------------------------------------------------------------------
  const faqListEl = document.getElementById('faq-list') || document.querySelector('.faq-list');
  faqListEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq-question');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    const ans = item?.querySelector('.faq-answer');
    if (!item || !ans) return;

    const isOpen = item.classList.contains('open');
    // Read scrollHeight BEFORE mutating classes/maxHeight to avoid forced synchronous layout
    const targetHeight = !isOpen ? ans.scrollHeight + 24 : 0;
    faqListEl.querySelectorAll('.faq-item.open').forEach((other) => {
      other.classList.remove('open');
      const otherBtn = other.querySelector('.faq-question');
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      const oa = other.querySelector('.faq-answer');
      if (oa) oa.style.maxHeight = '0px';
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      ans.style.maxHeight = targetHeight + 'px';
    }
    spotlightRectsDirty = true;
  });

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.userSelect = 'text';
    ta.style.webkitUserSelect = 'text';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast(`Скопировано: ${text}`);
    }
    document.body.removeChild(ta);
  }

  function resolveContactHref(rawValue, plaqueEl) {
    const text = String(rawValue || '').trim();
    if (!text) return '#';
    if (/^https?:\/\//i.test(text)) return text;
    if (text.startsWith('@')) {
      const handle = text.slice(1).trim();
      if (!handle) return '#';
      if (plaqueEl?.classList.contains('contact-plaque--vk')) return `https://vk.com/${handle}`;
      return `https://t.me/${handle}`;
    }
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(text)) {
      return `https://${text}`;
    }
    if (plaqueEl?.classList.contains('contact-plaque--tg')) return `https://t.me/${text}`;
    if (plaqueEl?.classList.contains('contact-plaque--vk')) return `https://vk.com/${text}`;
    return '#';
  }

  function syncContactLinkHrefs() {
    document.querySelectorAll('#contacts a.contact-plaque, #contacts-modal a.contact-plaque').forEach((link) => {
      const handleEl = link.querySelector('.contact-card-handle');
      const raw = (handleEl?.textContent || '').trim();
      if (raw) {
        link.setAttribute('href', resolveContactHref(raw, link));
      }
    });
  }

  syncContactLinkHrefs();

  document.querySelectorAll('#contacts a.contact-plaque, #contacts-modal a.contact-plaque').forEach((link) => {
    link.addEventListener('click', () => {
      const handleEl = link.querySelector('.contact-card-handle');
      const raw = (handleEl?.textContent || '').trim();
      if (raw) {
        link.setAttribute('href', resolveContactHref(raw, link));
      }
    });
  });

  function bindCopyTagButton(btnId, pillId) {
    let resetTimer = null;
    const btn = document.getElementById(btnId);
    btn?.addEventListener('click', () => {
      const valueToCopy = (btn.querySelector('.contact-card-handle')?.textContent || '').trim();
      if (!valueToCopy) return;
      copyText(valueToCopy, `Скопировано: ${valueToCopy}`);
      const pill = document.getElementById(pillId);
      if (pill) {
        pill.textContent = 'Скопировано';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          pill.textContent = 'Копировать';
        }, 2200);
      }
    });
  }

  bindCopyTagButton('copy-tag-btn', 'copy-pill-label');
  bindCopyTagButton('modal-copy-tag-btn', 'modal-copy-pill-label');

  // Header "Обсудить проект" Contacts Modal
  const headerContactsBtn = document.getElementById('header-contacts-btn');
  const contactsModal = document.getElementById('contacts-modal');
  const contactsModalCloseBtn = document.getElementById('contacts-modal-close');

  function openContactsModal() {
    if (!contactsModal) return;
    cancelSmoothScroll();
    contactsModal.classList.add('open');
    if (modal?.classList.contains('open')) closeCaseModal();
    if (reviewModal?.classList.contains('open')) closeReviewModal();
    if (document.activeElement && !contactsModal.contains(document.activeElement)) {
      document.activeElement.blur?.();
    }
    lockBodyScroll();
  }

  function closeContactsModal() {
    if (!contactsModal) return;
    contactsModal.classList.remove('open');
    unlockBodyScroll();
  }

  headerContactsBtn?.addEventListener('click', openContactsModal);
  contactsModalCloseBtn?.addEventListener('click', closeContactsModal);
  contactsModal?.addEventListener('click', (e) => {
    if (e.target === contactsModal) closeContactsModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactsModal?.classList.contains('open')) {
      closeContactsModal();
    }
  });

  // -------------------------------------------------------------------------
  // 8. Counters, Neutral Header Menu on Hero, Litvitskyi Inverting Cursor & Spotlight
  // -------------------------------------------------------------------------
  function animateCounters() {
    const delayMs = 260;
    const duration = 4200;
    const counterItems = Array.from(document.querySelectorAll('.counter')).map((el) => ({
      el,
      target: Number(el.dataset.target || 0),
      lastValue: -1
    }));
    if (!counterItems.length) return;
    if (cachedReducedMotion) {
      for (let i = 0; i < counterItems.length; i++) {
        counterItems[i].el.textContent = String(counterItems[i].target);
      }
      return;
    }

    setTimeout(() => {
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 1.9);
        for (let i = 0; i < counterItems.length; i++) {
          const item = counterItems[i];
          const nextVal = Math.round(item.target * eased);
          if (nextVal !== item.lastValue) {
            item.lastValue = nextVal;
            item.el.textContent = nextVal.toString();
          }
        }
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, delayMs);
  }

  const navLinks = document.querySelectorAll('.nav-link');
  const bridgeChevrons = document.querySelectorAll('.bridge-chevron');
  const bridgeWrap = document.querySelector('.portfolio-bridge-wrap');
  const sectionsBelowHero = document.getElementById('sections-below-hero');
  const sectionIds = ['portfolio', 'reviews', 'faq-section', 'contacts'];
  const sectionEls = sectionIds.map((id) => ({ id, el: document.getElementById(id) }));
  let lastActiveNavId = null;
  let lastNavCheckY = -999;
  let lastChevronMask = -1;
  let lastMobileChevronProgress = -1;
  let mobileChevronsStyled = false;
  let lastBridgePointerDisabled = false;
  let lastMobileBridgeRatio = -1;
  let lastMobileBridgeY = null;
  const MOBILE_BRIDGE_START_OFFSET = 60;
  let scrollEventRafId = null;

  let currentBelowHeroPull = 0;
  let targetBelowHeroPull = 0;
  let lastAppliedPullPx = -1;
  let pullWillChangeActive = false;
  let pullRafId = null;
  let pullLastTime = 0;

  function setPullWillChange(active) {
    if (pullWillChangeActive === active) return;
    pullWillChangeActive = active;
    const val = active ? 'transform' : '';
    if (sectionsBelowHero) sectionsBelowHero.style.willChange = val;
    if (heroSectionEl) heroSectionEl.style.willChange = val;
    if (bridgeWrap) bridgeWrap.style.willChange = active ? 'opacity, transform' : '';
  }

  function softPullEase(t) {
    // Low-peak blend of linear + smoothstep (max slope 1.325 vs 1.875 in smootherstep) to avoid mid-scroll jump
    const smooth = t * t * (3 - 2 * t);
    return 0.35 * t + 0.65 * smooth;
  }

  function updateMobileBridgeFade(scrollTop) {
    if (!bridgeWrap) return;
    const vh = window.innerHeight || 800;
    const bridgeTop = cachedBridgeDocTop > 0 ? cachedBridgeDocTop : (cachedBridgeDocTop = docOffsetTop(bridgeWrap));
    const bridgeViewY = bridgeTop - scrollTop;
    const fadeStart = vh * 0.34;
    const fadeEnd = vh * 0.08;
    const raw =
      bridgeViewY >= fadeStart
        ? 0
        : bridgeViewY <= fadeEnd
          ? 1
          : (fadeStart - bridgeViewY) / Math.max(1, fadeStart - fadeEnd);
    const ratio = softPullEase(raw);
    const riseRange = Math.max(120, bridgeTop - fadeStart);
    const riseRaw = cachedReducedMotion ? 1 : Math.max(0, Math.min(1, scrollTop / riseRange));
    const riseEase = softPullEase(riseRaw);
    const yPx = cachedReducedMotion ? 0 : MOBILE_BRIDGE_START_OFFSET * (1 - riseEase) - 14 * ratio;

    if (
      lastMobileBridgeY !== null &&
      Math.abs(yPx - lastMobileBridgeY) < 0.15 &&
      Math.abs(ratio - lastMobileBridgeRatio) < 0.004
    ) {
      return;
    }
    lastMobileBridgeRatio = ratio;
    lastMobileBridgeY = yPx;

    bridgeWrap.style.transform = `translate3d(0, ${yPx.toFixed(2)}px, 0)`;

    if (ratio <= 0.004) {
      if (bridgeWrap.style.opacity) bridgeWrap.style.opacity = '';
      if (lastBridgePointerDisabled) {
        lastBridgePointerDisabled = false;
        bridgeWrap.style.pointerEvents = '';
      }
      return;
    }

    bridgeWrap.style.opacity = (1 - ratio).toFixed(3);
    const disablePtr = ratio > 0.7;
    if (disablePtr !== lastBridgePointerDisabled) {
      lastBridgePointerDisabled = disablePtr;
      bridgeWrap.style.pointerEvents = disablePtr ? 'none' : '';
    }
  }

  function applyBelowHeroPull(px, maxPull) {
    if (!sectionsBelowHero) return;
    if (isMobileViewport() || maxPull <= 0) {
      setPullWillChange(false);
      if (lastAppliedPullPx === 0) return;
      lastAppliedPullPx = 0;
      if (sectionsBelowHero.style.transform) sectionsBelowHero.style.transform = '';
      if (heroSectionEl) {
        window.__heroLiftPx = 0;
        if (heroSectionEl.style.transform) heroSectionEl.style.transform = '';
      }
      if (!isMobileViewport() && bridgeWrap) {
        if (bridgeWrap.style.opacity) bridgeWrap.style.opacity = '';
        if (bridgeWrap.style.transform) bridgeWrap.style.transform = '';
        if (lastBridgePointerDisabled) {
          lastBridgePointerDisabled = false;
          bridgeWrap.style.pointerEvents = '';
        }
      }
      return;
    }
    lastMobileBridgeRatio = -1;
    lastMobileBridgeY = null;
    const clamped = Math.max(0, Math.min(maxPull, px));
    if (lastAppliedPullPx >= 0 && Math.abs(clamped - lastAppliedPullPx) < 0.005) return;
    lastAppliedPullPx = clamped;
    spotlightRectsDirty = true;

    if (clamped === 0) {
      if (sectionsBelowHero.style.transform) sectionsBelowHero.style.transform = '';
      if (heroSectionEl) {
        window.__heroLiftPx = 0;
        if (heroSectionEl.style.transform) heroSectionEl.style.transform = '';
      }
      if (bridgeWrap) {
        if (bridgeWrap.style.opacity) bridgeWrap.style.opacity = '';
        if (bridgeWrap.style.transform) bridgeWrap.style.transform = '';
        if (lastBridgePointerDisabled) {
          lastBridgePointerDisabled = false;
          bridgeWrap.style.pointerEvents = '';
        }
      }
      return;
    }

    sectionsBelowHero.style.transform = `translate3d(0, ${(-clamped).toFixed(2)}px, 0)`;
    if (heroSectionEl) {
      const heroLift = clamped * heroLiftRatio;
      window.__heroLiftPx = heroLift;
      heroSectionEl.style.transform = `translate3d(0, ${(-heroLift).toFixed(2)}px, 0)`;
    }
    if (bridgeWrap) {
      const ratio = maxPull > 0 ? Math.min(1, clamped / (maxPull * 0.62)) : 0;
      bridgeWrap.style.opacity = (1 - ratio).toFixed(3);
      bridgeWrap.style.transform = `translate3d(0, ${(-14 * ratio).toFixed(2)}px, 0)`;
      const disablePtr = ratio > 0.7;
      if (disablePtr !== lastBridgePointerDisabled) {
        lastBridgePointerDisabled = disablePtr;
        bridgeWrap.style.pointerEvents = disablePtr ? 'none' : '';
      }
    }
  }

  function tickBelowHeroPull(now) {
    if (isMobileViewport()) {
      pullRafId = null;
      pullLastTime = 0;
      targetBelowHeroPull = 0;
      currentBelowHeroPull = 0;
      applyBelowHeroPull(0, 0);
      return;
    }
    const dt = pullLastTime ? Math.min((now - pullLastTime) / 16.667, 2.5) : 1;
    pullLastTime = now;
    const maxPull = getBelowHeroPullPx();
    const diff = targetBelowHeroPull - currentBelowHeroPull;
    // Ultra-silky damped interpolation: absorbs fast wheel/trackpad bursts without abrupt jumps
    const factor = diff >= 0 ? 0.055 : 0.048;
    const alpha = 1 - Math.pow(1 - factor, dt);
    currentBelowHeroPull += diff * alpha;

    if (spotlightRafId !== null) {
      flushSpotlightReadOnly(now);
    }

    if (Math.abs(targetBelowHeroPull - currentBelowHeroPull) < 0.08) {
      currentBelowHeroPull = targetBelowHeroPull;
      applyBelowHeroPull(currentBelowHeroPull, maxPull);
      pullRafId = null;
      pullLastTime = 0;
      setPullWillChange(false);
      return;
    }

    applyBelowHeroPull(currentBelowHeroPull, maxPull);
    pullRafId = requestAnimationFrame(tickBelowHeroPull);
  }

  function updateBelowHeroPullTarget(scrollTop, immediate) {
    if (!sectionsBelowHero) return;
    if (isMobileViewport()) {
      if (pullRafId) {
        cancelAnimationFrame(pullRafId);
        pullRafId = null;
      }
      pullLastTime = 0;
      targetBelowHeroPull = 0;
      currentBelowHeroPull = 0;
      applyBelowHeroPull(0, 0);
      updateMobileBridgeFade(scrollTop);
      return;
    }
    const maxPull = getBelowHeroPullPx();
    const rawProgress = Math.max(0, Math.min(1, scrollTop / PULL_SCROLL_RANGE));
    targetBelowHeroPull = softPullEase(rawProgress) * maxPull;

    if (immediate) {
      if (pullRafId) {
        cancelAnimationFrame(pullRafId);
        pullRafId = null;
      }
      pullLastTime = 0;
      currentBelowHeroPull = targetBelowHeroPull;
      setPullWillChange(false);
      applyBelowHeroPull(currentBelowHeroPull, maxPull);
      return;
    }

    if (!pullRafId && Math.abs(targetBelowHeroPull - currentBelowHeroPull) >= 0.08) {
      pullLastTime = 0;
      setPullWillChange(true);
      pullRafId = requestAnimationFrame(tickBelowHeroPull);
    }
  }

  function onScroll(immediatePull) {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    spotlightRectsDirty = true;

    // 1) Batch ALL layout READS strictly before any DOM writes
    lastFloatSyncTs = performance.now();
    const nextFloatMode = measureReviewsToggleMode();

    let nextNavId = lastActiveNavId;
    let shouldUpdateNav = false;
    if (
      scrollAnimId === null &&
      (immediatePull === true ||
        (scrollTop <= 140 && lastActiveNavId !== '') ||
        Math.abs(scrollTop - lastNavCheckY) >= 18)
    ) {
      lastNavCheckY = scrollTop;
      let currentId = '';
      const triggerLine = Math.min(280, window.innerHeight * 0.36);
      if (scrollTop > 140) {
        for (let i = 0; i < sectionEls.length; i++) {
          const { id, el } = sectionEls[i];
          if (!el) continue;
          if (el.getBoundingClientRect().top <= triggerLine) {
            currentId = id;
          } else {
            break;
          }
        }
      }
      if (currentId !== lastActiveNavId) {
        nextNavId = currentId;
        shouldUpdateNav = true;
      }
    }

    // 2) Apply ALL DOM style / class WRITES after reads
    if (nextFloatMode) setReviewsToggleMode(nextFloatMode);
    updateBelowHeroPullTarget(scrollTop, immediatePull === true);

    if (bridgeChevrons.length === 3) {
      if (isMobileViewport() && bridgeWrap) {
        if (lastChevronMask !== 0) {
          lastChevronMask = 0;
          bridgeChevrons[0].classList.remove('is-lit');
          bridgeChevrons[1].classList.remove('is-lit');
          bridgeChevrons[2].classList.remove('is-lit');
        }
        const vh = window.innerHeight || 800;
        const bridgeTop = cachedBridgeDocTop > 0 ? cachedBridgeDocTop : (cachedBridgeDocTop = docOffsetTop(bridgeWrap));
        const bridgeVisualY =
          bridgeTop - scrollTop + (lastMobileBridgeY !== null ? lastMobileBridgeY : MOBILE_BRIDGE_START_OFFSET);
        const startY = vh * 0.82;
        const endY = vh * 0.40;
        const p = Math.max(0, Math.min(1, (startY - bridgeVisualY) / Math.max(1, startY - endY)));
        if (
          lastMobileChevronProgress < 0 ||
          Math.abs(p - lastMobileChevronProgress) >= 0.004 ||
          (p === 0 && lastMobileChevronProgress !== 0) ||
          (p === 1 && lastMobileChevronProgress !== 1)
        ) {
          lastMobileChevronProgress = p;
          mobileChevronsStyled = true;
          for (let i = 0; i < 3; i++) {
            const segRaw = Math.max(0, Math.min(1, (p - i * 0.26) / 0.48));
            const segEase = segRaw * segRaw * (3 - 2 * segRaw);
            const alpha = 0.20 + 0.72 * segEase;
            bridgeChevrons[i].style.color = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          }
        }
      } else {
        if (mobileChevronsStyled) {
          mobileChevronsStyled = false;
          lastMobileChevronProgress = -1;
          lastChevronMask = -1;
          for (let i = 0; i < 3; i++) {
            bridgeChevrons[i].style.color = '';
          }
        }
        const mask =
          (scrollTop > 12 ? 1 : 0) |
          (scrollTop > 65 ? 2 : 0) |
          (scrollTop > 135 ? 4 : 0);
        if (mask !== lastChevronMask) {
          lastChevronMask = mask;
          bridgeChevrons[0].classList.toggle('is-lit', (mask & 1) !== 0);
          bridgeChevrons[1].classList.toggle('is-lit', (mask & 2) !== 0);
          bridgeChevrons[2].classList.toggle('is-lit', (mask & 4) !== 0);
        }
      }
    }

    // Keep ALL header tabs neutral ('') while viewing the Hero screen!
    if (shouldUpdateNav) {
      lastActiveNavId = nextNavId;
      navLinks.forEach((link) => {
        link.classList.toggle('active', nextNavId !== '' && link.getAttribute('href') === `#${nextNavId}`);
      });
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      lastScrollActivityTs = performance.now();
      if (scrollEventRafId) return;
      scrollEventRafId = requestAnimationFrame(() => {
        scrollEventRafId = null;
        onScroll(false);
      });
    },
    { passive: true }
  );
  window.addEventListener(
    'touchmove',
    () => {
      lastScrollActivityTs = performance.now();
    },
    { passive: true }
  );
  let resizeRafId = null;
  let lastResizeWidth = window.innerWidth;
  window.addEventListener(
    'resize',
    () => {
      if (resizeRafId !== null) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        const nextWidth = window.innerWidth;
        const widthChanged = nextWidth !== lastResizeWidth;
        lastResizeWidth = nextWidth;
        cachedIsMobile = nextWidth <= 820;
        spotlightRectsDirty = true;

        // Ignore mobile address-bar height-only resize while scrolling unless floating reviews bar is active
        if (cachedIsMobile && !widthChanged && !reviewsFloatActive) {
          return;
        }

        if (widthChanged) {
          if (isPortfolioAnimating) cancelPortfolioAnimations(true);
          if (isReviewsAnimating) cancelReviewsAnimations(true);
          cachedReviewsBtnHeight = 0;
          lastMobileBridgeRatio = -1;
          lastMobileBridgeY = null;
          syncPortfolioDrawerPosition();
        }

        // Batch reads before writes
        const openFaqAns = widthChanged
          ? Array.from(document.querySelectorAll('.faq-item.open .faq-answer'))
          : [];
        const faqHeights = openFaqAns.map((ans) => ans.scrollHeight + 24);
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const nextFloatMode = measureReviewsToggleMode();
        refreshScrollMetrics();

        // Writes
        updateBelowHeroPullTarget(scrollTop, true);
        if (nextFloatMode) setReviewsToggleMode(nextFloatMode);
        if (cachedIsMobile && isCursorActive) resetCursorState();
        for (let i = 0; i < openFaqAns.length; i++) {
          openFaqAns[i].style.maxHeight = faqHeights[i] + 'px';
        }
      });
    },
    { passive: true }
  );

  const revealTargets = document.querySelectorAll('.reveal');
  let remainingReveals = revealTargets.length;
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
          remainingReveals -= 1;
          if (remainingReveals <= 0) {
            revealObs.disconnect();
          }
        }
      });
    },
    { threshold: 0.08 }
  );

  revealTargets.forEach((el) => revealObs.observe(el));

  const contactsSectionEl = document.getElementById('contacts');
  if (contactsSectionEl && 'IntersectionObserver' in window) {
    const contactsShimmerObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          contactsSectionEl.classList.toggle('is-shimmer-active', entry.isIntersecting);
        });
      },
      { threshold: 0.22 }
    );
    contactsShimmerObs.observe(contactsSectionEl);
  }

  let spotlightRafId = null;
  let spotlightClientX = 0;
  let spotlightClientY = 0;
  let lastSpotlightRawTarget = null;
  let activeSpotlightCards = [];
  let spotlightRectCache = [];
  let spotlightRectsDirty = true;
  let spotlightHoverSettleTimer = null;
  let spotlightReadFrameId = -1;

  function flushSpotlightReadOnly(frameNow) {
    const count = activeSpotlightCards.length;
    if (!count) return;
    if (spotlightRectsDirty || spotlightRectCache.length !== count) {
      spotlightRectCache.length = count;
      for (let i = 0; i < count; i++) {
        const card = activeSpotlightCards[i];
        spotlightRectCache[i] = card && card.isConnected ? card.getBoundingClientRect() : null;
      }
      spotlightRectsDirty = false;
      spotlightReadFrameId = frameNow;
    }
  }

  function flushSpotlightFrame(frameNow) {
    spotlightRafId = null;
    const count = activeSpotlightCards.length;
    if (!count) return;
    if ((spotlightRectsDirty || spotlightRectCache.length !== count) && spotlightReadFrameId !== frameNow) {
      spotlightRectCache.length = count;
      for (let i = 0; i < count; i++) {
        const card = activeSpotlightCards[i];
        spotlightRectCache[i] = card && card.isConnected ? card.getBoundingClientRect() : null;
      }
      spotlightRectsDirty = pullRafId !== null;
    }
    for (let i = 0; i < count; i++) {
      const rect = spotlightRectCache[i];
      if (!rect) continue;
      const card = activeSpotlightCards[i];
      card.style.setProperty('--mouse-x', `${(spotlightClientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--mouse-y', `${(spotlightClientY - rect.top).toFixed(1)}px`);
    }
  }

  function handleSpotlightMove(e) {
    if (e.pointerType === 'touch' || !cachedIsFinePointer || cachedIsMobile) return;
    const target = e.target;
    if (target !== lastSpotlightRawTarget) {
      lastSpotlightRawTarget = target;
      const prevFirst = activeSpotlightCards[0] || null;
      const prevLen = activeSpotlightCards.length;
      activeSpotlightCards.length = 0;
      let el =
        target && typeof target.closest === 'function'
          ? target.closest('.spotlight-surface')
          : null;
      while (el) {
        activeSpotlightCards.push(el);
        el = el.parentElement ? el.parentElement.closest('.spotlight-surface') : null;
      }
      if (activeSpotlightCards[0] !== prevFirst || activeSpotlightCards.length !== prevLen) {
        spotlightRectsDirty = true;
        clearTimeout(spotlightHoverSettleTimer);
        if (activeSpotlightCards.length) {
          spotlightHoverSettleTimer = setTimeout(() => {
            spotlightRectsDirty = true;
          }, 380);
        }
      }
    }
    if (!activeSpotlightCards.length) return;
    spotlightClientX = e.clientX;
    spotlightClientY = e.clientY;
    if (spotlightRafId === null) {
      spotlightRafId = requestAnimationFrame(flushSpotlightFrame);
    }
  }

  function bindSpotlightSurfaces() {
    // Delegated via single rAF-throttled listener below (zero per-card reflow storm)
    lastSpotlightRawTarget = null;
    spotlightRectsDirty = true;
  }

  // Litvitskyi White Contrast-Inverting Cursor + Global Cursor Light + V3 Synchronous Engine
  const cursorRing = document.getElementById('cursor-ring');
  const cursorAmbient = document.getElementById('cursor-ambient-light');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  let cachedIsFinePointer = finePointerQuery.matches;
  if (finePointerQuery.addEventListener) {
    finePointerQuery.addEventListener('change', () => {
      cachedIsFinePointer = finePointerQuery.matches;
    });
  }
  let isCursorActive = false;
  let lastCursorX = -9999;
  let lastCursorY = -9999;
  let lastCursorTarget = null;
  let pendingCursorTarget = null;
  let lastCursorInteractive = false;
  let cursorFrameRafId = null;
  let lastTouchEventTime = 0;
  let lastPointerMoveTime = 0;

  function applyCursorTransform(x, y) {
    const transform = `translate3d(${x}px, ${y}px, 0)`;
    if (cursorRing) {
      cursorRing.style.transform = transform;
    }
    if (cursorAmbient) {
      cursorAmbient.style.transform = transform;
    }
  }

  function updateCursorHoverTarget(targetEl) {
    if (!cursorRing || targetEl === lastCursorTarget) return;
    lastCursorTarget = targetEl;
    const isInteractive = Boolean(
      targetEl &&
      typeof targetEl.closest === 'function' &&
      targetEl.closest('a, button, .majestic-tab, .case-card, [role="button"]')
    );
    if (isInteractive !== lastCursorInteractive) {
      lastCursorInteractive = isInteractive;
      cursorRing.classList.toggle('is-hovering', isInteractive);
    }
  }

  function flushCursorFrame() {
    cursorFrameRafId = null;
    if (!isCursorActive) return;
    applyCursorTransform(lastCursorX, lastCursorY);
    updateCursorHoverTarget(pendingCursorTarget);
  }

  function syncCursor(clientX, clientY, targetEl) {
    if (document.hidden || !cachedIsFinePointer || cachedIsMobile) return;
    if (typeof clientX !== 'number' || typeof clientY !== 'number') return;

    const coordsChanged = clientX !== lastCursorX || clientY !== lastCursorY;
    const targetChanged = targetEl !== pendingCursorTarget;
    pendingCursorTarget = targetEl;

    if (!isCursorActive) {
      lastCursorX = clientX;
      lastCursorY = clientY;
      if (cursorFrameRafId !== null) {
        cancelAnimationFrame(cursorFrameRafId);
        cursorFrameRafId = null;
      }
      // Position synchronously BEFORE showing opacity to avoid a 1-frame flash at stale coordinates
      applyCursorTransform(clientX, clientY);
      updateCursorHoverTarget(targetEl);
      isCursorActive = true;
      document.body.classList.add('cursor-active');
    } else if (coordsChanged || targetChanged) {
      lastCursorX = clientX;
      lastCursorY = clientY;
      if ((cursorRing || cursorAmbient) && cursorFrameRafId === null) {
        cursorFrameRafId = requestAnimationFrame(flushCursorFrame);
      }
    }
  }

  function handleGlobalPointerMove(e) {
    if (e.pointerType === 'touch') {
      lastTouchEventTime = performance.now();
      return;
    }
    const now = performance.now();
    if (e.type === 'pointermove') {
      lastPointerMoveTime = now;
    } else if (e.type === 'mousemove') {
      if (now - lastTouchEventTime < 700 || now - lastPointerMoveTime < 50) {
        return;
      }
    }
    handleSpotlightMove(e);
    syncCursor(e.clientX, e.clientY, e.target);
  }

  window.addEventListener('touchstart', () => {
    lastTouchEventTime = performance.now();
    if (isCursorActive) resetCursorState();
  }, { passive: true });

  if ('PointerEvent' in window) {
    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
  }
  // Always keep mousemove fallback: on macOS Chromium/WebKit pointermove hover stream can stall after tab/app switch
  window.addEventListener('mousemove', handleGlobalPointerMove, { passive: true });

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'touch') {
        lastTouchEventTime = performance.now();
        if (isCursorActive) resetCursorState();
        return;
      }
      syncCursor(e.clientX, e.clientY, e.target);
      cursorRing?.classList.add('is-pressed');
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      cursorRing?.classList.remove('is-pressed');
    },
    { passive: true }
  );

  window.addEventListener(
    'pointercancel',
    () => {
      cursorRing?.classList.remove('is-pressed');
    },
    { passive: true }
  );

  function resetCursorState() {
    if (cursorFrameRafId !== null) {
      cancelAnimationFrame(cursorFrameRafId);
      cursorFrameRafId = null;
    }
    if (spotlightRafId !== null) {
      cancelAnimationFrame(spotlightRafId);
      spotlightRafId = null;
    }
    clearTimeout(spotlightHoverSettleTimer);
    activeSpotlightCards.length = 0;
    spotlightRectCache.length = 0;
    lastSpotlightRawTarget = null;
    spotlightRectsDirty = true;

    isCursorActive = false;
    lastCursorX = -9999;
    lastCursorY = -9999;
    lastCursorTarget = null;
    pendingCursorTarget = null;
    lastCursorInteractive = false;
    document.body.classList.remove('cursor-active');
    cursorRing?.classList.remove('is-hovering', 'is-pressed');
  }

  document.documentElement.addEventListener('mouseleave', resetCursorState);

  window.addEventListener('blur', resetCursorState);

  window.addEventListener('focus', () => {
    if (cursorFrameRafId !== null) {
      cancelAnimationFrame(cursorFrameRafId);
      cursorFrameRafId = null;
    }
    cursorRing?.classList.remove('is-pressed');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resetCursorState();
    }
  });

  // -------------------------------------------------------------------------
  // 9. Smooth Page Entrance & Reload Fade + Initialize
  // -------------------------------------------------------------------------
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  let isPageLeaving = false;

  function resetScrollToTop() {
    cancelSmoothScroll();
    window.scrollTo(0, 0);
  }

  function prewarmAllPortfolioThumbs() {
    if (isConstrainedNetwork()) return;
    ensurePortfolioIndexes();
    const queue = [];
    const perFolderFirstBatch = isMobileViewport() ? 10 : 8;
    const buckets = PORTFOLIO_FOLDERS.map((folder) => itemsByFolderMap.get(folder.id) || []);

    // Pass 1: warm top visible rows of EVERY folder first (round-robin across tabs)
    for (let rank = 0; rank < perFolderFirstBatch; rank++) {
      for (let b = 0; b < buckets.length; b++) {
        const item = buckets[b][rank];
        if (item && item.imageUrl) queue.push(item.imageUrl);
      }
    }
    // Pass 2: warm remaining items & album previews smoothly in background
    for (let b = 0; b < buckets.length; b++) {
      const items = buckets[b];
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (i >= perFolderFirstBatch && item.imageUrl) {
          queue.push(item.imageUrl);
        }
        if (Array.isArray(item.albumSlides)) {
          const extra = item.albumSlides.slice(1, 5);
          for (let j = 0; j < extra.length; j++) queue.push(extra[j]);
        }
      }
    }
    if (!queue.length) return;
    prewarmThumbQueue(queue, isMobileViewport() ? 3 : 5, true);
  }

  function prewarmVisibleImages() {
    if (isAnyDrawerAnimating() || isBodyScrollLocked) {
      runWhenScrollIdle(prewarmVisibleImages, 160);
      return;
    }
    const imgs = Array.from(
      document.querySelectorAll('.majestic-tab-art, #reviews-grid .reviewer-avatar img')
    );
    for (let i = 0; i < imgs.length; i++) {
      if (imgs[i].loading === 'lazy') imgs[i].loading = 'eager';
    }
    prewarmAllPortfolioThumbs();
    if (!isMobileViewport()) {
      runWhenScrollIdle(ensureExtraReviewsRendered, 400);
    }
  }

  function schedulePostLoadPrewarm() {
    const startDelay = isMobileViewport() ? 480 : 420;
    const trigger = () => setTimeout(prewarmVisibleImages, startDelay);
    if (document.readyState !== 'loading') {
      trigger();
    } else {
      document.addEventListener('DOMContentLoaded', trigger, { once: true });
    }
  }

  function revealPage() {
    isPageLeaving = false;
    document.body.classList.remove('page-leaving');
    let revealed = false;
    const triggerReady = () => {
      if (revealed) return;
      revealed = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.classList.add('page-ready');
        });
      });
    };

    const waiters = [];

    const heroImg = document.getElementById('hero-portrait-img');
    if (heroImg && typeof heroImg.decode === 'function' && !heroImg.complete) {
      waiters.push(
        Promise.race([
          heroImg.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 220))
        ])
      );
    }

    if (document.fonts) {
      const fontLoads = [];
      if (typeof document.fonts.load === 'function') {
        fontLoads.push(document.fonts.load('800 1em Unbounded', 'АA').catch(() => {}));
        fontLoads.push(document.fonts.load('400 1em Manrope', 'АA').catch(() => {}));
        fontLoads.push(document.fonts.load('500 1em Manrope', 'АA').catch(() => {}));
        fontLoads.push(document.fonts.load('700 1em Manrope', 'АA').catch(() => {}));
      }
      if (document.fonts.ready) {
        fontLoads.push(document.fonts.ready.catch(() => {}));
      }
      if (fontLoads.length) {
        waiters.push(
          Promise.race([
            Promise.all(fontLoads),
            new Promise((resolve) => setTimeout(resolve, 650))
          ])
        );
      }
    }

    if (waiters.length) {
      Promise.all(waiters).then(triggerReady, triggerReady);
      setTimeout(triggerReady, 700);
    } else {
      triggerReady();
    }
  }

  function triggerSmoothReload() {
    if (isPageLeaving) return;
    isPageLeaving = true;
    if (cachedReducedMotion) {
      window.location.reload();
      return;
    }
    document.body.classList.add('page-leaving');
    setTimeout(() => {
      window.location.reload();
    }, 480);
  }

  window.addEventListener('keydown', (e) => {
    const isReloadKey =
      (e.key === 'F5' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) ||
      ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.code === 'KeyR');
    if (!isReloadKey) return;
    e.preventDefault();
    triggerSmoothReload();
  });

  // Re-measure adaptive pull once fonts/images settle (hero height may change)
  function remeasurePull() {
    refreshScrollMetrics();
    updateBelowHeroPullTarget(window.scrollY || document.documentElement.scrollTop, false);
  }
  window.addEventListener('load', remeasurePull);
  if (document.fonts) {
    if (document.fonts.ready) {
      document.fonts.ready.then(remeasurePull).catch(() => {});
    }
    if (document.fonts.addEventListener) {
      document.fonts.addEventListener('loadingdone', remeasurePull);
    }
  }

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    if (modal?.classList.contains('open')) closeCaseModal();
    if (reviewModal?.classList.contains('open')) closeReviewModal();
    if (contactsModal?.classList.contains('open')) closeContactsModal();
    resetScrollToTop();
    onScroll(true);
    revealPage();
  });

  window.addEventListener('pagehide', () => {
    document.body.classList.add('page-leaving');
  });

  // -------------------------------------------------------------------------
  // 10. Image Copy & Context-Menu Protection
  // -------------------------------------------------------------------------
  const PROTECTED_IMAGE_SELECTOR =
    'img, .case-card, .case-preview, .modal-hero, .modal-artwork-slot, .hero-photo-link, .hero-minimal-photo, .reviewer-avatar, .majestic-tab';

  document.addEventListener('contextmenu', (e) => {
    if (e.target && typeof e.target.closest === 'function' && e.target.closest(PROTECTED_IMAGE_SELECTOR)) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  resetScrollToTop();
  // Measure hero/portfolio scroll geometry BEFORE mutating below-the-fold grids to avoid startup forced reflow
  refreshScrollMetrics();
  renderFolders();
  renderReviews();
  bindSpotlightSurfaces();
  animateCounters();
  onScroll(true);
  revealPage();
  schedulePostLoadPrewarm();
})();
