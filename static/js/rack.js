/* The home page's rack row ([data-rack], layouts/index.html): when it's wider
   than the window, its ends show a fade and an arrow (.can-left, .can-right),
   pointing near an end scrolls it that way, faster the nearer the edge, and
   clicking an arrow scrolls it most of a window. Touch scrolls it natively.
   A rack with a .rack-tip shows the pointed-at panel's data-tip-* in it. */
(function () {
  document.querySelectorAll("[data-rack]").forEach(function (rack) {
    var row = rack.querySelector(".rack-row");
    if (!row) return;

    function update() {
      var max = row.scrollWidth - row.clientWidth;
      rack.classList.toggle("can-left", row.scrollLeft > 2);
      rack.classList.toggle("can-right", row.scrollLeft < max - 2);
    }
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();

    // pointing near an end: its speed, -1..1 (0 in the middle)
    var speed = 0;
    var frame = 0;
    function step() {
      frame = 0;
      if (!speed) return;
      var before = row.scrollLeft;
      row.scrollLeft += speed * 16;
      if (row.scrollLeft !== before) frame = requestAnimationFrame(step);
    }
    rack.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var box = rack.getBoundingClientRect();
      var zone = Math.min(220, box.width * 0.2);
      var x = e.clientX - box.left;
      if (x < zone) speed = -Math.pow(1 - x / zone, 1.5);
      else if (x > box.width - zone) speed = Math.pow(1 - (box.width - x) / zone, 1.5);
      else speed = 0;
      if (speed && !frame) frame = requestAnimationFrame(step);
    });
    rack.addEventListener("pointerleave", function () {
      speed = 0;
    });

    // a panel's description under the rack while it's pointed at or
    // focused, centred on it (as far as the rack's edges allow), its arrow
    // on the panel
    var tip = rack.querySelector(".rack-tip");
    var current = null;
    function place() {
      if (!current) return;
      var box = rack.getBoundingClientRect();
      var p = current.getBoundingClientRect();
      var mid = p.left + p.width / 2 - box.left;
      var half = tip.offsetWidth / 2;
      var left = Math.max(12 + half, Math.min(box.width - 12 - half, mid));
      tip.style.left = left + "px";
      tip.style.setProperty("--arrow", half + mid - left + "px");
    }
    function show(panel) {
      current = panel;
      tip.querySelector(".rack-tip-meta").textContent = panel.dataset.tipMeta || "";
      tip.querySelector(".rack-tip-name").textContent = panel.dataset.tipName || "";
      tip.querySelector(".rack-tip-text").textContent = panel.dataset.tip || "";
      place();
      tip.classList.add("is-on");
    }
    function hide(panel) {
      if (current !== panel) return;
      current = null;
      tip.classList.remove("is-on");
    }
    if (tip)
      row.querySelectorAll("[data-tip]").forEach(function (panel) {
        panel.addEventListener("pointerenter", function (e) {
          if (e.pointerType === "mouse") show(panel);
        });
        panel.addEventListener("pointerleave", function () {
          hide(panel);
        });
        panel.addEventListener("focus", function () {
          show(panel);
        });
        panel.addEventListener("blur", function () {
          hide(panel);
        });
      });
    if (tip) row.addEventListener("scroll", place, { passive: true });

    rack.querySelectorAll(".rack-more").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.classList.contains("rack-more-left") ? -1 : 1;
        speed = 0;
        row.scrollBy({ left: dir * row.clientWidth * 0.7, behavior: "smooth" });
      });
    });
  });
})();

/* The home page's setups ([data-systems]): one shown at a time, the first
   picked at random, the next every ROTATE ms, fading between them. Pointing
   at or focusing the section pauses it; choosing a tab stops it there. No
   rotating for reduced motion. */
(function () {
  var ROTATE = 9000;
  var FADE = 300;
  document.querySelectorAll("[data-systems]").forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll(".system-tab"));
    var sets = [].slice.call(box.querySelectorAll(".system-set"));
    if (sets.length < 2) return;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var current = 0;
    var timer = 0;
    var left = ROTATE;
    var started = 0;
    var paused = false;
    var stopped = still;
    box.style.setProperty("--rotate", ROTATE + "ms");

    function select(i, fade) {
      if (i === current) return;
      var from = sets[current];
      var to = sets[i];
      tabs.forEach(function (t, j) {
        t.setAttribute("aria-selected", j === i ? "true" : "false");
      });
      // restart the tab's line
      box.classList.remove("is-rotating");
      void box.offsetWidth;
      if (!stopped) box.classList.add("is-rotating");
      current = i;
      function swap() {
        from.hidden = true;
        from.classList.remove("is-out");
        to.classList.add("is-out");
        to.hidden = false;
        window.dispatchEvent(new Event("resize")); // its rack's arrows
        requestAnimationFrame(function () {
          to.classList.remove("is-out");
        });
      }
      if (fade) {
        from.classList.add("is-out");
        setTimeout(swap, FADE);
      } else swap();
    }

    function schedule(ms) {
      clearTimeout(timer);
      if (stopped || paused) return;
      left = ms;
      started = Date.now();
      timer = setTimeout(function () {
        select((current + 1) % sets.length, true);
        schedule(ROTATE);
      }, ms);
    }
    function pause() {
      if (paused || stopped) return;
      paused = true;
      clearTimeout(timer);
      left = Math.max(0, left - (Date.now() - started));
      box.classList.add("is-paused");
    }
    function resume() {
      if (!paused) return;
      paused = false;
      box.classList.remove("is-paused");
      schedule(left);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        stopped = true;
        clearTimeout(timer);
        box.classList.remove("is-rotating", "is-paused");
        select(i, true);
      });
    });
    box.addEventListener("pointerenter", pause);
    box.addEventListener("pointerleave", resume);
    box.addEventListener("focusin", pause);
    box.addEventListener("focusout", function (e) {
      if (!box.contains(e.relatedTarget)) resume();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pause();
      else resume();
    });

    select(Math.floor(Math.random() * sets.length), false);
    if (!stopped) {
      box.classList.add("is-rotating");
      schedule(ROTATE);
    }
  });
})();
