// Language switch: stay on the same page. Every page exists in both languages at the same path
// (build_site.py checks it): English at /, French under /fr/.
document.addEventListener("click", function (event) {
  var link = event.target.closest && event.target.closest("a[hreflang]");
  if (!link || !link.closest(".md-header")) return;
  var lang = link.getAttribute("hreflang");
  var path = window.location.pathname.replace(/^\/fr(\/|$)/, "/");
  event.preventDefault();
  event.stopImmediatePropagation();
  window.location.href = (lang === "fr" ? "/fr" : "") + path + window.location.hash;
}, true);
