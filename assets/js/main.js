/* =====================================================================
   HAPPY TEA – MAIN SCRIPT
   You normally do NOT need to edit this file.
   Business details → assets/js/config.js
   Menu             → assets/data/menu.js
   Outlets          → assets/data/stores.js
   Guest reviews    → assets/data/reviews.js
   ===================================================================== */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  var CONFIG = window.HAPPYTEA_CONFIG || {};
  var CONTACT = CONFIG.contact || {};
  var MENU = window.HAPPYTEA_MENU || { categories: [], items: [] };
  var STORES = window.HAPPYTEA_STORES || [];
  var REVIEWS = window.HAPPYTEA_REVIEWS || [];

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(url) { return /^https?:\/\//i.test(String(url || "").trim()) ? String(url).trim() : ""; }
  function digits(str) { return String(str || "").replace(/[^\d+]/g, ""); }
  function mapsSearch(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function mapsDirections(q) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q); }
  function mapsEmbed(q) { return "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=15&output=embed"; }
  function whatsappUrl(number, message) {
    var n = String(number || "").replace(/\D/g, "");
    return n ? "https://wa.me/" + n + (message ? "?text=" + encodeURIComponent(message) : "") : "";
  }

  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
  };

  var SOCIAL_ICONS = {
    instagram: { label: "Instagram", svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' },
    facebook: { label: "Facebook", svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>' },
    youtube: { label: "YouTube", svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/></svg>' },
    linkedin: { label: "LinkedIn", svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>' },
    x: { label: "X (Twitter)", svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.3l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>' }
  };

  /* ---------- reveal-on-scroll observer ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;

  function observeReveal(ctx) {
    $all(".reveal:not(.is-visible)", ctx).forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  }

  /* ---------- header shadow on scroll ---------- */
  var header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile navigation ---------- */
  var toggle = $(".nav-toggle");
  var nav = $("#site-nav");
  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
    $all("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1080px)").addEventListener("change", function (e) { if (e.matches) setNav(false); });
  }

  /* ---------- business details from config.js ---------- */
  function setPlaceholder(el, fallback) {
    el.textContent = el.getAttribute("data-placeholder") || fallback;
    el.classList.add("is-placeholder");
    if (el.tagName === "A") { el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); }
  }
  $all("[data-contact]").forEach(function (el) {
    var key = el.getAttribute("data-contact");
    var keepText = el.hasAttribute("data-keep-text");
    switch (key) {
      case "phone":
        if (!CONTACT.phone) return setPlaceholder(el, "[Phone number – to be added]");
        el.href = "tel:" + digits(CONTACT.phone);
        if (!keepText) el.textContent = CONTACT.phoneDisplay || CONTACT.phone;
        break;
      case "email":
        if (!CONTACT.email) return setPlaceholder(el, "[Email address – to be added]");
        el.href = "mailto:" + CONTACT.email;
        if (!keepText) el.textContent = CONTACT.email;
        break;
      case "whatsapp":
        /* No WhatsApp number yet: hide the whole line (it reappears once a number is set in config.js). */
        if (!CONTACT.whatsapp) { var waItem = el.closest("li") || el; waItem.parentNode.removeChild(waItem); return; }
        el.href = whatsappUrl(CONTACT.whatsapp, CONTACT.whatsappMessage);
        el.target = "_blank"; el.rel = "noopener";
        if (!keepText) el.textContent = "+" + String(CONTACT.whatsapp).replace(/\D/g, "");
        break;
      case "address":
        if (!CONTACT.address) return setPlaceholder(el, "[Business address – to be added]");
        el.textContent = CONTACT.address;
        break;
      case "hours":
        if (!CONTACT.hours) return setPlaceholder(el, "[Opening hours – to be added]");
        el.textContent = CONTACT.hours;
        break;
      case "maps":
        el.href = mapsSearch(CONTACT.mapsQuery || CONTACT.address || "Chennai");
        el.target = "_blank"; el.rel = "noopener";
        break;
    }
  });

  var contactMap = $("#contact-map");
  if (contactMap) contactMap.src = mapsEmbed(CONTACT.mapsQuery || CONTACT.address || "Chennai, Tamil Nadu");

  /* ---------- social links ---------- */
  $all("[data-social-list]").forEach(function (list) {
    var social = CONFIG.social || {};
    var html = "";
    Object.keys(SOCIAL_ICONS).forEach(function (k) {
      var url = safeUrl(social[k]);
      if (!url) return;
      html += '<li><a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="Happy Tea on ' + SOCIAL_ICONS[k].label + '">' + SOCIAL_ICONS[k].svg + "</a></li>";
    });
    if (html) { list.innerHTML = html; }
    else {
      /* No social links yet: hide the list and its "Follow" heading (they reappear once links are set in config.js). */
      var prev = list.previousElementSibling;
      if (prev && /^H[2-6]$/.test(prev.tagName)) prev.parentNode.removeChild(prev);
      list.parentNode.removeChild(list);
    }
  });

  /* ---------- floating WhatsApp button ---------- */
  if (CONTACT.whatsapp) {
    var wa = document.createElement("a");
    wa.className = "whatsapp-float is-visible";
    wa.href = whatsappUrl(CONTACT.whatsapp, CONTACT.whatsappMessage);
    wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("aria-label", "Chat with Happy Tea on WhatsApp");
    wa.innerHTML = ICONS.whatsapp;
    document.body.appendChild(wa);
  }

  /* ---------- footer year ---------- */
  $all("[data-year]").forEach(function (el) { el.textContent = Math.max(2027, new Date().getFullYear()); });

  /* ---------- "Last updated" (from assets/js/build-info.js) ---------- */
  var BUILD = window.HAPPYTEA_BUILD || {};
  var built = BUILD.time ? new Date(BUILD.time) : null;
  if (built && !isNaN(built)) {
    var stamp;
    try {
      stamp = built.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric",
        hour: "numeric", minute: "2-digit", hour12: true
      }) + " IST";
    } catch (err) { stamp = built.toUTCString(); }
    $all("[data-updated]").forEach(function (el) {
      el.textContent = "Last updated: " + stamp;
      if (BUILD.commit) el.title = "Version " + BUILD.commit;
      el.hidden = false;
    });
  }

  /* ---------- menu / products ---------- */
  /* Categories or items marked hidden: true in menu.js are left out everywhere. */
  var hiddenCat = {};
  MENU.categories = (MENU.categories || []).filter(function (c) {
    if (c.hidden) { hiddenCat[c.id] = true; return false; }
    return true;
  });
  MENU.items = (MENU.items || []).filter(function (i) { return !i.hidden && !hiddenCat[i.category]; });

  var catName = {};
  (MENU.categories || []).forEach(function (c) { catName[c.id] = c.name; });

  function formatPrice(p) {
    if (p === null || p === undefined || p === "") return "";
    var n = Number(p);
    return isNaN(n) ? esc(p) : "₹" + n.toLocaleString("en-IN");
  }
  function productCard(item) {
    var price = formatPrice(item.price);
    return '<article class="product-card reveal">' +
      '<div class="product-media"><img src="' + esc(item.image) + '" alt="' + esc(item.alt || item.name) + '" width="600" height="600" loading="lazy" decoding="async"></div>' +
      '<div class="product-body">' +
        '<span class="product-cat">' + esc(catName[item.category] || item.category) + "</span>" +
        "<h3>" + esc(item.name) + "</h3>" +
        "<p>" + esc(item.description) + "</p>" +
        (price ? '<div class="price">' + price + "</div>" : "") +
      "</div></article>";
  }

  var featuredGrid = $("#featured-grid");
  if (featuredGrid) {
    var featured = (MENU.items || []).filter(function (i) { return i.featured; }).slice(0, 6);
    featuredGrid.innerHTML = featured.map(productCard).join("");
  }

  var menuGrid = $("#menu-grid");
  if (menuGrid) {
    var filterWrap = $("#menu-filters");
    var searchInput = $("#menu-search");
    var activeCat = "all";

    var params = new URLSearchParams(window.location.search);
    if (params.get("category") && catName[params.get("category")]) activeCat = params.get("category");

    if (filterWrap) {
      var cats = [{ id: "all", name: "All" }].concat(MENU.categories || []);
      filterWrap.innerHTML = cats.map(function (c) {
        return '<li><button type="button" class="filter-btn" data-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === activeCat) + '">' + esc(c.name) + "</button></li>";
      }).join("");
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        activeCat = btn.getAttribute("data-cat");
        $all(".filter-btn", filterWrap).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        renderMenu();
      });
    }
    if (searchInput) searchInput.addEventListener("input", renderMenu);

    function renderMenu() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var items = (MENU.items || []).filter(function (i) {
        var inCat = activeCat === "all" || i.category === activeCat;
        var inSearch = !q || (i.name + " " + i.description + " " + (catName[i.category] || "")).toLowerCase().indexOf(q) > -1;
        return inCat && inSearch;
      });
      menuGrid.innerHTML = items.length ? items.map(productCard).join("")
        : '<p class="empty-state">No items match your search. Try another word or category.</p>';
      var status = $("#menu-status");
      if (status) status.textContent = items.length + (items.length === 1 ? " item" : " items") + " shown";
      observeReveal(menuGrid);
    }
    renderMenu();
  }

  /* ---------- stores ---------- */
  function orderButtons(s) {
    var sw = safeUrl(s.swiggy), zo = safeUrl(s.zomato);
    return (sw
      ? '<a class="btn btn--sm btn--swiggy" href="' + esc(sw) + '" target="_blank" rel="noopener">Order on Swiggy<span class="visually-hidden"> from ' + esc(s.name) + " (opens in new tab)</span></a>"
      : '<span class="btn btn--sm btn--swiggy" aria-disabled="true">Swiggy – coming soon</span>') +
      (zo
      ? '<a class="btn btn--sm btn--zomato" href="' + esc(zo) + '" target="_blank" rel="noopener">Order on Zomato<span class="visually-hidden"> from ' + esc(s.name) + " (opens in new tab)</span></a>"
      : '<span class="btn btn--sm btn--zomato" aria-disabled="true">Zomato – coming soon</span>');
  }
  function storeQuery(s) { return s.mapsQuery || [s.name, s.address, s.city].filter(Boolean).join(", "); }
  function storePhone(s) {
    return s.phone
      ? '<a href="tel:' + esc(digits(s.phone)) + '">' + esc(s.phoneDisplay || s.phone) + "</a>"
      : '<span class="is-placeholder">[Phone number – to be added]</span>';
  }
  function starRow(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= Math.round(n) ? "on" : "off") + '">★</span>';
    return '<span class="stars" aria-hidden="true">' + out + "</span>";
  }
  function storeRating(s) {
    if (!s.googleRating || !s.googleReviews) return "";
    var link = safeUrl(s.mapsUrl) || mapsSearch(storeQuery(s));
    return '<a class="store-rating" href="' + esc(link) + '" target="_blank" rel="noopener">' + starRow(s.googleRating) +
      "<strong>" + esc(Number(s.googleRating).toFixed(1)) + "</strong> · " + esc(s.googleReviews) + " Google reviews" +
      '<span class="visually-hidden"> for ' + esc(s.name) + " (opens Google Maps in a new tab)</span></a>";
  }
  function storeCard(s, withMapButton) {
    var mapsLink = safeUrl(s.mapsUrl) || mapsSearch(storeQuery(s));
    return '<article class="store-card reveal' + (s.photo ? " has-photo" : "") + '" data-store="' + esc(s.id) + '">' +
      (s.photo ? '<img class="store-photo" src="' + esc(s.photo) + '" alt="' + esc(s.photoAlt || s.name) + '" width="740" height="416" loading="lazy">' : "") +
      "<h3>" + esc(s.name) + (s.placeholder ? ' <span class="badge">Sample – replace</span>' : "") + "</h3>" +
      '<p class="store-area">' + esc([s.area, s.city].filter(Boolean).join(", ")) + "</p>" +
      storeRating(s) +
      '<ul class="store-meta">' +
        "<li>" + ICONS.pin + '<span' + (s.placeholder ? ' class="is-placeholder"' : "") + ">" + esc(s.address) + "</span></li>" +
        "<li>" + ICONS.phone + storePhone(s) + "</li>" +
        "<li>" + ICONS.clock + '<span' + (s.placeholder ? ' class="is-placeholder"' : "") + ">" + esc(s.hours) + "</span></li>" +
      "</ul>" +
      '<div class="store-actions">' +
        '<a class="btn btn--sm btn--primary" href="' + esc(mapsDirections(storeQuery(s))) + '" target="_blank" rel="noopener">' + ICONS.nav + "Directions</a>" +
        (withMapButton
          ? '<button type="button" class="btn btn--sm btn--outline" data-show-map="' + esc(s.id) + '">' + ICONS.map + "Show on map</button>"
          : '<a class="btn btn--sm btn--outline" href="' + esc(mapsLink) + '" target="_blank" rel="noopener">' + ICONS.map + "Google Maps</a>") +
        orderButtons(s) +
      "</div></article>";
  }

  var storeList = $("#store-list");
  if (storeList) {
    var storeSearch = $("#store-search");
    var citySelect = $("#store-city");
    var mapFrame = $("#store-map-frame");
    var count = $("#store-count");

    if (citySelect) {
      var cities = STORES.map(function (s) { return s.city; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }).sort();
      citySelect.innerHTML = '<option value="">All cities</option>' + cities.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
      citySelect.addEventListener("change", renderStores);
    }
    if (storeSearch) storeSearch.addEventListener("input", renderStores);

    function showOnMap(id, scroll) {
      var s = STORES.filter(function (x) { return x.id === id; })[0];
      if (!s || !mapFrame) return;
      mapFrame.src = mapsEmbed(storeQuery(s));
      mapFrame.title = "Map showing " + s.name;
      $all(".store-card", storeList).forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-store") === id); });
      if (scroll && window.innerWidth < 1000) mapFrame.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    storeList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-show-map]");
      if (btn) showOnMap(btn.getAttribute("data-show-map"), true);
    });

    function renderStores() {
      var q = storeSearch ? storeSearch.value.trim().toLowerCase() : "";
      var city = citySelect ? citySelect.value : "";
      var list = STORES.filter(function (s) {
        var text = [s.name, s.area, s.city, s.address].join(" ").toLowerCase();
        return (!city || s.city === city) && (!q || text.indexOf(q) > -1);
      });
      storeList.innerHTML = list.length ? list.map(function (s) { return storeCard(s, true); }).join("")
        : '<p class="empty-state">No outlets match your search yet.</p>';
      if (count) count.textContent = list.length + (list.length === 1 ? " outlet" : " outlets") + " found";
      if (list.length) showOnMap(list[0].id, false);
      observeReveal(storeList);
    }
    renderStores();

    /* Structured data for real (non-placeholder) outlets */
    var real = STORES.filter(function (s) { return !s.placeholder; });
    if (real.length) {
      var ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": real.map(function (s) {
          var o = {
            "@type": "CafeOrCoffeeShop",
            "name": s.name,
            "address": { "@type": "PostalAddress", "streetAddress": s.address, "addressLocality": s.city, "addressRegion": "Tamil Nadu", "addressCountry": "IN" },
            "servesCuisine": ["Coffee", "Tea", "Snacks"],
            "brand": { "@type": "Brand", "name": "Happy Tea" }
          };
          if (s.phone) o.telephone = s.phone;
          if (safeUrl(s.mapsUrl)) o.hasMap = s.mapsUrl;
          return o;
        })
      });
      document.head.appendChild(ld);
    }
  }

  var orderGrid = $("#order-grid");
  if (orderGrid) {
    orderGrid.innerHTML = STORES.length ? STORES.map(function (s) {
      return '<article class="card order-card reveal">' +
        "<h3>" + esc(s.name) + (s.placeholder ? ' <span class="badge">Sample – replace</span>' : "") + "</h3>" +
        '<p class="store-area">' + esc([s.area, s.city].filter(Boolean).join(", ")) + "</p>" +
        '<p' + (s.placeholder ? ' class="is-placeholder"' : "") + ">" + esc(s.address) + "</p>" +
        '<div class="store-actions">' + orderButtons(s) + "</div></article>";
    }).join("") : '<p class="empty-state">Online ordering outlets will be listed here soon.</p>';
  }

  var storeTeaser = $("#store-teaser");
  if (storeTeaser) {
    storeTeaser.innerHTML = STORES.slice(0, 3).map(function (s) { return storeCard(s, false); }).join("");
  }

  /* ---------- guest reviews ---------- */
  var reviewGrid = $("#review-grid");
  if (reviewGrid) {
    var storeById = {};
    STORES.forEach(function (s) { storeById[s.id] = s; });
    reviewGrid.innerHTML = REVIEWS.map(function (r) {
      var s = storeById[r.store] || {};
      var link = safeUrl(s.mapsUrl);
      return '<figure class="review-card reveal">' +
        (r.stars ? '<div class="review-stars">' + starRow(r.stars) + '<span class="visually-hidden">' + esc(r.stars) + " out of 5 stars</span></div>" : "") +
        "<blockquote><p>“" + esc(r.text) + "”</p></blockquote>" +
        "<figcaption><strong>" + esc(r.name || "Google reviewer") + "</strong>" +
        "<span>" + (s.area ? esc(s.area) + " outlet · " : "") +
        (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">Google review<span class="visually-hidden"> (opens in a new tab)</span></a>' : "Google review") +
        "</span></figcaption></figure>";
    }).join("");
    observeReveal(reviewGrid);

    var ratingWrap = $("#rating-summary");
    if (ratingWrap) {
      ratingWrap.innerHTML = STORES.filter(function (s) { return s.googleRating; }).map(function (s) {
        return '<li><span class="rating-outlet">' + esc(s.area) + "</span>" + storeRating(s) + "</li>";
      }).join("");
    }
  }

  /* ---------- franchise earnings example (revenue share from config.js) ---------- */
  var calc = $("[data-earnings-calc]");
  if (calc) {
    var FR = CONFIG.franchise || {};
    var lo = Number(FR.revenueShareMin) > 0 ? Number(FR.revenueShareMin) : null;
    var hi = Number(FR.revenueShareMax) > 0 ? Number(FR.revenueShareMax) : lo;
    if (!lo) lo = hi;
    var days = Number(FR.daysPerMonth) > 0 ? Number(FR.daysPerMonth) : 30;
    var PH = '<span class="is-placeholder">[share % – to be added]</span>';
    var inr = function (n) { return "₹" + Math.round(n).toLocaleString("en-IN"); };
    var at = function (n, p) { return p ? inr(n * p / 100) : PH; };
    var range = function (n) { return !lo ? PH : (lo === hi ? inr(n * lo / 100) : inr(n * lo / 100) + " – " + inr(n * hi / 100)); };
    var slider = $("#calc-sales", calc), out = $("#calc-sales-out", calc);
    var field = function (k) { return $('[data-calc="' + k + '"]'); };
    var setText = function (k, v) { var el = field(k); if (el) el.textContent = v; };

    if (FR.sliderMin) slider.min = FR.sliderMin;
    if (FR.sliderMax) slider.max = FR.sliderMax;
    if (FR.sliderStep) slider.step = FR.sliderStep;
    if (FR.sliderStart) slider.value = FR.sliderStart;
    setText("min", inr(slider.min));
    setText("max", inr(slider.max));
    setText("days", days);
    field("pct").innerHTML = !lo ? PH : (lo === hi ? esc(lo) + "%" : esc(lo) + "% to " + esc(hi) + "%");
    setText("lo-label", lo ? "(at " + lo + "%)" : "");
    setText("hi-label", hi ? "(at " + hi + "%)" : "");
    setText("th-lo", lo ? "At " + lo + "% / month" : "Your share / month");
    setText("th-hi", hi ? "At " + hi + "% / month" : "");
    if (lo === hi) { var hiRow = field("share-hi"); if (hiRow) hiRow.parentNode.style.display = "none"; }

    var inv = Number(FR.exampleInvestment) > 0 ? Number(FR.exampleInvestment) : null;
    var invLabel = FR.exampleInvestmentLabel || (inv ? inr(inv) : "");
    $all("[data-calc-inv]").forEach(function (el) { el.textContent = invLabel; });
    function roiPct(monthly, p) { return Math.round(monthly * 12 * p / 100 / inv * 1000) / 10; }
    function payback(monthly, p) {
      var months = Math.ceil(inv / (monthly * p / 100)), yrs = Math.round(months / 12 * 10) / 10;
      return '<span class="pb-months">' + months + " months (</span>" + yrs + ' yrs<span class="pb-months">)</span>';
    }
    var two = function (fn, m) {
      if (hi === lo) return '<span class="dual-single">' + fn(m, lo) + "</span>";
      return '<span class="dual"><b>' + esc(lo) + "%</b> " + fn(m, lo) + "</span>" +
        (hi !== lo ? '<span class="dual"><b>' + esc(hi) + "%</b> " + fn(m, hi) + "</span>" : "");
    };
    if (!inv || !lo) {
      ["roi", "payback"].forEach(function (k) { var el = field(k); if (el) el.parentNode.style.display = "none"; });
    }

    function updateCalc() {
      var daily = Number(slider.value), monthly = daily * days;
      out.textContent = inr(daily);
      slider.style.setProperty("--fill", ((daily - slider.min) / (slider.max - slider.min) * 100) + "%");
      setText("monthly", inr(monthly));
      field("share-lo").innerHTML = at(monthly, lo);
      field("share-hi").innerHTML = at(monthly, hi);
      field("yearly").innerHTML = range(monthly * 12);
      if (inv && lo) {
        field("roi").innerHTML = roiPct(monthly, lo) + "%" + (hi !== lo ? " – " + roiPct(monthly, hi) + "%" : "");
        field("payback").innerHTML = two(payback, monthly);
      }
      field("worked").innerHTML = "Example: " + inr(daily) + " a day × " + days + " days = <strong>" + inr(monthly) +
        "</strong> in monthly sales. " + (lo
          ? "At " + esc(lo) + "% you earn <strong>" + at(monthly, lo) + "</strong>" +
            (hi !== lo ? ", and at " + esc(hi) + "% you earn <strong>" + at(monthly, hi) + "</strong>" : "") + " that month."
          : "Your share is that amount × your revenue share %.");
    }
    slider.addEventListener("input", updateCalc);
    updateCalc();

    var tbody = field("table");
    if (tbody) {
      tbody.innerHTML = (FR.exampleDailySales || []).map(function (d) {
        var m = d * days;
        return "<tr><td>" + inr(d) + "</td><td>" + inr(m) + "</td><td>" + two(at, m) + "</td><td>" +
          (inv && lo ? two(function (mm, p) { return roiPct(mm, p) + "%"; }, m) : "–") + "</td><td>" +
          (inv && lo ? two(payback, m) : "–") + "</td></tr>";
      }).join("");
    }
  }
  /* ---------- forms ---------- */
  /* Every real access key in config.js (each key delivers to its own inbox). */
  function formKeys() {
    var f = CONFIG.forms || {};
    var list = [].concat(f.accessKeys || [], f.accessKey || []);
    return list.filter(function (k, i) {
      return typeof k === "string" && k.trim() && k.indexOf("YOUR_") !== 0 && list.indexOf(k) === i;
    });
  }
  function formReady() {
    return !!((CONFIG.forms || {}).endpoint && formKeys().length);
  }
  function showStatus(el, type, msg) {
    el.className = "form-status is-visible is-" + type;
    el.textContent = msg;
  }

  $all("form.js-form").forEach(function (form) {
    var status = $(".form-status", form);
    var submit = $("[type=submit]", form);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      if (!formReady()) {
        showStatus(status, "info",
          "Sorry, your enquiry has not been sent. Online enquiries are not switched on yet.");
        return;
      }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      if (data.botcheck) return; // spam bot filled the hidden field
      delete data.botcheck;

      data.subject = form.getAttribute("data-subject") || "New enquiry – Happy Tea website";
      data.from_name = "Happy Tea Website";
      if (data.email) data.replyto = data.email;

      submit.classList.add("is-loading");
      submit.setAttribute("aria-busy", "true");
      showStatus(status, "info", "Sending your enquiry…");

      /* Send the same enquiry once per access key, so it reaches every inbox.
         It counts as sent if at least one inbox received it. */
      function sendTo(key) {
        var payload = {};
        Object.keys(data).forEach(function (k) { payload[k] = data[k]; });
        payload.access_key = key;
        return fetch(CONFIG.forms.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json().then(function (j) { return r.ok && j && j.success !== false; }); })
          .catch(function () { return false; });
      }

      Promise.all(formKeys().map(sendTo))
        .then(function (results) {
          if (results.indexOf(true) !== -1) {
            showStatus(status, "success", "Thank you! Your enquiry has been sent. Our team will get back to you soon.");
            form.reset();
          } else {
            throw new Error("Submission failed");
          }
        })
        .catch(function () {
          showStatus(status, "error", "Sorry, your enquiry could not be sent. Please try again in a moment.");
        })
        .then(function () {
          submit.classList.remove("is-loading");
          submit.removeAttribute("aria-busy");
        });
    });
  });

  /* ---------- reveal on scroll (all static content) ---------- */
  observeReveal(document);
})();
