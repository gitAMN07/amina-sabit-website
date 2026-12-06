/*
 * app.js - renders every page from content.js, handles the language switch,
 * the interactive timeline, photo frames and the contact form.
 * No libraries, no build step. Runs in all current browsers.
 */
(function () {
  "use strict";

  var SITE = window.SITE;
  var I18N = window.I18N;
  var LANGS = ["kk", "ru", "en"];
  var STORE_KEY = "amina-site-lang";
  var page = document.body.getAttribute("data-page") || "home";
  var lang = detectLanguage();
  var state = { from: SITE.timeline.min, to: SITE.timeline.max, view: "timeline", open: null };

  /* ------------------------------------------------------------------ helpers */

  function detectLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) return fromUrl;
    var saved = null;
    try { saved = window.localStorage.getItem(STORE_KEY); } catch (e) { /* storage blocked - fine */ }
    if (LANGS.indexOf(saved) > -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (nav === "kk") return "kk";
    if (nav === "ru") return "ru";
    return "en";
  }

  // t("ui.nav.home") -> string in the current language, falls back to English.
  function t(path, vars) {
    var value = lookup(I18N[lang], path);
    if (value === undefined) value = lookup(I18N.en, path);
    if (value === undefined) return path;
    if (typeof value === "string" && vars) {
      Object.keys(vars).forEach(function (k) { value = value.split("{" + k + "}").join(vars[k]); });
    }
    return value;
  }
  function lookup(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }

  // Tiny element builder: h("p", {class: "x"}, "text", child)
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "text") el.textContent = v;
        else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
        else if (k === "style" && typeof v === "object") Object.keys(v).forEach(function (s) { el.style.setProperty(s, v[s]); });
        else el.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return; }
    el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }

  // Keeps the chosen language when moving between pages.
  function link(href) { return href + "?lang=" + lang; }

  function fmtYear(y) { return String(Math.floor(y)); }

  /* ------------------------------------------------------------- layout parts */

  var PAGES = [
    { id: "home", href: "index.html" },
    { id: "education", href: "education.html" },
    { id: "activities", href: "activities.html" },
    { id: "projects", href: "projects.html" },
    { id: "plans", href: "plans.html" },
    { id: "contact", href: "contact.html" }
  ];

  function renderHeader() {
    var header = document.getElementById("site-header");
    header.innerHTML = "";
    var switcher = h("div", { class: "lang-switch", role: "group", "aria-label": t("ui.language") },
      LANGS.map(function (code) {
        return h("button", {
          type: "button", class: "pill", lang: code, "aria-pressed": String(code === lang),
          title: I18N[code].langName, "aria-label": I18N[code].langName,
          onclick: function () { setLanguage(code); }
        }, I18N[code].langShort);
      }));

    var nav = h("nav", { class: "rooms-nav", "aria-label": t("ui.rooms") },
      h("ul", null, PAGES.map(function (p) {
        return h("li", null, h("a", {
          href: link(p.href), class: "pill", "aria-current": p.id === page ? "page" : null
        }, t("ui.nav." + p.id)));
      })));

    append(header, [
      h("a", { class: "skip-link", href: "#main" }, t("ui.skip")),
      h("div", { class: "header-top" },
        h("a", { class: "brand", href: link("index.html") },
          h("span", { class: "brand-name" }, t("meta.siteName")),
          h("span", { class: "brand-tag" }, t("ui.tagline"))),
        switcher),
      nav
    ]);
  }

  function renderFooter() {
    var footer = document.getElementById("site-footer");
    footer.innerHTML = "";
    append(footer, h("div", { class: "footer-inner" },
      h("p", null, t("ui.footerMade")),
      h("p", { class: "footer-links" },
        h("a", { href: link("contact.html") + "#credits" }, t("ui.footerCredits")),
        " - ",
        h("a", { href: link("contact.html") + "#privacy" }, t("ui.footerPrivacy")),
        " - ",
        h("span", null, "© 2026 " + t("meta.siteName")))));
  }

  function setMeta() {
    var key = "meta." + page;
    document.documentElement.lang = lang;
    document.title = t(key + ".title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(key + ".desc"));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t(key + ".title"));
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", { kk: "kk_KZ", ru: "ru_RU", en: "en_GB" }[lang]);
  }

  function setLanguage(code) {
    if (LANGS.indexOf(code) < 0 || code === lang) return;
    lang = code;
    try { window.localStorage.setItem(STORE_KEY, code); } catch (e) { /* ignore */ }
    var url = new URL(window.location.href);
    url.searchParams.set("lang", code);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    render();
    var active = document.querySelector('.lang-switch [lang="' + code + '"]');
    if (active) active.focus();
  }

  // Page heading block, shared by all rooms.
  function roomHead(prefix) {
    return h("header", { class: "room-head reveal" },
      h("p", { class: "eyebrow" }, t(prefix + ".eyebrow")),
      h("h1", null, t(prefix + ".title")),
      h("p", { class: "lead" }, t(prefix + ".lead")));
  }

  /* -------------------------------------------------------------- photo frames */

  // A framed exhibit. kind "mine" = Amina's own photo (shows an empty frame until the file exists),
  // kind "stock" = a credited Wikimedia Commons photograph.
  function frame(opts) {
    var fig = h("figure", { class: "exhibit reveal " + (opts.size || "") });
    var mat = h("div", { class: "mat" });
    var img = h("img", { src: opts.src, alt: opts.alt, loading: "lazy", decoding: "async" });
    img.addEventListener("error", function () {
      // Graceful failure: an empty labelled frame instead of a broken image icon.
      mat.innerHTML = "";
      mat.classList.add("empty");
      append(mat, h("div", { class: "slot", role: "img", "aria-label": opts.alt },
        h("span", { class: "slot-mark", "aria-hidden": "true" }, "+"),
        h("span", { class: "slot-text" }, t("ui.photoSlot"))));
      if (opts.kind === "mine") fig.setAttribute("data-expected-file", opts.src);
    });
    append(mat, img);
    append(fig, mat);
    if (opts.caption || opts.stock) {
      var cap = h("figcaption", null);
      if (opts.caption) append(cap, h("span", { class: "cap-title" }, opts.caption));
      if (opts.stock) {
        var s = opts.stock;
        append(cap, h("span", { class: "cap-credit" },
          t("ui.photoCredit") + ": ",
          h("a", { href: s.page, rel: "noopener", target: "_blank" },
            t("ui.byLicense", { author: s.author, license: s.license }))));
      }
      append(fig, cap);
    }
    return fig;
  }
  function stockFrame(key, alt, caption, size) {
    var s = SITE.stock[key];
    return frame({ src: s.src, alt: alt, caption: caption, stock: s, kind: "stock", size: size });
  }
  function myFrame(key, alt, size) {
    return frame({ src: SITE.myPhotos[key], alt: alt, kind: "mine", size: size });
  }

  // Museum label next to an exhibit.
  function plaque(title, meta, text, extra) {
    return h("div", { class: "plaque reveal" },
      h("h2", null, title),
      meta ? h("p", { class: "plaque-meta" }, meta) : null,
      text ? h("p", null, text) : null,
      extra || null);
  }

  /* ------------------------------------------------------------------ timeline */

  function bandYears(b) {
    var endTxt = b.open ? t("ui.ongoing") : fmtYear(b.end);
    if (b.fadeStart) return b.open ? t("ui.ongoing") : (lang === "kk" ? endTxt + " " + t("ui.until") : t("ui.until") + " " + endTxt);
    var txt = fmtYear(b.start) === endTxt ? endTxt : fmtYear(b.start) + " - " + endTxt;
    return b.future ? txt + " (" + t("ui.planned") + ")" : txt;
  }

  function renderTimeline() {
    var tl = SITE.timeline;
    var span = state.to - state.from;
    var pct = function (y) { return ((y - state.from) / span) * 100; };
    var clamp = function (v) { return Math.max(0, Math.min(100, v)); };

    var wrap = h("section", { class: "timeline" + (state.animated ? "" : " intro"), "aria-label": t("ui.timelineLabel", { a: state.from, b: state.to }) });

    // Year ruler
    var ruler = h("div", { class: "ruler", "aria-hidden": "true" });
    var stepYears = span > 10 ? 2 : 1;
    for (var y = Math.ceil(state.from); y <= state.to; y += stepYears) {
      append(ruler, h("span", { class: "tick" + (y === state.from ? " first" : "") + (y + stepYears > state.to ? " last" : ""), style: { left: pct(y) + "%" } }, String(y)));
    }
    append(wrap, ruler);

    var board = h("div", { class: "board" });
    if (tl.now >= state.from && tl.now <= state.to) {
      append(board, h("div", { class: "now-line", style: { left: pct(tl.now) + "%" }, "aria-hidden": "true" },
        h("span", null, t("ui.now"))));
    }

    tl.bands.forEach(function (b, index) {
      var end = b.open ? tl.now : b.end;
      if (end < state.from || b.start > state.to) return; // outside the chosen years
      var s = clamp(pct(b.start)), e = clamp(pct(end));
      var info = t("tl." + b.id);
      var isOpen = state.open === b.id;
      var plaqueId = "plaque-" + b.id;

      var row = h("div", {
        class: "band color-" + b.color + (b.future ? " future" : "") + (b.fadeStart || b.start < state.from ? " fade-start" : "") + (isOpen ? " is-open" : ""),
        style: { "--s": s + "%", "--e": e + "%", "--i": index }
      });

      var head = h("button", {
        type: "button", class: "band-head", "aria-expanded": String(isOpen), "aria-controls": plaqueId,
        onclick: function () { state.open = isOpen ? null : b.id; renderHome(true); focusBand(b.id); },
        "data-band": b.id
      },
        h("span", { class: "band-title" }, info.title),
        h("span", { class: "band-years" }, bandYears(b)));

      var box = h("div", { class: "band-box" });
      (b.items || []).forEach(function (it) {
        var iEnd = it.end === null ? end : it.end;
        var bw = Math.max(end - b.start, 0.01);
        var is = Math.max(0, (it.start - b.start) / bw * 100);
        var ie = Math.min(100, (iEnd - b.start) / bw * 100);
        append(box, h("div", { class: "item" + (it.future ? " future" : "") + (is > 50 ? " flip" : ""), style: { "--is": is + "%", "--ie": ie + "%" } },
          h("span", { class: "item-line", "aria-hidden": "true" }),
          h("span", { class: "item-label" }, t("tl." + it.id + ".title"))));
      });

      // mini span bar used on phones, where bands are stacked as cards
      var mini = h("div", { class: "mini-track", "aria-hidden": "true" }, h("span"));

      append(row, [head, mini, box]);

      var card = h("div", { id: plaqueId, class: "band-plaque", hidden: !isOpen },
        h("p", null, info.text),
        h("a", { class: "enter", href: link(b.page) }, t("ui.enterRoom") + " →"));
      append(row, card);
      append(board, row);
    });

    append(wrap, board);
    append(wrap, h("p", { class: "hint" }, t("ui.hint")));
    setTimeout(function () { state.animated = true; }, 1500);
    return wrap;
  }

  function focusBand(id) {
    var btn = document.querySelector('.band-head[data-band="' + id + '"]');
    if (btn) btn.focus({ preventScroll: true });
  }

  function renderRange() {
    var tl = SITE.timeline;
    var fromOut = h("output", { class: "year-out", id: "from-out" }, String(state.from));
    var toOut = h("output", { class: "year-out", id: "to-out" }, String(state.to));
    var a = h("input", { type: "range", min: tl.min, max: tl.max, step: 1, value: state.from, "aria-label": t("ui.startYear") });
    var b = h("input", { type: "range", min: tl.min, max: tl.max, step: 1, value: state.to, "aria-label": t("ui.endYear") });
    function update(which) {
      var va = +a.value, vb = +b.value;
      if (vb - va < 2) { if (which === "a") { va = vb - 2; a.value = va; } else { vb = va + 2; b.value = vb; } }
      state.from = va; state.to = vb;
      fromOut.textContent = va; toOut.textContent = vb;
      fill.style.left = ((va - tl.min) / (tl.max - tl.min) * 100) + "%";
      fill.style.right = (100 - (vb - tl.min) / (tl.max - tl.min) * 100) + "%";
      var old = document.querySelector(".timeline");
      if (old) old.replaceWith(renderTimeline());
    }
    a.addEventListener("input", function () { update("a"); });
    b.addEventListener("input", function () { update("b"); });
    var fill = h("span", { class: "range-fill" });
    var bar = h("div", { class: "range-bar" },
      h("span", { class: "range-label" }, t("ui.from")), fromOut,
      h("div", { class: "dual-range" }, h("span", { class: "range-track" }), fill, a, b),
      h("span", { class: "range-label" }, t("ui.to")), toOut,
      h("button", { type: "button", class: "pill small", onclick: function () {
        a.value = tl.min; b.value = tl.max; update("b");
      } }, t("ui.allYears")));
    // set the filled part of the slider once, without rebuilding the timeline again (review finding R-2)
    fill.style.left = ((state.from - tl.min) / (tl.max - tl.min) * 100) + "%";
    fill.style.right = (100 - (state.to - tl.min) / (tl.max - tl.min) * 100) + "%";
    return bar;
  }

  function renderGallery() {
    var rooms = [
      { id: "education", img: SITE.stock.kbtu, alt: "education.kbtuPhotoAlt", label: "tl.kbtu.title" },
      { id: "activities", img: SITE.stock.chess, alt: "activities.chessPhotoAlt", label: "tl.chess.title" },
      { id: "projects", img: null, mine: "project", alt: "projects.siteShotAlt", label: "tl.site.title" },
      { id: "plans", img: SITE.stock.servers, alt: "plans.photoAlt", label: "tl.cyber.title" },
      { id: "contact", img: SITE.stock.steppe, alt: "ui.nav.contact", label: "ui.nav.contact" }
    ];
    return h("section", { class: "gallery-wall", "aria-label": t("ui.viewGallery") },
      h("p", { class: "gallery-intro" }, t("home.galleryIntro")),
      h("ul", { class: "room-grid" }, rooms.map(function (r, i) {
        var src = r.img ? r.img.src : SITE.myPhotos[r.mine];
        var thumb = h("div", { class: "room-thumb" });
        var img = h("img", { src: src, alt: "", loading: "lazy" });
        img.addEventListener("error", function () { thumb.classList.add("empty"); img.remove(); });
        append(thumb, img);
        return h("li", { class: "reveal", style: { "--i": i } },
          h("a", { class: "room-card", href: link(r.id + ".html") },
            thumb,
            h("span", { class: "room-no" }, t(r.id + ".eyebrow")),
            h("span", { class: "room-name" }, t("ui.nav." + r.id)),
            h("span", { class: "room-sub" }, t(r.label))));
      })));
  }

  /* ---------------------------------------------------------------------- pages */

  function renderHome(keepScroll) {
    var main = document.getElementById("main");
    var y = window.scrollY;
    main.innerHTML = "";
    var intro = h("section", { class: "home-intro" },
      h("div", { class: "home-text reveal" },
        h("p", { class: "eyebrow" }, t("home.eyebrow")),
        h("h1", null, t("home.title")),
        h("p", { class: "lead" }, t("home.lead"))),
      myFrame("portrait", t("home.portraitAlt"), "portrait"));

    var toggle = h("div", { class: "view-toggle", role: "group", "aria-label": t("ui.viewLabel") },
      ["timeline", "gallery"].map(function (v) {
        return h("button", { type: "button", class: "pill", "aria-pressed": String(state.view === v),
          onclick: function () {
            state.view = v; renderHome(true);
            // keep keyboard focus on the toggle after the page part is rebuilt (review finding R-1)
            var btn = document.querySelector('.view-toggle [aria-pressed="true"]');
            if (btn) btn.focus({ preventScroll: true });
          } },
          t(v === "timeline" ? "ui.viewTimeline" : "ui.viewGallery"));
      }));

    append(main, [intro, toggle]);
    if (state.view === "timeline") append(main, [renderTimeline(), renderRange()]);
    else append(main, renderGallery());
    observeReveals();
    if (keepScroll) window.scrollTo(0, y);
  }

  function renderEducation() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    var byYear = {};
    SITE.subjects.forEach(function (s) { (byYear[s.year] = byYear[s.year] || []).push(s); });
    var catalogue = h("section", { class: "catalogue reveal", "aria-labelledby": "cat-title" },
      h("h2", { id: "cat-title" }, t("education.subjectsTitle")),
      h("p", null, t("education.subjectsLead")),
      Object.keys(byYear).map(function (yr) {
        return h("div", { class: "cat-year" },
          h("h3", null, t("education.year") + " " + yr),
          h("ul", null, byYear[yr].map(function (s) {
            return h("li", { class: s.current ? "current" : "" },
              h("span", { class: "dot", "aria-hidden": "true" }),
              h("span", { lang: "en" }, s.name),
              s.current ? h("em", null, " - " + t("education.current")) : null);
          })));
      }),
      SITE.subjectsVerified ? null : h("p", { class: "note" }, t("education.verifyNote")));

    append(main, [
      roomHead("education"),
      h("section", { class: "wall" },
        stockFrame("kbtu", t("education.kbtuPhotoAlt"), t("education.kbtuPhotoCaption"), "wide"),
        plaque(t("education.kbtuTitle"), t("education.kbtuMeta"), t("education.kbtuText")),
        myFrame("kbtu", t("education.myKbtuAlt"))),
      h("section", { class: "wall flip" },
        stockFrame("karaganda", t("education.schoolPhotoAlt"), t("education.schoolPhotoCaption"), "tall"),
        plaque(t("education.schoolTitle"), t("education.schoolMeta"), t("education.schoolText")),
        myFrame("school", t("education.mySchoolAlt"))),
      catalogue,
      backLink()
    ]);
    observeReveals();
  }

  function renderActivities() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    append(main, [
      roomHead("activities"),
      h("section", { class: "wall" },
        stockFrame("chess", t("activities.chessPhotoAlt"), null, "tall"),
        plaque(t("activities.chessTitle"), t("activities.chessMeta"), t("activities.chessText")),
        myFrame("chess", t("activities.myChessAlt"))),
      h("section", { class: "wall flip" },
        stockFrame("books", t("activities.teachPhotoAlt"), null, "wide"),
        plaque(t("activities.teachTitle"), t("activities.teachMeta"), t("activities.teachText")),
        myFrame("teaching", t("activities.myTeachAlt"))),
      h("section", { class: "achievements reveal", "aria-labelledby": "ach-title" },
        h("h2", { id: "ach-title" }, t("activities.achTitle")),
        h("ol", null, t("activities.ach").map(function (a) {
          return h("li", null, h("span", { class: "ach-title" }, a.title), h("span", { class: "ach-meta" }, a.meta));
        }))),
      backLink()
    ]);
    observeReveals();
  }

  function renderProjects() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    var repoLink = SITE.contact.github
      ? h("p", null, h("a", { href: SITE.contact.github, rel: "noopener", target: "_blank" }, t("projects.repo") + " ↗"))
      : null;
    append(main, [
      roomHead("projects"),
      h("section", { class: "wall" },
        myFrame("project", t("projects.siteShotAlt"), "wide"),
        plaque(t("projects.siteTitle"), t("projects.siteMeta"), t("projects.siteText"),
          h("div", null, h("ul", { class: "points" }, t("projects.sitePoints").map(function (p) { return h("li", null, p); })), repoLink))),
      h("section", { class: "next-exhibit reveal" },
        h("h2", null, t("projects.nextTitle")),
        h("p", null, t("projects.nextText"))),
      backLink()
    ]);
    observeReveals();
  }

  function renderPlans() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    append(main, [
      roomHead("plans"),
      stockFrame("servers", t("plans.photoAlt"), null, "banner"),
      h("ol", { class: "plan-steps" }, t("plans.steps").map(function (s, i) {
        return h("li", { class: "reveal", style: { "--i": i } },
          h("span", { class: "step-when" }, s.when),
          h("h2", null, s.title),
          h("p", null, s.text));
      })),
      h("blockquote", { class: "quote reveal" }, h("p", null, t("plans.quote"))),
      stockFrame("mountains", t("plans.mountainsAlt"), null, "banner"),
      backLink()
    ]);
    observeReveals();
  }

  function renderContact() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    var c = SITE.contact;
    var links = [];
    if (c.email) links.push(h("li", null, h("span", { class: "k" }, t("contact.emailLabel")), h("a", { href: "mailto:" + c.email }, c.email)));
    else links.push(h("li", null, h("span", { class: "k" }, t("contact.emailLabel")), h("span", null, t("contact.noEmail"))));
    if (c.github) links.push(h("li", null, h("span", { class: "k" }, "GitHub"), h("a", { href: c.github, rel: "noopener", target: "_blank" }, c.github.replace(/^https?:\/\//, ""))));
    if (c.linkedin) links.push(h("li", null, h("span", { class: "k" }, "LinkedIn"), h("a", { href: c.linkedin, rel: "noopener", target: "_blank" }, c.linkedin.replace(/^https?:\/\//, ""))));
    if (c.telegram) links.push(h("li", null, h("span", { class: "k" }, "Telegram"), h("a", { href: c.telegram, rel: "noopener", target: "_blank" }, c.telegram.replace(/^https?:\/\//, ""))));

    var credits = Object.keys(SITE.stock).map(function (k) {
      var s = SITE.stock[k];
      var file = decodeURIComponent(s.page.split("File:")[1] || k).replace(/_/g, " ");
      return h("li", null,
        h("a", { href: s.page, rel: "noopener", target: "_blank" }, file),
        " - " + s.author + " - ",
        h("a", { href: s.licenseUrl, rel: "noopener license", target: "_blank" }, s.license));
    });

    append(main, [
      roomHead("contact"),
      h("div", { class: "contact-grid" },
        h("section", { class: "plaque reveal", "aria-labelledby": "links-title" },
          h("h2", { id: "links-title" }, t("contact.links")),
          h("ul", { class: "contact-links" }, links)),
        contactForm()),
      h("section", { id: "privacy", class: "plaque reveal", "aria-labelledby": "privacy-title" },
        h("h2", { id: "privacy-title" }, t("contact.privacyTitle")),
        h("ul", { class: "points" }, t("contact.privacy").map(function (p) { return h("li", null, p); }))),
      h("section", { id: "credits", class: "plaque reveal", "aria-labelledby": "credits-title" },
        h("h2", { id: "credits-title" }, t("contact.creditsTitle")),
        h("p", null, t("contact.creditsNote")),
        h("ul", { class: "credits" }, credits)),
      backLink()
    ]);
    observeReveals();
    if (window.location.hash) {
      var target = document.querySelector(window.location.hash);
      if (target) target.scrollIntoView();
    }
  }

  function contactForm() {
    var status = h("p", { class: "form-status", role: "status", "aria-live": "polite" });
    function field(id, label, input) {
      var err = h("p", { class: "field-error", id: id + "-err", "aria-live": "polite" });
      input.setAttribute("id", id);
      input.setAttribute("aria-describedby", id + "-err");
      return { wrap: h("div", { class: "field" }, h("label", { for: id }, label), input, err), input: input, err: err };
    }
    var fName = field("f-name", t("contact.name"), h("input", { type: "text", name: "name", autocomplete: "name", maxlength: "80", required: true }));
    var fEmail = field("f-email", t("contact.email"), h("input", { type: "email", name: "email", autocomplete: "email", maxlength: "120", required: true }));
    var fMsg = field("f-msg", t("contact.message"), h("textarea", { name: "message", rows: "5", maxlength: "2000", required: true }));
    var consent = h("input", { type: "checkbox", id: "f-consent", "aria-describedby": "f-consent-err" });
    var consentErr = h("p", { class: "field-error", id: "f-consent-err", "aria-live": "polite" });

    function validate() {
      var ok = true;
      function set(f, msg) {
        f.err.textContent = msg || "";
        f.input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg) ok = false;
      }
      var name = fName.input.value.trim();
      var email = fEmail.input.value.trim();
      var msg = fMsg.input.value.trim();
      set(fName, name.length < 2 ? t("contact.errors.nameRequired") : "");
      set(fEmail, /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(email) ? "" : t("contact.errors.emailInvalid"));
      set(fMsg, msg.length < 10 ? t("contact.errors.messageShort") : msg.length > 2000 ? t("contact.errors.messageLong") : "");
      consentErr.textContent = consent.checked ? "" : t("contact.errors.consentRequired");
      if (!consent.checked) ok = false;
      return ok;
    }

    var form = h("form", { class: "contact-form plaque reveal", novalidate: true, "aria-labelledby": "form-title",
      onsubmit: function (ev) {
        ev.preventDefault();
        status.textContent = "";
        if (!validate()) {
          var bad = form.querySelector('[aria-invalid="true"]') || (consent.checked ? null : consent);
          if (bad) bad.focus();
          return;
        }
        if (!SITE.contact.email) { status.textContent = t("contact.errors.noRecipient"); return; }
        var subject = "Website message from " + fName.input.value.trim();
        var body = fMsg.input.value.trim() + "\n\n- " + fName.input.value.trim() + " <" + fEmail.input.value.trim() + ">";
        window.location.href = "mailto:" + SITE.contact.email +
          "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        status.textContent = t("contact.success");
      } },
      h("h2", { id: "form-title" }, t("contact.formTitle")),
      h("p", { class: "plaque-meta" }, t("contact.formNote")),
      fName.wrap, fEmail.wrap, fMsg.wrap,
      h("div", { class: "field check" }, consent, h("label", { for: "f-consent" }, t("contact.consent")), consentErr),
      h("button", { type: "submit", class: "pill solid" }, t("contact.send")),
      status);
    return form;
  }

  function renderNotFound() {
    var main = document.getElementById("main");
    main.innerHTML = "";
    append(main, [roomHead("notfound"), backLink()]);
    observeReveals();
  }

  function backLink() {
    if (page === "home") return null;
    return h("p", { class: "back" }, h("a", { href: link("index.html") }, "← " + t("ui.back")));
  }

  /* ---------------------------------------------------------------- animations */

  var observer = null;
  function observeReveals() {
    var els = document.querySelectorAll(".reveal:not(.shown)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("shown"); }); return; }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("shown"); observer.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
    }
    els.forEach(function (el) { observer.observe(el); });
  }

  /* -------------------------------------------------------------------- start */

  var renderers = {
    home: renderHome, education: renderEducation, activities: renderActivities,
    projects: renderProjects, plans: renderPlans, contact: renderContact, notfound: renderNotFound
  };

  function render() {
    setMeta();
    renderHeader();
    (renderers[page] || renderNotFound)();
    renderFooter();
  }

  try {
    render();
  } catch (err) {
    // Graceful failure: keep the page readable if something unexpected breaks.
    var main = document.getElementById("main");
    if (main) main.innerHTML = '<p class="lead">Sorry - something went wrong. Please reload the page. / Кешіріңіз, қате шықты. / Извините, произошла ошибка.</p>';
    if (window.console) console.error(err);
  }
})();