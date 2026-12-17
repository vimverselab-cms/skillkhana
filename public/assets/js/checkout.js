/* =========================================================================
   CHECKOUT.JS — student form, saved details, WhatsApp enrollment message
   ========================================================================= */

(function () {
  var form, items = [];

  document.addEventListener("DOMContentLoaded", function () {
    items = Cart.items();

    var emptyState = document.getElementById("checkoutEmpty");
    var content = document.getElementById("checkoutContent");

    if (!items.length) {
      if (emptyState) emptyState.style.display = "block";
      if (content) content.style.display = "none";
      if (window.lucide) lucide.createIcons();
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    if (content) content.style.display = "block";

    form = document.getElementById("studentForm");

    renderSummary();
    renderBatchFields();
    restoreStudent();
    bindForm();
    bindClearSaved();
    updateWaPreview();

    if (window.lucide) lucide.createIcons();
  });

  /* -------------------------------------------------------------- summary */
  function renderSummary() {
    var list = document.getElementById("summaryItems");
    var totals = document.getElementById("summaryTotals");
    if (!list || !totals) return;

    list.innerHTML = items
      .map(function (c) {
        return (
          '<div class="summary-item">' +
            imgTag(c.image, c.title, "", false) +
            '<div class="summary-item-main">' +
              '<div class="summary-item-title">' + escapeHtml(c.title) + "</div>" +
              '<div class="summary-item-sub">' +
                '<span class="type-badge ' + typeClass(c.type) + '" style="font-size:9.5px;padding:2px 7px;">' +
                  escapeHtml(c.type) + "</span>" +
                "<span>" + escapeHtml(c.duration) + "</span>" +
              "</div>" +
            "</div>" +
            '<span class="summary-item-price">' + formatPrice(c.price) + "</span>" +
          "</div>"
        );
      })
      .join("");

    var savings = Cart.savings();
    var total = Cart.total();

    totals.innerHTML =
      '<div class="summary-line"><span>Subtotal (' + items.length +
        (items.length === 1 ? " course" : " courses") + ")</span><span>" + formatPrice(total) + "</span></div>" +
      '<div class="summary-line"><span>Delivery charge</span><span>Free</span></div>' +
      (savings > 0
        ? '<div class="summary-line save"><span>Discount applied</span><span>−' + formatPrice(savings) + "</span></div>"
        : "") +
      '<div class="summary-line grand"><span>Total payable</span><strong>' + formatPrice(total) + "</strong></div>";
  }

  /* --------------------------------------------------- batch select fields */
  function renderBatchFields() {
    var host = document.getElementById("batchFields");
    if (!host) return;

    var batchItems = items.filter(function (c) {
      return !!c.batch;
    });

    if (!batchItems.length) {
      host.innerHTML = "";
      return;
    }

    host.innerHTML = batchItems
      .map(function (c, i) {
        var options = batchOptions(c);
        return (
          '<div class="field full">' +
            '<label for="batch-' + i + '">Preferred batch — ' + escapeHtml(c.title) + "</label>" +
            '<select id="batch-' + i + '" name="batch-' + escapeHtml(c.id) + '" data-course="' + escapeHtml(c.id) + '">' +
              options.map(function (o) {
                return '<option value="' + escapeHtml(o.value) + '">' + escapeHtml(o.label) + "</option>";
              }).join("") +
            "</select>" +
            '<span class="field-hint">Current seating is limited. We will confirm your seat on WhatsApp.</span>' +
          "</div>"
        );
      })
      .join("");
  }

  function batchOptions(c) {
    var out = [
      {
        value: c.batch.name + " | " + fmtDate(c.batch.startDate) + " | " + c.batch.schedule,
        label: c.batch.name + " — " + fmtDate(c.batch.startDate) + " · " + c.batch.schedule + " (" + c.batch.seatsLeft + " seats left)"
      }
    ];
    out.push({ value: "Next available batch", label: "Next available batch (notify me)" });
    if (c.batch.seatsLeft <= 5) {
      out.push({ value: "Waiting list", label: "Waiting list — if this batch is full" });
    }
    return out;
  }

  /* ------------------------------------------------------------ saved data */
  function restoreStudent() {
    var saved = readStudent();
    if (!saved) return;

    var map = { name: "name", whatsapp: "whatsapp", email: "email", note: "note" };
    Object.keys(map).forEach(function (k) {
      var input = form.querySelector('[name="' + map[k] + '"]');
      if (input && saved[k]) input.value = saved[k];
    });

    var note = document.getElementById("savedNote");
    if (note) note.style.display = "flex";
  }

  function readStudent() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKeys.student);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveStudent(data) {
    try {
      localStorage.setItem(CONFIG.storageKeys.student, JSON.stringify(data));
    } catch (e) {
      /* storage blocked */
    }
  }

  function bindClearSaved() {
    var btn = document.getElementById("clearSaved");
    if (!btn) return;

    btn.addEventListener("click", function () {
      try {
        localStorage.removeItem(CONFIG.storageKeys.student);
      } catch (e) {
        /* noop */
      }
      form.reset();
      clearErrors();
      var note = document.getElementById("savedNote");
      if (note) note.style.display = "none";
      toast("Saved details cleared from this device");
    });
  }

  /* ----------------------------------------------------------- validation */
  var BD_PHONE = /^01[3-9]\d{8}$/;

  function clearErrors() {
    $$(".field.has-error").forEach(function (f) {
      f.classList.remove("has-error");
    });
  }

  function setError(name, message) {
    var input = form.querySelector('[name="' + name + '"]');
    if (!input) return;
    var field = input.closest(".field");
    if (!field) return;
    field.classList.add("has-error");
    var err = field.querySelector(".err");
    if (err) {
      err.innerHTML = '<i data-lucide="alert-circle"></i><span>' + escapeHtml(message) + "</span>";
    }
  }

  function validate() {
    clearErrors();
    var ok = true;

    var name = form.querySelector('[name="name"]');
    var wa = form.querySelector('[name="whatsapp"]');
    var email = form.querySelector('[name="email"]');

    if (!name.value.trim() || name.value.trim().length < 3) {
      setError("name", "Please enter your full name (at least 3 characters).");
      ok = false;
    }

    var digits = wa.value.replace(/[\s\-()]/g, "");
    if (!BD_PHONE.test(digits)) {
      setError("whatsapp", "Enter a valid Bangladeshi number, e.g. 01712345678.");
      ok = false;
    }

    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      setError("email", "That email address does not look right.");
      ok = false;
    }

    if (window.lucide) lucide.createIcons();

    if (!ok) {
      var firstError = form.querySelector(".field.has-error input, .field.has-error select");
      if (firstError) firstError.focus();
    }

    return ok;
  }

  /* ---------------------------------------------------------------- form */
  function bindForm() {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submit();
    });

    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field) field.classList.remove("has-error");
    });

    // live preview update
    ["name", "whatsapp", "email", "note"].forEach(function (n) {
      var input = form.querySelector('[name="' + n + '"]');
      if (input) input.addEventListener("input", updateWaPreview);
    });
    form.addEventListener("change", updateWaPreview);
  }

  function collect() {
    var data = {
      name: form.querySelector('[name="name"]').value.trim(),
      whatsapp: form.querySelector('[name="whatsapp"]').value.replace(/[\s\-()]/g, ""),
      email: form.querySelector('[name="email"]').value.trim(),
      note: form.querySelector('[name="note"]').value.trim(),
      batches: {}
    };

    form.querySelectorAll("select[data-course]").forEach(function (sel) {
      data.batches[sel.getAttribute("data-course")] = sel.value;
    });

    return data;
  }

  /* --------------------------------------------------------------- message */
  function buildMessage(data) {
    var lines = [];
    lines.push("🎓 NEW COURSE ENROLLMENT");
    lines.push("");
    lines.push("👤 Name: " + (data.name || "—"));
    lines.push("📞 WhatsApp: " + (data.whatsapp || "—"));
    lines.push("✉️ Email: " + (data.email || "—"));
    lines.push("📝 Note: " + (data.note || "—"));
    lines.push("");
    lines.push("📚 Courses:");

    items.forEach(function (c, i) {
      var n = i + 1;
      lines.push(n + ". " + c.title + " (" + c.type + ") [ID: " + c.id + "] = " + formatPrice(c.price));
      if (c.batch) {
        var chosen = data.batches[c.id] || "";
        lines.push("   Batch: " + (chosen || c.batch.name + " | " + fmtDate(c.batch.startDate) + " | " + c.batch.schedule));
      }
    });

    lines.push("");
    lines.push("TOTAL: " + formatPrice(Cart.total()));
    lines.push("");
    lines.push("Order time: " + new Date().toLocaleString("en-GB"));
    lines.push("Please confirm payment details and share the access / Zoom link.");

    return lines.join("\n");
  }

  function updateWaPreview() {
    var preview = document.getElementById("waPreview");
    if (!preview) return;

    var data = collect();
    // don't echo obviously empty placeholders in the preview
    var shown = {
      name: data.name || "…",
      whatsapp: data.whatsapp || "…",
      email: data.email || "…",
      note: data.note || "…",
      batches: data.batches
    };
    preview.textContent = buildMessage(shown);
  }

  /* -------------------------------------------------------------- submit */
  function submit() {
    if (!validate()) {
      toast("Please fix the highlighted fields", "error");
      return;
    }

    var data = collect();

    saveStudent({
      name: data.name,
      whatsapp: data.whatsapp,
      email: data.email,
      note: data.note
    });

    var link = waLink(buildMessage(data));
    var opened = window.open(link, "_blank", "noopener");

    showSuccess(data, !opened);
  }

  function showSuccess(data, blocked) {
    var content = document.getElementById("checkoutContent");
    var success = document.getElementById("successScreen");
    if (!success) return;

    if (content) content.style.display = "none";
    success.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });

    var nameEl = document.getElementById("successName");
    if (nameEl && data.name) nameEl.textContent = ", " + data.name.split(" ")[0];

    var totalEl = document.getElementById("successTotal");
    if (totalEl) totalEl.textContent = formatPrice(Cart.total());

    var waFallback = document.getElementById("successWaLink");
    if (waFallback) waFallback.href = waLink(buildMessage(data));

    if (blocked) toast("Enable pop-ups, or use the WhatsApp button below", "error");

    Cart.clear();
    if (window.lucide) lucide.createIcons();
  }
})();
