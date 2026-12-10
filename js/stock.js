/* Stock available cards + vehicle enquiry.
   Renders window.CH_STOCK. Enquiries go to craig@hendersongroup.com.au via FormSubmit,
   with a mailto fallback — the same relay as the consultation form.
*/
(function () {
  const DEST_EMAIL = "craig@hendersongroup.com.au";
  const FORMSUBMIT = "https://formsubmit.co/ajax/" + DEST_EMAIL;
  const PLACEHOLDERS = {
    saloon: "assets/stock/placeholder-saloon.svg?v=ch-stock4",
    suv: "assets/stock/placeholder-suv.svg?v=ch-stock4"
  };

  const grid = document.getElementById("stock-grid");
  const form = document.getElementById("stock-enquire-form");
  const vehicleInput = document.getElementById("vehicle");
  const vehicleHint = document.getElementById("vehicle-hint");

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function vehicleName(item) {
    if (item.name) return String(item.name).trim();
    return [item.year, item.make, item.model].filter(Boolean).join(" ").trim();
  }

  function priceLabel(item) {
    const price = (item.price || "").trim();
    return price || "Price on application";
  }

  function photoList(item) {
    if (Array.isArray(item.photos) && item.photos.length) {
      return item.photos.map(function (p) {
        if (typeof p === "string") return { src: p, webp: "", alt: "" };
        return {
          src: p.src || "",
          webp: p.webp || "",
          alt: p.alt || "",
          label: p.label || "",
          fit: p.fit || ""
        };
      }).filter(function (p) { return p.src; });
    }
    if ((item.photo || "").trim()) {
      return [{ src: item.photo.trim(), webp: "", alt: "" }];
    }
    return [];
  }

  function pictureHtml(photo, fallbackAlt, imgClass, eager) {
    const alt = photo.alt || fallbackAlt || "";
    const classes = [];
    if (imgClass) classes.push(imgClass);
    if (photo.fit === "contain") classes.push("stock-fit-contain");
    const cls = classes.length ? ' class="' + classes.join(" ") + '"' : "";
    const loading = eager ? "eager" : "lazy";
    const img = '<img' + cls + ' src="' + escapeHtml(photo.src) + '" alt="' + escapeHtml(alt) + '" width="1600" height="900" loading="' + loading + '" decoding="async">';
    if (photo.webp) {
      return '<picture><source srcset="' + escapeHtml(photo.webp) + '" type="image/webp">' + img + "</picture>";
    }
    return img;
  }

  function mediaFor(item) {
    const name = vehicleName(item);
    const photos = photoList(item);
    if (!photos.length) {
      const src = PLACEHOLDERS[item.silhouette] || PLACEHOLDERS.saloon;
      return '<div class="stock-media"><img class="stock-placeholder-art" src="' + escapeHtml(src) + '" alt="" width="800" height="450"></div>';
    }
    const main = photos[0];
    const badge = item.sold ? '<span class="stock-sold-badge">SOLD</span>' : "";
    let html = '<div class="stock-gallery"><div class="stock-media">' + badge + pictureHtml(main, name, "", !!item.sold) + "</div>";
    if (photos.length > 1) {
      html += '<div class="stock-thumbs" role="list">';
      photos.forEach(function (p, i) {
        const label = p.label || (i === 0 ? "Side profile" : "Photograph " + (i + 1));
        html += '<button type="button" class="stock-thumb" aria-pressed="' + (i === 0 ? "true" : "false") + '" aria-label="' + escapeHtml(label) + '" data-src="' + escapeHtml(p.src) + '" data-webp="' + escapeHtml(p.webp || "") + '" data-alt="' + escapeHtml(p.alt || name) + '" data-fit="' + escapeHtml(p.fit || "cover") + '">' +
          pictureHtml(p, p.alt || name, "", true) +
          "</button>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function factRows(item) {
    const rows = [];
    if (item.registration) rows.push(["Registration", item.registration]);
    if (item.odometer) rows.push(["Odometer", item.odometer]);
    const specFacts = item.specs && item.specs.facts;
    if (Array.isArray(specFacts)) {
      specFacts.forEach(function (row) {
        if (row && row[0] && row[1]) rows.push([row[0], row[1]]);
      });
    }
    (item.notes || []).forEach(function (note) {
      if (note) rows.push(["", note]);
    });
    return rows;
  }

  function listHtml(items) {
    if (!items || !items.length) return "";
    return "<ul>" + items.map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("") + "</ul>";
  }

  function equipmentHtml(item) {
    const spec = item.specs;
    if (!spec) return "";
    let inner = "";
    if (spec.specification && spec.specification.length) {
      inner += '<div class="stock-equip-block"><h3>Specification</h3><dl>' +
        spec.specification.map(function (row) {
          return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
        }).join("") + "</dl></div>";
    }
    if (spec.options && spec.options.length) {
      inner += '<div class="stock-equip-block"><h3>Factory options</h3>' + listHtml(spec.options) + "</div>";
    }
    (spec.packages || []).forEach(function (pkg) {
      if (!pkg || !pkg.name) return;
      inner += '<div class="stock-equip-block"><h3>' + escapeHtml(pkg.name) + "</h3>" + listHtml(pkg.items) + "</div>";
    });
    (spec.equipment || []).forEach(function (group) {
      if (!group || !group.heading) return;
      inner += '<div class="stock-equip-block"><h3>' + escapeHtml(group.heading) + "</h3>" + listHtml(group.items) + "</div>";
    });
    if (!inner) return "";
    return '<details class="stock-equip"><summary>Full equipment</summary><div class="stock-equip-body">' + inner + "</div></details>";
  }

  function cardHtml(item) {
    const name = vehicleName(item);
    const facts = factRows(item).map(function (row) {
      if (row[0]) {
        return '<div class="stock-fact"><span class="k">' + escapeHtml(row[0]) + '</span><span class="v">' + escapeHtml(row[1]) + "</span></div>";
      }
      return '<div class="stock-fact stock-fact-note"><span class="v">' + escapeHtml(row[1]) + "</span></div>";
    }).join("");

    const kicker = photoList(item).length ? "" : '<p class="stock-photo-kicker">Photograph to follow</p>';
    const blurb = item.blurb
      ? '<p class="stock-blurb">' + escapeHtml(item.blurb) + "</p>"
      : "";
    return (
      '<article class="stock-card reveal" id="stock-' + escapeHtml(item.id) + '" data-stock-id="' + escapeHtml(item.id) + '">' +
        mediaFor(item) +
        '<div class="stock-body">' +
          kicker +
          '<h2 class="serif">' + escapeHtml(name) + "</h2>" +
          '<div class="stock-facts">' + facts + "</div>" +
          blurb +
          '<div class="stock-price">' + escapeHtml(priceLabel(item)) + "</div>" +
          equipmentHtml(item) +
          '<a class="btn stock-enquire-btn" href="#enquire" data-vehicle-id="' + escapeHtml(item.id) + '">Enquire</a>' +
        "</div>" +
      "</article>"
    );
  }

  function findVehicle(id) {
    const list = window.CH_STOCK || [];
    return list.find(function (item) { return item.id === id; }) || null;
  }

  function selectVehicle(id, opts) {
    const item = findVehicle(id);
    if (!item || !vehicleInput) return false;
    const name = vehicleName(item);
    vehicleInput.value = name;
    if (vehicleHint) {
      vehicleHint.textContent = item.registration
        ? "Registration " + item.registration
        : "";
    }
    $$(".stock-card").forEach(function (card) {
      card.classList.toggle("is-selected", card.getAttribute("data-stock-id") === id);
    });
    const enquire = document.getElementById("enquire");
    if (opts && opts.scroll && enquire) {
      enquire.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const nameField = $("#fullName");
    if (opts && opts.focus && nameField) nameField.focus();
    return true;
  }

  function soldCardHtml(item) {
    const name = vehicleName(item);
    const facts = factRows(item).map(function (row) {
      if (row[0]) {
        return '<div class="stock-fact"><span class="k">' + escapeHtml(row[0]) + '</span><span class="v">' + escapeHtml(row[1]) + "</span></div>";
      }
      return '<div class="stock-fact stock-fact-note"><span class="v">' + escapeHtml(row[1]) + "</span></div>";
    }).join("");
    return (
      '<article class="stock-card stock-card-sold reveal" id="stock-' + escapeHtml(item.id) + '">' +
        mediaFor(item) +
        '<div class="stock-body">' +
          '<h2 class="serif">' + escapeHtml(name) + "</h2>" +
          (facts ? '<div class="stock-facts">' + facts + "</div>" : "") +
        "</div>" +
      "</article>"
    );
  }

  function renderCards() {
    if (!grid) return;
    const list = window.CH_STOCK || [];
    if (!list.length) {
      grid.innerHTML = '<p class="stock-empty">No vehicles are listed at the moment. Please enquire and we will reply.</p>';
      return;
    }
    grid.innerHTML = list.map(cardHtml).join("");
    setupGalleries();
  }

  function renderSold() {
    const soldGrid = document.getElementById("sold-grid");
    if (!soldGrid) return;
    const list = window.CH_SOLD || [];
    if (!list.length) {
      soldGrid.innerHTML = "";
      return;
    }
    soldGrid.innerHTML = list.map(soldCardHtml).join("");
    setupGalleries();
  }

  function setupGalleries() {
    $$(".stock-thumbs").forEach(function (thumbs) {
      const media = thumbs.previousElementSibling;
      if (!media || !media.classList.contains("stock-media")) return;
      $$(".stock-thumb", thumbs).forEach(function (btn) {
        btn.addEventListener("click", function () {
          $$(".stock-thumb", thumbs).forEach(function (b) {
            b.setAttribute("aria-pressed", "false");
          });
          btn.setAttribute("aria-pressed", "true");
          const src = btn.getAttribute("data-src");
          const webp = btn.getAttribute("data-webp") || "";
          const alt = btn.getAttribute("data-alt") || "";
          const fit = btn.getAttribute("data-fit") || "cover";
          const source = media.querySelector("source");
          const img = media.querySelector("img");
          if (source) {
            if (webp) source.setAttribute("srcset", webp);
            else source.removeAttribute("srcset");
          }
          if (img) {
            img.setAttribute("src", src);
            img.setAttribute("alt", alt);
            img.classList.toggle("stock-fit-contain", fit === "contain");
          }
        });
      });
    });
  }

  function showErrors(errs) {
    $$("[data-err]").forEach(function (el) { el.classList.remove("show"); el.textContent = ""; });
    $$(".input").forEach(function (el) { el.classList.remove("err"); });
    if (!errs) return;
    Object.keys(errs).forEach(function (field) {
      const el = $('[data-err="' + field + '"]');
      if (el) { el.textContent = errs[field]; el.classList.add("show"); }
      const input = $('[name="' + field + '"]');
      if (input) input.classList.add("err");
    });
  }

  function setStatus(msg, isErr) {
    const el = $(".form-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("err", !!isErr);
  }

  function validate() {
    const errs = {};
    const vehicle = (vehicleInput && vehicleInput.value || "").trim();
    const fullName = ($("[name='fullName']") || {}).value || "";
    const email = (($("[name='email']") || {}).value || "").trim();
    const phone = (($("[name='phone']") || {}).value || "").trim();
    const nda = $("[name='nda']");
    if (!vehicle) errs.vehicle = "Choose a vehicle from the list, or tap Enquire on a car.";
    if (fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = "Enter a valid email address.";
    if (!/^[+()\-\s\d]{7,}$/.test(phone)) errs.phone = "Enter a valid phone number.";
    if (nda && !nda.checked) errs.nda = "Please acknowledge the confidentiality terms.";
    return Object.keys(errs).length ? errs : null;
  }

  function showSuccess(ref) {
    const success = $(".form-success");
    const fields = $(".stock-enquire-fields");
    const actions = $(".form-actions");
    if (fields) fields.hidden = true;
    if (actions) actions.hidden = true;
    if (success) success.classList.add("active");
    const idEl = $(".submission-id");
    if (idEl) idEl.textContent = ref;
    setStatus("");
  }

  function buildMailto(record, ref) {
    const lines = [
      "Vehicle enquiry — " + ref,
      "",
      "Vehicle: " + record.vehicle,
      "Registration: " + (record.registration || "—"),
      "Name: " + record.fullName,
      "Email: " + record.email,
      "Phone: " + record.phone,
      "Message: " + (record.message || "—"),
      "Confidentiality acknowledged: yes",
      "Submitted: " + record.submittedAt
    ];
    return "mailto:" + DEST_EMAIL
      + "?subject=" + encodeURIComponent("Vehicle enquiry — " + record.vehicle)
      + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function currentRecord() {
    const vehicle = (vehicleInput && vehicleInput.value || "").trim();
    const selected = $$(".stock-card.is-selected")[0];
    const item = selected ? findVehicle(selected.getAttribute("data-stock-id")) : null;
    return {
      vehicle: vehicle,
      registration: item ? (item.registration || "") : "",
      fullName: ($("[name='fullName']") || {}).value || "",
      email: (($("[name='email']") || {}).value || "").trim(),
      phone: (($("[name='phone']") || {}).value || "").trim(),
      message: ($("[name='message']") || {}).value || "",
      submittedAt: new Date().toISOString()
    };
  }

  function submit(e) {
    if (e) e.preventDefault();
    const hp = $("[name='hp_website']");
    if (hp && hp.value) return;

    const errs = validate();
    if (errs) { showErrors(errs); return; }
    showErrors(null);

    const ref = "CH-ST-" + Date.now().toString(36).toUpperCase();
    const record = currentRecord();
    const nextBtn = $(".btn-next");
    if (nextBtn) {
      nextBtn.disabled = true;
      nextBtn.classList.add("is-sending");
      nextBtn.textContent = "Sending…";
    }
    setStatus("Sending your enquiry to " + DEST_EMAIL + "…");

    const payload = {
      _subject: "Vehicle enquiry — " + record.vehicle,
      _template: "table",
      _captcha: "false",
      _replyto: record.email,
      name: record.fullName,
      email: record.email,
      phone: record.phone,
      vehicle: record.vehicle,
      registration: record.registration || "—",
      message: record.message || "I would like to enquire about this vehicle.",
      reference: ref
    };

    fetch(FORMSUBMIT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error("submit-failed");
      return res.json().catch(function () { return {}; });
    }).then(function () {
      showSuccess(ref);
    }).catch(function () {
      setStatus("The secure email relay could not be confirmed from this browser. Opening a direct email to " + DEST_EMAIL + " so the enquiry is not lost.", true);
      window.location.href = buildMailto(record, ref);
      showSuccess(ref);
    }).finally(function () {
      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.classList.remove("is-sending");
        nextBtn.textContent = "Send enquiry";
      }
    });
  }

  function initFromQuery() {
    var id = "";
    try {
      id = new URLSearchParams(window.location.search).get("vehicle") || "";
    } catch (e) { id = ""; }
    if (id && selectVehicle(id, { scroll: window.location.hash === "#enquire" })) return;
    const list = window.CH_STOCK || [];
    if (list[0]) selectVehicle(list[0].id);
  }

  function init() {
    renderCards();
    renderSold();
    initFromQuery();

    $$(".stock-enquire-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        selectVehicle(btn.getAttribute("data-vehicle-id"), { scroll: true, focus: true });
        if (history.replaceState) {
          history.replaceState(null, "", "stock.html?vehicle=" + encodeURIComponent(btn.getAttribute("data-vehicle-id")) + "#enquire");
        }
      });
    });

    if (form) form.addEventListener("submit", submit);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
