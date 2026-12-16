/**
 * NEW DESIGN chapter pages (both themes): no text ever sits against the side of the screen.
 * Most chapters bring their own room (cards, padded containers), but some chapters' content sits in
 * plain wrappers with no padding, so its text started only the page's 6 px from the edge (owner
 * 2026-12-17: Class 9 Maths). This runs at the end of the page body, before the page is first shown:
 * it finds the text nearest either side and, when that is closer than ROOM, widens the page's own side
 * padding just enough. Pages that already have room are left exactly as they are.
 */
export const PAGE_EDGES_JS = String.raw`
(function () {
  if (window.__ndEdges) return;
  window.__ndEdges = true;
  var ROOM = 16;
  try {
    var b = document.body;
    var W = document.documentElement.clientWidth;
    if (!b || !W) return;
    var min = 1e9;
    var walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null);
    var range = document.createRange();
    var n, seen = 0;
    while ((n = walker.nextNode()) && seen < 400) {
      if (!n.textContent || !n.textContent.trim()) continue;
      var el = n.parentElement;
      if (!el || el.closest("svg, script, style")) continue;
      // text inside a sideways scroller (a wide table) counts by the scroller's own edges
      var box = null;
      for (var a = el; a && a !== b; a = a.parentElement) {
        var ox = getComputedStyle(a).overflowX;
        if (ox === "auto" || ox === "scroll" || ox === "hidden") { box = a.getBoundingClientRect(); break; }
      }
      range.selectNodeContents(n);
      var r = range.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      seen++;
      var left = box ? Math.max(r.left, box.left) : r.left;
      var right = box ? Math.min(r.right, box.right) : r.right;
      min = Math.min(min, left, W - right);
    }
    if (min < ROOM) {
      var cs = getComputedStyle(b);
      var add = Math.ceil(ROOM - Math.max(0, min));
      b.style.setProperty("padding-left", (parseFloat(cs.paddingLeft) + add) + "px", "important");
      b.style.setProperty("padding-right", (parseFloat(cs.paddingRight) + add) + "px", "important");
    }
  } catch (e) {}
})();
true;
`;
