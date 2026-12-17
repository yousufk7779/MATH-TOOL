/**
 * The bar over a square root, as in a notebook (owner, 2026-12-17).
 * The chapters write a root as the text sign "√" followed by what is under it (√5, √x). A font's "√" is
 * only the hook; the bar over the number is never part of it. This runs in the chapter page before it is
 * shown and draws the bar over what is under the root, without changing any chapter text.
 *
 * Only clear roots get the bar (owner: "only where we are sure"):
 *   - a plain number: √5, √49, √2.5
 *   - plain letters (up to 3): √x, √a, √ab, √π
 * Everything else is left exactly as it is: a number joined to a letter (√3x), brackets (√(a + b)),
 * a power or fraction after it (√x², √x<sup>2</sup>, √2/3), a minus sign, or a root whose number is in
 * another tag. Text inside figures (svg), scripts and styles is never touched.
 */
export const SQRT_BAR_JS = String.raw`
(function () {
  if (window.__sqrtBar) return;
  window.__sqrtBar = true;
  try {
    var st = document.createElement("style");
    st.textContent =
      ".nd-rad{border-top:0.09em solid currentColor;padding-top:0.06em;margin-left:-0.04em;}";
    (document.head || document.documentElement).appendChild(st);
    // √, then a plain number or 1–3 plain letters, then nothing that would make it unclear:
    // no letter, digit, bracket, slash, power sign or decimal part right after it
    var RE = /√(\d+(?:\.\d+)?|[A-Za-zπθ]{1,3})(?![0-9A-Za-zπθ(\/^²³⁴⁵⁶⁷⁸⁹¹⁰ⁿ√]|\.\d)/g;
    var SKIP = /^(svg|script|style|textarea|sup|sub)$/i;
    var BLOCK = /^(div|p|li|ul|ol|td|th|tr|table|h[1-6]|section|article|br)$/i;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) if (n.nodeValue.indexOf("√") >= 0) nodes.push(n);
    nodes.forEach(function (node) {
      for (var a = node.parentNode; a && a !== document.body; a = a.parentNode) {
        if (a.nodeType === 1 && (SKIP.test(a.tagName) || a.namespaceURI === "http://www.w3.org/2000/svg")) return;
      }
      var text = node.nodeValue, m, last = 0, parts = [];
      RE.lastIndex = 0;
      while ((m = RE.exec(text))) {
        var end = m.index + m[0].length;
        // the root ends its text: whatever tag comes straight after it decides. A power, a fraction, or
        // anything starting with a letter, digit or bracket (√3<i>x</i>, √3<span>(x − 1)</span>) makes it
        // unclear, so it is left as it is
        if (end === text.length) {
          // the next thing after the root, also when the root ends an inline tag (<b>√3</b><i>x</i>);
          // a block (line, cell, box) ends the search
          var nx = node.nextSibling, up = node.parentNode;
          while (!nx && up && up !== document.body && !BLOCK.test(up.tagName)) {
            nx = up.nextSibling;
            up = up.parentNode;
          }
          if (nx && nx.nodeType === 3 && /^[0-9A-Za-zπθ(\[\/^²³⁴⁵⁶⁷⁸⁹¹⁰ⁿ√]/.test(nx.nodeValue)) continue;
          if (nx && nx.nodeType === 1) {
            var tag = nx.tagName.toLowerCase();
            var cls = String(nx.className || "");
            if (tag === "sup" || tag === "sub" || /frac|num|den/.test(cls)) continue;
            if (/^[0-9A-Za-zπθ(\[\/^²³⁴⁵⁶⁷⁸⁹¹⁰ⁿ√]/.test(nx.textContent || "")) continue;
          }
        }
        parts.push(document.createTextNode(text.slice(last, m.index + 1)));
        var sp = document.createElement("span");
        sp.className = "nd-rad";
        sp.textContent = m[1];
        parts.push(sp);
        last = end;
      }
      if (!parts.length) return;
      parts.push(document.createTextNode(text.slice(last)));
      var f = document.createDocumentFragment();
      parts.forEach(function (p) { f.appendChild(p); });
      node.parentNode.replaceChild(f, node);
    });
  } catch (e) {}
})();
true;
`;
