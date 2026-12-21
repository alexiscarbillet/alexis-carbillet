// Contact form: the site is static (GitHub Pages), so the form opens the visitor's email app
// with the message ready to send. Nothing goes through a third-party service.
(function () {
  function setup() {
    var form = document.getElementById("contact-form");
    if (!form || form.dataset.ready) return;
    form.dataset.ready = "1";
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var value = function (name) { return form.elements[name].value.trim(); };
      var labels = form.dataset;
      var subject = value("subject") || labels.defaultSubject;
      var lines = [value("message"), "", "--", value("name")];
      if (value("company")) lines.push(value("company"));
      lines.push(value("email"));
      var link = "mailto:" + form.dataset.to +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      form.dataset.lastLink = link;
      window.location.href = link;
      var note = document.getElementById("contact-sent");
      if (note) note.hidden = false;
    });
  }
  // Instant navigation swaps pages without a reload: run again on each page.
  if (typeof document$ !== "undefined") document$.subscribe(setup);
  else document.addEventListener("DOMContentLoaded", setup);
})();
