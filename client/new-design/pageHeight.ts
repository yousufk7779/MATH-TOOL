/**
 * NEW DESIGN chapter pages (both themes): the page sends its height to the app as soon as it is laid
 * out (and again when everything has loaded), so the app sizes a new tab straight away instead of
 * waiting for its own timer. One height read, nothing else.
 */
export const PAGE_HEIGHT_JS = String.raw`
(function () {
  function post() {
    try {
      if (!window.ReactNativeWebView || !document.documentElement.clientWidth) return;
      var h = document.body.offsetHeight || document.documentElement.offsetHeight || document.body.scrollHeight;
      if (h > 0) window.ReactNativeWebView.postMessage(String(h));
    } catch (e) {}
  }
  post();
  window.addEventListener("load", post);
})();
true;
`;
