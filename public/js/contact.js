// Telefoon en mail staan niet leesbaar in de HTML (tegen adressenverzamelaars).
// Pas in de browser worden ze omgezet naar een gewone, klikbare link.
(function () {
  function ontcijfer(s) { return atob(s).split("").reverse().join(""); }
  function telLeesbaar(n) { return n.replace("+31", "0").replace(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1-$2 $3 $4 $5"); }
  document.querySelectorAll("[data-c]").forEach(function (el) {
    var w = ontcijfer(el.getAttribute("data-c"));
    var soort = el.getAttribute("data-soort");
    var a = document.createElement("a");
    if (soort === "mail") { a.href = "mailto:" + w; a.textContent = w; }
    else if (soort === "sms") { a.href = "sms:" + w; a.textContent = el.getAttribute("data-label") || telLeesbaar(w); }
    else { a.href = "tel:" + w; a.textContent = telLeesbaar(w); }
    el.textContent = ""; el.appendChild(a);
  });
})();
