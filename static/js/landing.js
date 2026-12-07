/* Live parts of a product's landing sections (layouts/partials/landing.html).
 *
 *  [data-device]  cycles the screens laid over a product picture, with dots to
 *                 pick one; pauses while hovered, focused or off screen.
 *  [data-grid]    a 16×8 grid playing parterre's start-up animations: waves
 *                 (iii) and particles (monome serial), or ripples from the keys
 *                 you press. Brightness is quantised to iii's 16 levels.
 *
 * With prefers-reduced-motion nothing moves on its own: the device keeps its
 * first screen (the dots still work) and the grid shows a still frame until a
 * key is pressed.
 */
(function () {
  "use strict";

  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Run `fn(visible)` whenever `el` scrolls in or out of view.
  function onVisible(el, fn) {
    if (!("IntersectionObserver" in window)) return fn(true);
    new IntersectionObserver(function (entries) {
      fn(entries[0].isIntersecting);
    }).observe(el);
  }

  // ── device ────────────────────────────────────────────────────────────────
  document.querySelectorAll("[data-device]").forEach(function (dev) {
    var shots = dev.querySelectorAll(".device-screen img");
    var caption = dev.querySelector(".device-caption");
    var dots = dev.parentNode.querySelectorAll("[data-screen]");
    var every = parseInt(dev.getAttribute("data-interval"), 10) || 2600;
    var cur = 0, timer = null, held = false, seen = false;
    if (!shots.length) return;

    function show(i) {
      cur = (i + shots.length) % shots.length;
      shots.forEach(function (img, j) {
        if (j === cur) img.removeAttribute("loading");
        img.classList.toggle("is-on", j === cur);
        img.classList.remove("is-hidden");
      });
      dots.forEach(function (d, j) {
        d.classList.toggle("is-active", j === cur);
      });
      if (caption) caption.textContent = shots[cur].getAttribute("data-caption") || "";
    }
    function run() {
      clearInterval(timer);
      timer = null;
      if (still || held || !seen) return;
      timer = setInterval(function () { show(cur + 1); }, every);
    }
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        show(parseInt(d.getAttribute("data-screen"), 10));
        run();
      });
    });
    dev.addEventListener("mouseenter", function () { held = true; run(); });
    dev.addEventListener("mouseleave", function () { held = false; run(); });
    onVisible(dev, function (v) { seen = v; run(); });
  });

  // ── grid ──────────────────────────────────────────────────────────────────
  document.querySelectorAll("[data-grid]").forEach(function (demo) {
    var cols = parseInt(demo.getAttribute("data-cols"), 10) || 16;
    var rows = parseInt(demo.getAttribute("data-rows"), 10) || 8;
    var wrap = demo.querySelector(".grid-keys");
    var buttons = demo.querySelectorAll("[data-mode]");
    var keys = [], level = new Float32Array(cols * rows);
    var mode = "waves", t0 = performance.now(), raf = 0, seen = false;
    var parts = [], ripples = [], nextBurst = 0;

    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var k = document.createElement("button");
        k.type = "button";
        k.className = "grid-key";
        k.tabIndex = -1;
        k.setAttribute("aria-label", "key " + (x + 1) + "," + (y + 1));
        k.dataset.x = x;
        k.dataset.y = y;
        wrap.appendChild(k);
        keys.push(k);
      }
    }
    keys[0].tabIndex = 0;

    function setMode(m) {
      mode = m;
      demo.setAttribute("data-mode", m);
      buttons.forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-mode") === m);
      });
      parts = [];
      ripples = [];
      nextBurst = 0;
      t0 = performance.now();
      if (still) frame(t0 + 1800, true);
    }

    // iii has 16 brightness levels: 0..15.
    function paint() {
      for (var i = 0; i < keys.length; i++) {
        var l = Math.round(Math.max(0, Math.min(1, level[i])) * 15) / 15;
        if (keys[i]._l !== l) {
          keys[i]._l = l;
          keys[i].style.setProperty("--l", l);
        }
      }
    }

    // waves: plasma washing across the keys
    function waves(t) {
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var v = Math.sin(x * 0.42 + t * 1.6) +
            Math.sin((x * 0.3 + y * 0.55) - t * 1.1) +
            Math.sin(Math.hypot(x - cols / 2 + Math.sin(t * 0.5) * 4, y - rows / 2) * 0.7 - t * 2.0);
          level[y * cols + x] = Math.pow((v + 3) / 6, 1.6);
        }
      }
    }

    // particles: a burst from the centre, trails fading
    function particles(t, dt) {
      if (t >= nextBurst) {
        for (var n = 0; n < 26; n++) {
          var a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 9;
          parts.push({ x: cols / 2 - 0.5, y: rows / 2 - 0.5, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.7, life: 1 });
        }
        nextBurst = t + 2.4;
      }
      for (var i = 0; i < level.length; i++) level[i] *= Math.pow(0.02, dt);
      parts = parts.filter(function (p) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.55, dt);
        p.vy *= Math.pow(0.55, dt);
        p.life -= dt * 0.6;
        var xi = Math.round(p.x), yi = Math.round(p.y);
        if (p.life <= 0 || xi < 0 || yi < 0 || xi >= cols || yi >= rows) return false;
        var j = yi * cols + xi;
        level[j] = Math.max(level[j], p.life);
        return true;
      });
    }

    // play: rings spreading from the keys you press
    function play(t, dt) {
      for (var i = 0; i < level.length; i++) level[i] *= Math.pow(0.08, dt);
      ripples = ripples.filter(function (r) {
        var age = t - r.t, rad = age * 9;
        if (age > 1.6) return false;
        for (var y = 0; y < rows; y++) {
          for (var x = 0; x < cols; x++) {
            var d = Math.abs(Math.hypot(x - r.x, (y - r.y) * 1.1) - rad);
            if (d < 0.9) {
              var j = y * cols + x;
              level[j] = Math.max(level[j], (1 - d / 0.9) * (1 - age / 1.6));
            }
          }
        }
        level[r.y * cols + r.x] = Math.max(level[r.y * cols + r.x], 1 - age / 1.6);
        return true;
      });
    }

    var last = 0;
    function frame(now, once) {
      var t = (now - t0) / 1000, dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (mode === "waves") waves(t);
      else if (mode === "particles") particles(t, once ? 0.016 : dt);
      else play(t, dt);
      paint();
      if (!once) raf = requestAnimationFrame(frame);
    }
    function run() {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      if (seen && (!still || mode === "play")) raf = requestAnimationFrame(frame);
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        setMode(b.getAttribute("data-mode"));
        run();
      });
    });
    wrap.addEventListener("pointerdown", function (e) {
      var k = e.target.closest(".grid-key");
      if (!k) return;
      if (mode !== "play") setMode("play");
      ripples.push({ x: +k.dataset.x, y: +k.dataset.y, t: (performance.now() - t0) / 1000 });
      run();
    });
    wrap.addEventListener("keydown", function (e) {
      var k = e.target.closest(".grid-key");
      if (!k) return;
      var x = +k.dataset.x, y = +k.dataset.y;
      var move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (move) {
        e.preventDefault();
        var nx = Math.max(0, Math.min(cols - 1, x + move[0])), ny = Math.max(0, Math.min(rows - 1, y + move[1]));
        k.tabIndex = -1;
        keys[ny * cols + nx].tabIndex = 0;
        keys[ny * cols + nx].focus();
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (mode !== "play") setMode("play");
        ripples.push({ x: x, y: y, t: (performance.now() - t0) / 1000 });
        run();
      }
    });

    setMode("waves");
    if (still) frame(t0 + 1800, true);
    onVisible(demo, function (v) { seen = v; run(); });
  });
})();
