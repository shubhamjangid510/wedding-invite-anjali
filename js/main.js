(function () {
  "use strict";
  var C = window.INVITE || {};
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("js");

  function $(id) { return document.getElementById(id); }
  function all(sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); }
  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function lines(node, arr) {
    (arr || []).forEach(function (line, i) {
      if (i) node.append(el("br"));
      node.append(document.createTextNode(line));
    });
    if (!(arr || []).length) node.remove();
  }
  /* A picture frame that turns into a labelled slot when the file is missing */
  function setPic(img, src) {
    var fig = img.closest(".pic");
    img.addEventListener("error", function () { fig.classList.add("missing"); });
    if (src) img.src = src; else fig.classList.add("missing");
  }

  /* ---------- Fill the page from config ---------- */
  all("[data-text]").forEach(function (n) {
    var v = C[n.getAttribute("data-text")];
    if (v) n.textContent = v; else n.remove();
  });

  var order = (C.nameOrder || ["groom", "bride"]).map(function (k) { return C[k] || {}; });
  var a = order[0].short || "", b = order[1].short || "";
  $("names").append(el("span", "", a), el("span", "amp", "&"), el("span", "", b));
  $("namesEnd").append(el("span", "", a), el("span", "amp", "&"), el("span", "", b));
  $("heroNames").append(el("span", "", a), el("span", "amp", "&"), el("span", "", b));
  var mono = (C.monogram || [a.charAt(0), b.charAt(0)]).join(" | ");
  $("mono").textContent = mono;
  $("mono2").textContent = mono;
  document.title = a + " & " + b + " · Wedding Invitation";

  lines($("shloka"), C.shloka);
  lines($("blessing"), C.blessing);
  setPic($("ganeshaImg"), C.images && C.images.ganesha);

  /* Hanging marigold strings with bells */
  var toran = $("toran"), hs = [58, 84, 46, 96, 62, 110, 62, 96, 46, 84, 58];
  hs.forEach(function (h, i) {
    var s = el("i");
    s.style.setProperty("--h", h + "px");
    s.style.setProperty("--c", i % 2 ? "#f2b632" : "#e8791e");
    s.style.setProperty("--dl", (-i * 0.45) + "s");
    toran.append(s);
  });

  /* "हिंदी · English" label: the Hindi part must not be letter-spaced */
  function rel(text) {
    var parts = (text || "").split(" · "), p = el("p", "rel rv");
    if (parts.length > 1) p.append(el("span", "deva", parts[0]), document.createTextNode(" · " + parts.slice(1).join(" · ")));
    else p.textContent = text || "";
    return p;
  }
  var people = $("people");
  order.forEach(function (p, i) {
    if (i) people.append(el("p", "and rv z", "&"));
    var card = el("div", "person");
    var fig = el("figure", "pic goldarch rv clip");
    fig.setAttribute("data-label", (p.photo || "photo").split("/").pop());
    var img = el("img"); img.alt = p.full || p.short || ""; img.loading = "lazy";
    fig.append(img); card.append(fig); setPic(img, p.photo);
    var rows = [el("h3", "rv " + (i ? "r" : "l"), p.full || p.short || "")];
    if (p.parents) rows.push(rel(p.relation), el("p", "who rv", p.parents));
    if (p.grandparents) rows.push(rel(p.grandRelation), el("p", "who rv", p.grandparents));
    if (p.city) rows.push(el("p", "who rv", p.city));
    rows.forEach(function (r, k) { r.style.setProperty("--dl", (0.15 + k * 0.12) + "s"); card.append(r); });
    people.append(card);
  });

  /* Festivities: one arch card per function */
  var cards = $("cards");
  (C.days || []).forEach(function (d) {
    (d.functions || []).forEach(function (f) {
      var card = el("article", "archcard"), box = el("div", "archcard-in");
      if (f.hindi) box.append(el("p", "f-hin deva", f.hindi));
      box.append(el("h3", "f-name", f.name || ""));
      box.append(el("p", "f-when", [d.short || d.date, f.time].filter(Boolean).join(" · ")));
      var venue = f.venue || d.venue;
      if (venue) box.append(el("p", "f-venue", venue));
      if (f.dress) box.append(el("p", "f-venue", "Dress code: " + f.dress));
      var map = f.map || d.map;
      if (map) {
        var link = el("a");
        link.append(el("span", "deva", "मार्ग देखें"), el("span", "en", "Directions \u2192"));
        link.href = map; link.target = "_blank"; link.rel = "noopener";
        box.append(link);
      }
      card.append(box); cards.append(card);
    });
  });
  /* Each card turns away as it leaves the middle of the screen */
  var cardEls = all(".archcard", cards);
  function turnCards() {
    var mid = window.innerWidth / 2;
    cardEls.forEach(function (c) {
      var r = c.getBoundingClientRect();
      var d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / r.width));
      c.style.setProperty("--d", d.toFixed(3));
      c.style.setProperty("--a", Math.abs(d).toFixed(3));
    });
  }

  /* The seven vows */
  var vows = C.vows || [], vowbox = $("vowbox"), ring = $("ring"), vowEls = [], dotEls = [];
  vows.forEach(function (v, i) {
    var item = el("div", "vow");
    item.append(el("p", "caps", "0" + (i + 1) + " · " + (v.english || "Vow")), el("p", "h deva", v.hindi || ""), el("p", "t", v.text || ""));
    vowbox.append(item); vowEls.push(item);
    var ang = (i / vows.length) * Math.PI * 2 - Math.PI / 2, dot = el("span", "dot");
    dot.style.left = (50 + 50 * Math.cos(ang)) + "%";
    dot.style.top = (50 + 50 * Math.sin(ang)) + "%";
    ring.append(dot); dotEls.push(dot);
  });
  if (!vows.length) document.querySelector(".vows").remove();
  var vowIdx = -1;
  function showVow(idx) {
    if (idx === vowIdx) return; vowIdx = idx;
    vowEls.forEach(function (n, i) { n.classList.toggle("on", i === idx); n.classList.toggle("past", i < idx); });
    dotEls.forEach(function (n, i) { n.classList.toggle("on", i <= idx); });
    ring.style.setProperty("--turn", (idx * 360 / vows.length) + "deg");
  }

  var V = C.venue || {};
  if (V.noteHindi) $("venueNoteHindi").textContent = V.noteHindi;
  if (V.note) $("venueNote").textContent = V.note;
  $("venueName").textContent = V.name || "";
  lines($("venueAddress"), V.address);
  if (V.map) $("venueMap").href = V.map; else $("venueMap").remove();

  var K = C.closing || {};
  $("closingHindi").textContent = K.hindi || "";
  $("closingEn").textContent = K.english || "";
  $("closingFrom").textContent = K.from || "";
  var ct = C.contact || {};
  if (ct.phone) {
    var tel = el("a", "", ct.phone); tel.href = "tel:" + ct.phone.replace(/[^+\d]/g, "");
    $("contact").append(document.createTextNode("Need help? " + (ct.name ? ct.name + " · " : "")), tel);
  } else { $("contact").remove(); }

  /* ---------- Split headings into letters and verses into words, for staggered reveals ---------- */
  function splitLetters(node) {
    var text = node.textContent, i = 0;
    node.setAttribute("aria-label", text); node.textContent = "";
    text.split(" ").forEach(function (word, w) {
      if (w) node.append(document.createTextNode(" "));
      var wrap = el("span", "wword"); wrap.setAttribute("aria-hidden", "true");
      word.split("").forEach(function (chr) { var s = el("span", "ch", chr); s.style.setProperty("--i", i++); wrap.append(s); });
      node.append(wrap);
    });
  }
  function splitWords(node) {
    var i = 0;
    all("*", node).length; /* keep <br> */
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType !== 3) return;
      var frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(" ")); return; }
        var s = el("span", "wd", part); s.style.setProperty("--i", i++); frag.append(s);
      });
      node.replaceChild(frag, child);
    });
  }
  all("[data-split]").forEach(splitLetters);
  all("[data-words]").forEach(splitWords);

  /* ---------- Countdown ---------- */
  var target = C.countdownTarget ? new Date(C.countdownTarget).getTime() : NaN;
  function tick() {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    $("cd").textContent = d; $("ch").textContent = h; $("cm").textContent = m; $("cs").textContent = sec;
    /* the gold arc round each number shows how much of that unit is left */
    [["ad", Math.min(1, d / 100)], ["ah", h / 24], ["am", m / 60], ["as", sec / 60]].forEach(function (p) {
      $(p[0]).style.strokeDasharray = (p[1] * 100).toFixed(2) + " 100";
    });
  }
  if (isNaN(target)) { $("count").remove(); } else { tick(); setInterval(tick, 1000); }

  /* ---------- Scroll engine ----------
     The two opening scenes are drawn from a smoothed copy of the scroll position, so a
     wheel notch or a tap on the seal both play as one continuous movement. */
  function lerp(x, y, t) { return x + (y - x) * t; }
  function seg(p, from, to) { return clamp((p - from) / (to - from)); }
  function io2(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function io3(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out3(t) { return 1 - Math.pow(1 - t, 3); }
  function progress(node, vh) {
    var r = node.getBoundingClientRect(), travel = r.height - vh;
    return travel > 0 ? clamp(-r.top / travel) : 0;
  }

  var openSec = $("open"), openPin = openSec.querySelector(".open-pin"), envbox = $("envbox"), flap = $("flap");
  var envBack = openSec.querySelector(".env-back"), envPocket = openSec.querySelector(".env-pocket");
  var cardClip = $("cardClip"), card = $("card"), seal = $("seal");
  var royalSec = $("royal"), royalPin = royalSec.querySelector(".royal-pin"), art = $("royalArt"), artImg = $("royalImg"), jh = $("jharokha");
  var G = {}, R = {}, F = { step: 0, n: 0 }, festSec = $("fest");
  /* Where the window's opening sits inside jharokha.webp, as fractions of its width and height.
     Measure these again if that picture is replaced. */
  var WIN = { cx: 0.497, top: 0.4104, bottom: 0.9289, straightTop: 0.514, half: 0.277, narrow: 0.25, ratio: 1111 / 677 };

  function measure() {
    var vw = window.innerWidth, vh = openPin.offsetHeight || window.innerHeight;
    var E = envbox.offsetWidth, EH = envbox.offsetHeight, Wc = card.offsetWidth, Hc = card.offsetHeight;
    G.k0 = 0.86 * E / Wc;
    var hk = Hc * G.k0, cy = vh * 0.57;
    G.y0 = -EH / 2 + 0.05 * EH + hk / 2;          /* tucked inside the envelope */
    G.y1 = -EH / 2 - hk / 2 - 0.03 * EH;          /* fully out, just above it */
    G.drift = Math.max(vh * 0.1, 18 - (cy + G.y1 - hk / 2));
    G.yF = vh / 2 - (cy + G.drift) - 8;           /* centred on the screen */
    G.fall = vh * 0.75;
    /* functions: one card's width of sideways travel per card, and a tall enough section to scroll through */
    if (festSec && cardEls.length) {
      F.step = cardEls[0].offsetWidth + 18; F.n = cardEls.length;
      festSec.style.height = Math.round(vh * (1 + 0.6 * (F.n - 1))) + "px";
    }

    var rh = royalPin.offsetHeight || vh;
    R.vw = vw; R.vh = rh;
    var Jh = Math.min(rh * 0.66, vw * 0.8 * WIN.ratio), Jw = Jh / WIN.ratio;
    var mid = (WIN.straightTop + WIN.bottom) / 2;
    jh.style.width = Jw + "px";
    R.ox = WIN.cx * Jw; R.oy = mid * Jh;
    jh.style.transformOrigin = R.ox + "px " + R.oy + "px";
    R.hw = WIN.half * Jw; R.up = (mid - WIN.top) * Jh; R.down = (WIN.bottom - mid) * Jh; R.m = 0.012 * Jw;
    R.cy0 = rh / 2 + (mid - 0.5) * Jh;
    R.S = 1.1 * Math.max(vw / (2 * WIN.narrow * Jw), rh / (2 * R.down));
    /* the palace picture, placed to cover the screen */
    var wide = vw >= rh, iw0 = wide ? 1920 : 768, ih0 = wide ? 1080 : 1344;
    var c = Math.max(vw / iw0, rh / ih0);
    R.iw = iw0 * c; R.ih = ih0 * c;
    R.ix = (vw - R.iw) * (wide ? 0.85 : 0.5); R.iy = (rh - R.ih) * 0.5;
    artImg.style.width = R.iw + "px"; artImg.style.height = R.ih + "px";
    R.fx = (wide ? 0.82 : 0.52) * R.iw; R.fy = (wide ? 0.58 : 0.57) * R.ih;   /* the palace itself */
    R.z0 = Math.min(1, 1.5 * 2 * R.hw / ((wide ? 0.38 : 0.85) * R.iw));
  }

  /* Scene 1: seal fades, flap swings open, card slides out, grows and centres, envelope falls away */
  function drawOpen(p) {
    var st = openPin.style;
    st.setProperty("--head", (1 - seg(p, 0, 0.06)).toFixed(3));
    st.setProperty("--idle", (1 - seg(p, 0, 0.08)).toFixed(3));
    var sk = seg(p, 0.02, 0.1);
    st.setProperty("--seal-o", (1 - sk).toFixed(3));
    st.setProperty("--seal-s", (1 - sk * 0.3).toFixed(3));
    seal.style.pointerEvents = sk > 0.5 ? "none" : "";
    var fk = io2(seg(p, 0.08, 0.3)), rk = io2(seg(p, 0.27, 0.58)), gk = io3(seg(p, 0.56, 0.85));
    var fall = (gk * G.fall).toFixed(1), fade = (1 - seg(gk, 0.15, 0.7)).toFixed(3);
    flap.style.transform = "translateY(" + fall + "px) rotateX(" + (fk * 180).toFixed(2) + "deg)";
    flap.style.zIndex = fk > 0.5 ? 1 : 4;
    flap.classList.toggle("turned", fk > 0.5);
    envBack.style.transform = envPocket.style.transform = "translateY(" + fall + "px)";
    envBack.style.opacity = envPocket.style.opacity = flap.style.opacity = fade;
    envbox.style.transform = "translate(-50%,-50%) translateY(" + (rk * G.drift).toFixed(1) + "px)";
    var y = gk > 0 ? lerp(G.y1, G.yF, gk) : lerp(G.y0, G.y1, rk), s = lerp(G.k0, 1, gk);
    card.style.transform = "translate(-50%,-50%) translateY(" + y.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
    cardClip.classList.toggle("out", rk >= 0.999);
    st.setProperty("--lines", seg(gk, 0.35, 0.9).toFixed(3));
    st.setProperty("--cue", (seg(p, 0.84, 0.88) * (1 - seg(p, 0.9, 0.94))).toFixed(3));
    st.setProperty("--veil", seg(p, 0.92, 1).toFixed(3));
  }

  /* Scene 2: curtains part, the window grows until the view passes through it, then the
     garland, the names and the couple arrive */
  function drawRoyal(q) {
    var vw = R.vw, vh = R.vh, cx = vw / 2, st = royalPin.style;
    var zk = seg(q, 0.14, 0.6), ez = io3(zk);
    var s = Math.pow(R.S, ez), cy = lerp(R.cy0, vh / 2, ez);
    jh.style.transform = "translate(" + (cx - R.ox).toFixed(1) + "px," + (cy - R.oy).toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
    jh.style.opacity = (1 - seg(zk, 0.8, 1)).toFixed(3);
    /* the palace shows only through the window's opening */
    var hw = (R.hw + R.m) * s, L = Math.max(0, cx - hw), Rt = Math.min(vw, cx + hw);
    var T = Math.max(0, cy - (R.up + R.m) * s), B = Math.min(vh, cy + (R.down + R.m) * s);
    art.style.clipPath = "inset(" + T.toFixed(1) + "px " + (vw - Rt).toFixed(1) + "px " + (vh - B).toFixed(1) + "px " + L.toFixed(1) + "px)";
    /* the palace starts framed in the window and settles into its full-screen place */
    var z = Math.max(lerp(R.z0, 1, ez), (Rt - L) / R.iw, (B - T) / R.ih);
    var left = lerp(cx, R.ix + R.fx, ez) - z * R.fx, top = lerp(cy - R.down * 0.1, R.iy + R.fy, ez) - z * R.fy;
    left = Math.max(Math.min(left, L), Rt - z * R.iw);
    top = Math.max(Math.min(top, T), B - z * R.ih);
    artImg.style.transform = "translate(" + left.toFixed(1) + "px," + top.toFixed(1) + "px) scale(" + z.toFixed(4) + ")";
    st.setProperty("--part", io2(seg(q, 0.03, 0.22)).toFixed(3));
    st.setProperty("--cue2", (1 - seg(q, 0.08, 0.18)).toFixed(3));
    st.setProperty("--shade", seg(q, 0.58, 0.72).toFixed(3));
    st.setProperty("--g", out3(seg(q, 0.6, 0.74)).toFixed(3));
    st.setProperty("--t1", seg(q, 0.66, 0.74).toFixed(3));
    st.setProperty("--t2", seg(q, 0.71, 0.81).toFixed(3));
    st.setProperty("--t3", seg(q, 0.78, 0.87).toFixed(3));
    st.setProperty("--c", out3(seg(q, 0.74, 0.93)).toFixed(3));
  }

  /* Functions: the row of cards slides sideways and the elephant walks, driven by scroll */
  function drawFest(p) {
    cards.style.transform = "translateX(" + (-p * (F.n - 1) * F.step).toFixed(1) + "px)";
    festSec.style.setProperty("--v", p.toFixed(4));
    turnCards();
  }
  var scenes = [{ sec: openSec, cur: 0, tgt: 0, draw: drawOpen }, { sec: royalSec, cur: 0, tgt: 0, draw: drawRoyal }];
  if (festSec && cardEls.length) scenes.push({ sec: festSec, cur: 0, tgt: 0, draw: drawFest });
  var smoothRaf = 0, lastT = 0;
  function smooth(now) {
    var dt = Math.min((now - lastT) / 1000 || 0.016, 0.05), k = 1 - Math.exp(-dt * 10), busy = false;
    lastT = now;
    scenes.forEach(function (s) {
      var d = s.tgt - s.cur;
      if (Math.abs(d) < 0.0004) { if (d) { s.cur = s.tgt; s.draw(s.cur); } return; }
      s.cur += d * k; s.draw(s.cur); busy = true;
    });
    smoothRaf = busy ? requestAnimationFrame(smooth) : 0;
  }
  function calm() { return root.classList.contains("calm"); }
  function drawAll() {
    measure();
    if (calm()) { drawOpen(0.87); drawRoyal(1); return; }
    scenes.forEach(function (s) { s.draw(s.cur); });
  }

  var vowScene = document.querySelector(".vows");
  var pars = all("[data-par]"), scrollTick = false;
  function onScroll() {
    scrollTick = false;
    if (calm()) return;
    /* the pinned height does not change when a phone's address bar slides away */
    var vh = window.innerHeight, pinH = openPin.offsetHeight || vh;
    scenes.forEach(function (s) { s.tgt = progress(s.sec, pinH); });
    if (!smoothRaf) { lastT = performance.now(); smoothRaf = requestAnimationFrame(smooth); }
    if (vowScene && vows.length) showVow(Math.min(vows.length - 1, Math.floor(progress(vowScene, vh) * vows.length)));
    pars.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      n.style.setProperty("--v", clamp((vh - r.top) / (vh + r.height)).toFixed(4));
    });
  }
  function queueScroll() { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); } }
  window.addEventListener("scroll", queueScroll, { passive: true });
  /* On phones the address bar sliding away fires a resize with the same width; re-measuring
     then would make the envelope jump mid-animation, so only a real change of width counts. */
  var lastW = window.innerWidth, touchy = window.matchMedia("(pointer: coarse)").matches;
  window.addEventListener("resize", function () {
    if (touchy && window.innerWidth === lastW) { queueScroll(); return; }
    lastW = window.innerWidth; drawAll(); queueScroll();
  });
  if (calm()) vowEls.forEach(function (n) { n.classList.add("on"); }); else showVow(0);
  drawAll();
  queueScroll();

  /* ---------- Falling petals and gold dust ---------- */
  var cv = $("petals"), ctx = cv.getContext("2d"), W = 0, H = 0, petals = [], dust = [], raf = 0, last = 0;
  var tints = ["#b8324f", "#e2b04a", "#f1dfb8", "#8f1f38", "#d9667e"];
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function petal(top) {
    return { x: Math.random() * W, y: top ? -20 : Math.random() * H, r: 4 + Math.random() * 5, v: 22 + Math.random() * 30, sway: Math.random() * 6.28, rot: Math.random() * 6.28, spin: (Math.random() - .5) * 1.6, c: tints[Math.floor(Math.random() * tints.length)] };
  }
  function frame(now) {
    var dt = Math.min((now - last) / 1000 || 0, 0.05); last = now;
    ctx.clearRect(0, 0, W, H);
    dust.forEach(function (m) {
      m.y -= m.v * dt; if (m.y < -6) { m.y = H + 6; m.x = Math.random() * W; }
      var glow = 0.5 + 0.5 * Math.sin(now / 500 + m.p);
      ctx.globalAlpha = 0.15 + 0.55 * glow; ctx.fillStyle = "#f3dc9d";
      ctx.beginPath(); ctx.arc(m.x, m.y, m.s * (0.6 + 0.6 * glow), 0, 6.283); ctx.fill();
    });
    petals.forEach(function (p, i) {
      p.y += p.v * dt; p.sway += dt; p.x += Math.sin(p.sway) * 18 * dt; p.rot += p.spin * dt;
      if (p.y > H + 20) petals[i] = petal(true);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = 0.85; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * (0.45 + 0.25 * Math.sin(p.sway * 2)), 0, 0, 6.283); ctx.fill();
      ctx.restore();
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !reduce.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
  size();
  for (var i = 0; i < 14; i++) petals.push(petal(false));
  for (var j = 0; j < 18; j++) dust.push({ x: Math.random() * W, y: Math.random() * H, v: 5 + Math.random() * 10, s: 0.8 + Math.random() * 1.2, p: Math.random() * 6.28 });
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  /* Reduce Motion (common on iPhones) only switches off the drifting petals; the envelope
     and the scroll scenes stay, since they move only when the guest scrolls or taps. */
  function onReduce() { if (reduce.matches) stop(); else start(); }
  if (reduce.addEventListener) reduce.addEventListener("change", onReduce);
  else if (reduce.addListener) reduce.addListener(onReduce);
  start();

  /* ---------- Music (optional) ----------
     Two players share the song. Just before one reaches the silence at the end of the file,
     the other starts from just after the silence at the beginning, so the loop has no gap. */
  var audio = null, musicBtn = $("music");
  function setPlaying(on) { musicBtn.setAttribute("aria-pressed", on ? "true" : "false"); }
  if (C.music) {
    var skipStart = C.musicStart || 0, skipEnd = C.musicEndTrim || 0;
    var deck = [new Audio(C.music), new Audio(C.music)], cur = 0, wants = true, playing = false, spareReady = false;
    deck.forEach(function (a) {
      a.preload = "auto"; a.loop = true;
      a.addEventListener("loadedmetadata", function () { if (a.paused && skipStart) a.currentTime = skipStart; });
    });
    audio = {
      get paused() { return deck[cur].paused; },
      play: function () { return deck[cur].play(); },
      pause: function () { deck[0].pause(); deck[1].pause(); }
    };
    function onState() { playing = !deck[cur].paused; setPlaying(playing); }
    deck.forEach(function (a) { a.addEventListener("playing", onState); a.addEventListener("pause", onState); });
    /* a phone lets a player start only from a tap, so the spare one is woken silently on the first tap */
    function wakeSpare() {
      if (spareReady) return; spareReady = true;
      var b = deck[1 - cur]; b.muted = true;
      var p = b.play();
      if (p && p.then) p.then(function () { b.pause(); b.muted = false; b.currentTime = skipStart; }).catch(function () { b.muted = false; spareReady = false; });
    }
    setInterval(function () {
      var a = deck[cur];
      if (a.paused || !a.duration || a.currentTime < a.duration - skipEnd - 0.08) return;
      var b = deck[1 - cur], old = a;
      try { b.currentTime = skipStart; } catch (e) {}
      var p = b.play(); if (p && p.catch) p.catch(function () {});
      cur = 1 - cur;
      setTimeout(function () { old.pause(); try { old.currentTime = skipStart; } catch (e) {} }, 140);
    }, 40);
    musicBtn.hidden = false;
    musicBtn.addEventListener("click", function () {
      wants = false;
      if (audio.paused) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); wakeSpare(); }
      else audio.pause();
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden && !audio.paused) audio.pause(); });
    /* Music is on by default. Browsers refuse sound until the guest has tapped, clicked or
       pressed a key (scrolling does not count), so try once at load and then on every such
       action until the song is really playing. Once the guest pauses it, it stays paused. */
    var tries = ["click", "touchend", "pointerup", "keydown"];
    var tryPlay = function (e) {
      if (!wants || playing || (e && musicBtn.contains(e.target))) return;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      if (e) wakeSpare();
    };
    tries.forEach(function (n) { window.addEventListener(n, tryPlay, true); });
    tryPlay();
  }

  /* ---------- Opening: a tap on the seal plays the whole envelope scene by gliding the page
     through it; scrolling by hand does the same thing at the guest's own pace ---------- */
  var gliding = 0, autoT = 0, goOn = $("goOn");
  function stopGlide() { cancelAnimationFrame(gliding); gliding = 0; clearTimeout(autoT); autoT = 0; showGoOn(); }
  function glide(to, ms, done) {
    var from = window.scrollY, t0 = performance.now();
    cancelAnimationFrame(gliding); clearTimeout(autoT); autoT = 0;
    (function step(now) {
      var t = clamp((now - t0) / ms);
      window.scrollTo(0, from + (to - from) * io2(t));
      if (t < 1) { gliding = requestAnimationFrame(step); return; }
      gliding = 0; showGoOn(); if (done) done();
    })(t0);
    showGoOn();
  }
  function pinH() { return openPin.offsetHeight || window.innerHeight; }
  function stopAt(sec, frac) { return sec.offsetTop + (sec.offsetHeight - pinH()) * frac; }

  /* ---------- Continue button: one tap takes the guest to the next part, so nobody has to
     work out how far to scroll. Inside a scene it plays that scene; elsewhere it moves on
     by most of a screen. ---------- */
  function maxScroll() { return document.documentElement.scrollHeight - window.innerHeight; }
  function nextStop() {
    var y = window.scrollY, vh = pinH(), end = maxScroll(), i;
    var pins = [openSec, royalSec, festSec, vowScene].filter(Boolean);
    var tops = pins.map(function (s) { return s.offsetTop; });
    var stops = [stopAt(openSec, 0.87), stopAt(royalSec, 0.97)];
    if (festSec && F.n > 1) for (i = 1; i < F.n; i++) stops.push(stopAt(festSec, i / (F.n - 1)));
    /* the first vow is already showing when its scene arrives, so its stops start at the second */
    if (vowScene && vows.length) for (i = 1; i < vows.length; i++) stops.push(stopAt(vowScene, (i + 0.4) / vows.length));
    all("main > section").forEach(function (s) { stops.push(s.offsetTop); });
    /* inside a pinned scene (a few pixels of slack, since a glide can land a hair short) */
    var pinned = pins.some(function (s) { return y >= s.offsetTop - 8 && y <= s.offsetTop + s.offsetHeight - vh + 2; });
    /* a stop counts only if reaching it brings something new on screen; the start of a pinned
       scene always counts, so its first card or vow is never skipped */
    var to = end;
    stops.forEach(function (v) {
      var near = pinned || tops.indexOf(v) > -1 ? 14 : vh * 0.3;
      if (v > y + near && v < to) to = v;
    });
    /* ordinary sections move on by most of a screen, but never stop just short of the next stop */
    if (!pinned && to - (y + vh * 0.85) > vh * 0.3) to = y + vh * 0.85;
    if (end - to < vh * 0.25) to = end;
    return to;
  }
  function showGoOn() {
    if (!goOn) return;
    goOn.hidden = held || calm() || window.scrollY >= maxScroll() - 6;
  }
  function playRoyal(quick) { var to = stopAt(royalSec, 0.97); if (to > window.scrollY + 20) glide(to, (quick ? 5200 : 9500) * Math.max(0.25, clamp((to - window.scrollY) / (royalSec.offsetHeight * 0.9)))); }
  if (goOn) goOn.addEventListener("click", function () {
    var hurry = !!gliding || !!autoT, y = window.scrollY, to = nextStop(), vh = pinH();
    if (Math.abs(to - stopAt(royalSec, 0.97)) < 2) { playRoyal(hurry); return; }
    glide(to, Math.max(600, Math.min(3000, (to - y) / vh * 1000)) * (hurry ? 0.6 : 1));
  });
  window.addEventListener("scroll", showGoOn, { passive: true });
  ["wheel", "touchstart", "keydown"].forEach(function (name) { window.addEventListener(name, stopGlide, { passive: true }); });
  /* The page is held on the envelope until the seal is tapped. That tap is what lets the
     browser play the song, so every guest starts with the music on. */
  var held = false; // true while the page waits on the envelope
  function blockMove(e) { if (held) e.preventDefault(); }
  function blockKeys(e) {
    if (held && [" ", "PageDown", "PageUp", "End", "Home", "ArrowDown", "ArrowUp"].indexOf(e.key) > -1 && e.target !== seal) e.preventDefault();
  }
  function hold() {
    held = true; root.classList.add("held");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    window.addEventListener("touchmove", blockMove, { passive: false });
    window.addEventListener("wheel", blockMove, { passive: false });
    window.addEventListener("keydown", blockKeys);
  }
  function release() {
    if (!held) return;
    held = false; root.classList.remove("held"); showGoOn();
    window.removeEventListener("touchmove", blockMove);
    window.removeEventListener("wheel", blockMove);
    window.removeEventListener("keydown", blockKeys);
  }
  hold();
  /* show the envelope only once its pictures are in, so no bare outline flashes first */
  (function () {
    var wrap = openSec.querySelector(".env-wrap"), left = 0, done = false;
    function ready() { if (!done) { done = true; wrap.classList.add("ready"); } }
    ["assets/art/envelope.webp", "assets/art/seal.webp"].forEach(function (src) {
      var im = new Image(); left++;
      im.onload = im.onerror = function () { if (--left === 0) ready(); };
      im.src = src;
    });
    setTimeout(ready, 2500);
  })();
  function openInvite() {
    release();
    if (calm()) return;
    var travel = openSec.offsetHeight - (openPin.offsetHeight || window.innerHeight), to = openSec.offsetTop + travel * 0.87;
    var left = (to - window.scrollY) / (travel * 0.87);
    /* after the card has been read for a moment, carry on by itself through the curtains
       and the palace; any touch, scroll or key press stops it */
    if (left > 0.02) glide(to, 1100 + 3300 * left, function () { autoT = setTimeout(function () { autoT = 0; playRoyal(); }, 1500); showGoOn(); });
  }
  envbox.addEventListener("click", openInvite);

  watch();

  function watch() {
    var items = all(".rv");
    if (!("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    /* A frame that starts fully clipped never counts as visible, so a clear marker
       placed over it is watched in its place. */
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.nextElementSibling.classList.add("in"); io2.unobserve(e.target); e.target.remove();
      });
    }, { threshold: 0, rootMargin: "0px 0px -18% 0px" });
    items.forEach(function (n) {
      if (!n.classList.contains("clip")) { io.observe(n); return; }
      var mark = el("span"); mark.style.cssText = "display:block;height:1px;margin-bottom:-1px";
      n.parentNode.insertBefore(mark, n); io2.observe(mark);
    });
  }
})();
