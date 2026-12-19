if (window.lucide) { lucide.createIcons(); }
      (function () {
        var btn = document.getElementById("copyEmail");
        var label = document.getElementById("copyLabel");
        if (!btn) return;
        btn.addEventListener("click", function () {
          var email = "dennis_moss10@hotmail.com";
          function done() {
            label.textContent = "Copied — dennis_moss10@hotmail.com";
            btn.classList.add("copied");
            setTimeout(function () {
              label.textContent = "Copy email address";
              btn.classList.remove("copied");
            }, 2600);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(done, function () { fallback(); });
          } else { fallback(); }
          function fallback() {
            var ta = document.createElement("textarea");
            ta.value = email;
            ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch (e) {}
            document.body.removeChild(ta);
            done();
          }
        });
      })();

(function () {
  var t = document.querySelector(".nav-toggle");
  var l = document.getElementById("navLinks");
  if (!t || !l) return;
  function set(open) {
    l.classList.toggle("open", open);
    t.setAttribute("aria-expanded", open ? "true" : "false");
    t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  t.addEventListener("click", function () { set(!l.classList.contains("open")); });
  l.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
})();
