/* The home page's rack row ([data-rack], layouts/index.html): when it's wider
   than the window, its ends show a fade and an arrow (.can-left, .can-right),
   pointing near an end scrolls it that way, faster the nearer the edge, and
   clicking an arrow scrolls it most of a window. Touch scrolls it natively. */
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

    rack.querySelectorAll(".rack-more").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.classList.contains("rack-more-left") ? -1 : 1;
        speed = 0;
        row.scrollBy({ left: dir * row.clientWidth * 0.7, behavior: "smooth" });
      });
    });
  });
})();
