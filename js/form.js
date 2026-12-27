/* Multi-step consultation form
   Production (2 steps): 1) Sector + contact  2) Optional volume, constraint, detail
   Variants keep 3 or 4 steps. Submits to craig@hendersongroup.com.au via FormSubmit,
   with mailto fallback.
*/
(function () {
  const STORAGE_KEY = "ch_form_progress";
  const SESSION_FLAG = "ch_form_session";
  const SUBMIT_KEY = "ch_submissions";
  const DEST_EMAIL = "craig@hendersongroup.com.au";
  const FORMSUBMIT = "https://formsubmit.co/ajax/" + DEST_EMAIL;
  const LANG = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  const IS_PT = LANG.indexOf("pt") === 0;

  const I18N = IS_PT ? {
    industry: "Escolha um segmento.",
    country: "Escolha o país ou a região.",
    leadCapacity: "Escolha o volume mensal que a sua equipe consegue atender.",
    buyerWho: "Diga com quem você quer falar: algumas palavras bastam.",
    moreDetail: "Incluir briefing opcional",
    buyerMarket: "Diga o mercado ou a região desses compradores.",
    qualification: "Marque o que torna uma consulta qualificada.",
    fullName: "Informe seu nome completo.",
    firmName: "Informe o nome da empresa.",
    email: "Informe um e-mail comercial válido.",
    phone: "Informe um telefone válido.",
    nda: "Confirme o aviso de confidencialidade.",
    continue: "Continuar",
    submit: "Enviar o briefing",
    sending: "Enviando…",
    sendingStatus: "Enviando sua consulta para ",
    relayFail: "Não foi possível confirmar o envio por este navegador. Abrindo um e-mail direto para ",
    relayFailTail: " para a consulta não se perder.",
    restore: "Há uma consulta salva neste aparelho. Quer continuar de onde parou?",
    discard: "Descartar",
    resume: "Continuar",
    review: [
      ["Tipo de negócio", "industry"],
      ["Sede", "country"],
      ["Volume mensal", "leadCapacity"],
      ["Gargalo", "pipelinePain"],
      ["CPL atual", "currentCpl"],
      ["Comprador", "buyerWho"],
      ["Mercado do comprador", "buyerMarket"],
      ["Qualificação", "qualification"],
      ["Nota de qualificação", "qualificationNote"],
      ["Nunca enviar", "hardRejects"],
      ["Canal preferido", "preferredChannel"],
      ["Melhor horário", "preferredTime"],
    ],
    reviewEmpty: "Não informado",
  } : {
    industry: "Please select an industry.",
    country: "Please choose a country or region.",
    leadCapacity: "Select the monthly volume your team can handle.",
    buyerWho: "Say who you want to speak to: a short line is enough.",
    buyerMarket: "Say where those buyers are: city, region, or country.",
    qualification: "Select what makes an enquiry qualified.",
    pipelinePain: "Choose where the pipeline hurts, or skip if you prefer.",
    moreDetail: "Add optional brief",
    fullName: "Please enter your full name.",
    firmName: "Please enter your firm's name.",
    email: "Enter a valid business email address.",
    phone: "Enter a valid phone number.",
    nda: "Please acknowledge the confidentiality terms.",
    continue: "Continue",
    submit: "Send the brief",
    sending: "Sending…",
    sendingStatus: "Sending your enquiry to ",
    relayFail: "The secure email relay could not be confirmed from this browser. Opening a direct email to ",
    relayFailTail: " so the enquiry is not lost.",
    restore: "You have a saved consultation in progress. Continue where you left off?",
    discard: "Discard",
    resume: "Resume",
    review: [
      ["Kind of business", "industry"],
      ["Firm based in", "country"],
      ["Monthly volume", "leadCapacity"],
      ["Constraint", "pipelinePain"],
      ["Current CPL", "currentCpl"],
      ["Buyer who", "buyerWho"],
      ["Buyer market", "buyerMarket"],
      ["Qualified when", "qualification"],
      ["Qualification note", "qualificationNote"],
      ["Hard rejects", "hardRejects"],
      ["Preferred channel", "preferredChannel"],
      ["Preferred time", "preferredTime"],
    ],
    reviewEmpty: "Not given",
  };

  const state = {
    step: 1,
    total: Math.max(1, document.querySelectorAll(".form-step").length),
    data: {
      industry: "",
      country: "",
      leadCapacity: "",
      pipelinePain: "",
      currentCpl: "",
      buyerWho: "",
      buyerMarket: "",
      qualification: [],
      qualificationNote: "",
      hardRejects: "",
      preferredChannel: "",
      preferredTime: "",
      fullName: "",
      firmName: "",
      email: "",
      phone: "",
      nda: false,
    },
    started: null,
    sending: false,
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function asList(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    if (typeof value === "string" && value.trim()) return [value.trim()];
    return [];
  }

  function clip(text, n) {
    const t = (text || "").trim();
    if (!t) return I18N.reviewEmpty;
    return t.length > n ? t.slice(0, n) + "…" : t;
  }

  function formatList(value) {
    const list = asList(value);
    return list.length ? list.join(" · ") : I18N.reviewEmpty;
  }

  function hasActiveSession() {
    try { return sessionStorage.getItem(SESSION_FLAG) === "1"; } catch (e) { return false; }
  }
  function markSession() {
    try { sessionStorage.setItem(SESSION_FLAG, "1"); } catch (e) {}
  }
  function save() {
    try {
      markSession();
      state.started = state.started || Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        step: state.step, data: state.data, started: state.started
      }));
    } catch (e) { /* ignore */ }
  }
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function clearSaved() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }
  function normalizeSaved(data) {
    if (!data || typeof data !== "object") return {};
    const next = Object.assign({}, data);
    next.qualification = asList(next.qualification);
    delete next.dealBand;
    delete next.buyerDescription;
    return next;
  }
  function silentRestore() {
    const saved = loadSaved();
    if (!saved || !saved.data) return;
    const data = normalizeSaved(saved.data);
    if (Object.values(data).every(function (v) { return !v || (Array.isArray(v) && !v.length); })) return;
    Object.assign(state.data, data);
    state.started = saved.started;
    state.step = Math.min(saved.step || 1, state.total);
  }

  function contactErrors() {
    const errs = {};
    if (!state.data.fullName || state.data.fullName.trim().length < 2) errs.fullName = I18N.fullName;
    if (!state.data.firmName || state.data.firmName.trim().length < 2) errs.firmName = I18N.firmName;
    const email = (state.data.email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = I18N.email;
    const phone = (state.data.phone || "").trim();
    if (!/^[+()\-\s\d]{7,}$/.test(phone)) errs.phone = I18N.phone;
    if (!state.data.nda) errs.nda = I18N.nda;
    return Object.keys(errs).length ? errs : null;
  }

  function requiredErrors() {
    const errs = {};
    if (!state.data.industry) errs.industry = I18N.industry;
    Object.assign(errs, contactErrors() || {});
    return Object.keys(errs).length ? errs : null;
  }

  const validators = {};
  if (state.total === 2) {
    validators[1] = requiredErrors;
    validators[2] = function () { return null; };
  } else if (state.total === 3) {
    validators[1] = function () { return state.data.industry ? null : { industry: I18N.industry }; };
    validators[2] = function () {
      return state.data.leadCapacity ? null : { leadCapacity: I18N.leadCapacity };
    };
    validators[3] = contactErrors;
  } else {
    validators[1] = function () { return state.data.industry ? null : { industry: I18N.industry }; };
    validators[2] = function () { return state.data.country ? null : { country: I18N.country }; };
    validators[3] = function () {
      return state.data.leadCapacity ? null : { leadCapacity: I18N.leadCapacity };
    };
    validators[4] = contactErrors;
  }

  function showErrors(errs) {
    $$("[data-err]").forEach(function (el) { el.classList.remove("show"); el.textContent = ""; });
    $$(".input, .select, .combo-input, textarea.input").forEach(function (el) { el.classList.remove("err"); });
    if (!errs) return;
    Object.entries(errs).forEach(function (entry) {
      const field = entry[0], msg = entry[1];
      const el = $('[data-err="' + field + '"]');
      if (el) { el.textContent = msg; el.classList.add("show"); }
      const input = $('[name="' + field + '"]') || $('[data-field="' + field + '"] .combo-input');
      if (input) input.classList.add("err");
    });
  }

  function setStatus(msg, isErr) {
    const el = $(".form-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("err", !!isErr);
  }

  function updateProgress() {
    const pct = (state.step / state.total) * 100;
    const fill = $(".form-progress-fill");
    if (fill) fill.style.width = pct + "%";
    const bar = $(".form-progress-bar");
    if (bar) bar.setAttribute("aria-valuenow", String(state.step));
    $$(".form-progress-labels span").forEach(function (el, i) {
      el.classList.remove("active", "done");
      if (i + 1 < state.step) el.classList.add("done");
      else if (i + 1 === state.step) el.classList.add("active");
    });
  }

  function updateNextState() {
    const next = $(".btn-next");
    const more = $(".btn-more");
    if (more) {
      more.hidden = state.total !== 2 || state.step !== 1 || state.sending;
      more.disabled = state.sending || (state.step === 1 && !state.data.industry);
    }
    if (!next) return;
    if (state.sending) {
      next.disabled = true;
      next.classList.remove("is-ghost");
      next.classList.add("is-sending");
      next.setAttribute("aria-disabled", "true");
      return;
    }
    next.classList.remove("is-sending");
    const ghost = (state.step === 1 && !state.data.industry);
    next.disabled = ghost;
    next.classList.toggle("is-ghost", ghost);
    if (ghost) {
      next.setAttribute("aria-disabled", "true");
      next.setAttribute("aria-label", state.total === 2 ? "Select an industry to send the brief" : "Select an industry to continue");
    } else {
      next.removeAttribute("aria-disabled");
      next.removeAttribute("aria-label");
    }
    next.textContent = (state.total === 2 || state.step === state.total) ? I18N.submit : I18N.continue;
    if (more) more.textContent = I18N.moreDetail;
  }

  function showStep(n) {
    state.step = n;
    $$(".form-step").forEach(function (el) { el.classList.remove("active"); });
    const active = $('.form-step[data-step="' + n + '"]');
    if (active) active.classList.add("active");
    updateProgress();
    const back = $(".btn-back");
    if (back) back.disabled = (n === 1);
    updateNextState();
    const shell = $(".form-shell");
    if (shell) shell.scrollIntoView({ behavior: "smooth", block: "nearest" });
    save();
  }

  function next() {
    if (state.sending) return;
    if (state.total === 2) {
      const check = requiredErrors();
      if (check) {
        if (state.step !== 1) showStep(1);
        showErrors(check);
        return;
      }
      showErrors(null);
      submit();
      return;
    }
    const check = validators[state.step] && validators[state.step]();
    if (check) { showErrors(check); return; }
    showErrors(null);
    if (state.step < state.total) showStep(state.step + 1);
    else submit();
  }
  function moreBrief() {
    if (state.sending) return;
    if (!state.data.industry) {
      showErrors({ industry: I18N.industry });
      return;
    }
    showErrors(null);
    showStep(2);
  }
  function back() {
    showErrors(null);
    if (state.step > 1) showStep(state.step - 1);
  }

  function selectIndustry(value) {
    if (!value) return false;
    const tile = $$("#industry-grid .radio-tile").find(function (t) { return t.dataset.value === value; });
    if (!tile) return false;
    $$("#industry-grid .radio-tile").forEach(function (t) {
      t.classList.remove("selected");
      t.setAttribute("aria-pressed", "false");
    });
    tile.classList.add("selected");
    tile.setAttribute("aria-pressed", "true");
    state.data.industry = tile.dataset.value;
    showErrors(null);
    updateNextState();
    save();
    return true;
  }

  function setupIndustryTiles() {
    $$("#industry-grid .radio-tile").forEach(function (tile) {
      tile.setAttribute("aria-pressed", tile.dataset.value === state.data.industry ? "true" : "false");
      tile.addEventListener("click", function () {
        selectIndustry(tile.dataset.value);
      });
      if (tile.dataset.value === state.data.industry) tile.classList.add("selected");
    });
  }

  function setupIndustryCards() {
    $$(".industry-card[data-industry]").forEach(function (card) {
      card.addEventListener("click", function () {
        selectIndustry(card.getAttribute("data-industry"));
      });
    });
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get("industry");
      if (fromQuery) selectIndustry(fromQuery);
    } catch (e) { /* ignore */ }
  }

  function setupPillGroups() {
    $$("[data-pillgroup]").forEach(function (group) {
      const field = group.dataset.pillgroup;
      const multi = group.dataset.multiselect === "true";
      $$(".pill", group).forEach(function (pill) {
        const selected = multi
          ? asList(state.data[field]).indexOf(pill.dataset.value) !== -1
          : pill.dataset.value === state.data[field];
        pill.classList.toggle("selected", selected);
        pill.setAttribute("aria-pressed", selected ? "true" : "false");
        pill.addEventListener("click", function () {
          if (multi) {
            pill.classList.toggle("selected");
            const on = pill.classList.contains("selected");
            pill.setAttribute("aria-pressed", on ? "true" : "false");
            state.data[field] = $$(".pill.selected", group).map(function (p) { return p.dataset.value; });
          } else {
            $$(".pill", group).forEach(function (p) {
              p.classList.remove("selected");
              p.setAttribute("aria-pressed", "false");
            });
            pill.classList.add("selected");
            pill.setAttribute("aria-pressed", "true");
            state.data[field] = pill.dataset.value;
          }
          showErrors(null);
          save();
        });
      });
    });
  }

  function setupCountryCombo() {
    const combo = $("[data-field='country']");
    if (!combo || !window.COUNTRIES) return;
    const input = $(".combo-input", combo);
    const list = $(".combo-list", combo);

    function render(filter) {
      const f = (filter || "").trim().toLowerCase();
      const items = window.COUNTRIES
        .filter(function (row) { return !f || row[1].toLowerCase().indexOf(f) !== -1; })
        .slice(0, 100);
      list.innerHTML = items.map(function (row) {
        return '<div class="combo-opt" data-name="' + row[1] + '"><span class="flag">' + row[0] + "</span>" + row[1] + "</div>";
      }).join("");
      $$(".combo-opt", list).forEach(function (opt) {
        opt.addEventListener("mousedown", function (e) {
          e.preventDefault();
          input.value = opt.dataset.name;
          state.data.country = opt.dataset.name;
          combo.classList.remove("open");
          showErrors(null);
          save();
        });
      });
    }

    input.addEventListener("focus", function () { render(input.value); combo.classList.add("open"); });
    input.addEventListener("blur", function () { setTimeout(function () { combo.classList.remove("open"); }, 120); });
    input.addEventListener("input", function () {
      state.data.country = input.value;
      render(input.value);
      combo.classList.add("open");
      save();
    });
    if (state.data.country) input.value = state.data.country;
  }

  function setupInputs() {
    $$(".input[name], textarea.input[name]").forEach(function (inp) {
      const name = inp.name;
      if (state.data[name]) inp.value = state.data[name];
      inp.addEventListener("input", function () { state.data[name] = inp.value; save(); });
      inp.addEventListener("blur", function () { showErrors(null); });
    });
    const nda = $("[name='nda']");
    if (nda) {
      nda.checked = !!state.data.nda;
      nda.addEventListener("change", function () { state.data.nda = nda.checked; save(); showErrors(null); });
    }
  }

  function reviewValue(key) {
    if (key === "qualification") return formatList(state.data.qualification);
    if (key === "buyerWho" || key === "buyerMarket" || key === "qualificationNote" || key === "hardRejects") {
      return clip(state.data[key], 140);
    }
    return state.data[key] || I18N.reviewEmpty;
  }

  function updateReview() {
    const required = { industry: true };
    if (state.total !== 2) required.leadCapacity = true;
    const rows = I18N.review.map(function (row) {
      return [row[0], reviewValue(row[1]), row[1]];
    }).filter(function (row) {
      if (required[row[2]]) return true;
      return row[1] && row[1] !== I18N.reviewEmpty;
    });
    const el = $(".review-list");
    if (el) el.innerHTML = rows.map(function (row) {
      return '<div class="review-row"><span class="k">' + row[0] + '</span><span class="v">' + row[1] + "</span></div>";
    }).join("");
  }

  function given(value) {
    if (Array.isArray(value)) return value.length ? formatList(value) : I18N.reviewEmpty;
    const t = (value || "").trim();
    return t || I18N.reviewEmpty;
  }

  function briefLines(record) {
    const quals = formatList(record.qualification);
    return [
      "Desk capacity: " + given(record.leadCapacity),
      "Constraint: " + given(record.pipelinePain),
      "Current CPL: " + given(record.currentCpl),
      "Buyer who: " + given(record.buyerWho),
      "Buyer market: " + given(record.buyerMarket),
      "Qualified when: " + quals,
      "Qualification note: " + given(record.qualificationNote),
      "Hard rejects: " + given(record.hardRejects),
    ];
  }

  function buildMailto(record, ref) {
    const lines = [
      "Private consultation request: " + ref,
      "",
      "Name: " + record.fullName,
      "Firm: " + record.firmName,
      "Email: " + record.email,
      "Phone: " + record.phone,
      "Kind of business: " + record.industry,
      "Firm based in: " + record.country,
    ].concat(briefLines(record)).concat([
      "Preferred channel: " + given(record.preferredChannel),
      "Preferred time: " + given(record.preferredTime),
      "Confidentiality acknowledged: yes",
      "Submitted: " + record.submittedAt,
    ]);
    return "mailto:" + DEST_EMAIL
      + "?subject=" + encodeURIComponent("Carmichael Henderson consultation: " + record.industry + ", " + record.firmName)
      + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function showSuccess(ref) {
    clearSaved();
    const progress = $(".form-progress");
    if (progress) progress.style.display = "none";
    $$(".form-step").forEach(function (el) { el.classList.remove("active"); });
    const actions = $(".form-actions");
    if (actions) actions.style.display = "none";
    const success = $(".form-success");
    if (success) success.classList.add("active");
    const idEl = $(".submission-id");
    if (idEl) idEl.textContent = ref;
    setStatus("");
  }

  function submit() {
    const hp = $("[name='hp_website']");
    if (hp && hp.value) { return; }

    const ref = "CH-" + Date.now().toString(36).toUpperCase();
    const record = Object.assign({}, state.data, {
      qualification: asList(state.data.qualification),
      submittedAt: new Date().toISOString(),
      startedAt: state.started ? new Date(state.started).toISOString() : null,
      durationSeconds: state.started ? Math.round((Date.now() - state.started) / 1000) : null,
      reference: ref,
    });

    try {
      const list = JSON.parse(localStorage.getItem(SUBMIT_KEY) || "[]");
      list.push(record);
      localStorage.setItem(SUBMIT_KEY, JSON.stringify(list));
    } catch (e) {}

    state.sending = true;
    const nextBtn = $(".btn-next");
    if (nextBtn) { nextBtn.textContent = I18N.sending; }
    updateNextState();
    setStatus(I18N.sendingStatus + DEST_EMAIL + "…");

    const payload = {
      _subject: "Carmichael Henderson consultation: " + record.industry + ", " + record.firmName,
      _template: "table",
      _captcha: "false",
      _replyto: record.email,
      name: record.fullName,
      email: record.email,
      phone: record.phone,
      firm: record.firmName,
      industry: record.industry,
      region: record.country,
      leadCapacity: record.leadCapacity,
      pipelinePain: given(record.pipelinePain),
      currentCpl: given(record.currentCpl),
      buyerWho: given(record.buyerWho),
      buyerMarket: given(record.buyerMarket),
      qualification: formatList(record.qualification),
      qualificationNote: given(record.qualificationNote),
      hardRejects: given(record.hardRejects),
      preferredChannel: given(record.preferredChannel),
      preferredTime: given(record.preferredTime),
      reference: ref,
      message: "Consultation enquiry from the Carmichael Henderson site.\n\n" + briefLines(record).join("\n"),
    };

    fetch(FORMSUBMIT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
    }).then(function (res) {
      if (!res.ok) throw new Error("submit-failed");
      return res.json().catch(function () { return {}; });
    }).then(function () {
      showSuccess(ref);
    }).catch(function () {
      setStatus(I18N.relayFail + DEST_EMAIL + I18N.relayFailTail, true);
      window.location.href = buildMailto(record, ref);
      showSuccess(ref);
    }).finally(function () {
      state.sending = false;
      updateNextState();
    });
  }

  function init() {
    const cold = !hasActiveSession();
    if (cold) clearSaved();
    else silentRestore();

    setupIndustryTiles();
    setupIndustryCards();
    setupPillGroups();
    setupCountryCombo();
    setupInputs();

    const nextBtn = $(".btn-next");
    const backBtn = $(".btn-back");
    const moreBtn = $(".btn-more");
    if (nextBtn) nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (state.step === state.total) updateReview();
      next();
    });
    if (backBtn) backBtn.addEventListener("click", function (e) {
      e.preventDefault();
      back();
    });
    if (moreBtn) moreBtn.addEventListener("click", function (e) {
      e.preventDefault();
      moreBrief();
    });

    document.addEventListener("keydown", function (e) {
      const inForm = document.activeElement && document.activeElement.closest(".form-shell");
      if (!inForm) return;
      if (e.key === "Enter" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        next();
      }
    });

    const obs = new MutationObserver(function () {
      const last = $('.form-step[data-step="' + state.total + '"]');
      if (last && last.classList.contains("active")) updateReview();
    });
    $$(".form-step").forEach(function (el) {
      obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    });

    if (!cold && state.step > 1) {
      const cInput = $(".combo-input");
      if (cInput && state.data.country) cInput.value = state.data.country;
      showStep(state.step);
    } else {
      updateProgress();
      updateNextState();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
