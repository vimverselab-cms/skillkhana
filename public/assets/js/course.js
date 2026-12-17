/* =========================================================================
   COURSE.JS — single course page (/course?id=...)
   ========================================================================= */

(function () {
  var course = null;

  document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    course = id ? getCourseById(id) : null;

    if (!course) {
      renderNotFound();
      return;
    }

    document.title = course.title + " — Learn skills. Earn income.";
    renderCourse();
    renderRelated();
    initDetailTabs();
    initCurriculum();
    bindPurchaseActions();

    if (window.lucide) lucide.createIcons();
    observeReveals(document.body);
  });

  /* ------------------------------------------------------------- not found */
  function renderNotFound() {
    var main = document.getElementById("courseMain");
    if (!main) return;
    var related = document.querySelector("[data-related-section]");
    if (related) related.style.display = "none";
    main.innerHTML =
      '<div class="shell breadcrumb">' +
        '<a href="/">Home</a><i data-lucide="chevron-right"></i>' +
        '<span class="current">Course not found</span>' +
      "</div>" +
      '<div class="shell notfound">' +
        '<div class="icon-ring"><i data-lucide="search-x"></i></div>' +
        "<h1>We couldn't find that course</h1>" +
        "<p>The link may be out of date, or the course may have been removed. Browse the full library and pick another one.</p>" +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">' +
          '<a class="btn btn-primary" href="/#courses"><i data-lucide="compass"></i>Browse courses</a>' +
          '<a class="btn btn-ghost" href="/"><i data-lucide="home"></i>Back home</a>' +
        "</div>" +
      "</div>";
    if (window.lucide) lucide.createIcons();
  }

  /* ---------------------------------------------------------------- render */
  function renderCourse() {
    var main = document.getElementById("courseMain");
    if (!main) return;

    var pct = discountPct(course);
    var inBag = Cart.has(course.id);
    var saved = course.oldPrice ? course.oldPrice - course.price : 0;

    var batchBlock = course.batch
      ? '<div class="buy-batch">' +
          '<div class="buy-batch-head"><i data-lucide="radio"></i>Live batch</div>' +
          "<strong>" + escapeHtml(course.batch.name) + "</strong>" +
          "<small>Starts " + fmtDate(course.batch.startDate) + " · " + escapeHtml(course.batch.schedule) + "</small>" +
          '<small style="margin-top:6px;color:#fcd34d;">' +
            '<i data-lucide="users" style="width:12px;height:12px;display:inline-block;vertical-align:-2px;"></i> ' +
            course.batch.seatsLeft + " seats left</small>" +
        "</div>"
      : "";

    var curriculumHTML = course.curriculum
      .map(function (m, i) {
        return (
          '<div class="cur-item' + (i === 0 ? " is-open" : "") + '">' +
            '<button class="cur-head" data-accordion aria-expanded="' + (i === 0) + '">' +
              '<span><span class="cur-title">' + escapeHtml(m.module) + "</span>" +
                '<span class="cur-count">' + m.lessons.length + " lessons</span></span>" +
              '<span class="chev"><i data-lucide="chevron-down"></i></span>' +
            "</button>" +
            '<div class="cur-body"><div><ul class="cur-lessons">' +
              m.lessons.map(function (l) {
                return '<li><i data-lucide="play"></i>' + escapeHtml(l) + "</li>";
              }).join("") +
            "</ul></div></div>" +
          "</div>"
        );
      })
      .join("");

    var totalLessons = course.curriculum.reduce(function (n, m) {
      return n + m.lessons.length;
    }, 0);

    main.innerHTML =
      '<div class="shell breadcrumb">' +
        '<a href="/">Home</a><i data-lucide="chevron-right"></i>' +
        '<a href="/#courses">Courses</a><i data-lucide="chevron-right"></i>' +
        '<span class="current">' + escapeHtml(course.title) + "</span>" +
      "</div>" +

      '<div class="shell course-hero">' +
        '<div class="course-hero-media">' +
          imgTag(course.image, course.title, "", true) +
          '<span class="play-hint"><span><i data-lucide="play"></i></span></span>' +
        "</div>" +

        '<div class="course-title-block">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
            '<span class="type-badge ' + typeClass(course.type) + '"><i data-lucide="' + typeIcon(course.type) + '"></i>' +
              escapeHtml(course.type) + "</span>" +
            '<span class="eyebrow" style="font-size:11px;padding:5px 11px;">' + escapeHtml(course.category) + "</span>" +
            (pct ? '<span class="discount-badge">-' + pct + "% today</span>" : "") +
          "</div>" +

          "<h1>" + escapeHtml(course.title) + "</h1>" +

          '<div class="course-meta-row">' +
            '<span class="rating-val"><i data-lucide="star"></i>' + course.rating.toFixed(1) + "</span>" +
            "<span>" + course.students + " students</span>" +
            '<span><i data-lucide="user-round"></i>' + escapeHtml(course.instructor) + "</span>" +
            '<span><i data-lucide="clock"></i>' + escapeHtml(course.duration) + "</span>" +
            '<span><i data-lucide="signal"></i>' + escapeHtml(course.level) + "</span>" +
            '<span><i data-lucide="languages"></i>' + escapeHtml(course.language) + "</span>" +
          "</div>" +
        "</div>" +
      "</div>" +

      '<div class="shell detail-wrap">' +
        '<div>' +
          '<div class="detail-tabs" role="tablist">' +
            '<button class="detail-tab is-active" data-dtab="overview">Overview</button>' +
            '<button class="detail-tab" data-dtab="curriculum">Curriculum</button>' +
            '<button class="detail-tab" data-dtab="included">What you get</button>' +
            '<button class="detail-tab" data-dtab="instructor">Instructor</button>' +
            '<button class="detail-tab" data-dtab="reviews">Reviews</button>' +
            '<button class="detail-tab" data-dtab="faq">FAQ</button>' +
          "</div>" +

          /* overview */
          '<section class="tab-panel is-active" id="panel-overview">' +
            '<div class="prose-block">' +
              "<p>" + escapeHtml(course.description) + "</p>" +
              "<p>You get access to the private support group as soon as your payment is confirmed on WhatsApp. " +
                "Questions during the course are answered by the instructor and past students — there is no ticket system to fight with.</p>" +
            "</div>" +
            '<div class="overview-facts">' +
              '<div class="overview-fact"><span>Format</span><strong>' + escapeHtml(course.type) + "</strong></div>" +
              '<div class="overview-fact"><span>Lessons</span><strong>' + totalLessons + " modules + " + course.lessons + " items</strong></div>" +
              '<div class="overview-fact"><span>Duration</span><strong>' + escapeHtml(course.duration) + "</strong></div>" +
              '<div class="overview-fact"><span>Level</span><strong>' + escapeHtml(course.level) + "</strong></div>" +
              '<div class="overview-fact"><span>Language</span><strong>' + escapeHtml(course.language) + "</strong></div>" +
              '<div class="overview-fact"><span>Certificate</span><strong>Yes, on completion</strong></div>' +
            "</div>" +
          "</section>" +

          /* curriculum */
          '<section class="tab-panel" id="panel-curriculum">' +
            '<p class="prose-block" style="margin-bottom:18px;">' + totalLessons + " modules · " +
              course.lessons + " lessons · " + escapeHtml(course.duration) +
              ". Recordings stay available after every class.</p>" +
            '<div class="curriculum">' + curriculumHTML + "</div>" +
          "</section>" +

          /* included */
          '<section class="tab-panel" id="panel-included">' +
            '<div class="get-grid">' +
              course.features.map(function (f) {
                return '<div class="get-item"><i data-lucide="check-circle-2"></i><span>' + escapeHtml(f) + "</span></div>";
              }).join("") +
              '<div class="get-item"><i data-lucide="check-circle-2"></i><span>WhatsApp support group access</span></div>' +
              '<div class="get-item"><i data-lucide="check-circle-2"></i><span>Completion certificate</span></div>' +
            "</div>" +
          "</section>" +

          /* instructor */
          '<section class="tab-panel" id="panel-instructor">' +
            '<div class="instructor-inline">' +
              '<div class="avatar">' + escapeHtml(course.instructor.charAt(0)) + "</div>" +
              "<div>" +
                "<h3>" + escapeHtml(course.instructor) + "</h3>" +
                '<div class="role">Course instructor · ' + escapeHtml(course.category) + "</div>" +
                "<p>Working professional with years of hands-on client work in " + escapeHtml(course.category) +
                  ". Teaches the exact workflow used on real paid projects, with feedback on your own work in the batch group.</p>" +
              "</div>" +
            "</div>" +
          "</section>" +

          /* reviews */
          '<section class="tab-panel" id="panel-reviews">' +
            '<div class="review-card" style="max-width:100%;">' +
              '<div class="review-stars">' +
                '<i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i><i data-lucide="star"></i>' +
              "</div>" +
              '<p class="review-text">“Exactly what the course page promised. The lessons are short, practical and in simple Bangla. I finished the final project in three weeks and used it to get my first client.”</p>' +
              '<div class="review-person">' +
                '<span class="review-avatar">MH</span>' +
                "<div><strong>Mehedi Hasan</strong><span>Verified student</span></div>" +
              "</div>" +
            "</div>" +
          "</section>" +

          /* faq */
          '<section class="tab-panel" id="panel-faq">' +
            '<div class="faq-list">' +
              courseFaq("How do I get access after paying?",
                "Once we confirm your payment on WhatsApp we manually send your private video link (or Google Drive folder) and the support group invite. This usually happens within a few hours during working time.") +
              courseFaq("Is there a deadline to finish?",
                "No. Recorded lessons are lifetime access. If this is a live batch, the class recordings stay available for the period listed under “What you get”.") +
              courseFaq("Can I pay with bKash or Nagad?",
                escapeHtml(CONFIG.paymentNote)) +
              courseFaq("What if I cannot attend a live class?",
                "Every live class is recorded and shared with the batch, so you can catch up. You can also ask questions in the WhatsApp group between classes.") +
            "</div>" +
          "</section>" +
        "</div>" +

        /* sticky purchase card */
        '<aside class="buy-card reveal">' +
          '<div class="buy-card-top">' +
            '<div class="buy-price-row">' +
              '<span class="buy-price">' + formatPrice(course.price) + "</span>" +
              (course.oldPrice ? '<span class="buy-price-was">' + formatPrice(course.oldPrice) + "</span>" : "") +
            "</div>" +
            (saved > 0 ? '<span class="buy-save">You save ' + formatPrice(saved) + " (" + pct + "%)</span>" : "") +
            batchBlock +
            '<div class="buy-actions">' +
              '<button class="btn ' + (inBag ? "btn-ghost is-added" : "btn-outline-mint") + ' btn-block" data-buy-add="' +
                escapeHtml(course.id) + '" data-label-default="Add to Bag" ' + (inBag ? "disabled" : "") + ">" +
                '<i data-lucide="' + (inBag ? "check" : "shopping-bag") + '"></i>' +
                (inBag ? "Added to Bag" : "Add to Bag") +
              "</button>" +
              '<button class="btn btn-wa btn-block" id="enrollNow"><i data-lucide="message-circle"></i>Enroll via WhatsApp</button>' +
            "</div>" +
            '<div class="buy-note"><i data-lucide="info"></i><span>' + escapeHtml(CONFIG.paymentNote) + "</span></div>" +
          "</div>" +
          '<div class="buy-includes">' +
            "<h4>This course includes</h4>" +
            "<ul>" + course.features.slice(0, 5).map(function (f) {
              return "<li><i data-lucide=\"check\"></i><span>" + escapeHtml(f) + "</span></li>";
            }).join("") + "</ul>" +
          "</div>" +
        "</aside>" +
      "</div>";
  }

  function courseFaq(q, a) {
    return (
      '<div class="faq-item">' +
        '<button class="faq-q" data-accordion aria-expanded="false">' +
          "<span>" + escapeHtml(q) + "</span>" +
          '<span class="chev"><i data-lucide="chevron-down"></i></span>' +
        "</button>" +
        '<div class="faq-a"><div><p>' + a + "</p></div></div>" +
      "</div>"
    );
  }

  /* ------------------------------------------------------------- related */
  function renderRelated() {
    var host = document.getElementById("relatedGrid");
    if (!host) return;

    var related = COURSES.filter(function (c) {
      return c.id !== course.id;
    })
      .sort(function (a, b) {
        var aScore = (a.category === course.category ? 2 : 0) + (a.type === course.type ? 1 : 0);
        var bScore = (b.category === course.category ? 2 : 0) + (b.type === course.type ? 1 : 0);
        return bScore - aScore || b.rating - a.rating;
      })
      .slice(0, 3);

    host.innerHTML = related.map(window.courseCardHTML).join("");
    refreshAddButtons();
    if (window.lucide) lucide.createIcons();
  }

  /* ---------------------------------------------------------------- tabs */
  function initDetailTabs() {
    var tabs = $$(".detail-tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.classList.remove("is-active");
        });
        tab.classList.add("is-active");

        $$(".tab-panel").forEach(function (p) {
          p.classList.remove("is-active");
        });
        var panel = document.getElementById("panel-" + tab.getAttribute("data-dtab"));
        if (panel) panel.classList.add("is-active");
      });
    });
  }

  function initCurriculum() {
    /* accordions are handled globally by app.js delegation */
  }

  /* ------------------------------------------------------------ purchase */
  function bindPurchaseActions() {
    var addBtn = document.querySelector("[data-buy-add]");

    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (Cart.has(course.id)) return;
        Cart.add(course.id);
        addBtn.disabled = true;
        addBtn.classList.add("is-added", "btn-ghost");
        addBtn.classList.remove("btn-outline-mint");
        addBtn.innerHTML = '<i data-lucide="check"></i>Added to Bag';
        if (window.lucide) lucide.createIcons();
        toast("Added to bag — review it in the bag drawer");
        popBadge();
      });
    }

    var enroll = document.getElementById("enrollNow");
    if (enroll) {
      enroll.addEventListener("click", function () {
        window.open(waLink(singleCourseMessage(course)), "_blank", "noopener");
      });
    }
  }

  /* Instant single-course order message (checkout has the full version). */
  function singleCourseMessage(c) {
    var lines = [
      "🎓 COURSE ENROLLMENT REQUEST",
      "",
      "📚 Course: " + c.title,
      "🏷️ Type: " + c.type + " [ID: " + c.id + "]",
      "💰 Price: " + formatPrice(c.price)
    ];

    if (c.batch) {
      lines.push("🗓️ Batch: " + c.batch.name + " (" + c.batch.schedule + ")");
      lines.push("🚀 Starts: " + fmtDate(c.batch.startDate));
    }

    lines.push("");
    lines.push("Hi! I want to enroll in this course.");
    lines.push("Please share the payment details and how I get access.");
    lines.push("");
    lines.push("Order time: " + new Date().toLocaleString("en-GB"));

    return lines.join("\n");
  }
})();
