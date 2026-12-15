(function () {
  'use strict';

// أشكال شارات حقيقية (SVG Vector Emblems) بدون أي صلبان أو مربعات
function getBadgeVectorSVG(shape, c1, c2, symbolType) {
    var color1 = c1 || '#2D4BFF';
    var color2 = c2 || '#1E33B8';
    var uid = 'bg_' + (shape || 'sh') + '_' + Math.random().toString(36).slice(2, 7);

    var defs =
      '<defs>' +
        '<linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + color1 + '"/>' +
          '<stop offset="100%" stop-color="' + color2 + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + uid + '_shine" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="rgba(255,255,255,0.42)"/>' +
          '<stop offset="60%" stop-color="rgba(255,255,255,0.05)"/>' +
          '<stop offset="100%" stop-color="rgba(255,255,255,0)"/>' +
        '</linearGradient>' +
      '</defs>';

    var baseShape = '';
    if (shape === 'shield') {
      baseShape =
        '<path d="M18 3 L31 8 V17.5 C31 25.6 25.4 31 18 33.5 C10.6 31 5 25.6 5 17.5 V8 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<path d="M18 4.8 L29.2 9.1 V17.2 C29.2 21.5 27.1 25.1 23.8 27.7 C19.5 21 15.5 14 18 4.8 Z" fill="url(#' + uid + '_shine)" pointer-events="none"/>';
    } else if (shape === 'gear') {
      baseShape =
        '<path d="M18 3.2 L20.8 6.3 L25 5.5 L26.4 9.5 L30.4 11 L29.6 15.2 L32.7 18 L29.6 20.8 L30.4 25 L26.4 26.5 L25 30.5 L20.8 29.7 L18 32.8 L15.2 29.7 L11 30.5 L9.6 26.5 L5.6 25 L6.4 20.8 L3.3 18 L6.4 15.2 L5.6 11 L9.6 9.5 L11 5.5 L15.2 6.3 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.45)" stroke-width="1.25" stroke-linejoin="round"/>' +
        '<circle cx="18" cy="18" r="9.2" fill="rgba(0,0,0,.16)" stroke="rgba(255,255,255,.3)" stroke-width="1"/>';
    } else if (shape === 'hex') {
      baseShape =
        '<path d="M18 3 L30.8 10.3 V25.7 L18 33 L5.2 25.7 V10.3 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<path d="M18 4.8 L29.2 11.2 V18.5 L6.8 18.5 V11.2 Z" fill="url(#' + uid + '_shine)" pointer-events="none"/>';
    } else if (shape === 'medal') {
      baseShape =
        '<path d="M12.2 23.5 L8.8 33.5 L18 29.5 L27.2 33.5 L23.8 23.5 Z" fill="' + color2 + '" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-linejoin="round"/>' +
        '<circle cx="18" cy="15" r="11.8" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/>' +
        '<circle cx="18" cy="15" r="9.4" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="1"/>';
    } else if (shape === 'star8') {
      baseShape =
        '<polygon points="18,2.2 22.3,7.8 29.3,7.2 28.7,14.2 34.3,18.5 28.7,22.8 29.3,29.8 22.3,29.2 18,34.8 13.7,29.2 6.7,29.8 7.3,22.8 1.7,18.5 7.3,14.2 6.7,7.2 13.7,7.8" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.25" stroke-linejoin="round"/>';
    } else {
      // crown / crest
      baseShape =
        '<path d="M4.5 24.5 L7.5 10.5 L13.5 16 L18 7 L22.5 16 L28.5 10.5 L31.5 24.5 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<rect x="5.5" y="26.5" width="25" height="3.6" rx="1.8" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>';
    }

    var yShift = (shape === 'medal') ? -3 : (shape === 'crown' ? 0.5 : 0);
    var innerIcon = '<g transform="translate(2,' + (2 + yShift) + ')">';

    if (symbolType === 'code') {
      innerIcon +=
        '<polyline points="12.5,12.5 8.5,16 12.5,19.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polyline points="19.5,12.5 23.5,16 19.5,19.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="17" y1="11.5" x2="15" y2="20.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (symbolType === 'heart_pulse') {
      innerIcon +=
        '<path d="M8.5 16.5 H12.2 L14.3 11.5 L17.6 20.5 L19.6 16.5 H23.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (symbolType === 'atom') {
      innerIcon +=
        '<circle cx="16" cy="16" r="2.3" fill="#fff"/>' +
        '<ellipse cx="16" cy="16" rx="7.6" ry="3" transform="rotate(30 16 16)" fill="none" stroke="#fff" stroke-width="1.45"/>' +
        '<ellipse cx="16" cy="16" rx="7.6" ry="3" transform="rotate(-30 16 16)" fill="none" stroke="#fff" stroke-width="1.45"/>';
    } else if (symbolType === 'compass') {
      innerIcon +=
        '<circle cx="16" cy="16" r="6.6" fill="none" stroke="#fff" stroke-width="1.65"/>' +
        '<polygon points="16,11.2 18.2,16 16,20.8 13.8,16" fill="#fff"/>';
    } else if (symbolType === 'pen') {
      innerIcon +=
        '<path d="M11.5 20.5 L19.5 12.5 L21.8 14.8 L13.8 22.8 H11.5 Z" fill="#fff" stroke-linejoin="round"/>' +
        '<line x1="18.2" y1="13.8" x2="20.5" y2="16.1" stroke="' + color2 + '" stroke-width="1.2"/>';
    } else if (symbolType === 'chart') {
      innerIcon +=
        '<rect x="10" y="16.5" width="2.6" height="5.5" rx="1.1" fill="#fff"/>' +
        '<rect x="14.7" y="13" width="2.6" height="9" rx="1.1" fill="#fff"/>' +
        '<rect x="19.4" y="10" width="2.6" height="12" rx="1.1" fill="#fff"/>';
    } else {
      innerIcon +=
        '<polygon points="16,9.8 17.9,13.7 22.2,14.3 19.1,17.3 19.8,21.6 16,19.6 12.2,21.6 12.9,17.3 9.8,14.3 14.1,13.7" fill="#fff" stroke-linejoin="round"/>';
    }

    innerIcon += '</g>';

    return '<svg viewBox="0 0 36 36" aria-hidden="true">' + defs + baseShape + innerIcon + '</svg>';
  }

  var CATALOG = [
    {
      id:'theme_navy_orange', type:'theme', rarity:'rare', price:120, season:'exam', featured:true,
      previewKey:'navy-orange', swatch:'#E86A17', bgSwatch:'#F8F6F1', sideSwatch:'#0F1E36',
      en:{ name:'Off-White & Navy Orange', desc:'60% Warm Off-White, 30% Deep Navy structure, and 10% energetic Orange accents.' },
      ar:{ name:'أوف وايت وكحلي برتقالي', desc:'60% أوف وايت مريح، 30% كحلي غامق للهيكل، و10% برتقالي نشط للأزرار.' }
    },
    {
      id:'theme_charcoal_pink', type:'theme', rarity:'epic', price:240,
      previewKey:'charcoal-pink', swatch:'#FF2E93', bgSwatch:'#121316', sideSwatch:'#17191E',
      en:{ name:'Charcoal & Hot Pink', desc:'60% Deep Charcoal dark mode, 30% Silver typography, and 10% Hot Pink glow.' },
      ar:{ name:'فحمي وفضي زهري فاقع', desc:'60% فحمي داكن، 30% فضي للنصوص، و10% زهري فاقع للأزرار.' }
    },
    {
      id:'theme_forest_gold', type:'theme', rarity:'rare', price:140, season:'exam',
      previewKey:'forest-gold', swatch:'#F5B700', bgSwatch:'#F2F7F4', sideSwatch:'#0F2E22',
      en:{ name:'Mint Forest & Gold', desc:'60% Light Mint surfaces, 30% Deep Forest Green, and 10% warm Gold highlights.' },
      ar:{ name:'أخضر فاتح وغابات وذهبي', desc:'60% أخضر فاتح للخلفيات، 30% أخضر غابات داكن، و10% ذهبي دافئ للأزرار.' }
    },
    {
      id:'theme_sand_olive', type:'theme', rarity:'rare', price:150, season:'exam',
      previewKey:'sand-olive-apricot', swatch:'#F28C38', bgSwatch:'#F7F2E7', sideSwatch:'#2D3A24',
      en:{ name:'Warm Beige & Olive', desc:'60% Warm Beige canvas, 30% Deep Olive structure, and 10% Soft Light Orange.' },
      ar:{ name:'بيج دافئ وزيتي وأورانج', desc:'60% بيج دافئ، 30% زيتي عميق، و10% أورانج فاتح مريح.' }
    },
    {
      id:'theme_midnight_lime', type:'theme', rarity:'epic', price:280,
      previewKey:'midnight-lime', swatch:'#39FF14', bgSwatch:'#0A1120', sideSwatch:'#0E1729',
      en:{ name:'Midnight Navy & Neon Lime', desc:'60% Deep Navy dark mode, 30% Cool Gray, and 10% Neon Lime developer accents.' },
      ar:{ name:'كحلي غامق ورمادي وأخضر فسفوري', desc:'60% كحلي غامق ليلي، 30% رمادي، و10% أخضر فسفوري للمبرمجين.' }
    },
    {
      id:'theme_emerald_canary', type:'theme', rarity:'epic', price:260,
      previewKey:'emerald-cream-canary', swatch:'#FFE600', bgSwatch:'#0B2B26', sideSwatch:'#0E342E',
      en:{ name:'Emerald & Canary Cream', desc:'60% Rich Emerald Green, 30% Warm Cream text, and 10% bright Canary Yellow.' },
      ar:{ name:'أخضر زمردي وكريمي وأصفر كناري', desc:'60% أخضر زمردي، 30% كريمي دافئ، و10% أصفر كناري مشرق.' }
    },
    {
      id:'theme_offwhite_electric', type:'theme', rarity:'rare', price:160,
      previewKey:'offwhite-sage-electric-blue', swatch:'#0066FF', bgSwatch:'#F7F8F6', sideSwatch:'#263530',
      en:{ name:'Off-White & Electric Blue', desc:'60% Clean Off-White, 30% Sage Gray structure, and 10% vivid Electric Blue.' },
      ar:{ name:'أوف وايت ورمادي مخضر وأزرق فاقع', desc:'60% أوف وايت نقي، 30% رمادي مخضر، و10% أزرق فاقع.' }
    },
    {
      id:'theme_mint_tangerine', type:'theme', rarity:'rare', price:170,
      previewKey:'mint-charcoal-tangerine', swatch:'#FF5E1A', bgSwatch:'#F1F7F3', sideSwatch:'#1E242B',
      en:{ name:'Light Mint & Tangerine', desc:'60% Light Mint Green, 30% Dark Charcoal Gray, and 10% Vivid Orange energy.' },
      ar:{ name:'أخضر فاتح ورمادي غامق وبرتقالي', desc:'60% أخضر فاتح، 30% رمادي غامق، و10% برتقالي فاقع.' }
    },
    {
      id:'theme_turquoise_pink', type:'theme', rarity:'legendary', price:340,
      previewKey:'turquoise-cream-pink', swatch:'#FF2E93', bgSwatch:'#0B2E33', sideSwatch:'#0E373D',
      en:{ name:'Turquoise & Hot Pink', desc:'60% Deep Turquoise, 30% Warm Cream contrast, and 10% bold Hot Pink accents.' },
      ar:{ name:'تركواز وكريمي وزهري فاقع', desc:'60% تركواز عميق، 30% كريمي متباين، و10% زهري فاقع.' }
    },
    {
      id:'theme_obsidian_amber', type:'theme', rarity:'epic', price:230,
      previewKey:'obsidian-amber', swatch:'#F59E0B', bgSwatch:'#0C0D10', sideSwatch:'#13161E',
      en:{ name:'Obsidian & Amber', desc:'60% Deep Obsidian dark canvas, 30% cool silver-gray, and 10% warm Amber focus.' },
      ar:{ name:'أوبسيديان وكهرماني', desc:'60% أوبسيديان داكن، 30% رمادي فضي، و10% كهرماني دافئ للتركيز.' }
    },
    {
      id:'theme_nordic_indigo', type:'theme', rarity:'rare', price:155, season:'exam',
      previewKey:'nordic-ice-indigo', swatch:'#4F46E5', bgSwatch:'#F4F7FB', sideSwatch:'#162238',
      en:{ name:'Nordic Ice & Indigo', desc:'60% Crisp Ice White, 30% Deep Nordic Navy, and 10% rich Indigo accents.' },
      ar:{ name:'جليدي وكحلي وإنديجو', desc:'60% أبيض جليدي نقي، 30% كحلي شمالي، و10% إنديجو واضح للأزرار.' }
    },
    {
      id:'theme_velvet_gold', type:'theme', rarity:'epic', price:270,
      previewKey:'velvet-plum-gold', swatch:'#FBBF24', bgSwatch:'#190F24', sideSwatch:'#211333',
      en:{ name:'Velvet Plum & Gold', desc:'60% Rich Velvet Plum, 30% soft lilac cream, and 10% royal Gold highlights.' },
      ar:{ name:'برقوقي مخملي وذهبي', desc:'60% برقوقي داكن، 30% ليلكي كريمي، و10% ذهبي ملكي.' }
    },
    {
      id:'theme_terracotta_teal', type:'theme', rarity:'rare', price:165, season:'exam',
      previewKey:'canyon-terracotta-teal', swatch:'#0D9488', bgSwatch:'#FAF3EE', sideSwatch:'#3B1E14',
      en:{ name:'Terracotta & Teal', desc:'60% Warm Terracotta sand, 30% deep cocoa brown, and 10% refreshing Teal.' },
      ar:{ name:'تيراكوتا وبني وتيل', desc:'60% تيراكوتا دافئ، 30% بني غامق، و10% تيل مريح للعين.' }
    },
    {
      id:'theme_slate_crimson', type:'theme', rarity:'epic', price:250,
      previewKey:'slate-crimson-pearl', swatch:'#F43F5E', bgSwatch:'#14181F', sideSwatch:'#191F2B',
      en:{ name:'Slate & Crimson', desc:'60% Dark Slate surface, 30% pearl gray contrast, and 10% bold Crimson.' },
      ar:{ name:'أردوازي ولؤلؤي وقرمزي', desc:'60% أردوازي داكن، 30% رمادي لؤلؤي، و10% قرمزي جريء.' }
    },
    {
      id:'theme_matcha_espresso', type:'theme', rarity:'rare', price:145, season:'exam',
      previewKey:'matcha-espresso-cream', swatch:'#65A30D', bgSwatch:'#EEF5EC', sideSwatch:'#2B1D14',
      en:{ name:'Matcha & Espresso', desc:'60% Soft Matcha green, 30% dark Espresso structure, and 10% fresh leaf green.' },
      ar:{ name:'ماتشا وإسبريسو وأخضر', desc:'60% ماتشا هادئ، 30% إسبريسو داكن، و10% أخضر طبيعي.' }
    },
    {
      id:'theme_arctic_cyan', type:'theme', rarity:'rare', price:160,
      previewKey:'arctic-cyan-navy', swatch:'#06B6D4', bgSwatch:'#F0F9FF', sideSwatch:'#0C2444',
      en:{ name:'Arctic & Cyan', desc:'60% Frosty Arctic white, 30% deep harbor navy, and 10% bright Cyan.' },
      ar:{ name:'أزرق قطبي وكحلي وسيان', desc:'60% أزرق قطبي فاتح، 30% كحلي عميق، و10% سيان مشرق.' }
    },
    {
      id:'theme_mocha_coral', type:'theme', rarity:'rare', price:175,
      previewKey:'mocha-latte-coral', swatch:'#FF6B57', bgSwatch:'#F8F2EC', sideSwatch:'#3A2618',
      en:{ name:'Mocha & Coral', desc:'60% Warm Latte beige, 30% roasted Mocha brown, and 10% lively Coral.' },
      ar:{ name:'موكا ولاتيه ومرجاني', desc:'60% لاتيه دافئ، 30% موكا محمص، و10% مرجاني حيوي.' }
    },
    {
      id:'theme_graphite_violet', type:'theme', rarity:'epic', price:290,
      previewKey:'graphite-violet-mint', swatch:'#A855F7', bgSwatch:'#12131A', sideSwatch:'#181B26',
      en:{ name:'Graphite, Violet & Mint', desc:'60% Graphite charcoal, 30% soft silver, and 10% vivid Violet & Mint accents.' },
      ar:{ name:'جرافيت وبنفسجي ونعناعي', desc:'60% جرافيت داكن، 30% فضي ناعم، و10% بنفسجي ونعناعي مشرق للأزرار.' }
    },
    {
      id:'theme_ivory_burgundy', type:'theme', rarity:'legendary', price:360,
      previewKey:'ivory-burgundy-brass', swatch:'#C59B27', bgSwatch:'#FBF7F0', sideSwatch:'#4A1525',
      en:{ name:'Ivory, Burgundy & Brass', desc:'60% Classic Ivory paper, 30% deep Burgundy, and 10% antique Brass.' },
      ar:{ name:'عاجي وعنابي ونحاسي', desc:'60% عاجي كلاسيكي، 30% عنابي عميق، و10% نحاسي فاخر.' }
    },
    {
      id:'theme_carbon_mint', type:'theme', rarity:'epic', price:265,
      previewKey:'carbon-mint-gold', swatch:'#10B981', bgSwatch:'#0D1112', sideSwatch:'#141C1F',
      en:{ name:'Carbon, Mint & Gold', desc:'60% Deep Carbon dark surface, 30% soft mint-gray, and 10% Emerald & Gold accents.' },
      ar:{ name:'كربوني ونعناعي وذهبي', desc:'60% كربوني داكن، 30% رمادي نعناعي، و10% أخضر زمردي وذهبي للأزرار.' }
    },
    {
      id:'theme_linen_cobalt', type:'theme', rarity:'rare', price:155, season:'exam',
      previewKey:'linen-cobalt-amber', swatch:'#2563EB', bgSwatch:'#F6F4EF', sideSwatch:'#182442',
      en:{ name:'Linen, Cobalt & Amber', desc:'60% Warm Linen canvas, 30% deep navy structure, and 10% crisp Cobalt & Amber accents.' },
      ar:{ name:'كتاني وكوبالت وكهرماني', desc:'60% كتاني دافئ، 30% كحلي غامق، و10% أزرق كوبالت وكهرماني للأزرار.' }
    },
    {
      id:'theme_espresso_peach', type:'theme', rarity:'epic', price:245,
      previewKey:'espresso-peach-plum', swatch:'#FB923C', bgSwatch:'#1C1210', sideSwatch:'#251714',
      en:{ name:'Espresso & Peach', desc:'60% Rich Espresso dark mode, 30% warm cream text, and 10% soft Peach glow.' },
      ar:{ name:'إسبريسو وخوخي وكريمي', desc:'60% إسبريسو داكن، 30% كريمي دافئ، و10% خوخي ناعم.' }
    },
    {
      id:'theme_glacier_coral', type:'theme', rarity:'rare', price:160, season:'exam',
      previewKey:'glacier-slate-coral', swatch:'#FF5A5F', bgSwatch:'#EEF6F8', sideSwatch:'#24343D',
      en:{ name:'Glacier & Coral', desc:'60% Cool Glacier white, 30% slate structure, and 10% lively Coral highlights.' },
      ar:{ name:'جليدي وأردوازي ومرجاني', desc:'60% أبيض جليدي، 30% أردوازي، و10% مرجاني حيوي.' }
    },
    {
      id:'theme_umber_cyan', type:'theme', rarity:'rare', price:170,
      previewKey:'umber-sand-cyan', swatch:'#0EA5E9', bgSwatch:'#F6EFE4', sideSwatch:'#3A281A',
      en:{ name:'Umber & Cyan', desc:'60% Warm Sand paper, 30% deep Umber brown, and 10% bright Sky Cyan.' },
      ar:{ name:'رملي وبني أومبر وسيان', desc:'60% رملي دافئ، 30% بني أومبر، و10% سيان سماوي.' }
    },
    {
      id:'theme_onyx_rose', type:'theme', rarity:'epic', price:275,
      previewKey:'onyx-rose-lilac', swatch:'#FB7185', bgSwatch:'#131118', sideSwatch:'#1A1722',
      en:{ name:'Onyx & Rose', desc:'60% Deep Onyx dark surface, 30% soft lilac gray, and 10% vibrant Rose.' },
      ar:{ name:'أونيكس ووردي وليلـكي', desc:'60% أونيكس داكن، 30% ليلكي رمادي، و10% وردي واضح.' }
    },
    {
      id:'theme_pistachio_lime', type:'theme', rarity:'rare', price:150, season:'exam',
      previewKey:'pistachio-charcoal-lime', swatch:'#84CC16', bgSwatch:'#EFF6EC', sideSwatch:'#22282A',
      en:{ name:'Pistachio & Lime', desc:'60% Calm Pistachio green, 30% charcoal contrast, and 10% crisp Lime.' },
      ar:{ name:'فستقي وفحمي وليموني', desc:'60% فستقي هادئ، 30% فحمي متباين، و10% أخضر ليموني.' }
    },
    {
      id:'theme_dune_magenta', type:'theme', rarity:'epic', price:255,
      previewKey:'dune-navy-magenta', swatch:'#E11D8A', bgSwatch:'#F7F1E5', sideSwatch:'#14213D',
      en:{ name:'Dune & Magenta', desc:'60% Warm Dune beige, 30% deep navy structure, and 10% bold Magenta.' },
      ar:{ name:'كثبان رملية وكحلي وماجينتا', desc:'60% بيج رملي دافئ، 30% كحلي غامق، و10% ماجينتا جريء.' }
    },
    {
      id:'theme_basalt_apricot', type:'theme', rarity:'epic', price:260,
      previewKey:'basalt-teal-apricot', swatch:'#2DD4BF', bgSwatch:'#101518', sideSwatch:'#161E23',
      en:{ name:'Basalt, Teal & Apricot', desc:'60% Dark Basalt canvas, 30% cool silver text, and 10% Mint Teal & Apricot accents.' },
      ar:{ name:'بازلت وتيل ومشمشي', desc:'60% بازلت داكن، 30% رمادي فضي، و10% تيل مشرق ولمسات مشمشية.' }
    },
    {
      id:'theme_parchment_gold', type:'theme', rarity:'legendary', price:350,
      previewKey:'parchment-indigo-gold', swatch:'#D97706', bgSwatch:'#F9F4E8', sideSwatch:'#23295A',
      en:{ name:'Parchment & Gold', desc:'60% Classic Parchment cream, 30% deep indigo, and 10% rich Amber Gold.' },
      ar:{ name:'ورق مخطوطات وإنديجو وذهبي', desc:'60% كريمي مخطوطات، 30% إنديجو عميق، و10% ذهبي كهرماني.' }
    },
    {
      id:'theme_midnight_titanium', type:'theme', rarity:'legendary', price:350,
      previewKey:'midnight-titanium', swatch:'#8FA9C7', bgSwatch:'#10151D', sideSwatch:'#1C2027',
      en:{ name:'Midnight Titanium', desc:'60% Midnight Navy dark mode, 30% cool titanium slate, and 10% steel blue accents.' },
      ar:{ name:'تيتانيوم منتصف الليل', desc:'60% كحلي ليلي داكن، 30% رمادي تيتانيوم بارد، و10% أزرق فولاذي للأزرار.' }
    },
    {
      id:'theme_champagne_noir', type:'theme', rarity:'legendary', price:375,
      previewKey:'champagne-noir', swatch:'#D6B77A', bgSwatch:'#171513', sideSwatch:'#201F1E',
      en:{ name:'Champagne Noir', desc:'60% Deep Espresso Noir, 30% warm charcoal, and 10% Champagne Gold highlights.' },
      ar:{ name:'شامبانيا نوار', desc:'60% أسود داكن دافئ، 30% فحمي ناعم، و10% ذهبي شامبانيا فاخر للأزرار.' }
    },
    {
      id:'theme_royal_aubergine', type:'theme', rarity:'legendary', price:400,
      previewKey:'royal-aubergine', swatch:'#B69AE8', bgSwatch:'#1B1424', sideSwatch:'#231F2A',
      en:{ name:'Royal Aubergine', desc:'60% Deep Aubergine dark mode, 30% plum slate, and 10% soft Lavender & Gold accents.' },
      ar:{ name:'برقوقي ملكي', desc:'60% بنفسجي باذنجاني داكن، 30% رمادي برقوقي، و10% لافندر وذهبي ناعم للأزرار.' }
    },
    {
      id:'theme_alpine_glacier', type:'theme', rarity:'rare', price:345,
      previewKey:'alpine-glacier', swatch:'#287CA8', bgSwatch:'#F2F7FA', sideSwatch:'#263E52',
      en:{ name:'Alpine Glacier', desc:'60% Crisp Ice Blue canvas, 30% deep Alpine Navy, and 10% cool Glacier Blue accents.' },
      ar:{ name:'جليد الألب', desc:'60% أزرق جليدي فاتح، 30% كحلي ألب داكن، و10% أزرق سماوي للأزرار.' }
    },
    {
      id:'theme_swiss_paper', type:'theme', rarity:'epic', price:405,
      previewKey:'swiss-paper', swatch:'#D34B36', bgSwatch:'#F5F4EF', sideSwatch:'#31373D',
      en:{ name:'Swiss Paper', desc:'60% Warm Off-White paper, 30% charcoal slate, and 10% crisp Vermilion Red accents.' },
      ar:{ name:'ورق سويسري', desc:'60% ورق أوف وايت دافئ، 30% رمادي فحمي، و10% أحمر قرمزي جريء للأزرار.' }
    },
    {
      id:'theme_deep_atlantis', type:'theme', rarity:'epic', price:255,
      previewKey:'deep-atlantis', swatch:'#38B8B0', bgSwatch:'#0C2028', sideSwatch:'#1B282E',
      en:{ name:'Deep Atlantis', desc:'60% Deep Abyssal Teal, 30% dark slate blue, and 10% luminous Aqua accents.' },
      ar:{ name:'أعماق أتلانتس', desc:'60% أزرق محيطي عميق، 30% رمادي بحري داكن، و10% أكوا مشرق للأزرار.' }
    },
    {
      id:'theme_bordeaux_editorial', type:'theme', rarity:'rare', price:245,
      previewKey:'bordeaux-editorial', swatch:'#9B3D55', bgSwatch:'#F7F1EF', sideSwatch:'#4B2B38',
      en:{ name:'Bordeaux Editorial', desc:'60% Soft Rose Ivory, 30% deep Bordeaux wine, and 10% rich Berry Rose accents.' },
      ar:{ name:'بورجندي كلاسيكي', desc:'60% عاجي وردي هادئ، 30% نبيذي بورجندي عميق، و10% وردي توتي للأزرار.' }
    },
    {
      id:'theme_graphite_citrus', type:'theme', rarity:'epic', price:305,
      previewKey:'graphite-citrus', swatch:'#B5C96A', bgSwatch:'#151A19', sideSwatch:'#1F2322',
      en:{ name:'Graphite & Citrus', desc:'60% Dark Graphite green-gray, 30% charcoal slate, and 10% fresh Citrus Lime accents.' },
      ar:{ name:'جرافيت وليموني', desc:'60% جرافيت داكن، 30% رمادي فحمي، و10% أخضر ليموني ناعم للأزرار.' }
    },
    {
      id:'theme_porcelain_cobalt', type:'theme', rarity:'epic', price:330,
      previewKey:'porcelain-cobalt', swatch:'#345EDB', bgSwatch:'#F4F6FA', sideSwatch:'#263855',
      en:{ name:'Porcelain & Cobalt', desc:'60% Cool Porcelain white, 30% deep harbor navy, and 10% vivid Cobalt Blue accents.' },
      ar:{ name:'بورسلين وكوبالت', desc:'60% أبيض بورسلين نقي، 30% كحلي عميق، و10% أزرق كوبالت واضح للأزرار.' }
    },
    {
      id:'theme_sable_copper', type:'theme', rarity:'rare', price:320,
      previewKey:'sable-copper', swatch:'#C27B50', bgSwatch:'#1B1715', sideSwatch:'#231F1E',
      en:{ name:'Sable & Copper', desc:'60% Deep Espresso Sable, 30% dark bronze charcoal, and 10% warm Copper accents.' },
      ar:{ name:'أسود سمّوري ونحاسي', desc:'60% أسود بني داكن، 30% فحمي برونزي، و10% نحاسي دافئ للأزرار.' }
    },
    {
      id:'theme_jade_atelier', type:'theme', rarity:'epic', price:380,
      previewKey:'jade-atelier', swatch:'#23866C', bgSwatch:'#EFF5F0', sideSwatch:'#25473E',
      en:{ name:'Jade Atelier', desc:'60% Soft Mint Ivory, 30% deep Forest Jade, and 10% crisp Emerald Jade accents.' },
      ar:{ name:'أتيليه اليشم', desc:'60% أخضر نعناعي فاتح، 30% يشم غامق، و10% أخضر زمردي للأزرار.' }
    },
    {
      id:'theme_ultraviolet_studio', type:'theme', rarity:'legendary', price:450,
      previewKey:'ultraviolet-studio', swatch:'#9B83F5', bgSwatch:'#171426', sideSwatch:'#201E2A',
      en:{ name:'Ultraviolet Studio', desc:'60% Deep Indigo Night, 30% dark violet slate, and 10% vibrant Ultraviolet accents.' },
      ar:{ name:'استوديو بنفسجي', desc:'60% نيلي ليلي داكن، 30% رمادي بنفسجي، و10% بنفسجي ساطع للأزرار.' }
    },
    {
      id:'theme_sandstone_ink', type:'theme', rarity:'rare', price:220,
      previewKey:'sandstone-ink', swatch:'#A66A42', bgSwatch:'#F3EDE3', sideSwatch:'#353739',
      en:{ name:'Sandstone & Ink', desc:'60% Warm Sandstone beige, 30% charcoal ink, and 10% earthy Terracotta Bronze accents.' },
      ar:{ name:'حجر رملي وحبر', desc:'60% بيج رملي دافئ، 30% رمادي حبر داكن، و10% برونزي ترابي للأزرار.' }
    },
    {
      id:'theme_arctic_rose', type:'theme', rarity:'epic', price:280,
      previewKey:'arctic-rose', swatch:'#B65C82', bgSwatch:'#F5F4F7', sideSwatch:'#363346',
      en:{ name:'Arctic Rose', desc:'60% Cool Pearl Lavender, 30% deep plum charcoal, and 10% muted Dusty Rose accents.' },
      ar:{ name:'وردي قطبي', desc:'60% لؤلؤي بارد، 30% رمادي برقوقي داكن، و10% وردي هادئ للأزرار.' }
    },
    {
      id:'theme_monochrome_pro', type:'theme', rarity:'epic', price:305,
      previewKey:'monochrome-pro', swatch:'#343A40', bgSwatch:'#F1F2F3', sideSwatch:'#25272A',
      en:{ name:'Monochrome Pro', desc:'60% Clean Cool Gray, 30% deep carbon charcoal, and 10% crisp Graphite Slate accents.' },
      ar:{ name:'أحادي اللون احترافي', desc:'60% رمادي فاتح نقي، 30% فحمي داكن، و10% أردوازي محايد للأزرار.' }
    },
    {
      id:'theme_obsidian_ice', type:'theme', rarity:'rare', price:295,
      previewKey:'obsidian-ice', swatch:'#75C8DE', bgSwatch:'#10171C', sideSwatch:'#1C2126',
      en:{ name:'Obsidian Ice', desc:'60% Deep Obsidian slate, 30% cool charcoal, and 10% crisp Ice Cyan accents.' },
      ar:{ name:'أوبسيديان جليدي', desc:'60% أوبسيديان داكن، 30% رمادي فحمي بارد، و10% سيان جليدي للأزرار.' }
    },
    {
      id:'theme_terracotta_studio', type:'theme', rarity:'epic', price:355,
      previewKey:'terracotta-studio', swatch:'#C66B4E', bgSwatch:'#F7F0EA', sideSwatch:'#463630',
      en:{ name:'Terracotta Studio', desc:'60% Warm Clay Cream, 30% roasted espresso brown, and 10% earthy Terracotta accents.' },
      ar:{ name:'استوديو تيراكوتا', desc:'60% كريمي دافئ، 30% بني إسبريسو، و10% تيراكوتا ترابي للأزرار.' }
    },
    {
      id:'theme_pine_ceramic', type:'theme', rarity:'epic', price:380,
      previewKey:'pine-ceramic', swatch:'#477A59', bgSwatch:'#F0F4EF', sideSwatch:'#2B4138',
      en:{ name:'Pine & Ceramic', desc:'60% Soft Sage Ceramic, 30% deep Pine Green, and 10% natural Forest Moss accents.' },
      ar:{ name:'صنوبر وسيراميك', desc:'60% سيراميك أخضر هادئ، 30% صنوبر داكن، و10% أخضر طبيعي للأزرار.' }
    },
    {
      id:'theme_electric_indigo', type:'theme', rarity:'rare', price:370,
      previewKey:'electric-indigo', swatch:'#7185FF', bgSwatch:'#12162B', sideSwatch:'#1D202F',
      en:{ name:'Electric Indigo', desc:'60% Deep Midnight Indigo, 30% dark navy slate, and 10% bright Electric Indigo accents.' },
      ar:{ name:'إنديجو كهربائي', desc:'60% إنديجو ليلي داكن، 30% كحلي أردوازي، و10% إنديجو مضيء للأزرار.' }
    },
    {
      id:'theme_warm_latte', type:'theme', rarity:'legendary', price:300,
      previewKey:'warm-latte', swatch:'#A56D48', bgSwatch:'#F5EFE7', sideSwatch:'#44362C',
      en:{ name:'Warm Latte', desc:'60% Creamy Latte beige, 30% rich roasted mocha, and 10% warm Caramel Bronze accents.' },
      ar:{ name:'لاتيه دافئ', desc:'60% بيج لاتيه كريمي، 30% بني محمص داكن، و10% كراميل دافئ للأزرار.' }
    },
    {
      id:'theme_carbon_berry', type:'theme', rarity:'epic', price:280,
      previewKey:'carbon-berry', swatch:'#D66B9B', bgSwatch:'#19151B', sideSwatch:'#211F24',
      en:{ name:'Carbon & Berry', desc:'60% Deep Carbon Plum, 30% dark charcoal, and 10% vibrant Berry Pink accents.' },
      ar:{ name:'كربون وتوت', desc:'60% كربوني برقوقي داكن، 30% فحمي، و10% وردي توتي للأزرار.' }
    },
    {
      id:'theme_coastal_mineral', type:'theme', rarity:'rare', price:270,
      previewKey:'coastal-mineral', swatch:'#3D8C88', bgSwatch:'#EEF4F3', sideSwatch:'#2D4244',
      en:{ name:'Coastal Mineral', desc:'60% Pale Seafoam Mist, 30% deep slate teal, and 10% calm Mineral Teal accents.' },
      ar:{ name:'معادن ساحلية', desc:'60% ضبابي بحري فاتح، 30% تيل أردوازي داكن، و10% تيل معدني هادئ للأزرار.' }
    },
    {
      id:'theme_royal_sapphire', type:'theme', rarity:'epic', price:330,
      previewKey:'royal-sapphire', swatch:'#5D91E8', bgSwatch:'#111A2B', sideSwatch:'#1C222E',
      en:{ name:'Royal Sapphire', desc:'60% Deep Midnight Blue, 30% dark navy slate, and 10% bright Sapphire Blue accents.' },
      ar:{ name:'أزرق ياقوتي ملكي', desc:'60% أزرق ليلي عميق، 30% كحلي داكن، و10% أزرق ياقوتي مشرق للأزرار.' }
    },
    {
      id:'theme_olive_heritage', type:'theme', rarity:'legendary', price:400,
      previewKey:'olive-heritage', swatch:'#78834A', bgSwatch:'#F3F1E7', sideSwatch:'#3C4133',
      en:{ name:'Olive Heritage', desc:'60% Warm Parchment Olive, 30% deep moss charcoal, and 10% earthy Olive Green accents.' },
      ar:{ name:'تراث زيتوني', desc:'60% كريمي زيتوني دافئ، 30% زيتي غامق، و10% أخضر زيتوني ترابي للأزرار.' }
    },
    {
      id:'theme_plum_champagne', type:'theme', rarity:'rare', price:345,
      previewKey:'plum-champagne', swatch:'#D2B18C', bgSwatch:'#211923', sideSwatch:'#252027',
      en:{ name:'Plum & Champagne', desc:'60% Deep Velvet Plum, 30% dark charcoal, and 10% warm Champagne Gold accents.' },
      ar:{ name:'برقوق وشامبانيا', desc:'60% برقوقي مخملي داكن، 30% فحمي، و10% ذهبي شامبانيا دافئ للأزرار.' }
    },
    {
      id:'theme_frosted_lilac', type:'theme', rarity:'epic', price:405,
      previewKey:'frosted-lilac', swatch:'#8870B8', bgSwatch:'#F3F1F8', sideSwatch:'#3C374D',
      en:{ name:'Frosted Lilac', desc:'60% Soft Frosted Lavender, 30% deep twilight violet, and 10% muted Lilac Purple accents.' },
      ar:{ name:'ليلكي متجمد', desc:'60% لافندر فاتح هادئ، 30% بنفسجي ليلي داكن، و10% ليلكي ناعم للأزرار.' }
    },
    {
      id:'theme_volcanic_ember', type:'theme', rarity:'legendary', price:300,
      previewKey:'volcanic-ember', swatch:'#E0784E', bgSwatch:'#1D1716', sideSwatch:'#231F1F',
      en:{ name:'Volcanic Ember', desc:'60% Deep Volcanic Ash, 30% dark charcoal brown, and 10% glowing Ember Orange accents.' },
      ar:{ name:'جمر بركاني', desc:'60% رماد بركاني داكن، 30% فحمي دافئ، و10% برتقالي جمري متوهج للأزرار.' }
    },
    {
      id:'theme_celadon_mist', type:'theme', rarity:'rare', price:245,
      previewKey:'celadon-mist', swatch:'#5B9B86', bgSwatch:'#EEF4F1', sideSwatch:'#334641',
      en:{ name:'Celadon Mist', desc:'60% Pale Celadon Green, 30% deep pine slate, and 10% serene Sage Teal accents.' },
      ar:{ name:'أخضر سيليدون هادئ', desc:'60% أخضر سيليدون فاتح، 30% أخضر غامق، و10% تيل عشبي هادئ للأزرار.' }
    },
    {
      id:'theme_ink_saffron', type:'theme', rarity:'epic', price:305,
      previewKey:'ink-saffron', swatch:'#D5A642', bgSwatch:'#171A20', sideSwatch:'#1F2126',
      en:{ name:'Ink & Saffron', desc:'60% Deep Charcoal Ink, 30% dark slate, and 10% rich Saffron Gold accents.' },
      ar:{ name:'حبر وزعفران', desc:'60% حبر فحمي داكن، 30% أردوازي، و10% ذهبي زعفراني دافئ للأزرار.' }
    },
    {
      id:'theme_museum_ivory', type:'theme', rarity:'legendary', price:375,
      previewKey:'museum-ivory', swatch:'#9A7950', bgSwatch:'#F7F4EC', sideSwatch:'#3F3C37',
      en:{ name:'Museum Ivory', desc:'60% Classic Museum Ivory, 30% warm charcoal stone, and 10% antique Bronze Gold accents.' },
      ar:{ name:'عاجي المتحف', desc:'60% عاجي كلاسيكي، 30% حجري فحمي دافئ، و10% برونزي ذهبي عتيق للأزرار.' }
    },
    {
      id:'frame_gold', type:'frame', rarity:'common', price:60,
      previewKey:'frame-gold',
      en:{ name:'Solar Gold Frame', desc:'A warm golden halo around your profile avatar.' },
      ar:{ name:'الإطار الذهبي المشع', desc:'هالة ذهبية دافئة تحيط بصورتك الشخصية في كل الصفحات.' }
    },
    {
      id:'boost_freeze', type:'boost', rarity:'rare', price:100, season:'exam', weeklyLimit:2,
      en:{ name:'Streak Freeze (1 Day)', desc:'Automatically protects your daily streak if you miss a day of studying. Limit: 2/week.' },
      ar:{ name:'تجميد السلسلة (يوم واحد)', desc:'يحمي سلسلة التزامك تلقائياً إذا فاتك يوم مذاكرة. الحد الأقصى: مرتان أسبوعياً.' }
    },
    {
      id:'boost_freeze_3d', type:'boost', rarity:'epic', price:240, season:'exam', weeklyLimit:1,
      en:{ name:'Streak Shield Pack (3 Days)', desc:'Triple streak protection for heavy exam weeks or travel days. Limit: 1/week.' },
      ar:{ name:'درع السلسلة الثلاثي (3 أيام)', desc:'حماية إضافية للسلسلة لمدة 3 أيام خلال ضغط الامتحانات أو السفر. الحد: مرة أسبوعياً.' }
    },
    {
      id:'boost_xp_2x_1h', type:'boost', rarity:'rare', price:130, season:'exam',
      en:{ name:'2x XP Surge (1 Hour)', desc:'Doubles XP earned from tasks, notes, and focus sessions for 60 minutes.' },
      ar:{ name:'مضاعف الخبرة 2x (ساعة واحدة)', desc:'يضاعف نقاط الخبرة (XP) المكتسبة من المهام والمذاكرة لمدة 60 دقيقة.' }
    },
    {
      id:'boost_xp_2x_3h', type:'boost', rarity:'epic', price:310,
      en:{ name:'2x XP Marathon (3 Hours)', desc:'Extended 2x XP boost for long study marathons and coding sprints.' },
      ar:{ name:'ماراثون الخبرة 2x (3 ساعات)', desc:'مضاعف خبرة 2x ممتد لجلسات المذاكرة الطويلة وحل المسائل البرمجية.' }
    },
    {
      id:'boost_coins_15x', type:'boost', rarity:'epic', price:220, season:'exam',
      en:{ name:'1.5x Coin Magnet (2 Hours)', desc:'Boosts coin rewards by +50% on completed study tasks for 2 hours.' },
      ar:{ name:'مغناطيس العملات 1.5x (ساعتان)', desc:'يزيد العملات المكتسبة من المهام المنجزة بنسبة 50% لمدة ساعتين.' }
    },
    {
      id:'boost_focus_potion', type:'boost', rarity:'common', price:75, season:'exam',
      en:{ name:'Deep Focus Elixir', desc:'Grants an instant +80 XP bonus when starting a focused study block.' },
      ar:{ name:'إكسير التركيز العميق', desc:'يمنحك مكافأة فورية +80 XP عند بدء جلسة مذاكرة مركزة.' }
    },
    {
      id:'boost_exam_cram', type:'boost', rarity:'rare', price:160, season:'exam',
      en:{ name:'Exam Cram Catalyst', desc:'Adds +120 XP and +35 Coins on your next completed study session.' },
      ar:{ name:'محفّز ليالي الامتحان', desc:'يمنحك +120 XP و+35 عملة كمان مع إتمام جلسة المذاكرة التالية.' }
    },
    {
      id:'boost_code_sprint', type:'boost', rarity:'rare', price:155,
      en:{ name:'Code Sprint Overclock', desc:'Extra +100 XP boost tailored for coding practice and problem solving.' },
      ar:{ name:'تسريع سبرنت البرمجة', desc:'تعزيز إضافي +100 XP مخصص للتدريب البرمجي وحل المسائل.' }
    },
    {
      id:'boost_streak_repair', type:'boost', rarity:'legendary', price:350,
      en:{ name:'Streak Restoration Token', desc:'Restores a recently broken study streak back to active status.' },
      ar:{ name:'بطاقة استعادة السلسلة', desc:'تعيد سلسلة التزامك التي انقطعت مؤخراً لتستمر دون فقدان إنجازك.' }
    },
    {
      id:'boost_daily_reroll', type:'boost', rarity:'common', price:65,
      en:{ name:'Daily Deal Refresh', desc:'Refreshes your current daily deal discounts with a fresh set of offers.' },
      ar:{ name:'تحديث عروض اليوم', desc:'يجدّد عروض الخصومات اليومية بمجموعة جديدة من العناصر.' }
    },
    {
      id:'boost_lucky_drop', type:'boost', rarity:'rare', price:140,
      en:{ name:'Bonus Coin Cache', desc:'Unlocks an instant bonus cache of +60 to +120 Coins right away.' },
      ar:{ name:'صندوق العملات الإضافي', desc:'يمنحك دفعة عملات فورية تتراوح بين +60 و+120 عملة.' }
    },
    {
      id:'boost_weekend_surge', type:'boost', rarity:'epic', price:260,
      en:{ name:'Weekend Momentum Pack', desc:'Combines +150 XP and +50 Coins for high-output weekend catch-up.' },
      ar:{ name:'حزمة زخم نهاية الأسبوع', desc:'تجمع بين +150 XP و+50 عملة لتعويض ومراجعة نهاية الأسبوع.' }
    },
    {
      id:'boost_grand_overdrive', type:'boost', rarity:'legendary', price:480,
      en:{ name:'Grand Overdrive Boost', desc:'Ultimate boost granting +250 XP, +100 Coins, and 1 extra Streak Freeze.' },
      ar:{ name:'التعزيز الأسطوري الشامل', desc:'تعزيز متكامل يمنحك +250 XP و+100 عملة مع تجميد إضافي للسلسلة.' }
    },
    {
      id:'name_cyber', type:'name', rarity:'epic', price:250,
      previewKey:'name-cyber',
      en:{ name:'Cyber Gradient Name', desc:'Electric cyan-to-violet gradient for your name on leaderboards.' },
      ar:{ name:'اسم متدرج نيون', desc:'تدرج لوني سماوي وبنفسجي مميز لاسمك في لوحة المتصدرين.' }
    },
    {
      id:'frame_cyber', type:'frame', rarity:'rare', price:150,
      previewKey:'frame-cyber',
      en:{ name:'Neon Pulse Frame', desc:'Crisp sky-blue ring for competitive programmers.' },
      ar:{ name:'إطار النبض السماوي', desc:'حلقة زرقاء مشرقة مخصصة للمبرمجين وطلاب علوم الحاسب.' }
    },
    {
      id:'badge_scholar', type:'badge', rarity:'common', price:50, season:'exam',
      shape:'star8', c1:'#F59E0B', c2:'#B45309', symbol:'star',
      en:{ name:'Night Owl Scholar Badge', field:'Study Dedication', desc:'Show off your late-night study dedication next to your profile.' },
      ar:{ name:'شارة بومة الليل المجتهدة', field:'الاجتهاد الليلي', desc:'أظهر شغفك بالمذاكرة الليلية بجانب ملفك الشخصي.' }
    },
    {
      id:'bundle_exam', type:'bundle', rarity:'epic', price:190, originalPrice:270, season:'exam',
      includes:['theme_navy_orange', 'frame_cyber'],
      en:{ name:'Exam Starter Bundle', desc:'Includes Off-White & Navy Orange Theme + Neon Pulse Frame at 30% off!' },
      ar:{ name:'باقة الاستعداد للامتحانات', desc:'تشمل ثيم أوف وايت وكحلي برتقالي + إطار النبض السماوي بخصم 30%!' }
    },
    {
      id:'name_gold', type:'name', rarity:'legendary', price:500, reqLevel:5,
      previewKey:'name-gold',
      en:{ name:'Champion Gold Name', desc:'Prestigious metallic gold name style. Requires Level 5.' },
      ar:{ name:'اسم الأبطال الذهبي', desc:'تنسيق اسم ذهبي فاخر. يتطلب الوصول للمستوى 5.' }
    },
    {
      id:'name_royal_platinum', type:'name', rarity:'epic', price:260,
      previewKey:'name-royal-platinum',
      en:{ name:'Royal Platinum Name', desc:'Polished metallic silver-platinum gradient with crisp depth.' },
      ar:{ name:'اسم البلاتين الملكي', desc:'تدرج فضي بلاتيني مصقول بلمعة معدنية احترافية.' }
    },
    {
      id:'name_rose_gold', type:'name', rarity:'rare', price:175,
      previewKey:'name-rose-gold',
      en:{ name:'Rose Gold Gradient', desc:'Warm rose-to-amber luxury metallic finish for your display name.' },
      ar:{ name:'تدرج الذهب الوردي', desc:'تدرج دافئ يجمع بين الوردي والذهبي بإطلالة أنيقة.' }
    },
    {
      id:'name_aurora_wave', type:'name', rarity:'epic', price:245,
      previewKey:'name-aurora-wave',
      en:{ name:'Aurora Wave Name', desc:'Smooth teal, sky-blue, and indigo northern lights blend.' },
      ar:{ name:'اسم موجة الشفق', desc:'مزيج انسيابي من التركواز والأزرق السماوي والإنديجو.' }
    },
    {
      id:'name_sunset_blaze', type:'name', rarity:'rare', price:180,
      previewKey:'name-sunset-blaze',
      en:{ name:'Sunset Blaze Name', desc:'Vibrant tangerine, crimson, and saffron gradient.' },
      ar:{ name:'اسم وهج الغروب', desc:'تدرج حيوي يجمع بين البرتقالي والقرمزي والزعفراني.' }
    },
    {
      id:'name_amethyst_crown', type:'name', rarity:'epic', price:255,
      previewKey:'name-amethyst-crown',
      en:{ name:'Amethyst Crown Name', desc:'Rich violet and magenta royal gradient.' },
      ar:{ name:'اسم تاج الجمشت', desc:'تدرج ملكي غني يجمع بين البنفسجي والماجينتا.' }
    },
    {
      id:'name_neon_cyan', type:'name', rarity:'epic', price:270,
      previewKey:'name-neon-cyan',
      en:{ name:'Cyber Cyan Glow', desc:'Luminous electric cyan typography with ambient neon aura.' },
      ar:{ name:'توهج السيان السيبراني', desc:'خط سيان كهربائي مضيء بهالة نيون واضحة.' }
    },
    {
      id:'name_neon_crimson', type:'name', rarity:'epic', price:270,
      previewKey:'name-neon-crimson',
      en:{ name:'Crimson Laser Name', desc:'Sharp crimson-rose text with subtle laser glow.' },
      ar:{ name:'اسم الليزر القرمزي', desc:'لون قرمزي حاد مع توهج ضوئي جذاب.' }
    },
    {
      id:'name_neon_lime', type:'name', rarity:'rare', price:190,
      previewKey:'name-neon-lime',
      en:{ name:'Matrix Lime Glow', desc:'High-contrast hacker lime glow built for coding sprints.' },
      ar:{ name:'توهج الماتريكس الأخضر', desc:'لون ليموني متوهج عالي التباين لعشاق البرمجة.' }
    },
    {
      id:'name_electric_cobalt', type:'name', rarity:'rare', price:165, season:'exam',
      previewKey:'name-electric-cobalt',
      en:{ name:'Electric Cobalt Name', desc:'Signature glowing cobalt blue matching the workspace identity.' },
      ar:{ name:'اسم الكوبالت الكهربائي', desc:'أزرق كوبالت متوهج متناغم مع هوية المنصة.' }
    },
    {
      id:'name_solar_flare', type:'name', rarity:'legendary', price:360,
      previewKey:'name-solar-flare',
      en:{ name:'Solar Flare Name', desc:'Radiant golden-amber typography with warm solar aura.' },
      ar:{ name:'اسم التوهج الشمسي', desc:'خط ذهبي كهرماني مشع بهالة شمسية دافئة.' }
    },
    {
      id:'name_pill_cobalt', type:'name', rarity:'rare', price:185, season:'exam',
      previewKey:'name-pill-cobalt',
      en:{ name:'Cobalt Glass Capsule', desc:'Sleek translucent pill badge framing your name everywhere.' },
      ar:{ name:'كبسولة الكوبالت الزجاجية', desc:'إطار كبسولي زجاجي أنيق يحيط باسمك في كل الصفحات.' }
    },
    {
      id:'name_pill_obsidian', type:'name', rarity:'legendary', price:390,
      previewKey:'name-pill-obsidian',
      en:{ name:'Obsidian VIP Plate', desc:'Executive dark obsidian nameplate with a 24K gold border.' },
      ar:{ name:'لوحة الأوبسيديان الذهبية', desc:'بطاقة اسم فاخرة باللون الأسود الداكن وإطار ذهبي.' }
    },
    {
      id:'name_glass_mint', type:'name', rarity:'rare', price:160, season:'exam',
      previewKey:'name-glass-mint',
      en:{ name:'Emerald Accent Tag', desc:'Clean architectural tag with a bold emerald side bar.' },
      ar:{ name:'شارة الزمرد المعمارية', desc:'تصميم هندسي نظيف مع شريط جانبي زمردي.' }
    },
    {
      id:'name_cyber_tag', type:'name', rarity:'epic', price:240,
      previewKey:'name-cyber-tag',
      en:{ name:'Dev Terminal Tag', desc:'Monospace developer nameplate with dashed cyan framing.' },
      ar:{ name:'شارة المطور التقنية', desc:'تنسيق برمجي بخط أحادي المسافة وإطار متقطع.' }
    },
    {
      id:'name_velvet_ribbon', type:'name', rarity:'legendary', price:410,
      previewKey:'name-velvet-ribbon',
      en:{ name:'Burgundy & Gold Crest', desc:'Prestigious burgundy velvet capsule trimmed in antique gold.' },
      ar:{ name:'وشاح العنابي والذهب', desc:'كبسولة عنابية مخملية بحواف ذهبية ملكية.' }
    },
    {
      id:'name_underline_gold', type:'name', rarity:'common', price:95, season:'exam',
      previewKey:'name-underline-gold',
      en:{ name:'Golden Horizon Line', desc:'Clean bold name underscored by a glowing amber line.' },
      ar:{ name:'خط الأفق الذهبي', desc:'اسم عريض أنيق تحته خط ذهبي مضيء.' }
    },
    {
      id:'name_underline_gradient', type:'name', rarity:'rare', price:170,
      previewKey:'name-underline-gradient',
      en:{ name:'Spectrum Underline', desc:'Modern tricolor spectrum bar beneath your display name.' },
      ar:{ name:'الخط الطيفي المتدرج', desc:'شريط ألوان طيفي عصري أسفل اسمك مباشرة.' }
    },
    {
      id:'name_editorial_wide', type:'name', rarity:'epic', price:230,
      previewKey:'name-editorial-wide',
      en:{ name:'Editorial Wide Tracking', desc:'Magazine-style wide letter spacing with cobalt gradient.' },
      ar:{ name:'التنسيق التحريري العريض', desc:'تباعد حروف واسع بأسلوب المجلات العالمية مع تدرج لوني.' }
    },
    {
      id:'name_italic_prestige', type:'name', rarity:'rare', price:155,
      previewKey:'name-italic-prestige',
      en:{ name:'Italic Sky Prestige', desc:'Dynamic italic slant with a crisp violet-to-sky gradient.' },
      ar:{ name:'الخط المائل الفاخر', desc:'ميلان ديناميكي أنيق بتدرج سماوي وبنفسجي.' }
    },
    {
      id:'name_double_stroke', type:'name', rarity:'epic', price:250,
      previewKey:'name-double-stroke',
      en:{ name:'3D Offset Shadow Name', desc:'Architectural layered drop-shadow typography in cobalt & gold.' },
      ar:{ name:'الاسم ثلاثي الأبعاد', desc:'تأثير ظل هندسي مزدوج يجمع بين الكوبالت والذهبي.' }
    },
    {
      id:'frame_royal', type:'frame', rarity:'legendary', price:0, achievement:'streak_14',
      previewKey:'frame-royal',
      en:{ name:'Unstoppable Crown Frame', desc:'Achievement Exclusive: Unlocked automatically at a 14-day streak.' },
      ar:{ name:'إطار التاج الأسطوري', desc:'حصري للإنجازات: يُفتح مجانًاً عند الوصول لـ 14 يوم التزام متتالي.' }
    },
    {
      id:'frame_aurora', type:'frame', rarity:'epic', price:210,
      previewKey:'frame-aurora',
      en:{ name:'Aurora Borealis Frame', desc:'Dual emerald and sky-blue aura inspired by northern lights.' },
      ar:{ name:'إطار الشفق القطبي', desc:'هالة مزدوجة من الأخضر الزمردي والأزرق السماوي بإطلالة عصرية.' }
    },
    {
      id:'frame_amber_ring', type:'frame', rarity:'rare', price:130, season:'exam',
      previewKey:'frame-amber-ring',
      en:{ name:'Warm Amber Ring', desc:'Calm amber halo designed for focused study sessions.' },
      ar:{ name:'حلقة الكهرمان الدافئة', desc:'إطار كهرماني متوازن ومريح للعين أثناء فترات التركيز.' }
    },
    {
      id:'frame_crimson_pulse', type:'frame', rarity:'epic', price:220,
      previewKey:'frame-crimson-pulse',
      en:{ name:'Crimson Pulse Frame', desc:'Sharp crimson border with a subtle high-energy glow.' },
      ar:{ name:'إطار النبض القرمزي', desc:'حافة قرمزية حادة مع توهج حيوي واضح حول الصورة.' }
    },
    {
      id:'frame_cobalt_pro', type:'frame', rarity:'rare', price:145,
      previewKey:'frame-cobalt-pro',
      en:{ name:'Midnight Cobalt Frame', desc:'Signature deep cobalt ring matching the core workspace.' },
      ar:{ name:'إطار الكوبالت الاحترافي', desc:'حلقة كوبالت أنيقة متناغمة مع هوية مساحة العمل الأساسية.' }
    },
    {
      id:'frame_emerald_crest', type:'frame', rarity:'rare', price:140, season:'exam',
      previewKey:'frame-emerald-crest',
      en:{ name:'Emerald Crest Frame', desc:'Balanced green ring symbolizing steady daily progress.' },
      ar:{ name:'إطار الزمرد المتدرج', desc:'إطار أخضر زمردي هادئ يعكس الاستمرارية والآنضباط.' }
    },
    {
      id:'frame_sunset_glow', type:'frame', rarity:'epic', price:235,
      previewKey:'frame-sunset-glow',
      en:{ name:'Sunset Horizon Frame', desc:'Warm coral-to-saffron glow reminiscent of coastal evenings.' },
      ar:{ name:'إطار توهج الغروب', desc:'توهج مرجاني وزعفراني دافئ مستوحى من ألوان الغروب.' }
    },
    {
      id:'frame_violet_halo', type:'frame', rarity:'epic', price:240,
      previewKey:'frame-violet-halo',
      en:{ name:'Violet Halo Frame', desc:'Rich violet outer ring with soft lilac inner radiance.' },
      ar:{ name:'هالة البنفسج الملكية', desc:'حلقة بنفسجية عميقة مع إشراقة ليلكية ناعمة.' }
    },
    {
      id:'frame_cyan_matrix', type:'frame', rarity:'rare', price:155,
      previewKey:'frame-cyan-matrix',
      en:{ name:'Cyan Grid Frame', desc:'Crisp cyan-blue frame tailored for code and problem solving.' },
      ar:{ name:'إطار السيان التقني', desc:'إطار سيان واضح ومناسب لمجال البرمجة وحل المسائل.' }
    },
    {
      id:'frame_lime_spark', type:'frame', rarity:'rare', price:150,
      previewKey:'frame-lime-spark',
      en:{ name:'Electric Lime Frame', desc:'Fresh neon-lime rim that stands out on dark and light surfaces.' },
      ar:{ name:'إطار الليموني المشرق', desc:'حافة ليمونية مشرقة تبرز بوضوح في الوضع النهاري والليلي.' }
    },
    {
      id:'frame_rose_quartz', type:'frame', rarity:'common', price:85,
      previewKey:'frame-rose-quartz',
      en:{ name:'Rose Quartz Frame', desc:'Soft rose-tinted border with a clean minimal finish.' },
      ar:{ name:'إطار الكوارتز الوردي', desc:'إطار وردي ناعم بتصميم بسيط وأنيق.' }
    },
    {
      id:'frame_indigo_orbit', type:'frame', rarity:'rare', price:165, season:'exam',
      previewKey:'frame-indigo-orbit',
      en:{ name:'Indigo Orbit Frame', desc:'Deep indigo ring with a subtle celestial glow.' },
      ar:{ name:'مدار الإنديجو العميق', desc:'حلقة إنديجو غنية بتوهج هادئ ومميز.' }
    },
    {
      id:'frame_brass_antique', type:'frame', rarity:'rare', price:160,
      previewKey:'frame-brass-antique',
      en:{ name:'Antique Brass Frame', desc:'Classic brushed brass rim for a timeless academic look.' },
      ar:{ name:'إطار النحاس العتيق', desc:'حافة نحاسية كلاسيكية بطابع أكاديمي راقٍ.' }
    },
    {
      id:'frame_teal_wave', type:'frame', rarity:'rare', price:150, season:'exam',
      previewKey:'frame-teal-wave',
      en:{ name:'Teal Wave Frame', desc:'Refreshing teal border that keeps the interface calm and sharp.' },
      ar:{ name:'إطار موجة التيل', desc:'إطار تيل منعش يمنح الصورة وضوحاً وهدوءاً.' }
    },
    {
      id:'frame_magenta_flash', type:'frame', rarity:'epic', price:250,
      previewKey:'frame-magenta-flash',
      en:{ name:'Magenta Flash Frame', desc:'Bold magenta rim with vibrant pink reflection.' },
      ar:{ name:'إطار وميض الماجينتا', desc:'إطار ماجينتا جريء بانعكاس وردي حيوي.' }
    },
    {
      id:'frame_peach_bloom', type:'frame', rarity:'common', price:90,
      previewKey:'frame-peach-bloom',
      en:{ name:'Peach Bloom Frame', desc:'Warm peach border with gentle daylight softness.' },
      ar:{ name:'إطار الخوخ الدافئ', desc:'إطار خوخي لطيف بلمسة دافئة ومريحة.' }
    },
    {
      id:'frame_silver_chrome', type:'frame', rarity:'rare', price:170,
      previewKey:'frame-silver-chrome',
      en:{ name:'Silver Chrome Frame', desc:'Sleek metallic silver finish for a clean modern profile.' },
      ar:{ name:'إطار الكروم الفضي', desc:'لمسة فضية معدنية ناعمة لإطلالة حديثة.' }
    },
    {
      id:'frame_tangerine_rush', type:'frame', rarity:'rare', price:165,
      previewKey:'frame-tangerine-rush',
      en:{ name:'Tangerine Rush Frame', desc:'Energetic tangerine ring built for high-momentum days.' },
      ar:{ name:'إطار اليوسفي النشط', desc:'إطار برتقالي يوسفي مليء بالحيوية للأيام النشطة.' }
    },
    {
      id:'frame_mint_breeze', type:'frame', rarity:'common', price:95,
      previewKey:'frame-mint-breeze',
      en:{ name:'Mint Breeze Frame', desc:'Light mint ring with a fresh, airy highlight.' },
      ar:{ name:'إطار نسيم النعناع', desc:'إطار نعناعي خفيف بإشراقة هادئة ومنعشة.' }
    },
    {
      id:'frame_plum_velvet', type:'frame', rarity:'epic', price:245,
      previewKey:'frame-plum-velvet',
      en:{ name:'Plum Velvet Frame', desc:'Deep plum-purple rim with rich contrast.' },
      ar:{ name:'إطار البرقوق المخملي', desc:'إطار برقوقي بنفسجي عميق بتباين غني.' }
    },
    {
      id:'frame_obsidian_gold', type:'frame', rarity:'legendary', price:420,
      previewKey:'frame-obsidian-gold',
      en:{ name:'Obsidian Gold Crown Frame', desc:'Triple-layered obsidian and gold ring for top-tier style.' },
      ar:{ name:'إطار الأوبسيديان والذهب', desc:'إطار ثلاثي الطبقات يجمع بين الأوبسيديان الداكن والذهب.' }
    },
    // ==================== REAL SPECIALTY & TRAIT BADGES ====================
    {
      id:'badge_cs_software_eng', type:'badge', rarity:'rare', price:140,
      shape:'hex', c1:'#2563EB', c2:'#1D4ED8', symbol:'code',
      en:{ name:'Software Engineer', field:'Computer Science', desc:'Verified trait badge for problem solvers, coders, and software builders.' },
      ar:{ name:'مهندس برمجيات', field:'علوم الحاسب والبرمجة', desc:'شارة تخصصية للمبرمجين وبُناة الأنظمة والتطبيقات.' }
    },
    {
      id:'badge_cs_fullstack', type:'badge', rarity:'epic', price:230,
      shape:'shield', c1:'#06B6D4', c2:'#0284C7', symbol:'code',
      en:{ name:'Full-Stack Developer', field:'Web & Systems', desc:'For developers mastering both frontend craft and backend architecture.' },
      ar:{ name:'مطور فل ستاك', field:'تطوير الويب والأنظمة', desc:'لمن يجمع بين تصميم الواجهات الاحترافية وبناء قواعد البيانات.' }
    },
    {
      id:'badge_cs_ai_researcher', type:'badge', rarity:'legendary', price:360,
      shape:'star8', c1:'#7C3AED', c2:'#4F46E5', symbol:'atom',
      en:{ name:'AI & Data Architect', field:'Artificial Intelligence', desc:'Prestigious emblem for machine learning and intelligent systems pioneers.' },
      ar:{ name:'باحث ذكاء اصطناعي', field:'الذكاء الاصطناعي والبيانات', desc:'وسام نخبة للمتخصصين في خوارزميات الذكاء الاصطناعي وتحليل البيانات.' }
    },
    {
      id:'badge_cs_bug_hunter', type:'badge', rarity:'rare', price:150,
      shape:'gear', c1:'#10B981', c2:'#047857', symbol:'code',
      en:{ name:'Clean Code & Bug Hunter', field:'Cyber & Debugging', desc:'Awarded to detail-oriented thinkers who hunt down every logical flaw.' },
      ar:{ name:'صائد الأخطاء البرمجية', field:'الأمن السيبراني وجودة الكود', desc:'لأصحاب الدقة التحليلية العالية في اكتشاف الثغرات وإصلاح الأكواد.' }
    },
    {
      id:'badge_eng_architect', type:'badge', rarity:'epic', price:220,
      shape:'shield', c1:'#F59E0B', c2:'#B45309', symbol:'compass',
      en:{ name:'Structural & Civil Engineer', field:'Civil Engineering', desc:'Precision compass shield representing structural mastery and field discipline.' },
      ar:{ name:'مهندس مدني ومعماري', field:'الهندسة المدنية والمعمارية', desc:'درع البوصلة الهندسية لأصحاب الدقة في التصميم والتنفيذ الميداني.' }
    },
    {
      id:'badge_eng_mechatronics', type:'badge', rarity:'epic', price:240,
      shape:'gear', c1:'#EA580C', c2:'#9A3412', symbol:'atom',
      en:{ name:'Mechatronics & Robotics', field:'Mechanical & Control', desc:'Industrial gear emblem for robotics, automation, and hardware innovators.' },
      ar:{ name:'مهندس ميكاترونكس', field:'الهندسة الميكانيكية والروبوتات', desc:'ترس هندسي لمبتكري الأنظمة الذكية والروبوتات والتحكم الآلي.' }
    },
    {
      id:'badge_eng_electrical', type:'badge', rarity:'rare', price:160,
      shape:'hex', c1:'#0EA5E9', c2:'#0369A1', symbol:'atom',
      en:{ name:'Circuit & Power Engineer', field:'Electrical Engineering', desc:'For engineers who master circuits, signals, and embedded hardware.' },
      ar:{ name:'مهندس دوائر وإلكترونيات', field:'الهندسة الكهربائية', desc:'للمتخصصين في تصميم الدوائر الكهربائية والأنظمة المدمجة.' }
    },
    {
      id:'badge_med_future_doc', type:'badge', rarity:'epic', price:250, season:'exam',
      shape:'shield', c1:'#0D9488', c2:'#115E59', symbol:'heart_pulse',
      en:{ name:'Future Doctor', field:'Medicine & Healthcare', desc:'Lifeline pulse shield honoring relentless medical study and dedication.' },
      ar:{ name:'طبيب المستقبل', field:'الطب البشري', desc:'درع النبض الحيوي تقديراً للاجتهاد المستمر في دراسة الطب.' }
    },
    {
      id:'badge_med_surgeon', type:'badge', rarity:'legendary', price:380,
      shape:'medal', c1:'#E11D48', c2:'#9F1239', symbol:'heart_pulse',
      en:{ name:'Precision Clinician', field:'Clinical & Surgery', desc:'High-honor clinical medal for calm focus under intense pressure.' },
      ar:{ name:'دقة الجرّاح', field:'الطب السريري والجراحة', desc:'وسام شرف لأصحاب التركيز العالي والهدوء تحت الضغط.' }
    },
    {
      id:'badge_med_pharmacist', type:'badge', rarity:'rare', price:155,
      shape:'hex', c1:'#14B8A6', c2:'#0F766E', symbol:'atom',
      en:{ name:'Clinical Pharmacist', field:'Pharmacy & Chemistry', desc:'Molecular emblem for chemistry precision and pharmaceutical science.' },
      ar:{ name:'صيدلي سريري', field:'الصيدلة والكيمياء', desc:'شارة جزيئية للمتخصصين في علوم الدواء والكيمياء الحيوية.' }
    },
    {
      id:'badge_sci_math', type:'badge', rarity:'epic', price:210, season:'exam',
      shape:'star8', c1:'#4F46E5', c2:'#312E81', symbol:'compass',
      en:{ name:'Analytical Math Prodigy', field:'Mathematics & Logic', desc:'Eight-point star for pure logic, calculus mastery, and sharp reasoning.' },
      ar:{ name:'عبقري الرياضيات والمنطق', field:'الرياضيات والتحليل', desc:'نجمة ثمانية لأصحاب التفكير المنطقي التحليلي وإتقان المعادلات.' }
    },
    {
      id:'badge_art_uiux', type:'badge', rarity:'rare', price:165,
      shape:'medal', c1:'#EC4899', c2:'#BE185D', symbol:'pen',
      en:{ name:'UI/UX & Brand Designer', field:'Product & Graphic Design', desc:'Creative designer medal for visual harmony, typography, and user experience.' },
      ar:{ name:'مصمم واجهات وهوية بصرية', field:'التصميم الجرافيكي و UI/UX', desc:'وسام المبدعين في بناء الهويات البصرية وتجربة المستخدم الاحترافية.' }
    },
    {
      id:'badge_biz_founder', type:'badge', rarity:'legendary', price:350,
      shape:'crown', c1:'#D97706', c2:'#92400E', symbol:'chart',
      en:{ name:'Startup Founder', field:'Business & Entrepreneurship', desc:'Royal crown emblem for builders turning ideas into real-world ventures.' },
      ar:{ name:'رائد أعمال ومؤسس', field:'ريادة الأعمال والإدارة', desc:'تاج الريادة لمن يحوّل الأفكار إلى مشاريع حقيقية على أرض الواقع.' }
    },
    {
      id:'badge_biz_analyst', type:'badge', rarity:'rare', price:145,
      shape:'hex', c1:'#65A30D', c2:'#3F6212', symbol:'chart',
      en:{ name:'Strategic Analyst', field:'Finance & Strategy', desc:'Data-driven growth badge for strategic planners and decision makers.' },
      ar:{ name:'محلل استراتيجي ومالي', field:'الاقتصاد والتحليل المالي', desc:'شارة النمو المبني على البيانات والتخطيط الاستراتيجي.' }
    },
    {
      id:'badge_trait_leader', type:'badge', rarity:'epic', price:230,
      shape:'shield', c1:'#6366F1', c2:'#4338CA', symbol:'star',
      en:{ name:'Team Squad Leader', field:'Leadership & Teamwork', desc:'For natural organizers who inspire their study group and lead projects.' },
      ar:{ name:'قائد الفريق', field:'القيادة والعمل الجماعي', desc:'لمن يقود فريقه الدراسي وينظم المهام بروح المسؤولية.' }
    },
    {
      id:'badge_trait_architect', type:'badge', rarity:'legendary', price:650, reqLevel:10,
      shape:'star8', c1:'#F59E0B', c2:'#B45309', symbol:'star',
      en:{ name:'Grand System Architect', field:'Elite Mastery · Lvl 10', desc:'Ultimate cross-disciplinary badge for top-tier achievers. Requires Level 10.' },
      ar:{ name:'معمار الأنظمة الأسطوري', field:'نخبة المتفوقين · مستوى 10', desc:'أعلى شارة تقدير متعددة التخصصات للمتفوقين. تتطلب المستوى 10.' }
    }
  ];

  var ALL_FRAME_CLASSES = [
    'frame-gold','frame-cyber','frame-royal','frame-flame',
    'frame-aurora','frame-amber-ring','frame-crimson-pulse','frame-cobalt-pro','frame-emerald-crest',
    'frame-sunset-glow','frame-violet-halo','frame-cyan-matrix','frame-lime-spark','frame-rose-quartz',
    'frame-indigo-orbit','frame-brass-antique','frame-teal-wave','frame-magenta-flash','frame-peach-bloom',
    'frame-silver-chrome','frame-tangerine-rush','frame-mint-breeze','frame-plum-velvet','frame-obsidian-gold',
    'frame-double-cobalt','frame-double-gold','frame-double-mint','frame-double-pink','frame-double-violet',
    'frame-dotted-cyan','frame-dotted-amber','frame-dotted-lime','frame-dotted-coral','frame-dotted-indigo',
    'frame-halo-sunset','frame-halo-ocean','frame-halo-forest','frame-halo-royal','frame-halo-brass',
    'frame-soft-rose','frame-soft-sky','frame-soft-peach','frame-soft-sage','frame-soft-lavender'
  ];

  var ALL_NAME_CLASSES = [
    'name-gold', 'name-cyber', 'name-emerald',
    'name-royal-platinum', 'name-rose-gold', 'name-aurora-wave', 'name-sunset-blaze', 'name-amethyst-crown',
    'name-neon-cyan', 'name-neon-crimson', 'name-neon-lime', 'name-electric-cobalt', 'name-solar-flare',
    'name-pill-cobalt', 'name-pill-obsidian', 'name-glass-mint', 'name-cyber-tag', 'name-velvet-ribbon',
    'name-underline-gold', 'name-underline-gradient', 'name-editorial-wide', 'name-italic-prestige', 'name-double-stroke'
  ];

  var RARITY_LABELS = {
    common: { en: 'Common', ar: 'عادي' },
    rare: { en: 'Rare', ar: 'نادر' },
    epic: { en: 'Epic', ar: 'ملحمي' },
    legendary: { en: 'Legendary', ar: 'أسطوري' }
  };

  var D = {
    en:{
      "brand":"KHATAT","page.title":"Shop | KHATAT",
      "nav.command":"Main Menu","nav.dashboard":"Dashboard","nav.planner":"Smart Planner","nav.goals":"SMART Goals","nav.habits":"Habits","nav.focus":"Focus Mode","nav.analytics":"Analytics","nav.reviews":"Reviews","nav.workspace":"Workspace","nav.notes":"Notes","nav.code":"Coding Space",
      "nav.community":"Community","nav.friends":"Friends","nav.leaderboards":"Leaderboards","nav.shop":"Shop","nav.contact":"Feedback","nav.settings":"Settings",
      "nav.collapse":"Collapse","nav.logout":"Log Out",
      "search":"Search themes, frames, badges…","coins":"Coins","earn":"Earn more +","preview.stop":"End Preview",
      "daily.title":"Daily Deals","season.tag":"Seasonal Collection · Exam Mode","season.title":"Exam Season Focus Pack",
      "season.sub":"Limited-time calm themes & streak shields to protect your study momentum.","season.btn":"View Exam Items",
      "cat.all":"All","cat.theme":"Themes","cat.frame":"Avatar Frames","cat.badge":"Badges","cat.name":"Name Styles",
      "cat.boost":"Boosts","cat.bundle":"Bundles","cat.wish":"Wishlist","cat.ledger":"Purchase History",
      "ledger.title":"Coin Ledger & Purchase History","ledger.sub":"Verified atomic transactions from your account ledger",
      "pro.badge":"KHATAT Pro","pro.title":"Upgrade Your Study Experience","pro.cta":"Compare Plans","pro.free":"Free Student",
      "pro.free.1":"• Standard Cobalt & Dark themes",
      "pro.free.2":"• Up to 2 Streak Freezes / week",
      "pro.free.3":"• Earn coins via tasks & focus",
      "pro.paid.1":"• Ad-free distraction-free workspace",
      "pro.paid.2":"• Exclusive Pro themes & animated frames",
      "pro.paid.3":"• 5 Streak Freezes / week + 1.5x XP",
      "sup.tag":"Community Powered","sup.title":"Support the Platform",
      "sup.sub":"Keep the platform free for students and unlock the permanent Supporter Crown badge on your profile.",
      "sup.btn":"Support & Claim Supporter Badge",
      "sp.label":"Sponsored Study Tip:","sp.text":"Organize your university lecture notes & GitHub repos in one place.","sp.link":"Explore Coding Space →"
    },
    ar:{
      "brand":"KHATAT","page.title":"المتجر | KHATAT",
      "nav.command":"القائمة","nav.dashboard":"الرئيسية","nav.planner":"المخطط الذكي","nav.goals":"الأهداف (SMART)","nav.habits":"العادات","nav.focus":"وضع التركيز","nav.analytics":"التحليلات","nav.reviews":"المراجعات","nav.workspace":"مساحة العمل","nav.notes":"الملاحظات","nav.code":"مساحة البرمجة",
      "nav.community":"المجتمع","nav.friends":"الأصدقاء","nav.leaderboards":"لوحة المتصدرين","nav.shop":"المتجر","nav.contact":"تواصل معنا","nav.settings":"الإعدادات",
      "nav.collapse":"تصغير القائمة","nav.logout":"تسجيل الخروج",
      "search":"دور على ثيم أو إطار أو شارة…","coins":"عملة","earn":"اكسب المزيد +","preview.stop":"إنهاء المعاينة",
      "daily.title":"عروض جديدة كل يوم","season.tag":"تشكيلة موسم الامتحانات","season.title":"حزمة التركيز للامتحانات",
      "season.sub":"ثيمات مريحة للعين وأدوات تساعدك تحافظ على استمراريتك وقت الامتحانات.","season.btn":"عرض عناصر الامتحانات",
      "cat.all":"الكل","cat.theme":"الثيمات","cat.frame":"إطارات الصورة","cat.badge":"الشارات","cat.name":"تنسيقات الاسم",
      "cat.boost":"التعزيزات","cat.bundle":"الباقات","cat.wish":"المفضلة","cat.ledger":"سجل المشتريات",
      "ledger.title":"سجل العملات والمشتريات","ledger.sub":"سجل العمليات الموثق من قاعدة البيانات",
      "pro.badge":"KHATAT برو","pro.title":"طوّر تجربتك الدراسية","pro.cta":"مقارنة الباقات","pro.free":"طالب مجاني",
      "pro.free.1":"• ثيم الكوبالت القياسي والوضع الداكن",
      "pro.free.2":"• حتى مرتين تجميد للسلسلة أسبوعياً",
      "pro.free.3":"• اكسب العملات من المهام وجلسات التركيز",
      "pro.paid.1":"• مساحة عمل خالية تماماً من الإعلانات",
      "pro.paid.2":"• ثيمات برو حصرية وإطارات متحركة",
      "pro.paid.3":"• 5 مرات تجميد أسبوعياً + 1.5x نقاط خبرة",
      "sup.tag":"بدعم المجتمع","sup.title":"ساند خطّاط",
      "sup.sub":"مساهمتك بتساعدنا نحافظ على خطّاط متاح للطلاب، ومعاها هتحصل على شارة الداعم الدائمة في حسابك.",
      "sup.btn":"ادعم واحصل على شارة الداعم",
      "sp.label":"نصيحة دراسية برعاية:","sp.text":"نظّم ملخصات محاضراتك ومشاريعك البرمجية في مكان واحد.","sp.link":"استكشف مساحة البرمجة ←"
    }
  };

  var root = document.documentElement;
  var lang = (function(){ try { return localStorage.getItem('lang') || localStorage.getItem('brand-lang') || (root.lang === 'ar' ? 'ar' : 'en'); } catch(e) { return root.lang === 'ar' ? 'ar' : 'en'; } })();
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  var guestMode = false;
  function t(k){ return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function L(en, ar){ return lang === 'ar' ? ar : en; }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }
  function nfmt(n){ return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n); }

  function getSb(){
    if (window.sb) return window.sb;
    if (window.supabaseClient) return window.supabaseClient;
    if (window.BrandSupabase && window.BrandSupabase.client) return window.BrandSupabase.client;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      var cfg = window.APP_CONFIG || {};
      var url = cfg.SUPABASE_URL || 'https://dpnwniwtkkskyyvktzts.supabase.co';
      var key = cfg.SUPABASE_ANON_KEY || 'sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd';
      try {
        window.sb = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
        return window.sb;
      } catch (e) {}
    }
    return null;
  }
  var sb = getSb();
  var currentUser = null;
  var userAvatarUrl = '';

  var dashState = { user: { xp: 0, coins: 0, streak: 0 } };
  var shopState = {
    owned: [],
    equipped: { theme: '', frame: '', badge: '', name: '' },
    wishlist: [],
    freezesCount: 0,
    weeklyFreezesUsed: 0,
    freezeWeek: '',
    ledger: []
  };

  var activeCat = 'all';
  var searchQuery = '';
  var seasonOnly = false;
  var previewTimer = 0;

  function resolveAvatarSrc(val){
    if (!val) return '';
    var s = String(val).trim();
    if (/googleusercontent\.com/i.test(s)) return '';
    if (/^assets\/avatar\//i.test(s)) return '../' + s;
    if (/^(\.\.\/|data:|https?:\/\/)/i.test(s)) return s;
    if (/^avatar-\d+$/i.test(s)) return '../assets/avatar/' + s.toLowerCase() + '.svg';
    if (/^\d+$/.test(s)) return '../assets/avatar/avatar-' + s.padStart(2, '0') + '.svg';
    return s;
  }

  function setAvatarUI(name, rawUrl){
    var av = $('userAvatar');
    if (!av) return;
    var initial = (name || 'Y').trim().charAt(0).toUpperCase();
    var src = resolveAvatarSrc(rawUrl);
    if (src) {
      userAvatarUrl = rawUrl;
      av.innerHTML = '<img src="' + esc(src) + '" alt="" onerror="this.parentNode.textContent=\'' + esc(initial) + '\'">';
    } else {
      av.textContent = initial;
    }
  }

  function weekStamp(){
    var d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.toISOString().slice(0, 10);
  }

  function todayStamp(){
    return new Date().toISOString().slice(0, 10);
  }

  function getDailyDeals(){
    var seed = todayStamp().split('-').reduce(function(a, b){ return a + parseInt(b, 10); }, 0);
    var pool = CATALOG.filter(function(i){ return i.price > 0 && !i.achievement; });
    var picked = [];
    for (var k = 0; k < 3; k++){
      var idx = (seed + k * 3) % pool.length;
      var item = pool[idx];
      if (picked.some(function(p){ return p.id === item.id; })) item = pool[(idx + 1) % pool.length];
      picked.push(Object.assign({}, item, { dealPrice: Math.max(25, Math.round(item.price * 0.75)) }));
    }
    return picked;
  }

  function levelOf(xp){ return Math.floor((xp || 0) / 500) + 1; }

  function showGuestNotice(){
    guestMode = true;
    var main = $('main');
    if (!main || $('guestShopNotice')) return;
    var notice = document.createElement('div');
    notice.id = 'guestShopNotice';
    notice.className = 'card';
    notice.style.cssText = 'margin:0 0 16px;padding:14px 18px;border:1px solid var(--bd);background:var(--surface-2);color:var(--tx);';
    notice.innerHTML = '<strong>' + L('Demo store', 'المتجر في وضع التجربة') + '</strong><p style="margin:5px 0 0;color:var(--tx2)">' + L('You are browsing as a guest. Sign in to buy items and save your collection.', 'أنت بتتصفح كزائر. سجّل دخولك علشان تشتري العناصر وتحفظ اختياراتك.') + '</p><a class="btn btn-p" href="login.html" style="display:inline-flex;margin-top:10px">' + L('Sign in', 'تسجيل الدخول') + '</a>';
    main.prepend(notice);
  }

  async function initAuthAndData(){
    sb = getSb();
    var profCoins = null;
    var needInitialSave = false;

    if (sb){
      try {
        var res = await sb.auth.getSession();
        currentUser = res && res.data && res.data.session && res.data.session.user;
        if (!currentUser){ guestMode = true; showGuestNotice(); }
        if (currentUser) {
          var profRes = await sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
          if (profRes && profRes.data){
            var p = profRes.data;
            var name = p.display_name || p.full_name || p.name || currentUser.email.split('@')[0];
            var avVal = p.avatar || p.avatar_id || (p.avatar_url && !/googleusercontent\.com/i.test(p.avatar_url) ? p.avatar_url : '');
            $('userDisplayName').textContent = name;
            setAvatarUI(name, avVal);
            if (typeof p.coins === 'number') { profCoins = p.coins; dashState.user.coins = p.coins; }
            if (typeof p.xp === 'number') dashState.user.xp = p.xp;
            if (typeof p.streak === 'number') dashState.user.streak = p.streak;
          }

          var stData = window.__KHATAT_USER_STATE || null;
          if (!stData) {
            var stRes = await sb.from('user_state').select('data').eq('user_id', currentUser.id).maybeSingle();
            if (stRes && stRes.data && stRes.data.data) stData = stRes.data.data;
          }
          if (stData){
            if (stData.user) dashState = stData;
            else dashState = Object.assign({ user: { xp: 0, coins: 0, streak: 0 } }, stData);

            if (stData.shop && typeof stData.shop === 'object'){
              shopState = Object.assign(shopState, stData.shop);
              if (!shopState.equipped) shopState.equipped = { theme: '', frame: '', badge: '', name: '' };
              if (!Array.isArray(shopState.owned)) shopState.owned = [];
              if (!Array.isArray(shopState.wishlist)) shopState.wishlist = [];
              if (!Array.isArray(shopState.ledger)) shopState.ledger = [];
            }
          }

          var hasRemoteShop = !!(stData && stData.shop && typeof stData.shop === 'object' &&
            ((Array.isArray(stData.shop.owned) && stData.shop.owned.length > 0) ||
             (stData.shop.equipped && (stData.shop.equipped.theme || stData.shop.equipped.frame || stData.shop.equipped.badge || stData.shop.equipped.name)) ||
             (stData.shop.freezesCount > 0) ||
             (Array.isArray(stData.shop.wishlist) && stData.shop.wishlist.length > 0)));

          if (!hasRemoteShop) {
            try {
              var legacyRaw = localStorage.getItem('brand_shop_state_v1_' + currentUser.id) || localStorage.getItem('brand_shop_state_v1');
              if (legacyRaw) {
                var legacyShop = JSON.parse(legacyRaw);
                if (legacyShop && typeof legacyShop === 'object') {
                  shopState = Object.assign(shopState, legacyShop);
                  if (!shopState.equipped) shopState.equipped = { theme: '', frame: '', badge: '', name: '' };
                  if (!Array.isArray(shopState.owned)) shopState.owned = [];
                  if (!Array.isArray(shopState.wishlist)) shopState.wishlist = [];
                  if (!Array.isArray(shopState.ledger)) shopState.ledger = [];
                  needInitialSave = true;
                }
              }
            } catch (e) {}
          }

          var ledRes = await sb.from('coin_ledger').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).limit(30);
          if (ledRes && !ledRes.error && Array.isArray(ledRes.data) && ledRes.data.length){
            shopState.ledger = ledRes.data;
          }
        }
      } catch (e){ console.warn('Supabase sync note:', e); }
    }

    if (!currentUser) showGuestNotice();

    if (typeof profCoins === 'number') {
      dashState.user.coins = profCoins;
    }

    if (shopState.freezeWeek !== weekStamp()){
      shopState.freezeWeek = weekStamp();
      shopState.weeklyFreezesUsed = 0;
      needInitialSave = true;
    }

    if ((dashState.user.streak || 0) >= 14 && shopState.owned.indexOf('frame_royal') < 0){
      shopState.owned.push('frame_royal');
      needInitialSave = true;
    }

    if (window.BrandPrefs) {
      var cfg = window.BrandPrefs.get();
      var finalName = (cfg.profile.name && cfg.profile.name.trim()) || $('userDisplayName').textContent;
      var finalAv = (cfg.profile.avatar && cfg.profile.avatar.trim()) || userAvatarUrl;
      $('userDisplayName').textContent = finalName;
      setAvatarUI(finalName, finalAv);
    }

    if (dashState && dashState.settings) {
      applySharedPrefsFromStorageOrState(dashState);
      applyI18n();
      syncThemeIcon();
    } else {
      applySharedPrefsFromStorageOrState(null);
    }

    window.__KHATAT_REMOTE_SHOP = shopState;
    if (needInitialSave) saveShop();
    applyEquippedCosmetics();
    renderAll();
    root.classList.remove('auth-checking');
  }

  function applySharedPrefsFromStorageOrState(st){
    var s = (st && st.settings) || {};
    var th = s.theme;
    var lg = s.lang;
    var den = s.density;
    var mot = typeof s.reduceMotion === 'boolean' ? (s.reduceMotion ? 'reduce' : 'normal') : '';
    try {
      if (!lg) lg = localStorage.getItem('lang') || localStorage.getItem('brand-lang');
      if (!den) den = localStorage.getItem('khatat_density');
      if (!mot) mot = localStorage.getItem('khatat_motion');
      if (th) {
        window.__KHATAT_REMOTE_THEME = th;
        root.setAttribute('data-theme', th);
      }
      if (lg === 'ar' || lg === 'en') {
        lang = lg;
        localStorage.setItem('lang', lg);
        localStorage.setItem('brand-lang', lg);
      }
      if (den === 'compact') { root.setAttribute('data-density', 'compact'); localStorage.setItem('khatat_density', 'compact'); }
      else if (den === 'normal') { root.removeAttribute('data-density'); localStorage.setItem('khatat_density', 'normal'); }
      if (mot === 'reduce') { root.setAttribute('data-motion', 'reduce'); localStorage.setItem('khatat_motion', 'reduce'); }
      else if (mot === 'normal') { root.removeAttribute('data-motion'); localStorage.setItem('khatat_motion', 'normal'); }
      if (window.innerWidth > 1024 && (localStorage.getItem('brand_sidebar_collapsed') === '1' || localStorage.getItem('brand_side_collapsed') === '1')) {
        root.classList.add('side-collapsed');
      } else {
        root.classList.remove('side-collapsed');
      }
    } catch (e) {}
  }

  async function syncSettingsToSupabase(patch){
    try {
      if (!dashState || typeof dashState !== 'object') dashState = { user: { coins: 0, xp: 0, streak: 0 } };
      if (!dashState.settings) dashState.settings = {};
      Object.assign(dashState.settings, patch);
      if (patch && typeof patch.theme === 'string') {
        window.__KHATAT_REMOTE_THEME = patch.theme;
      }
      dashState.shop = shopState;
      dashState.updatedAt = Date.now();
      window.__KHATAT_USER_STATE = dashState;
      if (sb && currentUser) {
        await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: dashState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      }
    } catch (e) {}
  }

  async function saveShop(){
    if (!dashState || typeof dashState !== 'object') dashState = { user: { coins: 0, xp: 0, streak: 0 } };
    dashState.shop = shopState;
    dashState.updatedAt = Date.now();
    window.__KHATAT_REMOTE_SHOP = shopState;
    window.__KHATAT_USER_STATE = dashState;

    if (sb && currentUser) {
      try {
        var res = await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: dashState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
        if (res && res.error) console.warn('Supabase shop save failed:', res.error);
      } catch (e) {
        console.warn('Supabase shop save failed:', e);
      }
    }
  }

  function applyEquippedCosmetics(override){
    var eq = override || shopState.equipped;

    if (window.BrandShopCosmetics) {
      window.BrandShopCosmetics.apply(currentUser && currentUser.id, eq);
    } else {
      if (eq.theme) root.setAttribute('data-shop-theme', eq.theme);
      else root.removeAttribute('data-shop-theme');
    }

    var av = $('userAvatar');
    if (av) {
      ALL_FRAME_CLASSES.forEach(function(cls){ av.classList.remove(cls); });
      if (eq.frame) av.classList.add(eq.frame);
    }

    var nm = $('userDisplayName');
    if (nm) {
      ALL_NAME_CLASSES.forEach(function(cls){ nm.classList.remove(cls); });
      if (eq.name) nm.classList.add(eq.name);
    }
  }

  function startPreview(item){
    clearTimeout(previewTimer);
    root.removeAttribute('data-preview-theme');
    var temp = Object.assign({}, shopState.equipped);
    if (item.type === 'theme') {
      temp.theme = item.previewKey;
      root.setAttribute('data-preview-theme', item.previewKey);
    } else if (item.type === 'frame') {
      temp.frame = item.previewKey;
    } else if (item.type === 'name') {
      temp.name = item.previewKey;
    } else if (item.type === 'bundle') {
      temp.theme = 'navy-orange';
      temp.frame = 'frame-cyber';
      root.setAttribute('data-preview-theme', 'navy-orange');
    }
    applyEquippedCosmetics(temp);
    $('previewMsg').innerHTML = L('Live Preview: ', 'معاينة حية: ') + '<strong>' + esc(item[lang].name) + '</strong>';
    $('previewBar').hidden = false;
    previewTimer = setTimeout(stopPreview, 8000);
  }

  function stopPreview(){
    clearTimeout(previewTimer);
    root.removeAttribute('data-preview-theme');
    $('previewBar').hidden = true;
    applyEquippedCosmetics();
  }

  function animateCoins(from, to){
    var el = $('coinsVal'), start = performance.now(), dur = 500;
    function step(now){
      var p = Math.min(1, (now - start) / dur);
      el.textContent = nfmt(Math.round(from + (to - from) * p));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function openConfirmPurchase(item, effectivePrice){
    if (guestMode || !currentUser){ toast(L('Sign in is required to purchase items.', 'سجّل دخولك الأول علشان تقدر تشتري العناصر.')); return; }
    var bal = dashState.user.coins || 0;
    var after = bal - effectivePrice;
    $('confirmBox').innerHTML =
      '<h3 style="font-size:var(--fs-xl);font-weight:900">' + L('Confirm Purchase', 'أكّد الشراء') + '</h3>' +
      '<p style="color:var(--tx2);font-size:var(--fs-sm);margin-top:6px">' + esc(item[lang].name) + '</p>' +
      '<div class="calc-box">' +
        '<div class="calc-row"><span>' + L('Current Balance', 'رصيدك الحالي') + '</span><strong class="num-tab">' + nfmt(bal) + '</strong></div>' +
        '<div class="calc-row"><span>' + L('Item Price', 'سعر العنصر') + '</span><strong class="num-tab" style="color:var(--er)">-' + nfmt(effectivePrice) + '</strong></div>' +
        '<div class="calc-row tot"><span>' + L('Balance After', 'رصيدك بعد الشراء') + '</span><strong class="num-tab" style="color:var(--ok)">' + nfmt(after) + '</strong></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:flex-end;gap:8px">' +
        '<button type="button" class="btn" id="cancelBuyBtn">' + L('Cancel', 'إلغاء') + '</button>' +
        '<button type="button" class="btn btn-p" id="execBuyBtn">' + L('Confirm & Buy', 'أكّد الشراء') + '</button>' +
      '</div>';

    $('confirmModal').classList.add('open');
    $('cancelBuyBtn').onclick = function(){ $('confirmModal').classList.remove('open'); };
    $('execBuyBtn').onclick = async function(){
      $('execBuyBtn').disabled = true;
      await executeAtomicPurchase(item, effectivePrice);
      $('confirmModal').classList.remove('open');
    };
  }

  async function executeAtomicPurchase(item, price){
    var oldCoins = dashState.user.coins || 0;
    if (oldCoins < price){
      toast(L('Not enough coins', 'عملاتك مش كفاية لإتمام الشراء'));
      return;
    }

    var rpcOk = false;
    if (sb && currentUser){
      try {
        var rpc = await sb.rpc('purchase_shop_item', {
          p_item_id: item.id,
          p_price: price,
          p_item_name: item.en.name
        });
        if (!rpc.error && rpc.data && typeof rpc.data.new_balance === 'number'){
          dashState.user.coins = rpc.data.new_balance;
          rpcOk = true;
        }
      } catch (e){}
    }

    if (!rpcOk){
      dashState.user.coins = oldCoins - price;
      if (sb && currentUser){
        try {
          await sb.from('profiles').update({ coins: dashState.user.coins }).eq('id', currentUser.id);
          await sb.from('coin_ledger').insert({ user_id: currentUser.id, amount: -price, reason: 'purchase:' + item.id, item_id: item.id });
        } catch (e){}
      }
    }

    if (item.type === 'boost'){
      shopState.boosts = shopState.boosts || {};
      shopState.boosts[item.id] = (shopState.boosts[item.id] || 0) + 1;

      if (item.id === 'boost_freeze'){
        shopState.freezesCount = (shopState.freezesCount || 0) + 1;
        shopState.weeklyFreezesUsed = (shopState.weeklyFreezesUsed || 0) + 1;
      } else if (item.id === 'boost_freeze_3d'){
        shopState.freezesCount = (shopState.freezesCount || 0) + 3;
        shopState.weeklyFreezesUsed = (shopState.weeklyFreezesUsed || 0) + 1;
      } else if (item.id === 'boost_focus_potion'){
        dashState.user.xp = (dashState.user.xp || 0) + 80;
      } else if (item.id === 'boost_code_sprint'){
        dashState.user.xp = (dashState.user.xp || 0) + 100;
      } else if (item.id === 'boost_exam_cram'){
        dashState.user.xp = (dashState.user.xp || 0) + 120;
        dashState.user.coins = (dashState.user.coins || 0) + 35;
      } else if (item.id === 'boost_weekend_surge'){
        dashState.user.xp = (dashState.user.xp || 0) + 150;
        dashState.user.coins = (dashState.user.coins || 0) + 50;
      } else if (item.id === 'boost_lucky_drop'){
        var bonusCoins = 60 + Math.floor(Math.random() * 61);
        dashState.user.coins = (dashState.user.coins || 0) + bonusCoins;
      } else if (item.id === 'boost_grand_overdrive'){
        dashState.user.xp = (dashState.user.xp || 0) + 250;
        dashState.user.coins = (dashState.user.coins || 0) + 100;
        shopState.freezesCount = (shopState.freezesCount || 0) + 1;
      }

      if (sb && currentUser && typeof dashState.user.xp === 'number'){
        try {
          await sb.from('profiles').update({ coins: dashState.user.coins, xp: dashState.user.xp }).eq('id', currentUser.id);
        } catch (e){}
      }
    } else if (item.type === 'bundle' && Array.isArray(item.includes)){
      item.includes.forEach(function(subId){ if (shopState.owned.indexOf(subId) < 0) shopState.owned.push(subId); });
      if (shopState.owned.indexOf(item.id) < 0) shopState.owned.push(item.id);
    } else {
      if (shopState.owned.indexOf(item.id) < 0) shopState.owned.push(item.id);
    }

    shopState.ledger.unshift({
      id: 'tx_' + Date.now(),
      item_id: item.id,
      item_name: item[lang].name,
      amount: -price,
      delta: -price,
      balance_after: dashState.user.coins,
      created_at: new Date().toISOString()
    });

    await saveShop();
    animateCoins(oldCoins, dashState.user.coins);
    renderAll();
    toast(L('Purchased: ', 'اشتريت بنجاح: ') + item[lang].name);
  }

  function toggleEquip(item){
    var slot = item.type;
    if (!['theme', 'frame', 'badge', 'name'].includes(slot)) return;
    var val = item.previewKey || item.id;
    shopState.equipped[slot] = (shopState.equipped[slot] === val) ? '' : val;
    saveShop();
    applyEquippedCosmetics();
    renderAll();
    syncThemeIcon();
    toast(shopState.equipped[slot] ? L('Equipped!', 'تم تفعيل العنصر وحفظه في حسابك!') : L('Unequipped', 'تم إلغاء تفعيل العنصر'));
  }

  function toggleWishlist(id){
    var idx = shopState.wishlist.indexOf(id);
    if (idx > -1) shopState.wishlist.splice(idx, 1);
    else shopState.wishlist.push(id);
    saveShop();
    renderAll();
  }

  function renderTopStats(){
    var coins = dashState.user.coins || 0;
    var xp = dashState.user.xp || 0;
    var lvl = levelOf(xp);
    var streak = dashState.user.streak || (Array.isArray(dashState.habits) ? Math.max.apply(null, [0].concat(dashState.habits.map(function(h){ return h.streak || 0; }))) : 0);
    var xpIn = xp % 500;

    $('coinsVal').textContent = nfmt(coins);
    $('topLvl').textContent = L('Lvl ', 'مستوى ') + nfmt(lvl);
    $('topStreak').textContent = nfmt(streak) + L('d', ' يوم');
    $('lvlNum').textContent = nfmt(lvl);
    $('lvlTxt').textContent = L('Level ', 'المستوى ') + nfmt(lvl);
    $('xpSub').textContent = nfmt(xpIn) + ' / 500 XP';
    $('lvlRing').style.setProperty('--p', Math.round((xpIn / 500) * 100));

    var nm = $('userDisplayName').textContent || 'Student';
    setAvatarUI(nm, userAvatarUrl);
    applyEquippedCosmetics();
  }

  function renderFeaturedAndDaily(){
    var feat = CATALOG.find(function(c){ return c.featured; }) || CATALOG[0];
    var owned = shopState.owned.indexOf(feat.id) > -1;
    var featVal = feat.previewKey || feat.id;
    var isFeatEquipped = !!(shopState.equipped[feat.type] && shopState.equipped[feat.type] === featVal);

    $('featuredHero').innerHTML =
      '<span class="feat-tag"><svg class="ico" style="width:14px;height:14px"><use href="#i-star"/></svg>' + L('Featured Item of the Week', 'عنصر الأسبوع المميز') + '</span>' +
      '<div><h1>' + esc(feat[lang].name) + '</h1><p>' + esc(feat[lang].desc) + '</p></div>' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<button class="btn btn-w" data-preview="' + feat.id + '"><svg class="ico"><use href="#i-eye"/></svg><span>' + L('Live Preview', 'معاينة حية') + '</span></button>' +
        (owned
          ? '<button class="btn btn-p" data-equip="' + feat.id + '">' + (isFeatEquipped ? L('Equipped ✓', 'مُجهّز ✓') : L('Equip Theme', 'تجهيز الثيم')) + '</button>'
          : '<button class="btn btn-p" data-buy="' + feat.id + '" data-price="' + feat.price + '">' + L('Unlock for ', 'احصل عليه بـ ') + nfmt(feat.price) + ' ' + t('coins') + '</button>') +
      '</div>';

    var deals = getDailyDeals();
    $('dailyDealsList').innerHTML = deals.map(function(d){
      var isOwned = shopState.owned.indexOf(d.id) > -1 && d.type !== 'boost';
      return '<div class="daily-item">' +
        '<div class="daily-info"><strong>' + esc(d[lang].name) + '</strong><small><span class="old-p">' + nfmt(d.price) + '</span><strong style="color:var(--ok)">' + nfmt(d.dealPrice) + ' ' + t('coins') + '</strong> (-25%)</small></div>' +
        (isOwned
          ? '<span class="rarity r-common">' + L('Owned', 'مملوك') + '</span>'
          : '<button class="btn btn-sm btn-p" data-buy="' + d.id + '" data-price="' + d.dealPrice + '">' + L('Grab Deal', 'اغتنم العرض') + '</button>') +
      '</div>';
    }).join('');
  }

  function livePreviewHTML(item){
    if (item.type === 'theme'){
      var bgC = item.bgSwatch || 'var(--surface)';
      var sideC = item.sideSwatch || '#0B1024';
      return '<div class="live-box"><div class="mini-ui" style="background:' + bgC + ';border:1px solid ' + item.swatch + '">' +
        '<div class="mini-ui-side" style="background:' + sideC + '"></div>' +
        '<div class="mini-ui-body"><div class="mini-ui-bar" style="background:' + item.swatch + ';width:65%"></div>' +
        '<div class="mini-ui-cards"><span style="background:color-mix(in srgb,' + sideC + ' 16%,' + bgC + ')"></span><span style="background:' + item.swatch + '"></span></div></div>' +
      '</div></div>';
    }
    if (item.type === 'frame'){
      var ch = ($('userDisplayName').textContent || 'Y').charAt(0).toUpperCase();
      return '<div class="live-box"><div class="prev-av ' + item.previewKey + '">' + esc(ch) + '</div></div>';
    }
    if (item.type === 'name'){
      var nm = $('userDisplayName').textContent || 'Youssef';
      return '<div class="live-box"><div class="prev-name ' + item.previewKey + '">' + esc(nm) + '</div></div>';
    }
    if (item.type === 'badge'){
      var svgHTML = getBadgeVectorSVG(item.shape, item.c1, item.c2, item.symbol);
      return '<div class="live-box">' +
        '<div class="pro-badge-pill" style="--badge-accent:' + item.c1 + '">' +
          '<span class="pro-badge-emblem">' + svgHTML + '</span>' +
          '<span class="pro-badge-txt"><strong>' + esc(item[lang].name) + '</strong><small>' + esc(item[lang].field) + '</small></span>' +
        '</div>' +
      '</div>';
    }
    if (item.type === 'boost'){
      var bCount = (shopState.boosts && shopState.boosts[item.id]) || (item.id === 'boost_freeze' ? (shopState.freezesCount || 0) : 0);
      return '<div class="live-box"><div class="prev-badge" style="color:var(--ac);border-color:var(--ac)"><svg class="ico"><use href="#i-zap"/></svg><span>' + L('Boosts Used/Held: ', 'رصيد التعزيز: ') + bCount + '</span></div></div>';
    }
    return '<div class="live-box"><div class="prev-badge"><svg class="ico"><use href="#i-zap"/></svg><span>' + L('2 Items Inside', 'عنصران في الباقة') + '</span></div></div>';
  }

  function renderCatalog(){
    if (activeCat === 'ledger'){
      $('shopCatalogSection').hidden = true;
      $('ledgerSection').hidden = false;
      renderLedger();
      return;
    }
    $('shopCatalogSection').hidden = false;
    $('ledgerSection').hidden = true;

    var coins = dashState.user.coins || 0;
    var lvl = levelOf(dashState.user.xp || 0);
    var q = searchQuery.trim().toLowerCase();

    var items = CATALOG.filter(function(item){
      if (seasonOnly && item.season !== 'exam') return false;
      if (activeCat === 'wishlist' && shopState.wishlist.indexOf(item.id) < 0) return false;
      if (activeCat !== 'all' && activeCat !== 'wishlist' && item.type !== activeCat) return false;
      if (q && (item.en.name + ' ' + item.ar.name + ' ' + item.en.desc + ' ' + item.ar.desc).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });

    if (!items.length){
      $('shopGrid').innerHTML = '<div class="db-empty" style="grid-column:1/-1">' + L('No items match your filter', 'ملقيناش عناصر تطابق بحثك') + '</div>';
      return;
    }

    $('shopGrid').innerHTML = items.map(function(item){
      var isOwned = shopState.owned.indexOf(item.id) > -1 && item.type !== 'boost';
      var itemVal = item.previewKey || item.id;
      var isEquipped = !!(shopState.equipped[item.type] && shopState.equipped[item.type] === itemVal);
      var wished = shopState.wishlist.indexOf(item.id) > -1;
      var lockedReason = '';

      if (!isOwned) {
        if (item.reqLevel && lvl < item.reqLevel){
          lockedReason = L('Reach Level ' + item.reqLevel, 'يتطلب المستوى ' + item.reqLevel);
        } else if (item.achievement){
          lockedReason = L('14-Day Streak Unlock', 'يُفتح عند 14 يوم التزام');
        } else if (item.type === 'boost' && (shopState.weeklyFreezesUsed || 0) >= item.weeklyLimit){
          lockedReason = L('Weekly Limit Reached (' + item.weeklyLimit + '/' + item.weeklyLimit + ')', 'وصلت للحد المسموح للأسبوع (' + item.weeklyLimit + '/' + item.weeklyLimit + ')');
        }
      }

      var shortCoins = Math.max(0, item.price - coins);
      var affordPct = item.price > 0 ? Math.min(100, Math.round((coins / item.price) * 100)) : 100;
      var canPreview = ['theme', 'frame', 'name', 'bundle'].includes(item.type);

      var actionHTML = '';
      if (isEquipped){
        actionHTML = '<button class="btn btn-sm btn-ok" data-equip="' + item.id + '">' + L('Equipped ✓', 'مُجهّز ✓') + '</button>';
      } else if (isOwned){
        actionHTML = ['theme', 'frame', 'badge', 'name'].includes(item.type)
          ? '<button class="btn btn-sm btn-p" data-equip="' + item.id + '">' + L('Equip', 'تجهيز') + '</button>'
          : '<span class="rarity r-common">' + L('Owned', 'مملوك') + '</span>';
      } else if (lockedReason){
        actionHTML = '<button class="btn btn-sm" disabled><svg class="ico" style="width:14px;height:14px"><use href="#i-lock"/></svg><span>' + esc(lockedReason) + '</span></button>';
      } else if (shortCoins > 0){
        actionHTML = '<span style="font-size:var(--fs-xs);font-weight:700;color:var(--tx3)">' + L('Locked', 'لسه مقفول') + '</span>';
      } else {
        actionHTML = '<button class="btn btn-sm btn-p" data-buy="' + item.id + '" data-price="' + item.price + '">' + L('Buy Now', 'شراء') + '</button>';
      }

      var rLabel = (RARITY_LABELS[item.rarity] && RARITY_LABELS[item.rarity][lang]) || item.rarity;

      return '<article class="card lift item-card">' +
        '<div class="item-top">' +
          '<span class="rarity r-' + item.rarity + '">' + esc(rLabel) + '</span>' +
          '<button class="wish-btn ' + (wished ? 'on' : '') + '" data-wish="' + item.id + '" aria-label="Wishlist"><svg class="ico" style="width:15px;height:15px"><use href="#i-heart"/></svg></button>' +
        '</div>' +
        livePreviewHTML(item) +
        '<div class="item-body"><h3>' + esc(item[lang].name) + '</h3><p>' + esc(item[lang].desc) + '</p></div>' +
        (!isOwned && !lockedReason && shortCoins > 0
          ? '<div class="need-box"><span><span>' + L('Need ' + nfmt(shortCoins) + ' more coins', 'ناقصك ' + nfmt(shortCoins) + ' عملة كمان') + '</span><b>' + affordPct + '%</b></span><div class="pb"><i style="--w:' + affordPct + '%"></i></div></div>'
          : '') +
        '<div class="item-foot">' +
          '<div class="price-tag">' + (item.price === 0 ? L('Achievement', 'إنجاز') : (item.originalPrice ? '<span class="old-p">' + nfmt(item.originalPrice) + '</span>' : '') + nfmt(item.price) + ' <small>' + t('coins') + '</small>') + '</div>' +
          '<div class="item-acts">' +
            (canPreview ? '<button class="btn btn-sm btn-ic" data-preview="' + item.id + '" title="' + L('Try before you buy', 'عاين قبل الشراء') + '"><svg class="ico" style="width:15px;height:15px"><use href="#i-eye"/></svg></button>' : '') +
            actionHTML +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderLedger(){
    var list = shopState.ledger || [];
    $('ledgerCount').textContent = nfmt(list.length);
    if (!list.length){
      $('ledgerTableWrap').innerHTML = '<div class="db-empty" style="border:0">' + L('No purchases recorded yet. Complete tasks or focus sessions to earn coins!', 'لسه مفيش عمليات شراء. أنجز مهامك وجلسات التركيز واجمع عملاتك!') + '</div>';
      return;
    }
    $('ledgerTableWrap').innerHTML = '<table class="tbl"><thead><tr>' +
      '<th>' + L('Item', 'العنصر') + '</th>' +
      '<th>' + L('Amount', 'المبلغ') + '</th>' +
      '<th>' + L('Balance After', 'الرصيد بعد') + '</th>' +
      '<th>' + L('Date', 'التاريخ') + '</th>' +
    '</tr></thead><tbody>' +
    list.map(function(row){
      var d = new Date(row.created_at).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
      var catItem = row.item_id ? CATALOG.find(function(c){ return c.id === row.item_id; }) : null;
      var label = catItem ? catItem[lang].name : (row.item_name || row.reason || L('Coin Transaction', 'حركة عملات'));
      var val = typeof row.delta === 'number' ? row.delta : (typeof row.amount === 'number' ? row.amount : 0);
      var isPos = val >= 0;
      var balTxt = typeof row.balance_after === 'number' ? nfmt(row.balance_after) : '—';
      return '<tr><td><strong>' + esc(label) + '</strong></td>' +
        '<td class="num-tab" style="color:' + (isPos ? 'var(--ok)' : 'var(--er)') + ';font-weight:700">' + (isPos ? '+' : '') + nfmt(val) + '</td>' +
        '<td class="num-tab">' + balTxt + '</td>' +
        '<td style="color:var(--tx2)">' + esc(d) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function renderAll(){
    renderTopStats();
    renderFeaturedAndDaily();
    renderCatalog();
  }

  function applyI18n(){
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('page.title');
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('#side [data-label]').forEach(function(el){
      var lbl = el.querySelector('[data-i18n]');
      if (lbl) el.setAttribute('data-label', lbl.textContent.trim());
    });
    $('langLbl').textContent = lang === 'ar' ? 'English' : 'العربية';
    renderAll();
  }

  var toastT = 0;
  function toast(msg){
    $('toastMsg').textContent = msg;
    $('toast').classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function(){ $('toast').classList.remove('show'); }, 2800);
  }

  function startCountdown(){
    setInterval(function(){
      var now = new Date();
      var end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var sec = Math.max(0, Math.floor((end - now) / 1000));
      var h = String(Math.floor(sec / 3600)).padStart(2, '0');
      var m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      var s = String(sec % 60).padStart(2, '0');
      $('dailyResetTimer').textContent = h + ':' + m + ':' + s;
    }, 1000);
  }

  document.addEventListener('click', function(e){
    var buyBtn = e.target.closest('[data-buy]');
    if (buyBtn){
      var item = CATALOG.find(function(i){ return i.id === buyBtn.dataset.buy; });
      if (item) openConfirmPurchase(item, parseInt(buyBtn.dataset.price, 10));
      return;
    }
    var eqBtn = e.target.closest('[data-equip]');
    if (eqBtn){
      var item2 = CATALOG.find(function(i){ return i.id === eqBtn.dataset.equip; });
      if (item2) toggleEquip(item2);
      return;
    }
    var prevBtn = e.target.closest('[data-preview]');
    if (prevBtn){
      var item3 = CATALOG.find(function(i){ return i.id === prevBtn.dataset.preview; });
      if (item3) startPreview(item3);
      return;
    }
    var wishBtn = e.target.closest('[data-wish]');
    if (wishBtn){
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }
    var tabBtn = e.target.closest('#catTabs button[data-cat]');
    if (tabBtn){
      activeCat = tabBtn.dataset.cat;
      seasonOnly = false;
      $('catTabs').querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b === tabBtn); });
      renderCatalog();
    }
  });

  $('shopSearch').addEventListener('input', function(e){
    searchQuery = e.target.value;
    renderCatalog();
  });

  $('filterSeasonBtn').addEventListener('click', function(){
    seasonOnly = !seasonOnly;
    activeCat = 'all';
    $('catTabs').querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b.dataset.cat === 'all'); });
    $('filterSeasonBtn').textContent = seasonOnly ? L('Show All Items', 'عرض كل العناصر') : t('season.btn');
    renderCatalog();
  });

  $('stopPreviewBtn').addEventListener('click', stopPreview);
  function setSideOpen(open){
    if (window.KhatatSidebar) { window.KhatatSidebar.setOpen(open); return; }
    var s = $('side'); if (s) s.classList.toggle('open', !!open);
    root.classList.toggle('side-open', !!open);
    if (document.body) document.body.classList.toggle('side-open', !!open);
  }
  if ($('burger')) $('burger').addEventListener('click', function(e){ e.stopPropagation(); var s = $('side'); setSideOpen(!(s && s.classList.contains('open'))); });
  if ($('main')) $('main').addEventListener('click', function(){ setSideOpen(false); });
  if ($('side')) $('side').addEventListener('click', function(e){ if (e.target.closest('a.n') && window.innerWidth <= 1024) setSideOpen(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setSideOpen(false); });
  $('confirmModal').addEventListener('mousedown', function(e){ if (e.target === $('confirmModal')) $('confirmModal').classList.remove('open'); });

  try {
    if (window.innerWidth > 1024 && (localStorage.getItem('brand_side_collapsed') === '1' || localStorage.getItem('brand_sidebar_collapsed') === '1')) {
      root.classList.add('side-collapsed');
    } else {
      root.classList.remove('side-collapsed');
    }
  } catch (e) {}

  var colBtn = $('sideCollapseBtn');
  if (colBtn) {
    colBtn.addEventListener('click', function(){
      var isCol = root.classList.toggle('side-collapsed');
      try {
        localStorage.setItem('brand_side_collapsed', isCol ? '1' : '0');
        localStorage.setItem('brand_sidebar_collapsed', isCol ? '1' : '0');
      } catch (e) {}
    });
  }

  var outBtn = $('logoutBtn');
  if (outBtn) {
    outBtn.addEventListener('click', async function(){
      if (sb && sb.auth) { try { await sb.auth.signOut(); } catch(e){} }
      location.replace('login.html');
    });
  }

  function isEffectiveDark(){
    var th = root.getAttribute('data-theme');
    if (th === 'dark') return true;
    if (th === 'auto') return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    return false;
  }

  function syncThemeIcon(){
    var ico = $('themeIco');
    if (!ico) return;
    var isDark = isEffectiveDark();
    ico.innerHTML = '<use href="' + (isDark ? '#i-sun' : '#i-moon') + '"/>';
  }

  $('langBtn').addEventListener('click', function(){
    lang = lang === 'ar' ? 'en' : 'ar';
    try {
      localStorage.setItem('lang', lang);
      localStorage.setItem('brand-lang', lang);
    } catch (e) {}
    if (window.KhatatPrefs) { try { window.KhatatPrefs.save({ lang: lang }); } catch (e) {} }
    if (window.BrandPrefs) {
      try {
        var cur = window.BrandPrefs.get();
        cur.prefs.lang = lang;
        window.BrandPrefs.save(cur);
      } catch (e) {}
    }
    applyI18n();
    syncSettingsToSupabase({ lang: lang });
  });

  if ($('themeToggle')) $('themeToggle').addEventListener('click', function(){
    var next = isEffectiveDark() ? 'light' : 'dark';
    if (shopState && shopState.equipped && shopState.equipped.theme) {
      shopState.equipped.theme = '';
      root.removeAttribute('data-shop-theme');
      saveShop();
      applyEquippedCosmetics();
      renderAll();
    }
    window.__KHATAT_REMOTE_THEME = next;
    root.setAttribute('data-theme', next);
    syncThemeIcon();
    syncSettingsToSupabase({ theme: next });
  });

  window.addEventListener('storage', function(e){
    if (!e || !e.key) return;
    if (['lang', 'brand-lang', 'khatat_density', 'khatat_motion', 'brand_sidebar_collapsed', 'brand_side_collapsed'].indexOf(e.key) > -1) {
      applySharedPrefsFromStorageOrState(null);
      applyI18n();
      syncThemeIcon();
    }
  });

  window.addEventListener('brand:prefs-updated', function(){
    var newLang = root.lang === 'ar' ? 'ar' : 'en';
    if (newLang !== lang) {
      lang = newLang;
      applyI18n();
    }
    if (window.BrandPrefs) {
      var cfg = window.BrandPrefs.get();
      if (cfg.profile.name && cfg.profile.name.trim()) {
        var customName = cfg.profile.name.trim();
        $('userDisplayName').textContent = customName;
        setAvatarUI(customName, (cfg.profile.avatar && cfg.profile.avatar.trim()) || userAvatarUrl);
      }
    }
    applyEquippedCosmetics();
    syncThemeIcon();
  });

  document.addEventListener('DOMContentLoaded', function(){
    if (window.lucide && typeof window.lucide.createIcons === 'function') { try { window.lucide.createIcons(); } catch(e){} }
    syncThemeIcon();
    applyI18n();
    startCountdown();
    initAuthAndData();
  });
})();
