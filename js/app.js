/* KN Construction / U Kannan portfolio - main application script (UI v2).
   Structure: 1 helpers  2 icons + scenes  3 section builders  4 page shell  5 features  6 boot */
(function () {
  "use strict";

  /* ---------- 1. helpers ---------- */
  var C = window.KN_CONFIG, TX = window.KN_TEXT, TW = window.KN_TYPED;
  var PAGE = document.body.dataset.page;
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  var LANG = store.get("lang") === "ta" ? "ta" : "en";
  var t = function (k) { return (TX[LANG] && TX[LANG][k]) || TX.en[k] || k; };
  var d = function (k) { return 'data-i18n="' + k + '"'; };
  var tx = function (k, tag, cls) { return "<" + (tag || "span") + (cls ? ' class="' + cls + '"' : "") + " " + d(k) + ">" + t(k) + "</" + (tag || "span") + ">"; };
  var WA = "https://wa.me/" + C.whatsapp;
  var TONES = ["--c1:#0D47A1;--c2:#1976D2", "--c1:#512DA8;--c2:#8C35FF", "--c1:#E65100;--c2:#D32F2F", "--c1:#0D47A1;--c2:#512DA8", "--c1:#1976D2;--c2:#00a5c0"];
  var ACC = ["#1976D2", "#512DA8", "#E65100", "#D32F2F", "#0D47A1", "#168a45", "#8C35FF"];

  /* ---------- 2. icons (stroke style) + animated page scenes ---------- */
  var P = {
    wa: '<path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.5-1.5-2-1-1 .8c-1-.4-2-1.4-2.5-2.5l.8-1-1-2L9 8.5z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    phone: '<path d="M5 4h4l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<circle cx="12" cy="10" r="3"/><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/>',
    build: '<path d="M3 21V9l6-4v16M9 21V3l12 6v12M3 21h18M13 10v.01M13 14v.01M17 10v.01M17 14v.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5-10-5zM6 11v5c3 3 9 3 12 0v-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    svc: ['<path d="M4 4h16v16H4zM4 10h16M10 4v16"/>', '<path d="M3 21V9l6-4v16M9 21V3l12 6v12"/>', '<path d="M3 21h18M6 21V8l6-5 6 5v13"/>', '<circle cx="12" cy="10" r="3"/><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/>', '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 15c3 0 6 1 7 5"/>', '<path d="M3 3v18h18M7 15l4-5 4 3 5-7"/>', '<path d="M14 7l3 3M3 21l9-9 3-3 4-4a2 2 0 0 1 3 3l-4 4-3 3-9 9z"/>'],
    check: '<path d="M5 12l5 5L20 7"/>'
  };
  var ico = function (p, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + p + "</svg>"; };
  var SC = {
    about: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><circle class="spin" cx="150" cy="150" r="125" stroke-dasharray="4 12"/><circle class="spinr" cx="150" cy="150" r="95" stroke-dasharray="46 14"/><circle cx="150" cy="150" r="62" opacity=".6"/><path d="M150 18v264M18 150h264" opacity=".35"/><path class="draw" pathLength="1" d="M105 200v-62l45-34 45 34v62zM135 200v-34h30v34" stroke="#FFB300" stroke-width="4"/></svg>',
    eng: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" aria-hidden="true"><g class="spin"><circle cx="105" cy="125" r="62" stroke-width="16" stroke-dasharray="13 13"/><circle cx="105" cy="125" r="48" stroke-width="3"/><circle cx="105" cy="125" r="12" fill="#FFB300" stroke="none"/></g><g class="spinr"><circle cx="205" cy="205" r="44" stroke-width="14" stroke-dasharray="11 11"/><circle cx="205" cy="205" r="33" stroke-width="3"/><circle cx="205" cy="205" r="9" fill="#FFB300" stroke="none"/></g></svg>',
    arch: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path class="draw" pathLength="1" d="M30 270h240M60 270V140h60v130M120 270V60l70 30v180M190 270V120h60v150M75 165h30M75 200h30M140 110h30M140 150h30M140 190h30M205 150h30M205 190h30"/></svg>',
    proj: '<svg class="sc" viewBox="0 0 300 300" fill="#fff" aria-hidden="true"><g opacity=".85"><rect class="rise" x="30" y="150" width="36" height="120" rx="4"/><rect class="rise" style="animation-delay:.4s" x="78" y="90" width="36" height="180" rx="4" fill="#FFB300"/><rect class="rise" style="animation-delay:.8s" x="126" y="120" width="36" height="150" rx="4"/><rect class="rise" style="animation-delay:1.2s" x="174" y="60" width="36" height="210" rx="4"/><rect class="rise" style="animation-delay:1.6s" x="222" y="130" width="36" height="140" rx="4" fill="#FFB300"/></g><path d="M20 272h260" stroke="#fff" stroke-width="3"/></svg>',
    cons: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M70 280V50M70 50h190M70 50l-34 22M70 90l70-40M90 280V80" opacity=".9"/><path d="M50 280h60" stroke-width="6"/><g class="swing"><path d="M230 50v80" stroke="#FFB300"/><rect x="216" y="130" width="28" height="18" rx="3" fill="#FFB300" stroke="none"/></g><rect class="rise" x="190" y="200" width="60" height="80" rx="3" fill="#fff" stroke="none" opacity=".6"/><rect class="rise" style="animation-delay:.8s" x="130" y="230" width="40" height="50" rx="3" fill="#fff" stroke="none" opacity=".4"/></svg>',
    gal: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="3" aria-hidden="true"><rect class="spin" x="60" y="60" width="180" height="180" rx="22" stroke-dasharray="14 10"/><rect class="spinr" x="90" y="90" width="120" height="120" rx="16"/><circle cx="150" cy="150" r="30" stroke="#FFB300"/><circle class="ping" cx="150" cy="150" r="30" stroke="#FFB300"/></svg>',
    vid: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="3" aria-hidden="true"><circle class="ping" cx="150" cy="150" r="90"/><circle class="ping" style="animation-delay:1.2s" cx="150" cy="150" r="90"/><circle cx="150" cy="150" r="64" fill="#FFB300" stroke="none"/><path d="M135 120l50 30-50 30z" fill="#fff" stroke="none"/></svg>',
    contact: '<svg class="sc" viewBox="0 0 300 300" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path class="draw" pathLength="1" d="M50 80h140a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14h-90l-30 24v-24h-20a14 14 0 0 1-14-14V94a14 14 0 0 1 14-14z"/><path class="rise" style="animation-delay:.5s" d="M120 200h130a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-14v20l-28-20h-88a14 14 0 0 1-14-14v-40a14 14 0 0 1 14-14z" fill="#FFB300" stroke="none" opacity=".8"/><circle class="ping" cx="240" cy="70" r="30" stroke="#FFB300"/></svg>'
  };
  var logoImg = function (cls) { return '<img class="' + (cls || "") + '" src="' + C.logo + '" alt="KN Construction logo" width="400" height="370" decoding="async">'; };
  var media = function (src, label, i, alt, eager) {
    return src ? '<img loading="' + (eager ? "eager" : "lazy") + '"' + (eager ? ' fetchpriority="high"' : "") + ' decoding="async" src="' + src + '" alt="' + (alt || label) + '">'
      : '<div class="ph" style="' + TONES[(i || 0) % TONES.length] + '">' + ico(P.build) + "<span>[" + label + "]</span></div>";
  };
  var yt = function (u) {
    var m = /(?:youtu\.be\/|v=|embed\/)([\w-]{11})/.exec(u || "");
    return m ? "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0" : "";
  };

  /* ---------- 3. section builders ---------- */
  var wrap = function (cls, id, html) { return '<section class="s ' + cls + '"' + (id ? ' id="' + id + '"' : "") + '><div class="wrap">' + html + "</div></section>"; };
  var title = function (a, b) { return '<div class="sh rv"><h2 class="title" ' + d(a) + ">" + t(a) + "</h2>" + (b ? '<p class="lead" ' + d(b) + ">" + t(b) + "</p>" : "") + "</div>"; };
  var btn = function (cls, href, inner, ext) { return '<a class="btn ' + cls + '" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>"; };
  var waBtn = function () { return btn("b3", WA, ico(P.wa, "bi") + tx("wa"), 1); };
  var igBtn = function () { return btn("b4", C.instagram, ico(P.ig, "bi") + tx("ig"), 1); };
  var BP = '<svg class="bp" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke-linecap="round"><circle class="spin" cx="200" cy="200" r="190" stroke="#1976D2" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 14"/><circle class="spinr" cx="200" cy="200" r="165" stroke="#F57C00" stroke-opacity=".55" stroke-width="2" stroke-dasharray="60 24"/><path class="draw" pathLength="1" d="M20 380H380M40 380V210L200 90 360 210V380" stroke="#512DA8" stroke-width="3"/></g></svg>';

  var S = {
    hero: function () {
      return '<section class="hero" id="top"><div class="spot"></div><canvas id="net" aria-hidden="true"></canvas>' +
        '<div class="wrap hg"><div class="hc"><span class="chip rv" ' + d("found") + ">" + t("found") + "</span>" +
        '<h1 class="rv">U <span>Kannan</span></h1><h2 class="rv"><span class="typed" id="typed" aria-live="off"></span><i class="caret" aria-hidden="true"></i></h2>' +
        '<p class="tag rv" ' + d("tag") + ">" + t("tag") + '</p><p class="rv" ' + d("htxt") + ">" + t("htxt") + "</p>" +
        '<div class="btns rv">' + btn("b1", "projects.html", tx("vp")) + btn("b2", "contact.html", tx("cm")) + waBtn() + igBtn() + "</div>" +
        '<div class="trust rv"><span>' + ico(P.cap) + "B.E (Civil)</span><span>" + ico(P.clock) + "5+ " + tx("s1") + "</span><span>" + ico(P.pin) + "Illayangudi, TN</span></div></div>" +
        '<div class="hv rv z">' + BP + '<div class="arch">' + media(C.heroImage || C.profilePhoto, "PROFILE_PHOTO", 1, "3D house design by U Kannan, KN Construction", true) + "</div>" +
        '<div class="fl f1 tilt">' + logoImg() + '</div><div class="fl f2"><b>5+</b><small ' + d("s1") + ">" + t("s1") + '</small></div><div class="fl f3">KN Construction<small ' + d("found") + ">" + t("found") + "</small></div></div></div>" +
        '<a class="scrollhint" href="#stats"><span ' + d("scr") + ">" + t("scr") + "</span><i></i></a></section>";
    },
    marquee: function () {
      var w = ["eng", "arch", "cons", "proj", "gal", "vid"].map(function (k) { return "<span " + d(k) + ">" + t(k) + "</span>"; }).join("<b>◆</b>");
      return '<div class="mqw" aria-hidden="true"><div class="mq"><div class="mqt">' + w + "<b>◆</b>" + w + "<b>◆</b></div></div></div>";
    },
    stats: function () {
      var a = [["5", "s1", "s1", "#D32F2F", P.clock], ["", "s2", "s2d", "#1976D2", P.svc[0]], ["", "s3", "s3d", "#512DA8", P.svc[1]], ["", "s4", "s4d", "#E65100", P.svc[2]]];
      return '<div class="stats" id="stats"><div class="wrap grid g4">' + a.map(function (x, i) {
        return '<div class="stat tilt rv" style="--c:' + x[3] + ";--d:" + i * 90 + 'ms">' + ico(x[4]) + "<b" + (x[0] ? ' data-count="5" data-suffix="+">5+' : " " + d(x[1]) + ">" + t(x[1])) + "</b><span " + d(x[2]) + ">" + t(x[2]) + "</span></div>";
      }).join("") + "</div></div>";
    },
    about: function (head) {
      var vals = ["vl1", "vl2", "vl3", "vl4"].map(function (k) { return "<li>" + ico(P.check) + tx(k) + "</li>"; }).join("");
      return wrap("", "about", '<div class="split"><div class="pic rv l"><div class="arch">' + media(C.profilePhoto, "PROFILE_PHOTO", 3, "U Kannan, founder of KN Construction") + '</div><div class="fl">B.E (Civil)<small ' + d("found") + ">" + t("found") + '</small></div></div><div class="rv r">' +
        (head ? '<div class="sh"><h2 class="title" ' + d("abt") + ">" + t("abt") + "</h2></div>" : "") + "<p " + d("abtp") + ">" + t("abtp") + '</p><p class="gap" ' + d("abtp2") + ">" + t("abtp2") + "</p>" +
        '<ul class="vals">' + vals + "</ul>" +
        '<div class="btns gap">' + btn("b5", C.resume || "contact.html", tx("res")) + waBtn() + "</div></div></div>");
    },
    cards: function (keys, prefix) {
      return '<div class="grid g3">' + keys.map(function (n, i) {
        var k = prefix + n;
        return '<article class="card svc tilt rv" style="--c:' + ACC[i % 7] + ";--d:" + (i % 3) * 90 + 'ms"><i>' + ico(P.svc[i % 7]) + "</i><h3 " + d(k) + ">" + t(k) + "</h3><p " + d(k + "d") + ">" + t(k + "d") + "</p></article>";
      }).join("") + "</div>";
    },
    services: function () { return wrap("", "services", title("svt", "svp") + S.cards([1, 2, 3, 4], "sv")); },
    eng: function (head) { return wrap("alt", "eng", (head ? title("engt", "engp") : "") + S.cards([1, 2, 3, 4, 5, 6, 7], "e")); },
    arch: function (head) {
      var lb = ["ARCHITECTURE_IMAGE", "BUILDING_DESIGN_IMAGE", "3D_DESIGN_IMAGE", "DESIGN_IMAGE", "PLANNING_IMAGE"];
      return wrap("", "arch", (head ? title("art", "artp") : "") + '<div class="grid g3">' + [1, 2, 3, 4, 5].map(function (i) {
        var a = C.architecture[i - 1] || {};
        return '<article class="pcard tilt rv" style="--d:' + ((i - 1) % 3) * 90 + 'ms"><div class="pm">' + media(a.src || "", lb[i - 1], i, a.alt) + '</div><div class="po"><h3 ' + d("a" + i) + ">" + t("a" + i) + '</h3><p class="d" ' + d("a" + i + "d") + ">" + t("a" + i + "d") + "</p></div></article>";
      }).join("") + "</div>");
    },
    cons: function (head) {
      var pills = ["#E65100", "#1976D2", "#512DA8", "#D32F2F"];
      return wrap("alt", "cons", (head ? title("cont", "contp") : "") + '<div class="grid g3">' + C.construction.map(function (c, i) {
        return '<article class="pcard tilt rv" style="--d:' + (i % 3) * 80 + 'ms"><div class="pm">' + media(c.src, "CONSTRUCTION_IMAGE_0" + (i + 1), i + 1, c.alt) + '</div><div class="po"><span class="pill" style="background:' + pills[i % 4] + '">KN</span><h3 data-en="' + c.en + '" data-ta="' + c.ta + '">' + (LANG === "ta" ? c.ta : c.en) + "</h3></div></article>";
      }).join("") + "</div>");
    },
    ba: function () {
      var one = function (b, j) {
        return '<div class="ba rv" data-j="' + j + '"><div class="baimg">' + media(b.after, "AFTER_IMAGE", 2, b.alt) + '</div><div class="baimg bb">' + media(b.before, "BEFORE_IMAGE", 0, b.alt) + "</div>" +
          '<span class="bal l" ' + d("bab") + ">" + t("bab") + '</span><span class="bal r" ' + d("baa") + ">" + t("baa") + '</span><i class="bah"></i>' +
          '<input type="range" min="0" max="100" value="50" class="bar" aria-label="' + t("bat") + " " + (j + 1) + '"></div>';
      };
      return wrap("", "ba", title("bat", "bap") + '<div class="grid g2">' + C.beforeAfter.map(one).join("") + "</div>");
    },
    process: function () {
      return wrap("alt", "process", title("prt", "prp") + '<ol class="steps">' + [1, 2, 3, 4, 5].map(function (i) {
        return '<li class="step rv" style="--d:' + i * 80 + 'ms"><b>' + i + "</b><h3 " + d("p" + i) + ">" + t("p" + i) + "</h3><p " + d("p" + i + "d") + ">" + t("p" + i + "d") + "</p></li>";
      }).join("") + "</ol>");
    },
    kn: function () {
      return wrap("", "kn", '<div class="founder rv z"><div class="lg">' + logoImg() + '</div><div><h3 ' + d("knt") + ">" + t("knt") + "</h3><p " + d("knp") + ">" + t("knp") + '</p><div class="btns">' + igBtn() +
        (C.companySite ? btn("b2", C.companySite, "KN Construction", 1) : "") + "</div></div></div>");
    },
    tools: function () {
      var cols = ["#D32F2F", "#1976D2", "#512DA8", "#E65100", "#168a45", "#0D47A1"];
      return wrap("alt", "tools", '<div class="split top"><div class="rv l">' + title("clt", "clp").replace(' rv"', '"') + '</div><div class="calc rv r"><div class="cg">' +
        '<label><span ' + d("cll") + ">" + t("cll") + '</span><input class="cl" type="number" min="0" step="any" inputmode="decimal" value="30"></label>' +
        '<label><span ' + d("clw") + ">" + t("clw") + '</span><input class="cw" type="number" min="0" step="any" inputmode="decimal" value="40"></label>' +
        '<label><span ' + d("clu") + ">" + t("clu") + '</span><select class="cu"><option value="ft" ' + d("cuf") + ">" + t("cuf") + '</option><option value="m" ' + d("cum") + ">" + t("cum") + "</option></select></label></div>" +
        '<div class="cres">' + cols.map(function (c, i) { return '<div style="--c:' + c + '"><b>0</b><span ' + d("u" + (i + 1)) + ">" + t("u" + (i + 1)) + "</span></div>"; }).join("") + "</div>" +
        "<small " + d("cnote") + ">" + t("cnote") + '</small><button type="button" class="btn b3 cwa">' + ico(P.wa, "bi") + tx("csend") + "</button></div></div>");
    },
    cta: function () {
      return '<section class="cta"><div class="wrap"><div class="ctab rv z"><h2 ' + d("cta") + ">" + t("cta") + "</h2><p " + d("ctap") + ">" + t("ctap") + '</p><div class="btns">' + waBtn() + btn("b2", "contact.html", tx("cm")) + "</div></div></div></section>";
    },
    proj: function () {
      var f = [["All", "fa"], ["Architecture", "f1"], ["Engineering", "f2"], ["Construction", "f3"], ["Design", "f4"]];
      return wrap("", "proj", '<label class="search rv" for="ps">' + ico(P.search) + '<input id="ps" type="search" autocomplete="off" placeholder="' + t("srch") + '" aria-label="' + t("srch") + '"></label>' +
        '<div class="filters" data-group="pl" role="group">' + f.map(function (x, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-f="' + x[0] + '" ' + d(x[1]) + ">" + t(x[1]) + "</button>"; }).join("") + "</div>" +
        '<div class="grid g3" id="pl">' + C.projects.map(function (p, i) {
          return '<article class="pcard tilt" data-c="' + p.cat + '"><div class="pm">' + media(p.image, "PROJECT_IMAGE_0" + (i + 1), i, p.name) + '</div><div class="po"><span class="pill" ' + d(p.status) + ">" + t(p.status) + "</span><h3>" + p.name + '</h3><p class="d">' + p.place + " · " + p.type + '</p><button type="button" class="btn b1 sm" data-p="' + i + '" ' + d("vpj") + ">" + t("vpj") + "</button></div></article>";
        }).join("") + '</div><p class="empty hide" id="pe" ' + d("none") + ">" + t("none") + "</p>");
    },
    gal: function () {
      var cats = ["fa", "gc1", "gc2", "gc3", "gc4", "gc5", "gc6", "gc7"];
      return wrap("", "gal", '<div class="filters" data-group="ml">' + cats.map(function (k, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-f="' + (i ? k : "All") + '" ' + d(k) + ">" + t(k) + "</button>"; }).join("") + "</div>" +
        '<div class="mas" id="ml">' + C.gallery.map(function (g, i) {
          return '<figure tabindex="0" role="button" data-c="' + g.cat + '">' + media(g.src, g.label, i, g.label) + "<figcaption><span " + d(g.cat) + ">" + t(g.cat) + "</span> — " + (g.src ? g.label : "[" + g.label + "]") + "</figcaption></figure>";
        }).join("") + "</div>");
    },
    vid: function () {
      return wrap("alt", "vid", ["v1", "v2", "v3"].map(function (k) {
        var items = C.videos.filter(function (v) { return v.cat === k; });
        return '<h3 class="vh rv" ' + d(k) + ">" + t(k) + '</h3><div class="grid g3">' + items.map(function (v, i) {
          return '<article class="card vid rv"><div class="m" data-src="' + (v.src || "") + '">' + media(v.poster, v.label, i + 2) + '<button class="play" type="button" aria-label="Play"><span></span></button></div><div class="t"><h3>[' + v.label + "]</h3></div></article>";
        }).join("") + "</div>";
      }).join(""));
    },
    faq: function () {
      return wrap("", "faq", title("fq") + '<div class="faq">' + [1, 2, 3, 4].map(function (i) {
        return '<details class="rv"><summary ' + d("fq" + i) + ">" + t("fq" + i) + "</summary><p " + d("fa" + i) + ">" + t("fa" + i) + "</p></details>";
      }).join("") + "</div>");
    },
    contact: function () {
      var row = function (c, p, lbl, v, h, ext) {
        return '<a class="ct tilt rv" href="' + h + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '><i style="--c:' + c + '">' + ico(p) + "</i><div><small " + d(lbl) + ">" + t(lbl) + "</small><b>" + v + "</b></div></a>";
      };
      return wrap("", "contact", '<div class="split top"><div>' +
        row("#D32F2F", P.phone, "ph", C.phone, "tel:" + C.phoneLink) + row("#1976D2", P.mail, "em", C.email, "mailto:" + C.email) +
        row("#168a45", P.wa, "wa", C.phone, WA, 1) + row("#512DA8", P.ig, "ig", "@kn_construction__", C.instagram, 1) +
        row("#E65100", P.pin, "lc", C.location, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.location), 1) + "</div>" +
        '<form id="cf" class="rv r" novalidate><label for="fn" ' + d("nm") + ">" + t("nm") + '</label><input id="fn" name="name" required autocomplete="name">' +
        '<label for="fm" ' + d("ms") + ">" + t("ms") + '</label><textarea id="fm" name="message" rows="5" required></textarea>' +
        '<div class="btns"><button class="btn b3" type="button" data-via="wa">' + ico(P.wa, "bi") + tx("sendwa") + '</button><button class="btn b5" type="button" data-via="mail">' + ico(P.mail, "bi") + tx("sendem") + "</button></div>" +
        '<p class="fnote" id="fnote" role="status" ' + d("fhelp") + ">" + t("fhelp") + "</p></form></div>");
    }
  };

  /* ---------- 4. page shell ---------- */
  var nk = function (k) { return k === "arch" ? "archn" : k; };
  var PAGES = [["home", "home.html"], ["about", "about.html"], ["eng", "engineering.html"], ["arch", "architecture.html"], ["proj", "projects.html"], ["cons", "construction.html"], ["gal", "gallery.html"], ["vid", "videos.html"], ["contact", "contact.html"]];
  var HEAD = { about: ["abt", "abtp2"], eng: ["engt", "engp"], arch: ["art", "artp"], proj: ["pt", "pp"], cons: ["cont", "contp"], gal: ["gt", "gp"], vid: ["vt", "vp2"], contact: ["ct", "cp"] };
  var COMPOSE = {
    home: function () { return [S.hero(), S.marquee(), S.stats(), S.about(1), S.services(), S.eng(1), S.arch(1), S.tools(), S.process(), S.kn(), S.cta()]; },
    about: function () { return [S.about(), S.process(), S.kn(), S.cta()]; },
    eng: function () { return [S.eng(), S.process(), S.cta()]; },
    arch: function () { return [S.arch(), S.cta()]; },
    proj: function () { return [S.proj(), S.cta()]; },
    cons: function () { return [S.cons(), S.ba(), S.kn(), S.cta()]; },
    gal: function () { return [S.gal(), S.cta()]; },
    vid: function () { return [S.vid(), S.cta()]; },
    contact: function () { return [S.contact(), S.tools(), S.faq()]; }
  };
  var pagehead = function () {
    var h = HEAD[PAGE];
    return '<div class="pagehead">' + (SC[PAGE] || "") + '<div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="home.html" ' + d("home") + ">" + t("home") + '</a><span>/</span><span ' + d(PAGE) + ">" + t(PAGE) + "</span></nav><h1 " + d(h[0]) + ">" + t(h[0]) + "</h1><p " + d(h[1]) + ">" + t(h[1]) + "</p></div></div>";
  };
  var header = function () {
    return '<a class="skip" href="#main">Skip to content</a><header class="nav"><div class="nb"><a class="logo" href="home.html" aria-label="U Kannan - KN Construction">' + logoImg() +
      '<span><b>U Kannan</b><small ' + d("found") + ">" + t("found") + '</small></span></a><nav class="links" id="lk" aria-label="Main">' +
      PAGES.map(function (p, i) { return '<a href="' + p[1] + '" style="--i:' + i + '" class="' + (p[0] === PAGE ? "on" : "") + '"' + (p[0] === PAGE ? ' aria-current="page"' : "") + " " + d(nk(p[0])) + ">" + t(nk(p[0])) + "</a>"; }).join("") +
      '</nav><div class="tools"><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="ta" lang="ta">தமிழ்</button></div>' +
      '<button class="ic th" id="th" type="button" aria-label="' + t("theme") + '">' + ico(P.sun, "sun") + ico(P.moon, "moon") + "</button>" +
      '<a class="ic wa" target="_blank" rel="noopener" href="' + WA + '" aria-label="WhatsApp">' + ico(P.wa) + '</a><a class="ic ig" target="_blank" rel="noopener" href="' + C.instagram + '" aria-label="Instagram">' + ico(P.ig) + "</a></div>" +
      '<button class="burger" id="bg" type="button" aria-label="Menu" aria-expanded="false" aria-controls="lk"><i></i></button></div></header>';
  };
  var footer = function () {
    return '<footer><div class="wrap"><div class="grid"><div><div class="fl2"><span class="fb">' + logoImg() + '</span><b>U Kannan</b></div><p ' + d("fd") + ">" + t("fd") + '</p><p class="mt" ' + d("found") + ">" + t("found") + '</p><button class="sbtn" id="shr" type="button">' + ico(P.share, "bi") + tx("share") + "</button></div>" +
      "<div><h4 " + d("ql") + ">" + t("ql") + "</h4><ul>" + PAGES.map(function (p) { return '<li><a href="' + p[1] + '" ' + d(nk(p[0])) + ">" + t(nk(p[0])) + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4 " + d("soc") + ">" + t("soc") + '</h4><ul><li><a target="_blank" rel="noopener" href="' + WA + '" ' + d("wa") + ">" + t("wa") + '</a></li><li><a target="_blank" rel="noopener" href="' + C.instagram + '" ' + d("ig") + ">" + t("ig") + '</a></li><li><a href="tel:' + C.phoneLink + '">' + C.phone + '</a></li><li><a href="mailto:' + C.email + '">' + C.email + "</a></li></ul></div></div>" +
      '<p class="copy">© 2026 U Kannan. All Rights Reserved.<br><span class="devby" ' + d("dev") + ">" + t("dev") + "</span></p></div></footer>" +
      '<a class="wafloat" target="_blank" rel="noopener" href="' + WA + '" aria-label="WhatsApp">' + ico(P.wa) + '</a><nav class="mbar" aria-label="Quick actions"><a class="c1" href="tel:' + C.phoneLink + '">' + ico(P.phone) + tx("call") + '</a><a class="c2" target="_blank" rel="noopener" href="' + WA + '">' + ico(P.wa) + tx("wa") + '</a><a class="c3" href="contact.html#contact">' + ico(P.mail) + tx("enq") + "</a></nav>" +
      '<button class="totop" id="tt" type="button" aria-label="' + t("top") + '">↑</button><div id="prog"></div><div id="toast" role="status"></div><div class="modal" id="md" role="dialog" aria-modal="true"></div>';
  };

  /* ---------- 5. features ---------- */
  function setLang(l) {
    LANG = l; store.set("lang", l); document.documentElement.lang = l;
    $$("[data-i18n]").forEach(function (e) { e.textContent = t(e.dataset.i18n); });
    $$("[data-en]").forEach(function (e) { e.textContent = e.dataset[l] || e.dataset.en; });
    $$(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); b.setAttribute("aria-pressed", b.dataset.l === l); });
    $$(".bar").forEach(function (r, j) { r.setAttribute("aria-label", t("bat") + " " + (j + 1)); });
    var ps = $("#ps"); if (ps) { ps.placeholder = t("srch"); ps.setAttribute("aria-label", t("srch")); }
    typedRestart();
  }
  function toast(msg) { var e = $("#toast"); e.textContent = msg; e.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove("show"); }, 2200); }

  function theme() {
    var th = $("#th"), set = function (v) { document.documentElement.dataset.theme = v; store.set("theme", v); th.setAttribute("aria-pressed", v === "dark"); };
    set(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    th.onclick = function () { set(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); };
  }

  var typedTimer;
  function typedRestart() {
    var el = $("#typed"); if (!el) return;
    clearTimeout(typedTimer);
    var words = TW[LANG], w = 0, c = 0, del = false;
    if (RM) { el.textContent = words[0]; return; }
    (function tick() {
      var full = words[w]; c += del ? -1 : 1; el.textContent = full.slice(0, c);
      var wait = del ? 35 : 75;
      if (!del && c === full.length) { del = true; wait = 1600; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      typedTimer = setTimeout(tick, wait);
    })();
  }

  function reveal() {
    var els = $$(".rv");
    if (!("IntersectionObserver" in window) || RM) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        var n = e.target.querySelector("[data-count]"); if (n) countUp(n);
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }
  function countUp(n) {
    var to = +n.dataset.count, sx = n.dataset.suffix || "", t0 = null;
    if (RM) { n.textContent = to + sx; return; }
    requestAnimationFrame(function f(ts) {
      t0 = t0 || ts; var p = Math.min((ts - t0) / 1200, 1);
      n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + sx;
      if (p < 1) requestAnimationFrame(f);
    });
  }

  function interactions() {
    $$(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse" || RM) return;
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
        el.style.transform = "perspective(900px) rotateY(" + (x - 0.5) * 8 + "deg) rotateX(" + (0.5 - y) * 8 + "deg) translateY(-6px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    var hero = $(".hero");
    if (hero && !RM) hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", (e.clientX - r.left) + "px"); hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".btn"); if (!b || RM) return;
      var r = b.getBoundingClientRect(), s = document.createElement("i");
      s.className = "rip"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
      b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var h = a.getAttribute("href");
      if (!/^[\w-]+\.html$/.test(h) || RM) return;
      e.preventDefault(); document.body.classList.add("leave"); setTimeout(function () { location.href = h; }, 260);
    });
  }

  function chrome() {
    var nav = $(".nav"), prog = $("#prog"), tt = $("#tt"), lk = $("#lk"), bg = $("#bg");
    var onScroll = function () {
      var h = document.documentElement, y = window.scrollY;
      nav.classList.toggle("sc", y > 20); tt.classList.toggle("show", y > 600);
      prog.style.width = (y / Math.max(h.scrollHeight - h.clientHeight, 1)) * 100 + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    tt.onclick = function () { window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); };
    var menu = function (open) { lk.classList.toggle("open", open); bg.classList.toggle("x", open); bg.setAttribute("aria-expanded", open); document.body.classList.toggle("noscroll", open); };
    bg.onclick = function () { menu(!lk.classList.contains("open")); };
    lk.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1180) menu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
    $$(".lang button").forEach(function (b) { b.onclick = function () { setLang(b.dataset.l); }; });
    var sh = $("#shr");
    sh.onclick = function () {
      var data = { title: document.title, url: location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { toast(t("copied")); });
    };
  }

  function network() {
    var cv = $("#net"); if (!cv || RM || !cv.getContext) return;
    var cx = cv.getContext("2d"), w = 0, h = 0, pts = [], on = true;
    function size() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = []; for (var i = 0, n = Math.min(Math.round(w * h / (w < 600 ? 30000 : 20000)), 70); i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 });
    }
    function frame() {
      if (on) {
        var dark = document.documentElement.dataset.theme === "dark", rgb = dark ? "255,255,255" : "13,71,161";
        cx.clearRect(0, 0, w, h);
        pts.forEach(function (p, i) {
          p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
          cx.fillStyle = "rgba(245,124,0,.85)"; cx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
          for (var j = i + 1; j < pts.length; j++) {
            var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, dd = dx * dx + dy * dy;
            if (dd < 17000) { cx.strokeStyle = "rgba(" + rgb + "," + (0.22 * (1 - dd / 17000)) + ")"; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
          }
        });
      }
      requestAnimationFrame(frame);
    }
    size(); frame();
    window.addEventListener("resize", size);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(cv);
  }

  var lastFocus;
  function openModal(html, cls) { var m = $("#md"); lastFocus = document.activeElement; m.className = "modal show " + (cls || ""); m.innerHTML = html; var x = $(".mx", m); x.onclick = closeModal; x.focus(); document.body.classList.add("noscroll"); return m; }
  function closeModal() { var m = $("#md"); m.className = "modal"; m.innerHTML = ""; document.body.classList.remove("noscroll"); if (lastFocus) lastFocus.focus(); }

  /* filters (category chips + optional search box) */
  function applyFilter(id) {
    var g = $('.filters[data-group="' + id + '"]'); if (!g) return;
    var f = g.dataset.f || "All", ps = $("#ps"), q = id === "pl" && ps ? ps.value.trim().toLowerCase() : "", n = 0;
    $$("#" + id + " > *").forEach(function (it) {
      var ok = (f === "All" || it.dataset.c === f) && (!q || it.textContent.toLowerCase().indexOf(q) > -1);
      it.classList.toggle("hide", !ok); if (ok) n++;
    });
    var pe = $("#pe"); if (pe && id === "pl") pe.classList.toggle("hide", n > 0);
  }
  function filters() {
    $$(".filters").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        $$("button", g).forEach(function (x) { x.classList.toggle("on", x === b); });
        g.dataset.f = b.dataset.f; applyFilter(g.dataset.group);
      });
    });
    var ps = $("#ps"); if (ps) ps.addEventListener("input", function () { applyFilter("pl"); });
  }

  function projects() {
    var pl = $("#pl"); if (!pl) return;
    pl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-p]"); if (!b) return;
      var i = +b.dataset.p, p = C.projects[i];
      var vid = p.video ? '<div class="mm gap">' + (yt(p.video) ? '<iframe src="' + yt(p.video).replace("autoplay=1&", "") + '" allowfullscreen loading="lazy" title="' + p.name + '"></iframe>' : '<video src="' + p.video + '" controls playsinline preload="none"></video>') + "</div>" : '<p class="gap">[PROJECT_VIDEO_01]</p>';
      openModal('<div class="mbox"><button class="mx" type="button" aria-label="' + t("close") + '">×</button><div class="mm">' + media(p.image, "PROJECT_IMAGE_0" + (i + 1), i, p.name) + '</div><div class="bd"><h2>' + p.name + '</h2><p class="mute">[PROJECT_DESCRIPTION]</p><dl class="info"><dt>' + t("loc") + "</dt><dd>" + p.place + "</dd><dt>" + t("type") + "</dt><dd>" + p.type + "</dd><dt>" + t("status") + "</dt><dd>" + t(p.status) + "</dd><dt>" + t("svcs") + "</dt><dd>[SERVICES_INVOLVED]</dd></dl>" +
        '<div class="grid g3">' + (p.gallery && p.gallery.length ? p.gallery.map(function (g, k) { return '<div class="th">' + media(g, "", k, p.name) + "</div>"; }) : ["DESIGN_IMAGE_01", "CONSTRUCTION_IMAGE_01", "PROJECT_GALLERY_01"].map(function (x, k) { return '<div class="th">' + media("", x, k + 2) + "</div>"; })).join("") + "</div>" + vid + '<div class="btns gap">' + waBtn() + "</div></div></div>");
    });
  }

  function lightbox() {
    var ml = $("#ml"); if (!ml) return;
    var cur = 0, x0 = 0;
    var vis = function () { return $$("figure:not(.hide)", ml); };
    function show(i) {
      var v = vis(); if (!v.length) return; cur = (i + v.length) % v.length; var f = v[cur];
      var m = openModal('<button class="mx" type="button" aria-label="' + t("close") + '">×</button><button class="fsb" type="button">' + t("full") + '</button><button class="nv pv" type="button" aria-label="' + t("prev") + '">‹</button><div class="stage">' + f.firstElementChild.outerHTML.replace('loading="lazy"', "") + "</div><p>" + f.querySelector("figcaption").textContent + '</p><button class="nv nx" type="button" aria-label="' + t("next") + '">›</button>', "lb");
      $(".pv", m).onclick = function () { show(cur - 1); }; $(".nx", m).onclick = function () { show(cur + 1); };
      $(".fsb", m).onclick = function () { var s = $(".stage", m); (s.requestFullscreen || s.webkitRequestFullscreen || function () {}).call(s); };
      m.ontouchstart = function (e) { x0 = e.touches[0].clientX; };
      m.ontouchend = function (e) { var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); };
    }
    var open = function (e) { var f = e.target.closest("figure"); if (f) show(vis().indexOf(f)); };
    ml.addEventListener("click", open);
    ml.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    document.addEventListener("keydown", function (e) { if (!$("#md.lb.show")) return; if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1); });
  }

  function videos() {
    $$(".vid .m").forEach(function (m) {
      $(".play", m).onclick = function () {
        var s = m.dataset.src;
        if (!s) { m.innerHTML = '<div class="ph"><span>' + t("novid") + "</span></div>"; return; }
        m.innerHTML = yt(s) ? '<iframe src="' + yt(s) + '" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="Video"></iframe>' : '<video src="' + s + '" controls playsinline preload="metadata" autoplay></video>';
      };
    });
  }

  function beforeAfter() {
    $$(".ba").forEach(function (box) {
      var r = $(".bar", box), top = $(".bb", box), h = $(".bah", box);
      var upd = function () { top.style.clipPath = "inset(0 " + (100 - r.value) + "% 0 0)"; h.style.left = r.value + "%"; };
      r.addEventListener("input", upd); upd();
    });
  }

  /* plot area calculator: length x width -> sq ft, sq m, sq yd, cent, ground, acre */
  function calculators() {
    $$(".calc").forEach(function (c) {
      var L = $(".cl", c), W = $(".cw", c), U = $(".cu", c), out = $$(".cres b", c);
      function run() {
        var ft = (parseFloat(L.value) || 0) * (parseFloat(W.value) || 0) * (U.value === "m" ? 10.7639 : 1);
        var v = [ft, ft / 10.7639, ft / 9, ft / 435.6, ft / 2400, ft / 43560];
        out.forEach(function (o, i) { o.textContent = v[i].toLocaleString("en-IN", { maximumFractionDigits: i < 3 ? 1 : 3 }); });
      }
      [L, W, U].forEach(function (e) { e.addEventListener("input", run); });
      run();
      $(".cwa", c).onclick = function () {
        var msg = "Hello, my plot is " + L.value + " x " + W.value + (U.value === "m" ? " m" : " ft") + " = " + out[0].textContent + " sq ft (" + out[3].textContent + " cents). Please help me with a plan.";
        window.open(WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      };
    });
  }

  function contactForm() {
    var f = $("#cf"); if (!f) return;
    function send(via) {
      var n = $("#fn").value.trim(), m = $("#fm").value.trim(), note = $("#fnote");
      if (!n || !m) { note.removeAttribute("data-i18n"); note.textContent = t("fneed"); note.classList.add("err"); return; }
      note.classList.remove("err"); var body = "Hello, I am " + n + ".\n" + m;
      if (via === "mail") {
        var a = document.createElement("a"); a.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Enquiry from " + n) + "&body=" + encodeURIComponent(body);
        document.body.appendChild(a); a.click(); a.remove();
      } else window.open(WA + "?text=" + encodeURIComponent(body), "_blank", "noopener");
    }
    $$("button[data-via]", f).forEach(function (b) { b.addEventListener("click", function () { send(b.dataset.via); }); });
    f.addEventListener("submit", function (e) { e.preventDefault(); send("wa"); });
  }

  /* ---------- 6. boot ---------- */
  function welcome() {
    var prg = $("#prg"), pct = $("#pct"), msg = $("#lmsg"), bar = $("#lbar"), wel = $(".wel"), msgs = ["l1", "l2", "l3", "l4"], v = 0, go = false;
    $$(".lang button").forEach(function (b) { b.onclick = function () { setLang(b.dataset.l); }; });
    setLang(LANG);
    function leave() { if (go) return; go = true; document.body.classList.add("leave"); setTimeout(function () { location.href = "home.html"; }, 300); }
    $("#enter").onclick = function (e) { e.preventDefault(); leave(); };
    var step = setInterval(function () {
      v = Math.min(v + 2, 100); pct.textContent = v + "%"; bar.style.width = v + "%"; if (prg) prg.style.strokeDashoffset = 289 * (1 - v / 100);
      var k = msgs[Math.min(Math.floor(v / 26), 3)]; if (msg.dataset.i18n !== k) { msg.dataset.i18n = k; msg.textContent = t(k); }
      if (v === 100) { clearInterval(step); wel.classList.add("done"); setTimeout(leave, 3800); }
    }, RM ? 4 : 55);
  }

  function boot() {
    if (PAGE === "welcome") return welcome();
    var main = $("main");
    main.innerHTML = (PAGE === "home" ? "" : pagehead()) + COMPOSE[PAGE]().join("");
    document.body.insertAdjacentHTML("afterbegin", header());
    document.body.insertAdjacentHTML("beforeend", footer());
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
    $("#md").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
    chrome(); theme(); setLang(LANG); reveal(); interactions(); network(); filters(); projects(); lightbox(); videos(); beforeAfter(); calculators(); contactForm();
  }
  boot();
})();
