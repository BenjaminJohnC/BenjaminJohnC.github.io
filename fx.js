(function () {
  var S = window.SITE, view = document.body.dataset.view;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.getElementById("root");
  if (!root) return;

  /* scroll progress line */
  var prog = document.createElement("div"); prog.className = "prog"; document.body.appendChild(prog);

  /* scattered code fragments, with larger blocks down the empty margins */
  var frags = S.frags[view], layer = document.createElement("div");
  var leftSide = [-1, 4, 1, 6], rightSide = [66, 72, 62, 76];
  layer.className = "frags"; layer.setAttribute("aria-hidden", "true");
  frags.forEach(function (lines, i) {
    var p = document.createElement("pre"), side = i % 2, k = Math.floor(i / 2) % 4;
    p.className = "frag" + (lines.length >= 7 ? " lg" : "") + (i % 3 === 1 ? " hl" : "");
    p.textContent = lines.join("\n");
    p.style.left = (side ? rightSide[k] : leftSide[k]) + "%";
    p.style.top = (4 + (i * 90) / frags.length) + "%";
    p.dataset.s = (0.03 + (i % 3) * 0.025).toFixed(3);
    layer.appendChild(p);
  });
  document.body.insertBefore(layer, document.body.firstChild);
  var items = layer.querySelectorAll(".frag"), hero = root.querySelector(".hero"), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      if (!reduce) {
        items.forEach(function (el) { el.style.transform = "translateY(" + (-y * el.dataset.s) + "px)"; });
        if (hero) hero.style.setProperty("--gy", (y * 0.12) + "px");
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* reveal, dimension lines, roadmap and count-up */
  var targets = root.querySelectorAll(".card,.job,.dim,.pipe,.cyc,.about,.sec h2,.sec>.wrap>dl");
  targets.forEach(function (el, i) { if (!el.classList.contains("cyc")) { el.classList.add("rv"); el.style.transitionDelay = ((i % 4) * 70) + "ms"; } });
  function count(el) {
    var m = el.textContent.match(/[\d,]+/); if (!m || reduce) return;
    var end = parseInt(m[0].replace(/,/g, ""), 10), start = null, txt = el.textContent;
    (function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / 900, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = txt.replace(m[0], v.toLocaleString("en-US"));
      if (p < 1) requestAnimationFrame(frame); else el.textContent = txt;
    })(performance.now());
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        if (e.target.classList.contains("dim")) count(e.target.querySelector("strong"));
      });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { io.observe(el); });
    /* highlight the nav link of the section in view */
    var links = {}; root.querySelectorAll(".links a[href^='#']").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io3 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || !links[e.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); });
        links[e.target.id].classList.add("on");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    root.querySelectorAll(".sec").forEach(function (el) { io3.observe(el); });
  } else { targets.forEach(function (el) { el.classList.add("in"); }); }

  /* sideways scroll buttons */
  root.querySelectorAll(".hs").forEach(function (hs) {
    var strip = hs.querySelector(".sheets"), nav = hs.querySelector(".hnav");
    if (strip && nav) nav.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      strip.scrollBy({ left: Number(b.dataset.d) * strip.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* stack filter (engineer view) */
  var work = root.querySelector("#work h2");
  if (work) {
    var keys = ["React", "Motoko", "Rust", "PHP", "Angular"], sheets = root.querySelectorAll(".sheet");
    work.insertAdjacentHTML("afterend", '<div class="chips" role="group" aria-label="Filter projects by technology"><button class="chip" aria-pressed="true" data-k="">All</button>' + keys.map(function (k) { return '<button class="chip" aria-pressed="false" data-k="' + k + '">' + k + "</button>"; }).join("") + "</div>");
    root.querySelector(".chips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      root.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      sheets.forEach(function (sh) { var st = sh.querySelector(".meta td"); sh.hidden = !!b.dataset.k && !(st && st.textContent.indexOf(b.dataset.k) > -1); });
    });
  }
})();
