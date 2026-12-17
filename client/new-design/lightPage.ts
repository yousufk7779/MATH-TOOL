/**
 * NEW DESIGN light theme for the chapter reading pages (owner, 2026-12-16 night).
 * The chapter HTML (client/data/content) is written for a dark page and is NOT changed. In the new
 * design's light theme the page's WebView gets this CSS + script, which recolour it at render time:
 *   - dark boxes and cards -> light surfaces; faint white overlays -> faint navy overlays
 *   - white / light-grey text -> dark ink; bright theme colours (question text, headings, borders …)
 *     -> the same hue, darker, until they read on white (contrast >= 4.5:1)
 *   - text on a coloured badge or button keeps its colour
 *   - figures (svg): drawn exactly as on the dark page, on a dark rounded panel; small inline signs
 *     (brackets): only near-white strokes and fills -> dark ink, coloured fills never touched
 *   - images: a dark rounded backing, so white line art stays visible
 * When an element's class changes (an MCQ answered right or wrong), it is recoloured again.
 * The old design and the dark theme never load any of this.
 */

/** goes in the page <head>: the first paint is already light (before the script runs) */
export const LIGHT_PAGE_CSS = `<style id="nd-light-css">
  html, body { background: transparent !important; color: #1B2333 !important; }
  /* nothing is shown until the first screen has been made light (no dark flash); a short timer
     shows it anyway */
  html:not(.nd-ready) body { visibility: hidden !important; }
  .tts-btn, .tts-star { background: rgba(14,26,43,0.07) !important; }
  * { text-shadow: none !important; }
  /* figures marked by the script below: a dark panel, the drawing exactly as on the dark page. A mark
     (attribute), not inline styles, so nothing that redoes a card can take the panel off again */
  svg[data-nd-fig] { background-color: #1B2333 !important; color: #FFFFFF !important; }
  svg[data-nd-fig="big"] { border-radius: 10px !important; padding: 6px !important; }
  svg[data-nd-fig="chip"] { box-sizing: content-box !important; border-radius: 4px !important; padding: 2px 3px !important; }
</style>
<script>setTimeout(function () { document.documentElement.classList.add("nd-ready"); }, 150);</script>`;

/** runs at the end of the page body (and again from the injected script, where it does nothing the
 * second time). Before the page is first shown it recolours only what starts in the first screen and
 * a half; the rest follows in small steps straight after, while it is still below the screen. */
