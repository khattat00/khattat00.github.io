/* =====================================================================
   KHATAT — shop-cosmetics.js
   Applies all purchased & equipped Shop Cosmetics across ALL pages:
   1) Themes (59+ palettes + light/dark polarity sync)
   2) Avatar Frames (all frame-* classes on navbar, profile hero, leaderboard)
   3) Name Styles (all name-* gradients, glows, capsules, underlines)
   4) Equipped Badges (SVG vector emblems next to user name across pages)
   5) Auto-reapply on async page renders (MutationObserver + prefs)
   NOTE: Theme & cosmetics state is loaded from Supabase (window.__KHATAT_REMOTE_*)
         rather than browser localStorage.
   ===================================================================== */
(function () {
  'use strict';

  var DEFAULT_SHOP_THEME = 'navy-orange';

  var THEMES_CSS = `
:root[data-theme][data-shop-theme],
:root[data-theme][data-preview-theme],
html[data-shop-theme],
html[data-preview-theme]{
  --surface-glass:var(--glass,color-mix(in srgb,var(--surface) 82%,transparent));
  --accent-line:var(--pr);
  --lv2:color-mix(in srgb,var(--pr) 55%,var(--surface));
  --mesh-grad:
    radial-gradient(at 0% 0%,color-mix(in srgb,var(--pr) 10%,transparent) 0px,transparent 46%),
    radial-gradient(at 100% 0%,color-mix(in srgb,var(--ac) 8%,transparent) 0px,transparent 42%);
}

html[data-theme][data-shop-theme="carbon-mint-gold"],html[data-theme][data-preview-theme="carbon-mint-gold"]{
  color-scheme:dark;
  --bg:#0D1112;--bg2:#13191B;--surface:#161D20;--surface-2:#1D262A;--sub:#243035;
  --bd:#303F46;--bd-strong:#435761;--tx:#F2F7F6;--tx2:#C1D1CE;--tx3:#92A8A4;
  --pr:#10B981;--prh:#059669;--on-pr:#071A13;--prs:rgba(16,185,129,.15);--lv:rgba(16,185,129,.34);--ac:#FBBF24;
  --glass:rgba(22,29,32,.8);--glass-bd:rgba(193,209,206,.15);
  --side-bg:linear-gradient(180deg,#141C1F 0%,#0A0E0F 100%);--side-bd:#303F46;
  --side-tx:#F2F7F6;--side-tx-muted:#C1D1CE;--side-grp:#869E99;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(16,185,129,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#161D20;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="linen-cobalt-amber"],html[data-theme][data-preview-theme="linen-cobalt-amber"]{
  color-scheme:light;
  --bg:#F6F4EF;--bg2:#ECE8DF;--surface:#FFFDF9;--surface-2:#F3EFE6;--sub:#E7E1D5;
  --bd:#D8D0C0;--bd-strong:#BEB39E;--tx:#182442;--tx2:#2A3C6B;--tx3:#4F6394;
  --pr:#2563EB;--prh:#1D4ED8;--on-pr:#FFFFFF;--prs:rgba(37,99,235,.13);--lv:rgba(37,99,235,.32);--ac:#F59E0B;
  --glass:rgba(246,244,239,.82);--glass-bd:rgba(216,208,192,.92);
  --side-bg:linear-gradient(180deg,#182442 0%,#0F172C 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F6F4EF;--side-tx-muted:#C5CEE4;--side-grp:#8C9AC0;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(37,99,235,.22);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#182442;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="espresso-peach-plum"],html[data-theme][data-preview-theme="espresso-peach-plum"]{
  color-scheme:dark;
  --bg:#1C1210;--bg2:#241714;--surface:#281A17;--surface-2:#32211D;--sub:#3D2823;
  --bd:#523730;--bd-strong:#6B4840;--tx:#FBF3EE;--tx2:#E5C9BC;--tx3:#BA9687;
  --pr:#FB923C;--prh:#F97316;--on-pr:#1C1210;--prs:rgba(251,146,60,.16);--lv:rgba(251,146,60,.34);--ac:#FB923C;
  --glass:rgba(40,26,23,.8);--glass-bd:rgba(229,201,188,.15);
  --side-bg:linear-gradient(180deg,#251714 0%,#150D0B 100%);--side-bd:#523730;
  --side-tx:#FBF3EE;--side-tx-muted:#E5C9BC;--side-grp:#B38D7E;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(251,146,60,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#281A17;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="glacier-slate-coral"],html[data-theme][data-preview-theme="glacier-slate-coral"]{
  color-scheme:light;
  --bg:#EEF6F8;--bg2:#E0EEF2;--surface:#FFFFFF;--surface-2:#F2F8FA;--sub:#E3EFF3;
  --bd:#CFE1E7;--bd-strong:#B1C9D2;--tx:#24343D;--tx2:#39505E;--tx3:#5B7788;
  --pr:#FF5A5F;--prh:#E64348;--on-pr:#FFFFFF;--prs:rgba(255,90,95,.14);--lv:rgba(255,90,95,.32);--ac:#FF5A5F;
  --glass:rgba(238,246,248,.82);--glass-bd:rgba(207,225,231,.92);
  --side-bg:linear-gradient(180deg,#24343D 0%,#162127 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#EEF6F8;--side-tx-muted:#C2D5DE;--side-grp:#8CA6B3;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(255,90,95,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#24343D;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="umber-sand-cyan"],html[data-theme][data-preview-theme="umber-sand-cyan"]{
  color-scheme:light;
  --bg:#F6EFE4;--bg2:#EDE2D1;--surface:#FFFDF9;--surface-2:#F5ECE0;--sub:#EAE0D0;
  --bd:#DDD0BC;--bd-strong:#C4B399;--tx:#3A281A;--tx2:#573D28;--tx3:#7C5A3F;
  --pr:#0EA5E9;--prh:#0284C7;--on-pr:#FFFFFF;--prs:rgba(14,165,233,.14);--lv:rgba(14,165,233,.32);--ac:#0EA5E9;
  --glass:rgba(246,239,228,.82);--glass-bd:rgba(221,208,188,.92);
  --side-bg:linear-gradient(180deg,#3A281A 0%,#24180F 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F6EFE4;--side-tx-muted:#DFCBB4;--side-grp:#AD9377;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(14,165,233,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#3A281A;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="onyx-rose-lilac"],html[data-theme][data-preview-theme="onyx-rose-lilac"]{
  color-scheme:dark;
  --bg:#131118;--bg2:#191620;--surface:#1D1A26;--surface-2:#252130;--sub:#2D283B;
  --bd:#3C354E;--bd-strong:#514869;--tx:#F8F6FC;--tx2:#D5CEE6;--tx3:#A59BC0;
  --pr:#FB7185;--prh:#F43F5E;--on-pr:#190B10;--prs:rgba(251,113,133,.15);--lv:rgba(251,113,133,.34);--ac:#C084FC;
  --glass:rgba(29,26,38,.8);--glass-bd:rgba(213,206,230,.15);
  --side-bg:linear-gradient(180deg,#1A1722 0%,#0F0D14 100%);--side-bd:#3C354E;
  --side-tx:#F8F6FC;--side-tx-muted:#D5CEE6;--side-grp:#9A8FB8;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(251,113,133,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#1D1A26;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="pistachio-charcoal-lime"],html[data-theme][data-preview-theme="pistachio-charcoal-lime"]{
  color-scheme:light;
  --bg:#EFF6EC;--bg2:#E2EDDD;--surface:#FCFDFB;--surface-2:#F3F8F1;--sub:#E5EFE0;
  --bd:#CFE0C8;--bd-strong:#B2C9A8;--tx:#22282A;--tx2:#374044;--tx3:#5B686E;
  --pr:#84CC16;--prh:#65A30D;--on-pr:#142104;--prs:rgba(132,204,22,.16);--lv:rgba(132,204,22,.34);--ac:#84CC16;
  --glass:rgba(239,246,236,.82);--glass-bd:rgba(207,224,200,.92);
  --side-bg:linear-gradient(180deg,#22282A 0%,#141819 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#EFF6EC;--side-tx-muted:#C8D4C5;--side-grp:#90A18D;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(132,204,22,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#22282A;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="dune-navy-magenta"],html[data-theme][data-preview-theme="dune-navy-magenta"]{
  color-scheme:light;
  --bg:#F7F1E5;--bg2:#EEE5D3;--surface:#FFFDF9;--surface-2:#F5EEE0;--sub:#EAE1CE;
  --bd:#DDD1B9;--bd-strong:#C5B596;--tx:#14213D;--tx2:#25375E;--tx3:#4A5E8A;
  --pr:#E11D8A;--prh:#BE1272;--on-pr:#FFFFFF;--prs:rgba(225,29,138,.13);--lv:rgba(225,29,138,.32);--ac:#E11D8A;
  --glass:rgba(247,241,229,.82);--glass-bd:rgba(221,209,185,.92);
  --side-bg:linear-gradient(180deg,#14213D 0%,#0B1324 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F7F1E5;--side-tx-muted:#C5CEE2;--side-grp:#8B99BA;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(225,29,138,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#14213D;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="basalt-teal-apricot"],html[data-theme][data-preview-theme="basalt-teal-apricot"]{
  color-scheme:dark;
  --bg:#101518;--bg2:#151C20;--surface:#182025;--surface-2:#1F2930;--sub:#26333B;
  --bd:#33444F;--bd-strong:#465D6C;--tx:#F1F6F8;--tx2:#C1D2DA;--tx3:#90A7B2;
  --pr:#2DD4BF;--prh:#14B8A6;--on-pr:#06211E;--prs:rgba(45,212,191,.15);--lv:rgba(45,212,191,.34);--ac:#FDBA74;
  --glass:rgba(24,32,37,.8);--glass-bd:rgba(193,210,218,.15);
  --side-bg:linear-gradient(180deg,#161E23 0%,#0C1013 100%);--side-bd:#33444F;
  --side-tx:#F1F6F8;--side-tx-muted:#C1D2DA;--side-grp:#869FA9;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(45,212,191,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#182025;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="parchment-indigo-gold"],html[data-theme][data-preview-theme="parchment-indigo-gold"]{
  color-scheme:light;
  --bg:#F9F4E8;--bg2:#F1E9D6;--surface:#FFFDF8;--surface-2:#F6EFE0;--sub:#ECE2CE;
  --bd:#DFD2B8;--bd-strong:#C6B493;--tx:#23295A;--tx2:#363E82;--tx3:#5A64AD;
  --pr:#D97706;--prh:#B45309;--on-pr:#FFFFFF;--prs:rgba(217,119,6,.14);--lv:rgba(217,119,6,.32);--ac:#D97706;
  --glass:rgba(249,244,232,.82);--glass-bd:rgba(223,210,184,.92);
  --side-bg:linear-gradient(180deg,#23295A 0%,#151938 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F9F4E8;--side-tx-muted:#C9CEEC;--side-grp:#9098C7;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(217,119,6,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#23295A;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="obsidian-amber"],html[data-theme][data-preview-theme="obsidian-amber"]{
  color-scheme:dark;
  --bg:#0C0D10;--bg2:#121419;--surface:#151820;--surface-2:#1B1F29;--sub:#222734;
  --bd:#2C3242;--bd-strong:#3E465C;--tx:#F3F4F6;--tx2:#C4C9D4;--tx3:#959CAA;
  --pr:#F59E0B;--prh:#D97706;--on-pr:#0C0D10;--prs:rgba(245,158,11,.15);--lv:rgba(245,158,11,.34);--ac:#F59E0B;
  --glass:rgba(21,24,32,.8);--glass-bd:rgba(196,201,212,.14);
  --side-bg:linear-gradient(180deg,#13161E 0%,#0B0D12 100%);--side-bd:#2C3242;
  --side-tx:#F3F4F6;--side-tx-muted:#B8BFC9;--side-grp:#8890A1;
  --side-box-bg:rgba(255,255,255,.04);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(245,158,11,.16);--side-ic-bg:rgba(255,255,255,.07);
  --side-ring-inner:#151820;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="nordic-ice-indigo"],html[data-theme][data-preview-theme="nordic-ice-indigo"]{
  color-scheme:light;
  --bg:#F4F7FB;--bg2:#E8EEF6;--surface:#FFFFFF;--surface-2:#EFF4FA;--sub:#E1E9F3;
  --bd:#D3DCE8;--bd-strong:#B7C4D6;--tx:#162238;--tx2:#2B3E5E;--tx3:#53678A;
  --pr:#4F46E5;--prh:#4338CA;--on-pr:#FFFFFF;--prs:rgba(79,70,229,.13);--lv:rgba(79,70,229,.30);--ac:#4F46E5;
  --glass:rgba(244,247,251,.82);--glass-bd:rgba(211,220,232,.92);
  --side-bg:linear-gradient(180deg,#162238 0%,#0E1726 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F4F7FB;--side-tx-muted:#C2CEE0;--side-grp:#8B9AB5;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(79,70,229,.22);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#162238;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="velvet-plum-gold"],html[data-theme][data-preview-theme="velvet-plum-gold"]{
  color-scheme:dark;
  --bg:#190F24;--bg2:#211430;--surface:#241636;--surface-2:#2D1C42;--sub:#372350;
  --bd:#472E66;--bd-strong:#5E3E85;--tx:#FAF5FF;--tx2:#DFD0F0;--tx3:#B59FD1;
  --pr:#FBBF24;--prh:#F59E0B;--on-pr:#190F24;--prs:rgba(251,191,36,.15);--lv:rgba(251,191,36,.34);--ac:#FBBF24;
  --glass:rgba(36,22,54,.8);--glass-bd:rgba(223,208,240,.16);
  --side-bg:linear-gradient(180deg,#211333 0%,#140B21 100%);--side-bd:#472E66;
  --side-tx:#FAF5FF;--side-tx-muted:#DFD0F0;--side-grp:#A890C4;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(251,191,36,.16);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#241636;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="canyon-terracotta-teal"],html[data-theme][data-preview-theme="canyon-terracotta-teal"]{
  color-scheme:light;
  --bg:#FAF3EE;--bg2:#F2E6DD;--surface:#FFFDFB;--surface-2:#F6ECE4;--sub:#EDE0D5;
  --bd:#DFCFC2;--bd-strong:#C8B3A2;--tx:#3B1E14;--tx2:#593022;--tx3:#7D4C3B;
  --pr:#0D9488;--prh:#0F766E;--on-pr:#FFFFFF;--prs:rgba(13,148,136,.14);--lv:rgba(13,148,136,.32);--ac:#0D9488;
  --glass:rgba(250,243,238,.82);--glass-bd:rgba(223,207,194,.92);
  --side-bg:linear-gradient(180deg,#3B1E14 0%,#26120B 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#FAF3EE;--side-tx-muted:#E2C8B8;--side-grp:#B38F7A;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(13,148,136,.22);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#3B1E14;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="slate-crimson-pearl"],html[data-theme][data-preview-theme="slate-crimson-pearl"]{
  color-scheme:dark;
  --bg:#14181F;--bg2:#1A1F28;--surface:#1D232E;--surface-2:#252C3A;--sub:#2D3647;
  --bd:#3A455A;--bd-strong:#4F5D78;--tx:#F8FAFC;--tx2:#CBD5E1;--tx3:#94A3B8;
  --pr:#F43F5E;--prh:#E11D48;--on-pr:#FFFFFF;--prs:rgba(244,63,94,.15);--lv:rgba(244,63,94,.34);--ac:#F43F5E;
  --glass:rgba(29,35,46,.8);--glass-bd:rgba(203,213,225,.15);
  --side-bg:linear-gradient(180deg,#191F2B 0%,#10141C 100%);--side-bd:#3A455A;
  --side-tx:#F8FAFC;--side-tx-muted:#CBD5E1;--side-grp:#8B9BB2;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(244,63,94,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#1D232E;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="matcha-espresso-cream"],html[data-theme][data-preview-theme="matcha-espresso-cream"]{
  color-scheme:light;
  --bg:#EEF5EC;--bg2:#E1ECDE;--surface:#FCFDFB;--surface-2:#F3F8F1;--sub:#E4EEE1;
  --bd:#D0DEC9;--bd-strong:#B4C7AC;--tx:#2B1D14;--tx2:#442F21;--tx3:#694D3A;
  --pr:#65A30D;--prh:#4D7C0F;--on-pr:#FFFFFF;--prs:rgba(101,163,13,.14);--lv:rgba(101,163,13,.32);--ac:#65A30D;
  --glass:rgba(238,245,236,.82);--glass-bd:rgba(208,222,201,.92);
  --side-bg:linear-gradient(180deg,#2B1D14 0%,#1A110B 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#FCFDFB;--side-tx-muted:#D9C7BA;--side-grp:#A38B7A;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(101,163,13,.22);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#2B1D14;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="arctic-cyan-navy"],html[data-theme][data-preview-theme="arctic-cyan-navy"]{
  color-scheme:light;
  --bg:#F0F9FF;--bg2:#E0F2FE;--surface:#FFFFFF;--surface-2:#F0F9FF;--sub:#DDF0FC;
  --bd:#C8E3F5;--bd-strong:#A6CFE9;--tx:#0C2444;--tx2:#1B3B66;--tx3:#446591;
  --pr:#06B6D4;--prh:#0891B2;--on-pr:#062033;--prs:rgba(6,182,212,.14);--lv:rgba(6,182,212,.32);--ac:#06B6D4;
  --glass:rgba(240,249,255,.82);--glass-bd:rgba(200,227,245,.92);
  --side-bg:linear-gradient(180deg,#0C2444 0%,#07162B 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F0F9FF;--side-tx-muted:#B8D4EE;--side-grp:#82A6C9;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(6,182,212,.22);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#0C2444;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="mocha-latte-coral"],html[data-theme][data-preview-theme="mocha-latte-coral"]{
  color-scheme:light;
  --bg:#F8F2EC;--bg2:#EFE5DB;--surface:#FFFDFB;--surface-2:#F5ECE2;--sub:#EAE0D4;
  --bd:#DDD0C0;--bd-strong:#C4B39E;--tx:#3A2618;--tx2:#573B28;--tx3:#7C5941;
  --pr:#FF6B57;--prh:#EB533E;--on-pr:#FFFFFF;--prs:rgba(255,107,87,.14);--lv:rgba(255,107,87,.32);--ac:#FF6B57;
  --glass:rgba(248,242,236,.82);--glass-bd:rgba(221,208,192,.92);
  --side-bg:linear-gradient(180deg,#3A2618 0%,#24170E 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F8F2EC;--side-tx-muted:#DECBB9;--side-grp:#AB927B;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(255,107,87,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#3A2618;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="graphite-violet-mint"],html[data-theme][data-preview-theme="graphite-violet-mint"]{
  color-scheme:dark;
  --bg:#12131A;--bg2:#181A24;--surface:#1B1E29;--surface-2:#222634;--sub:#292E3F;
  --bd:#353B50;--bd-strong:#48506B;--tx:#F3F4F8;--tx2:#C5C9D8;--tx3:#959BB0;
  --pr:#A855F7;--prh:#9333EA;--on-pr:#FFFFFF;--prs:rgba(168,85,247,.16);--lv:rgba(168,85,247,.36);--ac:#34D399;
  --glass:rgba(27,30,41,.8);--glass-bd:rgba(197,201,216,.15);
  --side-bg:linear-gradient(180deg,#181B26 0%,#0E1017 100%);--side-bd:#353B50;
  --side-tx:#F3F4F8;--side-tx-muted:#C5C9D8;--side-grp:#8890A8;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(168,85,247,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#1B1E29;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="ivory-burgundy-brass"],html[data-theme][data-preview-theme="ivory-burgundy-brass"]{
  color-scheme:light;
  --bg:#FBF7F0;--bg2:#F3ECE0;--surface:#FFFDF9;--surface-2:#F6F0E4;--sub:#ECE3D3;
  --bd:#DFD3BE;--bd-strong:#C7B69B;--tx:#4A1525;--tx2:#6B2238;--tx3:#8E3B54;
  --pr:#C59B27;--prh:#A8821B;--on-pr:#1E1304;--prs:rgba(197,155,39,.15);--lv:rgba(197,155,39,.34);--ac:#C59B27;
  --glass:rgba(251,247,240,.82);--glass-bd:rgba(223,211,190,.92);
  --side-bg:linear-gradient(180deg,#4A1525 0%,#2E0B16 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#FBF7F0;--side-tx-muted:#E4C4CE;--side-grp:#B38492;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(197,155,39,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#4A1525;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="navy-orange"],html[data-theme][data-preview-theme="navy-orange"]{
  color-scheme:light;
  --bg:#F8F6F1;--bg2:#F0ECE1;--surface:#FFFFFF;--surface-2:#F4F1EA;--sub:#E8E3D7;
  --bd:#DDD6C7;--bd-strong:#C7BEA9;--tx:#0F1E36;--tx2:#243754;--tx3:#4A5B75;
  --pr:#E86A17;--prh:#CF580B;--on-pr:#FFFFFF;--prs:rgba(232,106,23,.14);--lv:rgba(232,106,23,.30);--ac:#E86A17;
  --glass:rgba(248,246,241,.82);--glass-bd:rgba(221,214,199,.9);
  --side-bg:linear-gradient(180deg,#0F1E36 0%,#091324 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F8F6F1;--side-tx-muted:#B8C4D9;--side-grp:#8899B5;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(232,106,23,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#0F1E36;--side-ring-track:rgba(255,255,255,.14);
}
html[data-theme][data-shop-theme="charcoal-pink"],html[data-theme][data-preview-theme="charcoal-pink"]{
  color-scheme:dark;
  --bg:#121316;--bg2:#17191E;--surface:#1A1C20;--surface-2:#21242A;--sub:#272B33;
  --bd:#2E323A;--bd-strong:#414752;--tx:#E5E7EB;--tx2:#C0C6D0;--tx3:#9CA3AF;
  --pr:#FF2E93;--prh:#E01B7B;--on-pr:#FFFFFF;--prs:rgba(255,46,147,.15);--lv:rgba(255,46,147,.34);--ac:#FF2E93;
  --glass:rgba(26,28,32,.78);--glass-bd:rgba(192,198,208,.14);
  --side-bg:linear-gradient(180deg,#17191E 0%,#121316 100%);--side-bd:#2E323A;
  --side-tx:#E5E7EB;--side-tx-muted:#9CA3AF;--side-grp:#7B8290;
  --side-box-bg:rgba(192,198,208,.05);--side-box-bd:rgba(192,198,208,.09);
  --side-hover:rgba(255,46,147,.16);--side-ic-bg:rgba(192,198,208,.08);
  --side-ring-inner:#1A1C20;--side-ring-track:rgba(192,198,208,.15);
}
html[data-theme][data-shop-theme="forest-gold"],html[data-theme][data-preview-theme="forest-gold"]{
  color-scheme:light;
  --bg:#F2F7F4;--bg2:#E6F0EA;--surface:#FFFFFF;--surface-2:#EEF5F1;--sub:#DFECE4;
  --bd:#CFE0D6;--bd-strong:#B5CDBE;--tx:#0F2E22;--tx2:#1B4332;--tx3:#4A6B5D;
  --pr:#F5B700;--prh:#D9A100;--on-pr:#0F2E22;--prs:rgba(245,183,0,.18);--lv:rgba(245,183,0,.38);--ac:#F5B700;
  --glass:rgba(242,247,244,.82);--glass-bd:rgba(207,224,214,.9);
  --side-bg:linear-gradient(180deg,#0F2E22 0%,#091F16 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F2F7F4;--side-tx-muted:#B8D1C4;--side-grp:#84A897;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(245,183,0,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#0F2E22;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="sand-olive-apricot"],html[data-theme][data-preview-theme="sand-olive-apricot"]{
  color-scheme:light;
  --bg:#F7F2E7;--bg2:#EFE7D6;--surface:#FFFDF9;--surface-2:#F4EDE0;--sub:#E8DEC9;
  --bd:#DFD4BE;--bd-strong:#C9BBA0;--tx:#2D3A24;--tx2:#3F5033;--tx3:#5E6E50;
  --pr:#F28C38;--prh:#D97321;--on-pr:#FFFFFF;--prs:rgba(242,140,56,.16);--lv:rgba(242,140,56,.34);--ac:#F28C38;
  --glass:rgba(247,242,231,.82);--glass-bd:rgba(223,212,190,.9);
  --side-bg:linear-gradient(180deg,#2D3A24 0%,#1E2718 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F7F2E7;--side-tx-muted:#C9D3BF;--side-grp:#96A48A;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(242,140,56,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#2D3A24;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="midnight-lime"],html[data-theme][data-preview-theme="midnight-lime"]{
  color-scheme:dark;
  --bg:#0A1120;--bg2:#0F192E;--surface:#111B2E;--surface-2:#16233B;--sub:#1C2B47;
  --bd:#243454;--bd-strong:#334873;--tx:#D1D5DB;--tx2:#9CA3AF;--tx3:#6B7280;
  --pr:#39FF14;--prh:#2CE00B;--on-pr:#0A1120;--prs:rgba(57,255,20,.14);--lv:rgba(57,255,20,.34);--ac:#39FF14;
  --glass:rgba(17,27,46,.78);--glass-bd:rgba(156,163,175,.15);
  --side-bg:linear-gradient(180deg,#0E1729 0%,#09101E 100%);--side-bd:#243454;
  --side-tx:#D1D5DB;--side-tx-muted:#9CA3AF;--side-grp:#6B7280;
  --side-box-bg:rgba(156,163,175,.06);--side-box-bd:rgba(156,163,175,.1);
  --side-hover:rgba(57,255,20,.14);--side-ic-bg:rgba(156,163,175,.09);
  --side-ring-inner:#111B2E;--side-ring-track:rgba(156,163,175,.16);
}
html[data-theme][data-shop-theme="emerald-cream-canary"],html[data-theme][data-preview-theme="emerald-cream-canary"]{
  color-scheme:dark;
  --bg:#0B2B26;--bg2:#0E332D;--surface:#103832;--surface-2:#15443D;--sub:#1A5048;
  --bd:#215C52;--bd-strong:#2E786B;--tx:#FBF6EA;--tx2:#E9DEC8;--tx3:#C7BCA6;
  --pr:#FFE600;--prh:#E6CF00;--on-pr:#0B2B26;--prs:rgba(255,230,0,.15);--lv:rgba(255,230,0,.34);--ac:#FFE600;
  --glass:rgba(16,56,50,.78);--glass-bd:rgba(233,222,200,.16);
  --side-bg:linear-gradient(180deg,#0E342E 0%,#08211D 100%);--side-bd:#215C52;
  --side-tx:#FBF6EA;--side-tx-muted:#E9DEC8;--side-grp:#B8AD97;
  --side-box-bg:rgba(251,246,234,.06);--side-box-bd:rgba(251,246,234,.1);
  --side-hover:rgba(255,230,0,.15);--side-ic-bg:rgba(251,246,234,.09);
  --side-ring-inner:#103832;--side-ring-track:rgba(251,246,234,.16);
}
html[data-theme][data-shop-theme="offwhite-sage-electric-blue"],html[data-theme][data-preview-theme="offwhite-sage-electric-blue"]{
  color-scheme:light;
  --bg:#F7F8F6;--bg2:#ECEFE9;--surface:#FFFFFF;--surface-2:#F2F4F0;--sub:#E4E8E0;
  --bd:#D7DDD4;--bd-strong:#BCC6B8;--tx:#263530;--tx2:#3B4F48;--tx3:#5E726B;
  --pr:#0066FF;--prh:#0052CC;--on-pr:#FFFFFF;--prs:rgba(0,102,255,.13);--lv:rgba(0,102,255,.30);--ac:#0066FF;
  --glass:rgba(247,248,246,.82);--glass-bd:rgba(215,221,212,.9);
  --side-bg:linear-gradient(180deg,#263530 0%,#192420 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F7F8F6;--side-tx-muted:#C2D0CB;--side-grp:#8FA39C;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(0,102,255,.20);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#263530;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="mint-charcoal-tangerine"],html[data-theme][data-preview-theme="mint-charcoal-tangerine"]{
  color-scheme:light;
  --bg:#F1F7F3;--bg2:#E3EFE8;--surface:#FFFFFF;--surface-2:#ECF4EF;--sub:#DCEAE1;
  --bd:#CFE0D6;--bd-strong:#B4CABE;--tx:#1E242B;--tx2:#2F3740;--tx3:#5A6572;
  --pr:#FF5E1A;--prh:#E04A0B;--on-pr:#FFFFFF;--prs:rgba(255,94,26,.14);--lv:rgba(255,94,26,.30);--ac:#FF5E1A;
  --glass:rgba(241,247,243,.82);--glass-bd:rgba(207,224,214,.9);
  --side-bg:linear-gradient(180deg,#1E242B 0%,#14181D 100%);--side-bd:rgba(255,255,255,.1);
  --side-tx:#F1F7F3;--side-tx-muted:#C2CBD4;--side-grp:#8D98A5;
  --side-box-bg:rgba(255,255,255,.05);--side-box-bd:rgba(255,255,255,.08);
  --side-hover:rgba(255,94,26,.18);--side-ic-bg:rgba(255,255,255,.08);
  --side-ring-inner:#1E242B;--side-ring-track:rgba(255,255,255,.15);
}
html[data-theme][data-shop-theme="turquoise-cream-pink"],html[data-theme][data-preview-theme="turquoise-cream-pink"]{
  color-scheme:dark;
  --bg:#0B2E33;--bg2:#0E363C;--surface:#103B42;--surface-2:#15474F;--sub:#1A545E;
  --bd:#205E68;--bd-strong:#2C7B88;--tx:#FBF5E8;--tx2:#E8DEC8;--tx3:#C5B9A0;
  --pr:#FF2E93;--prh:#E01B7B;--on-pr:#FFFFFF;--prs:rgba(255,46,147,.16);--lv:rgba(255,46,147,.34);--ac:#FF2E93;
  --glass:rgba(16,59,66,.78);--glass-bd:rgba(232,222,200,.16);
  --side-bg:linear-gradient(180deg,#0E373D 0%,#082226 100%);--side-bd:#205E68;
  --side-tx:#FBF5E8;--side-tx-muted:#E8DEC8;--side-grp:#B5AA93;
  --side-box-bg:rgba(251,245,232,.06);--side-box-bd:rgba(251,245,232,.1);
  --side-hover:rgba(255,46,147,.16);--side-ic-bg:rgba(251,245,232,.09);
  --side-ring-inner:#103B42;--side-ring-track:rgba(251,245,232,.16);
}
html[data-theme][data-shop-theme="midnight-titanium"],html[data-theme][data-preview-theme="midnight-titanium"]{
  color-scheme:dark !important;--bg:#10151D !important;--bg2:#1B2027 !important;--surface:#22272E !important;
  --surface-2:#2A2F36 !important;--sub:#34383F !important;--bd:#3D4148 !important;--bd-strong:#53575C !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#8FA9C7 !important;--prh:#7B91AB !important;--on-pr:#111318 !important;--prs:rgba(143,169,199,.15) !important;--lv:rgba(143,169,199,.34) !important;--ac:#C4D0DE !important;
  --glass:rgba(34,39,46,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1C2027 0%,#080D14 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="champagne-noir"],html[data-theme][data-preview-theme="champagne-noir"]{
  color-scheme:dark !important;--bg:#171513 !important;--bg2:#21201E !important;--surface:#282725 !important;
  --surface-2:#312F2D !important;--sub:#3A3836 !important;--bd:#434140 !important;--bd-strong:#585755 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#D6B77A !important;--prh:#B89D69 !important;--on-pr:#111318 !important;--prs:rgba(214,183,122,.15) !important;--lv:rgba(214,183,122,.34) !important;--ac:#F0DFC0 !important;
  --glass:rgba(40,39,37,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#201F1E 0%,#0D0B0A 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="royal-aubergine"],html[data-theme][data-preview-theme="royal-aubergine"]{
  color-scheme:dark !important;--bg:#1B1424 !important;--bg2:#251F2E !important;--surface:#2C2634 !important;
  --surface-2:#342E3C !important;--sub:#3D3745 !important;--bd:#46414E !important;--bd-strong:#5B5661 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#B69AE8 !important;--prh:#9D84C8 !important;--on-pr:#111318 !important;--prs:rgba(182,154,232,.15) !important;--lv:rgba(182,154,232,.34) !important;--ac:#E2C9A5 !important;
  --glass:rgba(44,38,52,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#231F2A 0%,#100B17 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="alpine-glacier"],html[data-theme][data-preview-theme="alpine-glacier"]{
  color-scheme:light !important;--bg:#F2F7FA !important;--bg2:#E8EEF2 !important;--surface:#FBFDFE !important;
  --surface-2:#F8FBFC !important;--sub:#DEE5EA !important;--bd:#CDD6DC !important;--bd-strong:#B7C2CA !important;
  --tx:#183247 !important;--tx2:#425768 !important;--tx3:#70808D !important;
  --pr:#287CA8 !important;--prh:#226B90 !important;--on-pr:#FFFFFF !important;--prs:rgba(40,124,168,.15) !important;--lv:rgba(40,124,168,.34) !important;--ac:#70B7D4 !important;
  --glass:rgba(242,247,250,.84) !important;--glass-bd:rgba(24,50,71,.13) !important;
  --side-bg:linear-gradient(180deg,#263E52 0%,#183247 100%) !important;--side-bd:rgba(24,50,71,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C5CCD1 !important;--side-grp:#97A3AC !important;
}
html[data-theme][data-shop-theme="swiss-paper"],html[data-theme][data-preview-theme="swiss-paper"]{
  color-scheme:light !important;--bg:#F5F4EF !important;--bg2:#ECEBE6 !important;--surface:#FCFCFB !important;
  --surface-2:#FAF9F6 !important;--sub:#E2E2DE !important;--bd:#D1D2CF !important;--bd-strong:#BDBDBC !important;
  --tx:#242A31 !important;--tx2:#4B5056 !important;--tx3:#777B7F !important;
  --pr:#D34B36 !important;--prh:#B5402E !important;--on-pr:#FFFFFF !important;--prs:rgba(211,75,54,.15) !important;--lv:rgba(211,75,54,.34) !important;--ac:#E7A18E !important;
  --glass:rgba(245,244,239,.84) !important;--glass-bd:rgba(36,42,49,.13) !important;
  --side-bg:linear-gradient(180deg,#31373D 0%,#242A31 100%) !important;--side-bd:rgba(36,42,49,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C8CACC !important;--side-grp:#9C9FA2 !important;
}
html[data-theme][data-shop-theme="deep-atlantis"],html[data-theme][data-preview-theme="deep-atlantis"]{
  color-scheme:dark !important;--bg:#0C2028 !important;--bg2:#172A32 !important;--surface:#1E3138 !important;
  --surface-2:#273940 !important;--sub:#304148 !important;--bd:#3A4A51 !important;--bd-strong:#505E64 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#38B8B0 !important;--prh:#309E97 !important;--on-pr:#111318 !important;--prs:rgba(56,184,176,.15) !important;--lv:rgba(56,184,176,.34) !important;--ac:#A3DDD5 !important;
  --glass:rgba(30,49,56,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1B282E 0%,#07151C 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="bordeaux-editorial"],html[data-theme][data-preview-theme="bordeaux-editorial"]{
  color-scheme:light !important;--bg:#F7F1EF !important;--bg2:#EFE7E6 !important;--surface:#FDFBFB !important;
  --surface-2:#FBF7F6 !important;--sub:#E7DEDD !important;--bd:#D8CDCE !important;--bd-strong:#C6B8BA !important;
  --tx:#401D2B !important;--tx2:#624651 !important;--tx3:#89737C !important;
  --pr:#9B3D55 !important;--prh:#853449 !important;--on-pr:#FFFFFF !important;--prs:rgba(155,61,85,.15) !important;--lv:rgba(155,61,85,.34) !important;--ac:#C58B79 !important;
  --glass:rgba(247,241,239,.84) !important;--glass-bd:rgba(64,29,43,.13) !important;
  --side-bg:linear-gradient(180deg,#4B2B38 0%,#401D2B 100%) !important;--side-bd:rgba(64,29,43,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CFC6CA !important;--side-grp:#A999A0 !important;
}
html[data-theme][data-shop-theme="graphite-citrus"],html[data-theme][data-preview-theme="graphite-citrus"]{
  color-scheme:dark !important;--bg:#151A19 !important;--bg2:#202423 !important;--surface:#272B2A !important;
  --surface-2:#2F3332 !important;--sub:#383C3C !important;--bd:#414645 !important;--bd-strong:#575A59 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#B5C96A !important;--prh:#9CAD5B !important;--on-pr:#111318 !important;--prs:rgba(181,201,106,.15) !important;--lv:rgba(181,201,106,.34) !important;--ac:#E1D89A !important;
  --glass:rgba(39,43,42,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1F2322 0%,#0C100F 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="porcelain-cobalt"],html[data-theme][data-preview-theme="porcelain-cobalt"]{
  color-scheme:light !important;--bg:#F4F6FA !important;--bg2:#EAEDF2 !important;--surface:#FCFCFE !important;
  --surface-2:#F9FAFC !important;--sub:#E0E4EA !important;--bd:#CFD3DC !important;--bd-strong:#B9BFCA !important;
  --tx:#182B4A !important;--tx2:#42516B !important;--tx3:#707C8F !important;
  --pr:#345EDB !important;--prh:#2D51BC !important;--on-pr:#FFFFFF !important;--prs:rgba(52,94,219,.15) !important;--lv:rgba(52,94,219,.34) !important;--ac:#91A8EE !important;
  --glass:rgba(244,246,250,.84) !important;--glass-bd:rgba(24,43,74,.13) !important;
  --side-bg:linear-gradient(180deg,#263855 0%,#182B4A 100%) !important;--side-bd:rgba(24,43,74,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C5CAD2 !important;--side-grp:#97A0AE !important;
}
html[data-theme][data-shop-theme="sable-copper"],html[data-theme][data-preview-theme="sable-copper"]{
  color-scheme:dark !important;--bg:#1B1715 !important;--bg2:#252120 !important;--surface:#2C2827 !important;
  --surface-2:#34312F !important;--sub:#3D3A38 !important;--bd:#464341 !important;--bd-strong:#5B5857 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#C27B50 !important;--prh:#A76A45 !important;--on-pr:#111318 !important;--prs:rgba(194,123,80,.15) !important;--lv:rgba(194,123,80,.34) !important;--ac:#E3B18D !important;
  --glass:rgba(44,40,39,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#231F1E 0%,#100C0A 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="jade-atelier"],html[data-theme][data-preview-theme="jade-atelier"]{
  color-scheme:light !important;--bg:#EFF5F0 !important;--bg2:#E5EDE7 !important;--surface:#FBFCFB !important;
  --surface-2:#F6FAF7 !important;--sub:#DCE4DF !important;--bd:#CAD5D0 !important;--bd-strong:#B5C3BD !important;
  --tx:#173B32 !important;--tx2:#415E57 !important;--tx3:#6F8580 !important;
  --pr:#23866C !important;--prh:#1E735D !important;--on-pr:#FFFFFF !important;--prs:rgba(35,134,108,.15) !important;--lv:rgba(35,134,108,.34) !important;--ac:#8BBE9F !important;
  --glass:rgba(239,245,240,.84) !important;--glass-bd:rgba(23,59,50,.13) !important;
  --side-bg:linear-gradient(180deg,#25473E 0%,#173B32 100%) !important;--side-bd:rgba(23,59,50,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C5CECC !important;--side-grp:#97A7A3 !important;
}
html[data-theme][data-shop-theme="ultraviolet-studio"],html[data-theme][data-preview-theme="ultraviolet-studio"]{
  color-scheme:dark !important;--bg:#171426 !important;--bg2:#211F30 !important;--surface:#282636 !important;
  --surface-2:#312E3E !important;--sub:#3A3747 !important;--bd:#43414F !important;--bd-strong:#585663 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#9B83F5 !important;--prh:#8571D3 !important;--on-pr:#111318 !important;--prs:rgba(155,131,245,.15) !important;--lv:rgba(155,131,245,.34) !important;--ac:#C6B9FF !important;
  --glass:rgba(40,38,54,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#201E2A 0%,#0D0A18 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="sandstone-ink"],html[data-theme][data-preview-theme="sandstone-ink"]{
  color-scheme:light !important;--bg:#F3EDE3 !important;--bg2:#EAE4DB !important;--surface:#FCFAF7 !important;
  --surface-2:#F9F5F0 !important;--sub:#E1DBD3 !important;--bd:#D0CCC4 !important;--bd-strong:#BCB8B2 !important;
  --tx:#282A2C !important;--tx2:#4F5052 !important;--tx3:#7A7B7C !important;
  --pr:#A66A42 !important;--prh:#8F5B39 !important;--on-pr:#FFFFFF !important;--prs:rgba(166,106,66,.15) !important;--lv:rgba(166,106,66,.34) !important;--ac:#D0A77C !important;
  --glass:rgba(243,237,227,.84) !important;--glass-bd:rgba(40,42,44,.13) !important;
  --side-bg:linear-gradient(180deg,#353739 0%,#282A2C 100%) !important;--side-bd:rgba(40,42,44,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C9CACA !important;--side-grp:#9E9FA0 !important;
}
html[data-theme][data-shop-theme="arctic-rose"],html[data-theme][data-preview-theme="arctic-rose"]{
  color-scheme:light !important;--bg:#F5F4F7 !important;--bg2:#ECEBEE !important;--surface:#FCFCFD !important;
  --surface-2:#FAF9FB !important;--sub:#E3E1E6 !important;--bd:#D2D1D7 !important;--bd-strong:#BEBCC4 !important;
  --tx:#29263A !important;--tx2:#504D5D !important;--tx3:#7A7885 !important;
  --pr:#B65C82 !important;--prh:#9D4F70 !important;--on-pr:#FFFFFF !important;--prs:rgba(182,92,130,.15) !important;--lv:rgba(182,92,130,.34) !important;--ac:#D9A1B8 !important;
  --glass:rgba(245,244,247,.84) !important;--glass-bd:rgba(41,38,58,.13) !important;
  --side-bg:linear-gradient(180deg,#363346 0%,#29263A 100%) !important;--side-bd:rgba(41,38,58,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CAC9CE !important;--side-grp:#9F9DA6 !important;
}
html[data-theme][data-shop-theme="monochrome-pro"],html[data-theme][data-preview-theme="monochrome-pro"]{
  color-scheme:light !important;--bg:#F1F2F3 !important;--bg2:#E7E8E9 !important;--surface:#FBFBFC !important;
  --surface-2:#F7F8F9 !important;--sub:#DDDEE0 !important;--bd:#CCCDCE !important;--bd-strong:#B6B7B9 !important;
  --tx:#17191C !important;--tx2:#414245 !important;--tx3:#6F7072 !important;
  --pr:#343A40 !important;--prh:#2D3237 !important;--on-pr:#FFFFFF !important;--prs:rgba(52,58,64,.15) !important;--lv:rgba(52,58,64,.34) !important;--ac:#929AA3 !important;
  --glass:rgba(241,242,243,.84) !important;--glass-bd:rgba(23,25,28,.13) !important;
  --side-bg:linear-gradient(180deg,#25272A 0%,#17191C 100%) !important;--side-bd:rgba(23,25,28,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C5C6C6 !important;--side-grp:#979899 !important;
}
html[data-theme][data-shop-theme="obsidian-ice"],html[data-theme][data-preview-theme="obsidian-ice"]{
  color-scheme:dark !important;--bg:#10171C !important;--bg2:#1B2126 !important;--surface:#22282D !important;
  --surface-2:#2A3135 !important;--sub:#343A3E !important;--bd:#3D4347 !important;--bd-strong:#53585C !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#75C8DE !important;--prh:#65ACBF !important;--on-pr:#111318 !important;--prs:rgba(117,200,222,.15) !important;--lv:rgba(117,200,222,.34) !important;--ac:#C1E7EF !important;
  --glass:rgba(34,40,45,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1C2126 0%,#080E13 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="terracotta-studio"],html[data-theme][data-preview-theme="terracotta-studio"]{
  color-scheme:light !important;--bg:#F7F0EA !important;--bg2:#EEE7E1 !important;--surface:#FDFBF9 !important;
  --surface-2:#FBF7F4 !important;--sub:#E6DED8 !important;--bd:#D7CEC8 !important;--bd-strong:#C4BAB4 !important;
  --tx:#3A2923 !important;--tx2:#5D504B !important;--tx3:#857A77 !important;
  --pr:#C66B4E !important;--prh:#AA5C43 !important;--on-pr:#FFFFFF !important;--prs:rgba(198,107,78,.15) !important;--lv:rgba(198,107,78,.34) !important;--ac:#E2A58F !important;
  --glass:rgba(247,240,234,.84) !important;--glass-bd:rgba(58,41,35,.13) !important;
  --side-bg:linear-gradient(180deg,#463630 0%,#3A2923 100%) !important;--side-bd:rgba(58,41,35,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CECAC8 !important;--side-grp:#A69F9C !important;
}
html[data-theme][data-shop-theme="pine-ceramic"],html[data-theme][data-preview-theme="pine-ceramic"]{
  color-scheme:light !important;--bg:#F0F4EF !important;--bg2:#E7EBE6 !important;--surface:#FBFCFB !important;
  --surface-2:#F7F9F6 !important;--sub:#DDE3DD !important;--bd:#CCD4CE !important;--bd-strong:#B7C0BA !important;
  --tx:#1D352B !important;--tx2:#465951 !important;--tx3:#73827C !important;
  --pr:#477A59 !important;--prh:#3D694D !important;--on-pr:#FFFFFF !important;--prs:rgba(71,122,89,.15) !important;--lv:rgba(71,122,89,.34) !important;--ac:#A8C3A9 !important;
  --glass:rgba(240,244,239,.84) !important;--glass-bd:rgba(29,53,43,.13) !important;
  --side-bg:linear-gradient(180deg,#2B4138 0%,#1D352B 100%) !important;--side-bd:rgba(29,53,43,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C6CCCA !important;--side-grp:#99A4A0 !important;
}
html[data-theme][data-shop-theme="electric-indigo"],html[data-theme][data-preview-theme="electric-indigo"]{
  color-scheme:dark !important;--bg:#12162B !important;--bg2:#1D2035 !important;--surface:#24273B !important;
  --surface-2:#2C3042 !important;--sub:#36394B !important;--bd:#3F4253 !important;--bd-strong:#545766 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#7185FF !important;--prh:#6172DB !important;--on-pr:#111318 !important;--prs:rgba(113,133,255,.15) !important;--lv:rgba(113,133,255,.34) !important;--ac:#AEB8FF !important;
  --glass:rgba(36,39,59,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1D202F 0%,#090D1D 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="warm-latte"],html[data-theme][data-preview-theme="warm-latte"]{
  color-scheme:light !important;--bg:#F5EFE7 !important;--bg2:#ECE6DE !important;--surface:#FCFBF8 !important;
  --surface-2:#FAF6F2 !important;--sub:#E4DDD5 !important;--bd:#D5CDC5 !important;--bd-strong:#C2BAB1 !important;
  --tx:#38291F !important;--tx2:#5C5047 !important;--tx3:#847A74 !important;
  --pr:#A56D48 !important;--prh:#8E5E3E !important;--on-pr:#FFFFFF !important;--prs:rgba(165,109,72,.15) !important;--lv:rgba(165,109,72,.34) !important;--ac:#D1A17C !important;
  --glass:rgba(245,239,231,.84) !important;--glass-bd:rgba(56,41,31,.13) !important;
  --side-bg:linear-gradient(180deg,#44362C 0%,#38291F 100%) !important;--side-bd:rgba(56,41,31,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CDCAC7 !important;--side-grp:#A59F9A !important;
}
html[data-theme][data-shop-theme="carbon-berry"],html[data-theme][data-preview-theme="carbon-berry"]{
  color-scheme:dark !important;--bg:#19151B !important;--bg2:#232025 !important;--surface:#2A272C !important;
  --surface-2:#322F34 !important;--sub:#3C383D !important;--bd:#454146 !important;--bd-strong:#59575B !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#D66B9B !important;--prh:#B85C85 !important;--on-pr:#111318 !important;--prs:rgba(214,107,155,.15) !important;--lv:rgba(214,107,155,.34) !important;--ac:#E9A8C3 !important;
  --glass:rgba(42,39,44,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#211F24 0%,#0E0B11 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="coastal-mineral"],html[data-theme][data-preview-theme="coastal-mineral"]{
  color-scheme:light !important;--bg:#EEF4F3 !important;--bg2:#E5EBEB !important;--surface:#FAFCFC !important;
  --surface-2:#F6F9F9 !important;--sub:#DBE3E2 !important;--bd:#CBD4D3 !important;--bd-strong:#B6C1C1 !important;
  --tx:#203638 !important;--tx2:#485A5C !important;--tx3:#758284 !important;
  --pr:#3D8C88 !important;--prh:#347875 !important;--on-pr:#FFFFFF !important;--prs:rgba(61,140,136,.15) !important;--lv:rgba(61,140,136,.34) !important;--ac:#93C3BE !important;
  --glass:rgba(238,244,243,.84) !important;--glass-bd:rgba(32,54,56,.13) !important;
  --side-bg:linear-gradient(180deg,#2D4244 0%,#203638 100%) !important;--side-bd:rgba(32,54,56,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C7CDCD !important;--side-grp:#9BA5A5 !important;
}
html[data-theme][data-shop-theme="royal-sapphire"],html[data-theme][data-preview-theme="royal-sapphire"]{
  color-scheme:dark !important;--bg:#111A2B !important;--bg2:#1C2435 !important;--surface:#232B3B !important;
  --surface-2:#2B3342 !important;--sub:#353C4B !important;--bd:#3E4653 !important;--bd-strong:#545A66 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#5D91E8 !important;--prh:#507DC8 !important;--on-pr:#111318 !important;--prs:rgba(93,145,232,.15) !important;--lv:rgba(93,145,232,.34) !important;--ac:#A9C6F4 !important;
  --glass:rgba(35,43,59,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1C222E 0%,#080F1C 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="olive-heritage"],html[data-theme][data-preview-theme="olive-heritage"]{
  color-scheme:light !important;--bg:#F3F1E7 !important;--bg2:#EAE9DE !important;--surface:#FCFBF8 !important;
  --surface-2:#F9F7F2 !important;--sub:#E1E0D6 !important;--bd:#D2D1C6 !important;--bd-strong:#BEBEB3 !important;
  --tx:#303526 !important;--tx2:#55594D !important;--tx3:#7F8278 !important;
  --pr:#78834A !important;--prh:#677140 !important;--on-pr:#FFFFFF !important;--prs:rgba(120,131,74,.15) !important;--lv:rgba(120,131,74,.34) !important;--ac:#B6B98A !important;
  --glass:rgba(243,241,231,.84) !important;--glass-bd:rgba(48,53,38,.13) !important;
  --side-bg:linear-gradient(180deg,#3C4133 0%,#303526 100%) !important;--side-bd:rgba(48,53,38,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CBCCC9 !important;--side-grp:#A2A49D !important;
}
html[data-theme][data-shop-theme="plum-champagne"],html[data-theme][data-preview-theme="plum-champagne"]{
  color-scheme:dark !important;--bg:#211923 !important;--bg2:#2B232D !important;--surface:#322A34 !important;
  --surface-2:#39323B !important;--sub:#423C44 !important;--bd:#4B454D !important;--bd-strong:#5F5961 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#D2B18C !important;--prh:#B59878 !important;--on-pr:#111318 !important;--prs:rgba(210,177,140,.15) !important;--lv:rgba(210,177,140,.34) !important;--ac:#EAD9C5 !important;
  --glass:rgba(50,42,52,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#252027 0%,#120D14 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="frosted-lilac"],html[data-theme][data-preview-theme="frosted-lilac"]{
  color-scheme:light !important;--bg:#F3F1F8 !important;--bg2:#EAE8F0 !important;--surface:#FCFBFD !important;
  --surface-2:#F9F7FB !important;--sub:#E1DFE8 !important;--bd:#D2CFD9 !important;--bd-strong:#BEBBC7 !important;
  --tx:#302A42 !important;--tx2:#555064 !important;--tx3:#7F7B8A !important;
  --pr:#8870B8 !important;--prh:#75609E !important;--on-pr:#17191C !important;--prs:rgba(136,112,184,.15) !important;--lv:rgba(136,112,184,.34) !important;--ac:#B9A9D9 !important;
  --glass:rgba(243,241,248,.84) !important;--glass-bd:rgba(48,42,66,.13) !important;
  --side-bg:linear-gradient(180deg,#3C374D 0%,#302A42 100%) !important;--side-bd:rgba(48,42,66,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CBCAD0 !important;--side-grp:#A29FAA !important;
}
html[data-theme][data-shop-theme="volcanic-ember"],html[data-theme][data-preview-theme="volcanic-ember"]{
  color-scheme:dark !important;--bg:#1D1716 !important;--bg2:#272120 !important;--surface:#2E2827 !important;
  --surface-2:#363130 !important;--sub:#3F3A39 !important;--bd:#484342 !important;--bd-strong:#5C5857 !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#E0784E !important;--prh:#C16743 !important;--on-pr:#111318 !important;--prs:rgba(224,120,78,.15) !important;--lv:rgba(224,120,78,.34) !important;--ac:#F0B08F !important;
  --glass:rgba(46,40,39,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#231F1F 0%,#100C0B 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="celadon-mist"],html[data-theme][data-preview-theme="celadon-mist"]{
  color-scheme:light !important;--bg:#EEF4F1 !important;--bg2:#E5ECE9 !important;--surface:#FAFCFB !important;
  --surface-2:#F6F9F7 !important;--sub:#DCE3E0 !important;--bd:#CCD4D1 !important;--bd-strong:#B8C2BE !important;
  --tx:#263A35 !important;--tx2:#4D5D59 !important;--tx3:#788582 !important;
  --pr:#5B9B86 !important;--prh:#4E8573 !important;--on-pr:#FFFFFF !important;--prs:rgba(91,155,134,.15) !important;--lv:rgba(91,155,134,.34) !important;--ac:#A9CDBD !important;
  --glass:rgba(238,244,241,.84) !important;--glass-bd:rgba(38,58,53,.13) !important;
  --side-bg:linear-gradient(180deg,#334641 0%,#263A35 100%) !important;--side-bd:rgba(38,58,53,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#C9CECC !important;--side-grp:#9DA6A4 !important;
}
html[data-theme][data-shop-theme="ink-saffron"],html[data-theme][data-preview-theme="ink-saffron"]{
  color-scheme:dark !important;--bg:#171A20 !important;--bg2:#21242A !important;--surface:#282B31 !important;
  --surface-2:#313339 !important;--sub:#3A3C41 !important;--bd:#43464A !important;--bd-strong:#585A5E !important;
  --tx:#F2F4F7 !important;--tx2:#C5CBD3 !important;--tx3:#929BA7 !important;
  --pr:#D5A642 !important;--prh:#B78F39 !important;--on-pr:#111318 !important;--prs:rgba(213,166,66,.15) !important;--lv:rgba(213,166,66,.34) !important;--ac:#F0D28C !important;
  --glass:rgba(40,43,49,.82) !important;--glass-bd:rgba(255,255,255,.13) !important;
  --side-bg:linear-gradient(180deg,#1F2126 0%,#0B0E13 100%) !important;--side-bd:rgba(255,255,255,.12) !important;
  --side-tx:#F3F5F7 !important;--side-tx-muted:#B7C0CC !important;--side-grp:#84909F !important;
}
html[data-theme][data-shop-theme="museum-ivory"],html[data-theme][data-preview-theme="museum-ivory"]{
  color-scheme:light !important;--bg:#F7F4EC !important;--bg2:#EEEBE3 !important;--surface:#FDFCFA !important;
  --surface-2:#FBF9F5 !important;--sub:#E5E2DB !important;--bd:#D6D3CB !important;--bd-strong:#C2BFB8 !important;
  --tx:#33302A !important;--tx2:#585550 !important;--tx3:#817F7B !important;
  --pr:#9A7950 !important;--prh:#846845 !important;--on-pr:#FFFFFF !important;--prs:rgba(154,121,80,.15) !important;--lv:rgba(154,121,80,.34) !important;--ac:#C9B18D !important;
  --glass:rgba(247,244,236,.84) !important;--glass-bd:rgba(51,48,42,.13) !important;
  --side-bg:linear-gradient(180deg,#3F3C37 0%,#33302A 100%) !important;--side-bd:rgba(51,48,42,.18) !important;
  --side-tx:#F7F7F5 !important;--side-tx-muted:#CCCBCA !important;--side-grp:#A3A29F !important;
}
`;

  /* ==================== AVATAR FRAMES, NAME STYLES & BADGE PILL CSS ==================== */
  var COSMETICS_CSS = `
/* --- Avatar Frames (Global) --- */
.frame-gold,.frame-cyber,.frame-royal,.frame-flame,.frame-aurora,.frame-amber-ring,.frame-crimson-pulse,
.frame-cobalt-pro,.frame-emerald-crest,.frame-sunset-glow,.frame-violet-halo,.frame-cyan-matrix,
.frame-lime-spark,.frame-rose-quartz,.frame-indigo-orbit,.frame-brass-antique,.frame-teal-wave,
.frame-magenta-flash,.frame-peach-bloom,.frame-silver-chrome,.frame-tangerine-rush,.frame-mint-breeze,
.frame-plum-velvet,.frame-obsidian-gold{
  border-radius:50% !important;
  position:relative;
}
.frame-gold{box-shadow:0 0 0 2.5px #FFB020,0 0 14px rgba(255,176,32,.65) !important;}
.frame-cyber{box-shadow:0 0 0 2.5px #38BDF8,0 0 14px rgba(56,189,248,.7) !important;}
.frame-royal{box-shadow:0 0 0 2.5px #A855F7,0 0 16px rgba(168,85,247,.75) !important;}
.frame-flame{box-shadow:0 0 0 2.5px #F0476B,0 0 15px rgba(240,71,107,.75) !important;}
.frame-aurora{box-shadow:0 0 0 2.5px #10B981,0 0 0 4.5px #0EA5E9,0 0 14px rgba(14,165,233,.4) !important;}
.frame-amber-ring{box-shadow:0 0 0 2.5px #D97706,0 0 10px rgba(217,119,6,.38) !important;}
.frame-crimson-pulse{box-shadow:0 0 0 2.5px #F43F5E,0 0 12px rgba(244,63,94,.48) !important;}
.frame-cobalt-pro{box-shadow:0 0 0 2.5px #2D4BFF,0 0 12px rgba(45,75,255,.45) !important;}
.frame-emerald-crest{box-shadow:0 0 0 2.5px #10B981,0 0 10px rgba(16,185,129,.4) !important;}
.frame-sunset-glow{box-shadow:0 0 0 2.5px #FB7185,0 0 0 4.5px #F59E0B,0 0 14px rgba(251,113,133,.42) !important;}
.frame-violet-halo{box-shadow:0 0 0 2.5px #8B5CF6,0 0 12px rgba(139,92,246,.48) !important;}
.frame-cyan-matrix{box-shadow:0 0 0 2.5px #22D3EE,0 0 12px rgba(34,211,238,.5) !important;}
.frame-lime-spark{box-shadow:0 0 0 2.5px #84CC16,0 0 12px rgba(132,204,22,.48) !important;}
.frame-rose-quartz{box-shadow:0 0 0 2.5px #F472B6,0 0 10px rgba(244,114,182,.38) !important;}
.frame-indigo-orbit{box-shadow:0 0 0 2.5px #6366F1,0 0 12px rgba(99,102,241,.48) !important;}
.frame-brass-antique{box-shadow:0 0 0 2.5px #C59B27,0 0 10px rgba(197,155,39,.4) !important;}
.frame-teal-wave{box-shadow:0 0 0 2.5px #14B8A6,0 0 10px rgba(20,184,166,.4) !important;}
.frame-magenta-flash{box-shadow:0 0 0 2.5px #E11D8A,0 0 12px rgba(225,29,138,.5) !important;}
.frame-peach-bloom{box-shadow:0 0 0 2.5px #FB923C,0 0 10px rgba(251,146,60,.36) !important;}
.frame-silver-chrome{box-shadow:0 0 0 2.5px #CBD5E1,0 0 10px rgba(148,163,184,.45) !important;}
.frame-tangerine-rush{box-shadow:0 0 0 2.5px #FF5E1A,0 0 12px rgba(255,94,26,.48) !important;}
.frame-mint-breeze{box-shadow:0 0 0 2.5px #34D399,0 0 10px rgba(52,211,153,.38) !important;}
.frame-plum-velvet{box-shadow:0 0 0 2.5px #A855F7,0 0 12px rgba(168,85,247,.46) !important;}
.frame-obsidian-gold{box-shadow:0 0 0 2px #18181B,0 0 0 4px #F59E0B,0 0 14px rgba(245,158,11,.5) !important;}

/* --- Name Styles (Global) --- */
.name-gold,.name-cyber,.name-emerald,.name-royal-platinum,.name-rose-gold,.name-aurora-wave,
.name-sunset-blaze,.name-amethyst-crown,.name-editorial-wide,.name-italic-prestige{
  -webkit-background-clip:text !important;
  background-clip:text !important;
  -webkit-text-fill-color:transparent !important;
  font-weight:800 !important;
}
[class*="name-"] .v-badge,
[class*="name-"] .khatat-eq-badge,
[class*="name-"] svg{
  -webkit-text-fill-color:initial !important;
}
.name-gold{background-image:linear-gradient(135deg,#F59E0B,#FDE047,#D97706) !important;}
.name-cyber{background-image:linear-gradient(135deg,#06B6D4,#6366F1,#EC4899) !important;}
.name-emerald{background-image:linear-gradient(135deg,#10B981,#34D399,#059669) !important;}
.name-royal-platinum{background-image:linear-gradient(135deg,#94A3B8,#F8FAFC,#64748B) !important;}
.name-rose-gold{background-image:linear-gradient(135deg,#FB7185,#FBBF24,#E11D48) !important;}
.name-aurora-wave{background-image:linear-gradient(135deg,#2DD4BF,#38BDF8,#818CF8) !important;}
.name-sunset-blaze{background-image:linear-gradient(135deg,#FF5E1A,#F43F5E,#FBBF24) !important;}
.name-amethyst-crown{background-image:linear-gradient(135deg,#A855F7,#EC4899,#7C3AED) !important;}
.name-editorial-wide{background-image:linear-gradient(135deg,#2563EB,#0EA5E9) !important;letter-spacing:0.06em !important;}
.name-italic-prestige{background-image:linear-gradient(135deg,#38BDF8,#A855F7) !important;font-style:italic !important;}

.name-neon-cyan{color:#06B6D4 !important;text-shadow:0 0 10px rgba(6,182,212,.55) !important;font-weight:800 !important;}
.name-neon-crimson{color:#F43F5E !important;text-shadow:0 0 10px rgba(244,63,94,.55) !important;font-weight:800 !important;}
.name-neon-lime{color:#65A30D !important;text-shadow:0 0 10px rgba(132,204,22,.5) !important;font-weight:800 !important;}
.name-electric-cobalt{color:#2D4BFF !important;text-shadow:0 0 10px rgba(45,75,255,.45) !important;font-weight:800 !important;}
.name-solar-flare{color:#F59E0B !important;text-shadow:0 0 12px rgba(245,158,11,.55) !important;font-weight:800 !important;}
.name-double-stroke{color:var(--pr,#2D4BFF) !important;text-shadow:1.5px 1.5px 0 rgba(245,158,11,.55) !important;font-weight:900 !important;}

.name-pill-cobalt{padding:1px 8px;border-radius:999px;background:rgba(45,75,255,.14);border:1px solid rgba(45,75,255,.35);color:var(--pr,#2D4BFF) !important;}
.name-pill-obsidian{padding:1px 9px;border-radius:999px;background:#111318;border:1px solid #D6B77A;color:#FDE047 !important;-webkit-text-fill-color:#FDE047 !important;}
.name-glass-mint{padding:1px 8px;border-radius:6px;border-inline-start:3px solid #10B981;background:rgba(16,185,129,.12);}
.name-cyber-tag{padding:1px 7px;border-radius:6px;border:1px dashed #06B6D4;font-family:ui-monospace,SFMono-Regular,monospace;color:#0891B2 !important;}
.name-velvet-ribbon{padding:1px 9px;border-radius:8px;background:linear-gradient(135deg,#581C2F,#3B0D1C);border:1px solid #D6B77A;color:#FBF3EE !important;-webkit-text-fill-color:#FBF3EE !important;}

.name-underline-gold{text-decoration:underline;text-decoration-color:#F59E0B;text-decoration-thickness:2px;text-underline-offset:4px;}
.name-underline-gradient{border-bottom:2px solid #6366F1;padding-bottom:1px;}

/* --- Equipped Badge Emblem Pill (Global) --- */
.khatat-eq-badge{
  display:inline-flex;
  align-items:center;
  gap:4px;
  padding:2px 7px 2px 4px;
  border-radius:999px;
  background:color-mix(in srgb,var(--kb-c,#2D4BFF) 12%,var(--surface,#fff));
  border:1px solid color-mix(in srgb,var(--kb-c,#2D4BFF) 34%,transparent);
  color:var(--tx,#0F172A);
  font-size:10.5px;
  font-weight:800;
  line-height:1.2;
  vertical-align:middle;
  flex:none;
  max-width:140px;
  white-space:nowrap;
}
html[dir="rtl"] .khatat-eq-badge{
  padding:2px 4px 2px 7px;
}
.khatat-eq-badge svg{
  width:15px;
  height:15px;
  flex:none;
  display:block;
}
.khatat-eq-badge span{
  overflow:hidden;
  text-overflow:ellipsis;
}
.khatat-eq-badge.compact{
  padding:1px;
  border:0;
  background:transparent;
}
.khatat-eq-badge.compact svg{
  width:18px;
  height:18px;
}
.khatat-eq-badge.compact span{
  display:none;
}
`;

  var ALL_FRAME_CLASSES = [
    'frame-gold','frame-cyber','frame-royal','frame-flame',
    'frame-aurora','frame-amber-ring','frame-crimson-pulse','frame-cobalt-pro','frame-emerald-crest',
    'frame-sunset-glow','frame-violet-halo','frame-cyan-matrix','frame-lime-spark','frame-rose-quartz',
    'frame-indigo-orbit','frame-brass-antique','frame-teal-wave','frame-magenta-flash','frame-peach-bloom',
    'frame-silver-chrome','frame-tangerine-rush','frame-mint-breeze','frame-plum-velvet','frame-obsidian-gold'
  ];

  var ALL_NAME_CLASSES = [
    'name-gold','name-cyber','name-emerald',
    'name-royal-platinum','name-rose-gold','name-aurora-wave','name-sunset-blaze','name-amethyst-crown',
    'name-neon-cyan','name-neon-crimson','name-neon-lime','name-electric-cobalt','name-solar-flare',
    'name-pill-cobalt','name-pill-obsidian','name-glass-mint','name-cyber-tag','name-velvet-ribbon',
    'name-underline-gold','name-underline-gradient','name-editorial-wide','name-italic-prestige','name-double-stroke'
  ];

  var BADGE_DEFS = {
    badge_scholar:           { shape:'star8',  c1:'#F59E0B', c2:'#B45309', symbol:'star',        en:'Night Owl',       ar:'بومة الليل' },
    badge_cs_software_eng:   { shape:'hex',    c1:'#2563EB', c2:'#1D4ED8', symbol:'code',        en:'Software Eng',    ar:'مهندس برمجيات' },
    badge_cs_fullstack:      { shape:'shield', c1:'#06B6D4', c2:'#0284C7', symbol:'code',        en:'Full-Stack',      ar:'فل ستاك' },
    badge_cs_ai_researcher:  { shape:'star8',  c1:'#7C3AED', c2:'#4F46E5', symbol:'atom',        en:'AI Architect',    ar:'باحث ذكاء' },
    badge_cs_bug_hunter:     { shape:'gear',   c1:'#10B981', c2:'#047857', symbol:'code',        en:'Bug Hunter',      ar:'صائد الأخطاء' },
    badge_eng_architect:     { shape:'shield', c1:'#F59E0B', c2:'#B45309', symbol:'compass',     en:'Architect',       ar:'مهندس معماري' },
    badge_eng_mechatronics:  { shape:'gear',   c1:'#EA580C', c2:'#9A3412', symbol:'atom',        en:'Mechatronics',    ar:'ميكاترونكس' },
    badge_eng_electrical:    { shape:'hex',    c1:'#0EA5E9', c2:'#0369A1', symbol:'atom',        en:'Circuits',        ar:'دوائر كهربائية' },
    badge_med_future_doc:    { shape:'shield', c1:'#0D9488', c2:'#115E59', symbol:'heart_pulse', en:'Future Doctor',   ar:'طبيب المستقبل' },
    badge_med_surgeon:       { shape:'medal',  c1:'#E11D48', c2:'#9F1239', symbol:'heart_pulse', en:'Clinician',       ar:'دقة الجرّاح' },
    badge_med_pharmacist:    { shape:'hex',    c1:'#14B8A6', c2:'#0F766E', symbol:'atom',        en:'Pharmacist',      ar:'صيدلي سريري' },
    badge_sci_math:          { shape:'star8',  c1:'#4F46E5', c2:'#312E81', symbol:'compass',     en:'Math Prodigy',    ar:'عبقري رياضيات' },
    badge_art_uiux:          { shape:'medal',  c1:'#EC4899', c2:'#BE185D', symbol:'pen',         en:'UI/UX Designer',  ar:'مصمم واجهات' },
    badge_biz_founder:       { shape:'crown',  c1:'#D97706', c2:'#92400E', symbol:'chart',       en:'Founder',         ar:'رائد أعمال' },
    badge_biz_analyst:       { shape:'hex',    c1:'#65A30D', c2:'#3F6212', symbol:'chart',       en:'Analyst',         ar:'محلل مالي' },
    badge_trait_leader:      { shape:'shield', c1:'#6366F1', c2:'#4338CA', symbol:'star',        en:'Squad Leader',    ar:'قائد الفريق' },
    badge_trait_architect:   { shape:'star8',  c1:'#F59E0B', c2:'#B45309', symbol:'star',        en:'Grand Architect', ar:'معمار الأنظمة' }
  };

  function getBadgeVectorSVG(shape, c1, c2, symbolType) {
    var color1 = c1 || '#2D4BFF';
    var color2 = c2 || '#1E33B8';
    var uid = 'kb_' + (shape || 'sh') + '_' + Math.random().toString(36).slice(2, 7);

    var defs =
      '<defs>' +
        '<linearGradient id="' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="' + color1 + '"/>' +
          '<stop offset="100%" stop-color="' + color2 + '"/>' +
        '</linearGradient>' +
      '</defs>';

    var baseShape = '';
    if (shape === 'shield') {
      baseShape = '<path d="M18 3 L31 8 V17.5 C31 25.6 25.4 31 18 33.5 C10.6 31 5 25.6 5 17.5 V8 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.35" stroke-linejoin="round"/>';
    } else if (shape === 'gear') {
      baseShape = '<path d="M18 3.2 L20.8 6.3 L25 5.5 L26.4 9.5 L30.4 11 L29.6 15.2 L32.7 18 L29.6 20.8 L30.4 25 L26.4 26.5 L25 30.5 L20.8 29.7 L18 32.8 L15.2 29.7 L11 30.5 L9.6 26.5 L5.6 25 L6.4 20.8 L3.3 18 L6.4 15.2 L5.6 11 L9.6 9.5 L11 5.5 L15.2 6.3 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.45)" stroke-width="1.25" stroke-linejoin="round"/>';
    } else if (shape === 'hex') {
      baseShape = '<path d="M18 3 L30.8 10.3 V25.7 L18 33 L5.2 25.7 V10.3 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.35" stroke-linejoin="round"/>';
    } else if (shape === 'medal') {
      baseShape = '<path d="M12.2 23.5 L8.8 33.5 L18 29.5 L27.2 33.5 L23.8 23.5 Z" fill="' + color2 + '"/><circle cx="18" cy="15" r="11.8" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.55)" stroke-width="1.4"/>';
    } else if (shape === 'star8') {
      baseShape = '<polygon points="18,2.2 22.3,7.8 29.3,7.2 28.7,14.2 34.3,18.5 28.7,22.8 29.3,29.8 22.3,29.2 18,34.8 13.7,29.2 6.7,29.8 7.3,22.8 1.7,18.5 7.3,14.2 6.7,7.2 13.7,7.8" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.25" stroke-linejoin="round"/>';
    } else {
      baseShape = '<path d="M4.5 24.5 L7.5 10.5 L13.5 16 L18 7 L22.5 16 L28.5 10.5 L31.5 24.5 Z" fill="url(#' + uid + ')" stroke="rgba(255,255,255,.5)" stroke-width="1.3" stroke-linejoin="round"/><rect x="5.5" y="26.5" width="25" height="3.6" rx="1.8" fill="url(#' + uid + ')"/>';
    }

    var yShift = (shape === 'medal') ? -3 : (shape === 'crown' ? 0.5 : 0);
    var innerIcon = '<g transform="translate(2,' + (2 + yShift) + ')">';
    if (symbolType === 'code') {
      innerIcon += '<polyline points="12.5,12.5 8.5,16 12.5,19.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="19.5,12.5 23.5,16 19.5,19.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><line x1="17" y1="11.5" x2="15" y2="20.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (symbolType === 'heart_pulse') {
      innerIcon += '<path d="M8.5 16.5 H12.2 L14.3 11.5 L17.6 20.5 L19.6 16.5 H23.5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (symbolType === 'atom') {
      innerIcon += '<circle cx="16" cy="16" r="2.3" fill="#fff"/><ellipse cx="16" cy="16" rx="7.6" ry="3" transform="rotate(30 16 16)" fill="none" stroke="#fff" stroke-width="1.45"/><ellipse cx="16" cy="16" rx="7.6" ry="3" transform="rotate(-30 16 16)" fill="none" stroke="#fff" stroke-width="1.45"/>';
    } else if (symbolType === 'compass') {
      innerIcon += '<circle cx="16" cy="16" r="6.6" fill="none" stroke="#fff" stroke-width="1.65"/><polygon points="16,11.2 18.2,16 16,20.8 13.8,16" fill="#fff"/>';
    } else if (symbolType === 'pen') {
      innerIcon += '<path d="M11.5 20.5 L19.5 12.5 L21.8 14.8 L13.8 22.8 H11.5 Z" fill="#fff" stroke-linejoin="round"/>';
    } else if (symbolType === 'chart') {
      innerIcon += '<rect x="10" y="16.5" width="2.6" height="5.5" rx="1.1" fill="#fff"/><rect x="14.7" y="13" width="2.6" height="9" rx="1.1" fill="#fff"/><rect x="19.4" y="10" width="2.6" height="12" rx="1.1" fill="#fff"/>';
    } else {
      innerIcon += '<polygon points="16,9.8 17.9,13.7 22.2,14.3 19.1,17.3 19.8,21.6 16,19.6 12.2,21.6 12.9,17.3 9.8,14.3 14.1,13.7" fill="#fff" stroke-linejoin="round"/>';
    }
    innerIcon += '</g>';

    return '<svg viewBox="0 0 36 36" aria-hidden="true">' + defs + baseShape + innerIcon + '</svg>';
  }

  var THEME_SCHEMES = (function () {
    var map = {};
    var re = /html\[data-shop-theme="([^"]+)"\][^{]*\{([^}]+)\}/g;
    var m;
    while ((m = re.exec(THEMES_CSS)) !== null) {
      var schemeMatch = /color-scheme\s*:\s*(dark|light)/i.exec(m[2]);
      if (schemeMatch) map[m[1]] = schemeMatch[1].toLowerCase();
    }
    return map;
  })();

  function getLang() {
    var l = (document.documentElement.lang || '').toLowerCase();
    if (!l) {
      try { l = (localStorage.getItem('lang') || localStorage.getItem('brand-lang') || 'en').toLowerCase(); } catch (e) {}
    }
    return l.indexOf('ar') === 0 ? 'ar' : 'en';
  }

  function getBaseThemePref() {
    if (typeof window.__KHATAT_REMOTE_THEME === 'string' && window.__KHATAT_REMOTE_THEME) {
      return window.__KHATAT_REMOTE_THEME;
    }
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  var _syncingPolarity = false;
  function syncThemePolarity() {
    if (_syncingPolarity) return;
    _syncingPolarity = true;
    try {
      var root = document.documentElement;
      var active = root.getAttribute('data-preview-theme') || root.getAttribute('data-shop-theme') || '';
      var targetTheme = (active && THEME_SCHEMES[active]) ? THEME_SCHEMES[active] : getBaseThemePref();
      if (root.getAttribute('data-theme') !== targetTheme) {
        root.setAttribute('data-theme', targetTheme);
      }
      if (active && THEME_SCHEMES[active]) {
        root.setAttribute('data-shop-scheme', THEME_SCHEMES[active]);
      } else {
        root.removeAttribute('data-shop-scheme');
      }
    } finally {
      _syncingPolarity = false;
    }
  }

  function injectStyles() {
    if (!document.getElementById('brand-shop-themes-style')) {
      var style = document.createElement('style');
      style.id = 'brand-shop-themes-style';
      style.textContent = THEMES_CSS;
      (document.head || document.documentElement).appendChild(style);
    }
    if (!document.getElementById('brand-shop-cosmetics-style')) {
      var cStyle = document.createElement('style');
      cStyle.id = 'brand-shop-cosmetics-style';
      cStyle.textContent = COSMETICS_CSS;
      (document.head || document.documentElement).appendChild(cStyle);
    }
  }

  function getSavedState() {
    if (window.__KHATAT_REMOTE_SHOP && typeof window.__KHATAT_REMOTE_SHOP === 'object') {
      return window.__KHATAT_REMOTE_SHOP;
    }
    return null;
  }

  function applyFrames(frameCls) {
    var targets = [
      document.getElementById('userAvatar'),
      document.getElementById('navAvatar'),
      document.getElementById('heroAvatar')
    ];
    var myRow = document.getElementById('myLeaderboardRow');
    if (myRow) {
      var lbAv = myRow.querySelector('.lb-av');
      if (lbAv) targets.push(lbAv);
    }
    targets.forEach(function (el) {
      if (!el) return;
      ALL_FRAME_CLASSES.forEach(function (c) {
        if (c !== frameCls) el.classList.remove(c);
      });
      if (frameCls) el.classList.add(frameCls);
    });
  }

  function applyNameStyles(nameCls) {
    var targets = [
      document.getElementById('userDisplayName'),
      document.getElementById('navName'),
      document.getElementById('heroName'),
      document.getElementById('helloName')
    ];
    var myRow = document.getElementById('myLeaderboardRow');
    if (myRow) {
      var lbNm = myRow.querySelector('.lb-user-name');
      if (lbNm) targets.push(lbNm);
    }
    targets.forEach(function (el) {
      if (!el) return;
      ALL_NAME_CLASSES.forEach(function (c) {
        if (c !== nameCls) el.classList.remove(c);
      });
      if (nameCls) el.classList.add(nameCls);
    });
  }

  function renderEquippedBadgeOn(container, badgeId, compact) {
    if (!container) return;
    var existing = container.querySelector('.khatat-eq-badge');
    var def = badgeId ? BADGE_DEFS[badgeId] : null;
    if (!def) {
      if (existing) existing.remove();
      return;
    }
    if (existing && existing.getAttribute('data-badge-id') === badgeId) return;
    if (existing) existing.remove();

    var lang = getLang();
    var label = def[lang] || def.en;
    var span = document.createElement('span');
    span.className = 'khatat-eq-badge' + (compact ? ' compact' : '');
    span.setAttribute('data-badge-id', badgeId);
    span.setAttribute('title', label);
    span.setAttribute('aria-label', label);
    span.style.setProperty('--kb-c', def.c1);
    span.innerHTML = getBadgeVectorSVG(def.shape, def.c1, def.c2, def.symbol) + '<span>' + label + '</span>';
    container.appendChild(span);
  }

  function applyBadges(badgeId) {
    renderEquippedBadgeOn(document.getElementById('userDisplayName'), badgeId, true);
    renderEquippedBadgeOn(document.getElementById('navName'), badgeId, true);

    var heroName = document.getElementById('heroName');
    if (heroName) {
      var heroTarget = heroName.closest('.hero-name-row') || heroName;
      renderEquippedBadgeOn(heroTarget, badgeId, false);
    }

    var myRow = document.getElementById('myLeaderboardRow');
    if (myRow) {
      var lbRow = myRow.querySelector('.lb-user-name-row');
      renderEquippedBadgeOn(lbRow, badgeId, false);
    }
  }

  var _applying = false;
  var _reapplyTimer = 0;

  function apply(uid, overrideEq) {
    if (_applying) return;
    _applying = true;
    try {
      injectStyles();
      var st = overrideEq ? { equipped: overrideEq } : getSavedState();
      var eq = (st && st.equipped) || {};
      var root = document.documentElement;
      var activeTheme = eq.theme || DEFAULT_SHOP_THEME;

      if (activeTheme) root.setAttribute('data-shop-theme', activeTheme);
      else root.removeAttribute('data-shop-theme');

      syncThemePolarity();
      applyFrames(eq.frame || '');
      applyNameStyles(eq.name || '');
      applyBadges(eq.badge || '');
    } finally {
      _applying = false;
    }
  }

  function scheduleReapply() {
    if (_applying) return;
    clearTimeout(_reapplyTimer);
    _reapplyTimer = setTimeout(function () { apply(); }, 40);
  }

  function startObservers() {
    if (typeof MutationObserver === 'undefined') return;
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var attr = muts[i].attributeName;
          if (attr === 'data-shop-theme' || attr === 'data-preview-theme' || attr === 'data-theme') {
            syncThemePolarity();
            break;
          }
        }
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-shop-theme', 'data-preview-theme', 'data-theme']
      });
    } catch (e) {}

    function observeTargets() {
      if (!document.body) return;
      try {
        var domObs = new MutationObserver(function (muts) {
          if (_applying) return;
          for (var i = 0; i < muts.length; i++) {
            var t = muts[i].target;
            if (!t) continue;
            var id = t.id || '';
            if (
              id === 'userDisplayName' || id === 'userAvatar' ||
              id === 'navName' || id === 'navAvatar' ||
              id === 'heroName' || id === 'heroAvatar' ||
              id === 'helloName' || id === 'lbList' ||
              (t.closest && t.closest('#mePill,#myLeaderboardRow,.hero-name-row'))
            ) {
              scheduleReapply();
              break;
            }
          }
        });
        domObs.observe(document.body, { childList: true, subtree: true });
      } catch (e) {}
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        apply();
        observeTargets();
      });
    } else {
      apply();
      observeTargets();
    }
  }

  injectStyles();
  apply();
  startObservers();

  window.addEventListener('brand:prefs-updated', function () { scheduleReapply(); });

  window.BrandShopCosmetics = {
    apply: apply,
    injectStyles: injectStyles,
    syncThemePolarity: syncThemePolarity,
    getThemeScheme: function (name) { return THEME_SCHEMES[name] || null; },
    getBadgeVectorSVG: getBadgeVectorSVG,
    getBadgeMeta: function (id) { return BADGE_DEFS[id] || null; }
  };
})();
