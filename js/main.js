/* Builds the page from js/data.js and adds navigation behaviour. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var P = D.profile;
  document.documentElement.classList.add("js");

  /* small DOM helper */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var kids = [].concat(arguments[i]);
      kids.forEach(function (c) {
        if (c === null || c === undefined) return;
        el.appendChild(c.nodeType ? c : document.createTextNode(c));
      });
    }
    return el;
  }
  var $ = function (id) { return document.getElementById(id); };
  var ext = function (url) { return { href: url, target: "_blank", rel: "noopener noreferrer" }; };

  /* ---- Hero / about ---- */
  $("intro").textContent = P.intro;
  D.about.forEach(function (t) { $("about-text").appendChild(h("p", { text: t })); });
  var dl = h("dl");
  [["Role", P.role], ["Location", P.location], ["Availability", P.availability], ["Looking for", "Web Development Internship"]].forEach(function (r) {
    dl.appendChild(h("div", {}, h("dt", { text: r[0] }), h("dd", { text: r[1] })));
  });
  $("facts").appendChild(dl);

  /* ---- Skills ---- */
  D.skills.forEach(function (s) {
    var meter = h("div", { class: "meter", role: "img", "aria-label": s.name + ": level " + s.level + " of 5" });
    for (var i = 1; i <= 5; i++) meter.appendChild(h("span", { class: i <= s.level ? "on" : "" }));
    $("skills-grid").appendChild(
      h("article", { class: "skill glass reveal" },
        h("div", { class: "skill-top" }, h("div", { class: "skill-tag", "aria-hidden": "true", text: s.tag }), h("h3", { text: s.name })),
        meter,
        h("p", { class: "skill-label", text: s.label })
      )
    );
  });
  D.learning.forEach(function (l) { $("learning-list").appendChild(h("li", { text: l })); });

  /* ---- Projects ---- */
  var cats = [["all", "All"], ["web", "Web"], ["ai", "AI & Data"], ["concept", "Concepts"]];
  var present = {};
  D.projects.forEach(function (p) { present[p.category] = true; });
  cats.forEach(function (c, idx) {
    if (c[0] !== "all" && !present[c[0]]) return;
    $("filters").appendChild(h("button", { class: "filter", type: "button", "data-f": c[0], "aria-pressed": idx === 0 ? "true" : "false", text: c[1] }));
  });

  D.projects.forEach(function (p, i) {
    var shot = h("div", { class: "shot" });
    if (p.image) {
      shot.appendChild(h("img", { src: p.image, alt: "Screenshot of " + p.title, loading: "lazy", width: "640", height: "360" }));
    } else {
      shot.appendChild(
        h("div", { class: "mock", style: "--h:" + ((i * 47 + 230) % 360), "aria-hidden": "true" },
          h("div", { class: "mock-bar" }, h("i"), h("i"), h("i"), h("div", { class: "mock-url" })),
          h("div", { class: "mock-body" },
            h("div", { class: "mock-lines" }, h("b"), h("b"), h("b"), h("em")),
            h("div", { class: "mock-art" })
          )
        )
      );
    }
    shot.appendChild(h("span", { class: "status " + p.status.toLowerCase(), text: p.status }));

    var btns = [];
    if (p.live) btns.push(h("a", Object.assign({ class: "btn primary sm" }, ext(p.live)), "Live Demo"));
    if (p.github) btns.push(h("a", Object.assign({ class: "btn ghost sm" }, ext(p.github)), "GitHub"));

    $("projects-grid").appendChild(
      h("article", { class: "card glass reveal", "data-cat": p.category },
        shot,
        h("div", { class: "card-body" },
          h("div", {}, h("h3", { text: p.title }), h("p", { class: "period", text: p.period })),
          h("p", { class: "sum", text: p.summary }),
          h("ul", { class: "feat" }, p.features.map(function (f) { return h("li", { text: f }); })),
          h("div", { class: "chips" }, p.tech.map(function (t) { return h("span", { class: "chip", text: t }); })),
          btns.length ? h("div", { class: "card-btns" }, btns) : null
        )
      )
    );
  });

  $("filters").addEventListener("click", function (e) {
    var b = e.target.closest(".filter");
    if (!b) return;
    var f = b.getAttribute("data-f");
    [].forEach.call($("filters").children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    [].forEach.call($("projects-grid").children, function (card) {
      card.hidden = !(f === "all" || card.getAttribute("data-cat") === f);
    });
  });

  /* ---- What I bring / education / certs ---- */
  D.bring.forEach(function (b) {
    $("bring-grid").appendChild(h("article", { class: "bring-item glass reveal" }, h("h3", { text: b.title }), h("p", { text: b.text })));
  });
  D.education.forEach(function (e) {
    $("edu-list").appendChild(
      h("article", { class: "edu-item glass reveal" },
        h("div", {}, h("h3", { text: e.title }), h("p", { class: "place", text: e.place })),
        h("div", { class: "right" }, h("p", { class: "when", text: e.when }), h("p", { class: "note", text: e.note }))
      )
    );
  });
  D.certifications.forEach(function (c) { $("certs-list").appendChild(h("li", { text: c })); });

  /* ---- Contact ---- */
  var rows = $("contact-rows");
  function copyBtn(text) {
    var b = h("button", { class: "copy", type: "button", text: "Copy" });
    b.addEventListener("click", function () {
      var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
      try { navigator.clipboard.writeText(text).then(done, function () { b.textContent = "Select it"; }); } catch (e) { b.textContent = "Select it"; }
    });
    return b;
  }
  rows.appendChild(h("div", { class: "crow" }, h("span", { class: "l", text: "Email" }), h("a", { class: "val", href: "mailto:" + P.email, text: P.email }), copyBtn(P.email)));
  rows.appendChild(h("div", { class: "crow" }, h("span", { class: "l", text: "Phone" }), h("a", { class: "val", href: "tel:" + P.phone.replace(/[^+\d]/g, ""), text: P.phone }), copyBtn(P.phone)));
  rows.appendChild(h("div", { class: "crow" }, h("span", { class: "l", text: "LinkedIn" }), h("a", Object.assign({ class: "val" }, ext(P.linkedin)), P.linkedin.replace("https://www.", ""))));
  rows.appendChild(h("div", { class: "crow" }, h("span", { class: "l", text: "GitHub" }), h("a", Object.assign({ class: "val" }, ext(P.github)), P.github.replace("https://", ""))));
  $("contact-btn").setAttribute("href", "mailto:" + P.email + "?subject=" + encodeURIComponent("Web Development Internship"));

  $("foot-name").textContent = P.name;
  $("foot-year").textContent = new Date().getFullYear();

  /* ---- Navigation behaviour ---- */
  var nav = $("nav"), burger = $("burger");
  function setOpen(o) { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o ? "true" : "false"); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); }
  burger.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  $("menu").addEventListener("click", function (e) { if (e.target.tagName === "A") setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("scroll", function () { nav.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  if ("IntersectionObserver" in window) {
    var links = {};
    [].forEach.call(document.querySelectorAll(".menu a[href^='#']"), function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle("active", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    [].forEach.call(document.querySelectorAll("main section[id]"), function (s) { spy.observe(s); });

    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { rev.observe(el); });
  } else {
    [].forEach.call(document.querySelectorAll(".reveal"), function (el) { el.classList.add("in"); });
  }
})();
