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
