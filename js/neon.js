/* Carmichael Henderson neon v2: mobile menu and 4-question email quiz */
(function () {
  var btn = document.querySelector(".menu");
  var nav = document.getElementById("mobile-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.hidden = open;
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        btn.setAttribute("aria-expanded", "false");
        nav.hidden = true;
      });
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !nav.hidden) {
        btn.setAttribute("aria-expanded", "false");
        nav.hidden = true;
        btn.focus();
      }
    });
  }

  document.querySelectorAll("[data-pick]").forEach(function (a) {
    a.addEventListener("click", function () {
      var val = a.getAttribute("data-pick");
      document.querySelectorAll('input[name="help"]').forEach(function (input) {
        if (input.value === val) input.checked = true;
      });
    });
  });

  var send = document.getElementById("quizsend");
  var form = document.getElementById("quiz");
  if (send && form) {
    send.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [];
      form.querySelectorAll("fieldset").forEach(function (fs) {
        var checked = fs.querySelector("input:checked");
        var legend = fs.querySelector("legend");
        var label = fs.getAttribute("data-email-label") || (legend ? legend.textContent.replace(/^\d+/, "").trim() : "");
        lines.push(label + ": " + (checked ? checked.value : ""));
      });
      var emailInput = form.querySelector('input[name="email"]');
      lines.push("Email: " + (emailInput ? emailInput.value.trim() : ""));
      window.location.href =
        "mailto:craig@hendersongroup.com.au?subject=" +
        encodeURIComponent("Campaign enquiry") +
        "&body=" +
        encodeURIComponent(lines.join("\n"));
    });
  }
})();