export const LIGHT_PAGE_JS = String.raw`
(function () {
  if (window.__ndLight) return;
  window.__ndLight = true;
  var INK = "rgb(27, 35, 51)";
  var INK2 = "rgb(74, 85, 104)";
  var MARK = "data-nd";
  var PAGE = 0.915; // luminance of #F5F6FA

  function parse(c) {
    if (!c) return null;
    var m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lum(c) { return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b); }
  function contrast(a, b) { var x = Math.max(a, b), y = Math.min(a, b); return (x + 0.05) / (y + 0.05); }
  function hsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, h = 0, s = 0;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h /= 6;
    }
    return { h: h, s: s, l: l };
  }
  function rgbOf(h, s, l) {
    function f(p, q, t) {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    if (s === 0) return { r: l * 255, g: l * 255, b: l * 255, a: 1 };
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return { r: f(p, q, h + 1 / 3) * 255, g: f(p, q, h) * 255, b: f(p, q, h - 1 / 3) * 255, a: 1 };
  }
  function css(c, a) {
    return "rgba(" + Math.round(c.r) + ", " + Math.round(c.g) + ", " + Math.round(c.b) + ", " + (a === undefined ? c.a : a) + ")";
  }
  function whiteish(c) { var x = hsl(c); return x.l > 0.9 || (x.l > 0.8 && x.s < 0.25); }
  function greyish(c) { var x = hsl(c); return x.s < 0.18 && x.l > 0.5; }
  function darkish(c) { return lum(c) < 0.06; }
  /** the same hue, darker, until it reads on white */
  function readable(c, bgL) {
    // measured on what is really behind the text (the screen's light grey, or a tinted box on it)
    var base = bgL === undefined ? PAGE : bgL;
    if (contrast(lum(c), base) >= 4.5) return null;
    var x = hsl(c), l = x.l, s = Math.min(1, x.s * 1.05), out = c;
    for (var i = 0; i < 60 && l > 0.05; i++) {
      l -= 0.02;
      out = rgbOf(x.h, s, l);
      if (contrast(lum(out), base) >= 4.6) break;
    }
    out.a = c.a;
    return out;
  }
  function set(el, prop, val) {
    el.style.setProperty(prop, val, "important");
    var had = el.getAttribute(MARK);
    var list = had ? had.split(",") : [];
    if (list.indexOf(prop) < 0) { list.push(prop); el.setAttribute(MARK, list.join(",")); }
  }
  function clear(el) {
    // a figure that is cleared is done again (its dark panel came back off after a card was redone)
    if (el.__ndDone) el.__ndDone = false;
    var had = el.getAttribute(MARK);
    if (!had) return;
    had.split(",").forEach(function (p) { el.style.removeProperty(p); });
    el.removeAttribute(MARK);
  }
  function inSvg(el) { return !!(el.ownerSVGElement || (el.closest && el.closest("svg") && el.tagName.toLowerCase() !== "svg")); }

  // 1) backgrounds and borders
  function boxes(el) {
    // the bar over a square root (utils/sqrtBar.ts) follows its text colour: never recoloured as a border
    if (el.classList && el.classList.contains("nd-rad")) return;
    var cs = getComputedStyle(el);
    var bg = parse(cs.backgroundColor);
    if (bg && bg.a > 0) {
      if (bg.a > 0.3 && darkish(bg)) set(el, "background-color", bg.a > 0.85 ? "#FFFFFF" : "rgba(255, 255, 255, 0.9)");
      else if (bg.a <= 0.5 && whiteish(bg)) set(el, "background-color", "rgba(14, 26, 43, " + Math.min(0.08, bg.a + 0.02).toFixed(3) + ")");
      else if (bg.a <= 0.5 && lum(bg) < 0.02) set(el, "background-color", "rgba(14, 26, 43, " + (bg.a * 0.2).toFixed(3) + ")");
    }
    var img = cs.backgroundImage;
    if (img && img.indexOf("gradient") >= 0) {
      var cols = (img.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(Boolean);
      if (cols.length && cols.every(function (c) { return darkish(c) || c.a < 0.2; })) {
        set(el, "background-image", "none");
        set(el, "background-color", "#FFFFFF");
      }
    }
    ["top", "right", "bottom", "left"].forEach(function (side) {
      if (parseFloat(cs["border-" + side + "-width"]) <= 0) return;
      var b = parse(cs["border-" + side + "-color"]);
      if (!b || b.a === 0) return;
      if (darkish(b) || (greyish(b) && b.a < 0.6) || (whiteish(b) && b.a < 1)) set(el, "border-" + side + "-color", "rgba(14, 26, 43, 0.14)");
      else if (whiteish(b)) set(el, "border-" + side + "-color", "rgba(14, 26, 43, 0.2)");
      else { var r = readable(b); if (r && hsl(b).l > 0.7) set(el, "border-" + side + "-color", css(readable({ r: b.r, g: b.g, b: b.b, a: 1 }) || b, b.a)); }
    });
  }
  // the colour behind an element (after step 1), or null for the light page
  // what is really behind an element: the page grey with every background above it laid on top
  function behind(el) {
    var chain = [];
    for (var e = el; e && e !== document.documentElement; e = e.parentElement) {
      var cs = getComputedStyle(e);
      var im = cs.backgroundImage;
      if (im && im.indexOf("gradient") >= 0) {
        var g = (im.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(Boolean);
        if (g.length && g.some(function (x) { return x.a > 0.5; })) { chain.push(g[0]); break; }
      }
      var c = parse(cs.backgroundColor);
      if (c && c.a > 0) { chain.push(c); if (c.a >= 0.99) break; }
    }
    var col = { r: 245, g: 246, b: 250, a: 1 };
    for (var i = chain.length - 1; i >= 0; i--) {
      var t = chain[i];
      col = { r: t.r * t.a + col.r * (1 - t.a), g: t.g * t.a + col.g * (1 - t.a), b: t.b * t.a + col.b * (1 - t.a), a: 1 };
    }
    return col;
  }
  // 2) text colour
  function text(el) {
    var c = parse(getComputedStyle(el).color);
    if (!c || c.a === 0) return;
    var bg = behind(el), bl = lum(bg);
    if (bl < 0.6) return; // a badge, button or dark figure box: keep its own colours
    if (whiteish(c)) set(el, "color", INK);
    else if (greyish(c)) set(el, "color", INK2);
    else { var r = readable(c, bl); if (r) set(el, "color", css(r)); }
  }
  // the filled shape drawn under a figure label (the last one before it that covers its middle)
  function underFill(shapes, textEl) {
    var r = textEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, hit = null;
    for (var i = 0; i < shapes.length; i++) {
      var sh = shapes[i];
      if (sh === textEl) break;
      if (!(sh.compareDocumentPosition(textEl) & 4)) continue; // only shapes drawn before the label
      var f = parse(getComputedStyle(sh).fill);
      if (!f || f.a < 0.5 || getComputedStyle(sh).fill === "none") continue;
      var b = sh.getBoundingClientRect();
      if (cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom) hit = f;
    }
    return hit;
  }
  // 3) figures: near-white strokes and fills only, never coloured ones
  function figure(svg) {
    if (svg.__ndDone) return;
    svg.__ndDone = true;
    var box = svg.getBoundingClientRect();
    // a drawn figure (not a small inline sign such as a bracket): its pale lines and labels were drawn
    // for the dark page, so it keeps them exactly and sits on a dark rounded panel, like the pictures
    // (owner 2026-12-17: Class 12 Chemistry Ch 10 figures faded on white)
    var vb = (svg.getAttribute("viewBox") || "").split(/[ ,]+/).map(parseFloat);
    var vw = vb.length === 4 ? vb[2] : parseFloat(svg.getAttribute("width")) || box.width;
    var vh = vb.length === 4 ? vb[3] : parseFloat(svg.getAttribute("height")) || box.height;
    // a small inline sign drawn in a pale colour that carries meaning (Class 11 Chemistry orbital boxes:
    // yellow ↑ and pink ↓ arrows) gets a small dark chip instead of being recoloured
    var big = vw >= 40 && vh >= 40;
    var pale = false;
    if (!big) {
      var marks = svg.querySelectorAll("*");
      for (var m = 0; m < marks.length && !pale; m++) {
        var ms = getComputedStyle(marks[m]);
        [ms.stroke, ms.fill].forEach(function (v) {
          var c = parse(v);
          if (v !== "none" && c && c.a > 0.5 && !whiteish(c) && contrast(lum(c), PAGE) < 3) pale = true;
        });
      }
    }
    if (big || pale) {
      // the panel itself comes from LIGHT_PAGE_CSS (a chip sits around the sign, never taken from its size)
      svg.setAttribute("data-nd-fig", big ? "big" : "chip");
      return;
    }
    var area = Math.max(1, box.width * box.height);
    var shapes = svg.querySelectorAll("rect, path, circle, ellipse, polygon");
    for (var i = 0; i < shapes.length; i++) {
      var f = parse(getComputedStyle(shapes[i]).fill);
      if (!f || f.a < 0.6 || !darkish(f)) continue;
      var r = shapes[i].getBoundingClientRect();
      if (r.width * r.height >= area * 0.6) return; // drawn on its own dark background: leave as is
    }
    var all = svg.querySelectorAll("*");
    var filled = svg.querySelectorAll("rect, path, circle, ellipse, polygon");
    for (var j = 0; j < all.length; j++) {
      var el = all[j], tag = el.tagName.toLowerCase();
      var cs = getComputedStyle(el);
      var fill = parse(cs.fill), stroke = parse(cs.stroke);
      var hasStroke = cs.stroke !== "none" && stroke && stroke.a > 0 && parseFloat(cs.strokeWidth) > 0;
      // white lines -> ink
      if (hasStroke && whiteish(stroke)) { set(el, "stroke", INK); }
      if (fill && fill.a > 0 && whiteish(fill) && cs.fill !== "none") {
        if (tag === "text" || tag === "tspan" || tag === "textpath") {
          // white words -> ink, unless they sit on a dark or strong coloured box
          var u0 = underFill(filled, el);
          if (!u0 || lum(u0) >= 0.4) set(el, "fill", INK);
        }
        // a white shape keeps its fill (it may be a label box with dark words on it); a thin ink
        // outline keeps it visible on the white page
        else if (!hasStroke || whiteish(stroke)) { set(el, "stroke", INK); set(el, "stroke-width", "1"); }
      }
      // a pale coloured or grey label: the same hue, darker, until it reads (shapes are never changed)
      else if ((tag === "text" || tag === "tspan" || tag === "textpath") && fill && fill.a > 0 && cs.fill !== "none") {
        var u1 = underFill(filled, el), base = u1 ? lum(u1) : PAGE;
        if (base >= 0.4) {
          if (greyish(fill)) { if (contrast(lum(fill), base) < 4.5) set(el, "fill", INK2); }
          else { var rd = readable(fill, base); if (rd) set(el, "fill", css(rd)); }
        }
      }
    }
    var sc = parse(getComputedStyle(svg).color);
    if (sc && whiteish(sc)) set(svg, "color", INK);
  }
  function images(root) {
    var imgs = root.querySelectorAll ? root.querySelectorAll("img") : [];
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute("src") || "";
      if (/^data:image\/(png|svg|gif|webp)|\.(png|svg|gif|webp)(\?|$)/i.test(src)) {
        set(imgs[i], "background-color", "#1B2333");
        set(imgs[i], "padding", "6px");
        set(imgs[i], "border-radius", "10px");
      }
    }
  }
  function run(root) {
    var els = [root].concat(Array.prototype.slice.call(root.querySelectorAll("*")));
    els.forEach(function (el) { if (el.nodeType === 1 && !inSvg(el) && el.tagName.toLowerCase() !== "svg") boxes(el); });
    els.forEach(function (el) { if (el.nodeType === 1 && !inSvg(el) && el.tagName.toLowerCase() !== "svg") text(el); });
    (root.tagName && root.tagName.toLowerCase() === "svg" ? [root] : Array.prototype.slice.call(root.querySelectorAll("svg"))).forEach(figure);
    images(root);
  }
  function redo(el) {
    var els = [el].concat(Array.prototype.slice.call(el.querySelectorAll("*")));
    els.forEach(clear);
    run(el);
  }
  // the page in parts: past any lone wrapper (one child holding everything), each block is one part;
  // the wrappers themselves are recoloured on their own
  function one(el) { if (!inSvg(el) && el.tagName.toLowerCase() !== "svg") { boxes(el); text(el); } }
  function parts() {
    var wrap = [document.body], node = document.body;
    while (node.children.length === 1 && node.children[0].tagName.toLowerCase() !== "svg") {
      node = node.children[0];
      wrap.push(node);
    }
    return { wrap: wrap, blocks: Array.prototype.slice.call(node.children) };
  }
  function later(list, done) {
    var i = 0;
    (function step() {
      var t0 = Date.now();
      while (i < list.length && Date.now() - t0 < 12) { try { run(list[i]); } catch (e) {} i++; }
      if (i < list.length) setTimeout(step, 0);
      else if (done) done();
    })();
  }
  var first = [], rest = [];
  try {
    var p = parts();
    p.wrap.forEach(one);
    var limit = (window.screen && screen.height ? screen.height : 800) * 1.5;
    p.blocks.forEach(function (b) { (b.getBoundingClientRect().top < limit ? first : rest).push(b); });
    first.forEach(function (b) { try { run(b); } catch (e) {} });
  } catch (e) {
    try { run(document.body); } catch (e2) {}
    rest = [];
  }
  document.documentElement.classList.add("nd-ready");
  later(rest);
  // once more a little later (late fonts, the app's own styles), in the same small steps
  setTimeout(function () {
    try { var q = parts(); q.wrap.forEach(one); later(q.blocks); } catch (e) {}
  }, 400);
  // an answer marked right or wrong (class change) or new parts added: recolour those
  var busy = false;
  new MutationObserver(function (list) {
    if (busy) return;
    busy = true;
    try {
      list.forEach(function (m) {
        if (m.type === "attributes" && m.target.nodeType === 1 && !inSvg(m.target)) redo(m.target);
        if (m.type === "childList") m.addedNodes.forEach(function (n) { if (n.nodeType === 1) run(n); });
      });
    } catch (e) {}
    busy = false;
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
})();
true;
`;
