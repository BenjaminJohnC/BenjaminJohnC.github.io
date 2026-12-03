(function () {
  var S = window.SITE, P = S.person, view = document.body.dataset.view, V = S[view], eng = view === "eng";
  var root = document.getElementById("root");

  function ph(t) { return '<div class="ph" role="img" aria-label="' + t + '"><i></i><i></i><i></i><b>' + t + "</b></div>"; }
  function media(src, alt, title) { return src ? '<img src="' + src + '" alt="' + (alt || title) + '" loading="lazy">' : ph(title); }
  var screen = '<svg class="art" viewBox="0 0 320 180" role="img" aria-label="Illustration of a laptop showing code"><rect x="60" y="14" width="200" height="124" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 150h260l-14 16H44z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M82 40h70M82 58h110M96 76h86M96 94h120M82 112h54" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
  function sec(id, title, inner, bg) { return '<section class="sec' + (bg ? " bgimg" : "") + '" id="' + id + '"' + (bg ? ' style="--bg:url(\'' + bg + '\')"' : "") + '><div class="wrap"><h2>' + title + "</h2>" + inner + "</div></section>"; }
  function link(t, u) { return u ? '<a href="' + u + '">' + t + "</a>" : t; }

  var nav = '<nav class="bar"><div class="wrap in"><a class="brand" href="#top">' + P.name + '</a><div class="links">' +
    (eng ? '<a href="#impact">Impact</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a><a class="alt" href="community.html">Community work</a>'
         : '<a href="#numbers">Results</a><a href="#field">Field work</a><a href="#engineering">Engineering</a><a href="#contact">Contact</a><a class="alt" href="index.html">Engineering work</a>') +
    '</div><a class="btn sm primary" href="mailto:' + P.email + '">Email me</a></div></nav>';

  var rows = [["Role", V.role], ["Based in", P.location], [V.worksLabel, V.works], ["Studying", "BSc Mechanical Engineering, Obafemi Awolowo University (2028)"]]
    .map(function (r) { return '<tr><th scope="row">' + r[0] + "</th><td>" + r[1] + "</td></tr>"; }).join("");
  var cv = eng ? P.cvEng : P.cvComm;
  var hero = '<header class="hero"><div class="wrap hero-grid"><div><h1>' + P.name + '</h1><p class="lede">' + V.lede + '</p><div class="actions"><a class="btn primary" href="mailto:' + P.email + '">Email me</a><a class="btn" href="' + cv + '">Download my CV</a><a class="btn" href="' + P.links.linkedin + '">LinkedIn</a></div></div>' +
    '<aside><figure class="photo" style="margin:0"><img src="' + P.headshot + '" alt="Portrait of Benjamin John"></figure><table class="titleblock">' + rows + "</table></aside></div></header>";

  function sheet(p) {
    var links = p.links ? '<div class="actions">' + p.links.map(function (l) { return '<a class="btn sm" href="' + l[1] + '">' + l[0] + "</a>"; }).join("") + "</div>" : "";
    return '<article class="sheet"><div class="media">' + media(p.img, p.t, p.t) +
      '</div><div class="pad"><h3>' + link(p.t, p.u) + "</h3><p>" + p.s + '</p><table class="meta">' + (p.use ? "<tr><th>Use case</th><td>" + p.use + "</td></tr>" : "") + (p.stack ? "<tr><th>Stack</th><td>" + p.stack + "</td></tr>" : "") + "<tr><th>Status</th><td>" + p.status + "</td></tr></table>" + (p.case ? '<details class="case"><summary>Read the case study</summary><dl>' + Object.keys(p.case).map(function (k) { return "<dt>" + k + "</dt><dd>" + p.case[k] + "</dd>"; }).join("") + "</dl></details>" : "") + links + "</div></article>";
  }
  function job(j, withArt) {
    var ph = j.photos || [], multi = ph.length > 1;
    var shot = ph.length === 1 ? '<div class="shot"><img' + (ph[0][0].indexOf("shot-") === 0 ? ' class="scr"' : "") + ' src="' + ph[0][0] + '" alt="' + ph[0][1] + '" loading="lazy"></div>' : (multi ? "" : '<div class="shot">' + screen + "</div>");
    var gal = multi ? '<div class="gallery">' + ph.map(function (p) { return '<img src="' + p[0] + '" alt="' + p[1] + '" loading="lazy">'; }).join("") + "</div>" : "";
    return '<article class="job' + (!withArt ? " plain" : multi ? " wide" : "") + '">' + (withArt ? shot : "") + "<div><h3>" + j.t + '</h3><p class="when">' + j.o + " · " + j.w + "</p><p>" + j.x + "</p>" + (withArt ? gal : "") + "</div></article>";
  }
  function cycle() {
    var R = 33, nr = 9.5, names = ["Design", "Build", "Iterate"], pts = [0, 1, 2].map(function (i) { var a = (-90 + i * 120) * Math.PI / 180; return [50 + R * Math.cos(a), 50 + R * Math.sin(a)]; }), edges = "", nodes = "";
    pts.forEach(function (p, i) {
      var q = pts[(i + 1) % 3], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
      edges += '<line x1="' + (p[0] + ux * (nr + 1.5)).toFixed(2) + '" y1="' + (p[1] + uy * (nr + 1.5)).toFixed(2) + '" x2="' + (q[0] - ux * (nr + 2.8)).toFixed(2) + '" y2="' + (q[1] - uy * (nr + 2.8)).toFixed(2) + '" marker-end="url(#ah)"/>';
      nodes += '<g class="nd"><circle cx="' + p[0].toFixed(2) + '" cy="' + p[1].toFixed(2) + '" r="' + nr + '"/><text x="' + p[0].toFixed(2) + '" y="' + p[1].toFixed(2) + '" dy=".35em" text-anchor="middle">' + names[i] + "</text></g>";
    });
    return '<svg class="cyc-svg" viewBox="0 0 100 100" role="img" aria-label="Design, Build and Iterate in a cycle around Repeat"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><g class="ring">' + edges + nodes + '</g><g class="ctr"><circle cx="50" cy="50" r="11"/><text x="50" y="50" dy=".35em" text-anchor="middle">Repeat</text></g></svg>';
  }
  function skills() { return "<dl>" + S.skills.map(function (s) { return "<dt>" + s[0] + "</dt><dd>" + s[1] + "</dd>"; }).join("") + "</dl>"; }
  var about = '<section class="sec" id="about"><div class="wrap about"><figure>' + V.aboutImgs.map(function (a) { return media(a[0], a[1], a[1]); }).join("") + "</figure><div><h2>About</h2>" + V.about.split("\n\n").map(function (t) { return "<p>" + t + "</p>"; }).join("") + "</div></div></section>";
  var contact = sec("contact", "Get in touch", "<p>" + (eng ? "I’m looking for a fullstack or backend role, or an internship, where I can build real products with a strong team." : "I’m open to community, growth and developer relations work.") +
    '</p><dl><dt>Email</dt><dd><a href="mailto:' + P.email + '">' + P.email + '</a></dd><dt>LinkedIn</dt><dd><a href="' + P.links.linkedin + '">linkedin.com/in/benjaminjohn-c</a></dd><dt>GitHub</dt><dd><a href="' + P.links.github + '">github.com/JohnBenJB</a></dd><dt>X</dt><dd><a href="' + P.links.x + '">x.com/WarMachine_911</a></dd><dt>CV</dt><dd><a href="' + cv + '">Download as PDF</a></dd></dl>');
  var foot = '<footer><div class="wrap">' + P.name + ", Lagos, Nigeria · " + (eng ? '<a href="community.html">See my community work</a>' : '<a href="index.html">See my engineering work</a>') + "</div></footer>";

  var main;
  if (eng) {
    main = sec("impact", "Selected impact", '<div class="live">' + S.live.map(function (x) {
      return '<article class="card">' + media(x.img, x.t, x.t) + '<div class="pad"><h3>' + link(x.t, x.u) + ' <span class="tag">' + x.tag + "</span></h3><p>" + x.l + "</p></div></article>";
    }).join("") + "</div>") +
    sec("work", "Selected work", '<p class="hint">Swipe sideways to browse the projects.</p><div class="hs"><div class="hnav"><button class="btn sm" data-d="-1" aria-label="Previous projects">‹</button><button class="btn sm" data-d="1" aria-label="Next projects">›</button></div><div class="sheets" tabindex="0" role="region" aria-label="Selected work, scroll sideways">' + S.projects.map(sheet).join("") + "</div></div>") +
    sec("experience", "Experience", '<div class="tl">' + S.jobs.filter(function (j) { return j.view === "eng"; }).map(function (j) { return job(j, true); }).join("") + "</div>", "bg-desk.jpg") +
    sec("method", "How I build", '<p>Great things are systematically built and continuously improved.</p><div class="cyc">' + cycle() + '<ol class="cyc-list"><li><b>Design</b>Sketch the flow before the code, starting from the person using it.</li><li><b>Build</b>Ship a working version early, in the stack that fits the job.</li><li><b>Iterate</b>Measure, fix and improve, with CI/CD making each change safe.</li><li><b>Repeat</b>Do it again, faster. Each project feeds the next.</li></ol></div>') +
    sec("skills", "What I work with", skills(), "bg-code.jpg") + about;
  } else {
    main = sec("numbers", "Results", '<div class="dims">' + S.numbers.map(function (n) { return '<div class="dim"><strong>' + n.v + "</strong><span>" + n.l + "</span></div>"; }).join("") + "</div>") +
    sec("pipeline", "How I onboard people", '<ol class="pipe">' + S.pipeline.map(function (s) { return "<li><b>" + s.t + "</b>" + s.d + "</li>"; }).join("") + "</ol>", "bg-code.jpg") +
    sec("field", "Field work", '<div class="tl">' + S.jobs.filter(function (j) { return j.view === "comm"; }).map(function (j) { return job(j, true); }).join("") + "</div>") +
    sec("engineering", "Engineering background", '<div class="tl">' + S.jobs.filter(function (j) { return j.view === "eng"; }).slice(0, 2).map(function (j) { return job(j, false); }).join("") + "</div>" + skills(), "bg-desk.jpg") + about;
  }
  root.innerHTML = nav + hero + "<main>" + main + contact + "</main>" + foot;
})();
