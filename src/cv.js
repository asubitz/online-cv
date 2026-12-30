/* Theme, the hidden contact details and "Save as PDF". The address and number are kept scrambled so that
   simple robots reading the page do not collect them. */
(function () {
  var root = document.documentElement, sys = matchMedia("(prefers-color-scheme: dark)"), KEY = "samplus-theme", choice = null, printing = false;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
  function dark() { return choice === "dark" || (choice !== "light" && sys.matches); }
  function apply() {
    var d = dark() && !printing;
    root.classList.toggle("dark", d);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = d ? "#000000" : "#ffffff";
  }
  apply();
  sys.addEventListener("change", apply);
  function plain(s) { return atob(s).split("").reverse().join(""); }
  function reveal() {
    [["mail", "mailto:", "%s"], ["tel", "tel:", "%s"]].forEach(function (k) {
      var li = document.querySelector('[data-secret="' + k[0] + '"]');
      if (!li || li.dataset.done) return;
      var v = plain(k[0] === "mail" ? "bW9jLnN1bHBtYXNAbmFpcmRh" : "OTI4IDEwMyAyNjcgMDQr"), a = document.createElement("a");
      a.href = k[1] + v.replace(/ /g, "");
      a.textContent = v;
      li.textContent = "";
      li.appendChild(a);
      li.hidden = false;
      li.dataset.done = "1";
    });
  }
  addEventListener("beforeprint", function () { printing = true; reveal(); apply(); });
  addEventListener("afterprint", function () { printing = false; apply(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-reveal")) reveal();
    if (b.hasAttribute("data-print")) { reveal(); window.print(); }
    if (b.hasAttribute("data-theme-toggle")) {
      choice = dark() ? "light" : "dark";
      if ((choice === "dark") === sys.matches) { choice = null; }
      try { if (choice) localStorage.setItem(KEY, choice); else localStorage.removeItem(KEY); } catch (err) { /* private mode */ }
      apply();
    }
  });
})();
