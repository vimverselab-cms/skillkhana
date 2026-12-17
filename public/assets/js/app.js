/* =========================================================================
   APP.JS — shared chrome (navbar, bag drawer, footer, WhatsApp bubble)
            + every landing-page behaviour.
   Included on all three pages. Page-specific logic lives in course.js and
   checkout.js.
   ========================================================================= */

/* ------------------------------------------------------------------ utils */
var $ = function (sel, root) {
  return (root || document).querySelector(sel);
};
var $$ = function (sel, root) {
  return Array.prototype.slice.call((root || document).querySelectorAll(sel));
};

function escapeHtml(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
}

var FALLBACK_IMG = "/assets/img/placeholder.svg";

function imgTag(src, alt, cls, eager) {
  return (
    '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' +
    (cls ? ' class="' + cls + '"' : "") +
    (eager ? "" : ' loading="lazy"') +
    ' decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">'
  );
}

function typeClass(type) {
  if (type === "Live Zoom") return "type-live";
  if (type === "Bundle") return "type-bundle";
  return "type-recorded";
}

function typeIcon(type) {
  if (type === "Live Zoom") return "video";
  if (type === "Bundle") return "layers";
  return "play-circle";
}

function discountPct(c) {
  if (!c.oldPrice || c.oldPrice <= c.price) return 0;
  return Math.round((1 - c.price / c.oldPrice) * 100);
}

/* Lucide v1 removed brand/logo icons, so these are inlined. */
function brandIcon(name) {
  var paths = {
    whatsapp:
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.885 9.888-9.885 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/>',
    facebook:
      '<path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C16.98 2.097 15.73 2 14.42 2 11.65 2 9.75 3.69 9.75 6.79v2.71H6.5v4h3.25V22H14z"/>',
    youtube:
      '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8M9.6 15.6V8.4l6.2 3.6z"/>',
    instagram:
      '<path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9s.68.82.9 1.38c.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38s-.82.68-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38s.82-.68 1.38-.9c.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.13 5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0"/>',
    telegram:
      '<path d="M23.91 3.79 20.3 20.84c-.25 1.21-.98 1.5-1.99.94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.27-.84-.95L6.3 13.7l-5.45-1.7c-1.18-.35-1.19-1.16.26-1.75l21.1-8.14c.98-.35 1.84.23 1.64 1.68"/>'
  };
  return (
    '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true" focusable="false">' +
    (paths[name] || "") +
    "</svg>"
  );
}

function fmtDate(iso) {
  var d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso || "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function touchDevice() {
  return window.matchMedia("(hover: none)").matches;
}

window.courseCardHTML = function (c) {
  var pct = discountPct(c);
  var added = window.Cart && Cart.has(c.id);
  return (
    '<article class="course-card">' +
      '<div class="card-media">' +
        imgTag(c.image, c.title, "", false) +
        '<div class="card-badges">' +
          '<span class="type-badge ' + typeClass(c.type) + '">' +
            '<i data-lucide="' + typeIcon(c.type) + '"></i>' + escapeHtml(c.type) +
          "</span>" +
          (pct ? '<span class="discount-badge">-' + pct + "%</span>" : "") +
        "</div>" +
        '<span class="card-glare" aria-hidden="true"></span>' +
      "</div>" +
      '<div class="card-body">' +
        '<span class="card-cat">' + escapeHtml(c.category) + "</span>" +
        '<h3 class="card-title"><a href="/course?id=' + encodeURIComponent(c.id) + '">' +
          escapeHtml(c.title) + "</a></h3>" +
        '<div class="card-instructor"><i data-lucide="user-round"></i>' +
          escapeHtml(c.instructor) + "</div>" +
        '<div class="card-meta">' +
          '<span><i data-lucide="clock"></i>' + escapeHtml(c.duration) + "</span>" +
          '<span><i data-lucide="list-video"></i>' + c.lessons + " lessons</span>" +
          '<span><i data-lucide="signal"></i>' + escapeHtml(c.level) + "</span>" +
        "</div>" +
        '<div class="card-rating">' +
          '<i data-lucide="star"></i>' + c.rating.toFixed(1) +
          '<span class="count">(' + c.students + ")</span>" +
        "</div>" +
        '<div class="card-foot">' +
          '<div><span class="price-now">' + formatPrice(c.price) + "</span>" +
            (c.oldPrice ? '<span class="price-was">' + formatPrice(c.oldPrice) + "</span>" : "") +
          "</div>" +
          '<button class="add-btn' + (added ? " is-added" : "") + '" data-add-to-bag="' +
            escapeHtml(c.id) + '" aria-label="Add ' + escapeHtml(c.title) + ' to bag">' +
            '<i data-lucide="' + (added ? "check" : "shopping-bag") + '"></i>' +
            (added ? "In bag" : "Add to Bag") +
          "</button>" +
        "</div>" +
      "</div>" +
    "</article>"
  );
};

/* ----------------------------------------------------------------- toasts */
function toast(message, kind) {
  var stack = $("#toast-stack");
  if (!stack) return;
  var node = document.createElement("div");
  node.className = "toast" + (kind === "error" ? " is-error" : "");
  node.setAttribute("role", "status");
  node.innerHTML =
    '<i data-lucide="' + (kind === "error" ? "alert-circle" : "check-circle-2") + '"></i><span>' +
    escapeHtml(message) + "</span>";
  stack.appendChild(node);
  if (window.lucide) lucide.createIcons();
  setTimeout(function () {
    node.classList.add("is-out");
    setTimeout(function () {
      node.remove();
    }, 320);
  }, 2600);
}
window.toast = toast;

/* ------------------------------------------------------------------- nav */
function navHTML() {
  return (
    '<header class="nav" id="siteNav">' +
      '<div class="nav-inner">' +
        '<a class="logo" href="/" aria-label="' + escapeHtml(CONFIG.brandName) + ' home">' +
          '<span class="logo-mark"><i data-lucide="graduation-cap"></i></span>' +
          '<span>' + escapeHtml(CONFIG.brandName) + "</span>" +
        "</a>" +
        '<nav class="nav-links" aria-label="Main navigation">' +
          '<a href="/#home">Home</a>' +
          '<a href="/#courses">Courses</a>' +
          '<a href="/#live">Live Classes</a>' +
          '<a href="/#why">Why Us</a>' +
          '<a href="/#instructor">Instructor</a>' +
          '<a href="/#faq">FAQ</a>' +
          '<a href="/#contact">Contact</a>' +
        "</nav>" +
        '<div class="nav-actions">' +
          '<button class="icon-btn bag-btn" id="bagBtn" aria-label="Open bag" aria-expanded="false">' +
            '<i data-lucide="shopping-bag"></i>' +
            '<span class="bag-count is-empty" data-cart-count>0</span>' +
          "</button>" +
          '<button class="icon-btn nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">' +
            '<i data-lucide="menu"></i>' +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="mobile-menu" id="mobileMenu">' +
        '<a href="/#home">Home</a>' +
        '<a href="/#courses">Courses</a>' +
        '<a href="/#live">Live Classes</a>' +
        '<a href="/#why">Why Us</a>' +
        '<a href="/#instructor">Instructor</a>' +
        '<a href="/#faq">FAQ</a>' +
        '<a href="/#contact">Contact</a>' +
      "</div>" +
    "</header>"
  );
}

/* ----------------------------------------------------------------- drawer */
function drawerHTML() {
  return (
    '<div class="drawer-overlay" id="drawerOverlay" tabindex="-1"></div>' +
    '<aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" aria-hidden="true">' +
      '<div class="drawer-head">' +
        '<h2 id="drawerTitle"><i data-lucide="shopping-bag"></i>Your Bag ' +
          '<span class="item-pill" id="drawerCount">0 items</span></h2>' +
        '<button class="icon-btn" id="drawerClose" aria-label="Close bag"><i data-lucide="x"></i></button>' +
      "</div>" +
      '<div class="drawer-body" id="drawerBody"></div>' +
      '<div class="drawer-foot" id="drawerFoot"></div>' +
    "</aside>" +
    '<div class="toast-stack" id="toast-stack" aria-live="polite"></div>' +
    '<a class="wa-float" id="waFloat" href="#" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>' +
      '<span class="wa-tip">Need help? Chat with us</span>' +
    "</a>" +
    '<button class="to-top" id="toTop" aria-label="Back to top"><i data-lucide="arrow-up"></i></button>'
  );
}

function footerHTML() {
  var year = new Date().getFullYear();
  var socials = [
    { key: "facebook", label: "Facebook" },
    { key: "youtube", label: "YouTube" },
    { key: "instagram", label: "Instagram" },
    { key: "telegram", label: "Telegram" }
  ];
  var cats = getCategories()
    .map(function (cat) {
      return '<a href="/#courses" data-cat-link="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</a>";
    })
    .join("");

  return (
    '<footer class="footer" id="contact">' +
      '<div class="shell">' +
        '<div class="footer-grid">' +

          '<div class="footer-about">' +
            '<a class="logo" href="/">' +
              '<span class="logo-mark"><i data-lucide="graduation-cap"></i></span>' +
              '<span>' + escapeHtml(CONFIG.brandName) + "</span>" +
            "</a>" +
            "<p>Practical, career-focused online courses in Bangla. Learn recorded video lessons at your own pace or join live Zoom batches with real feedback — then build something you can show clients.</p>" +
            '<div class="social-row">' +
              socials.map(function (s) {
                var href = CONFIG.socials[s.key] || "#";
                return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener" aria-label="' + s.label + '">' + brandIcon(s.key) + "</a>";
              }).join("") +
              '<a href="' + escapeHtml(waLink("Hi, I want to know about your courses")) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + brandIcon("whatsapp") + "</a>" +
            "</div>" +
          "</div>" +

          '<div>' +
            "<h4>Quick Links</h4>" +
            '<div class="footer-links">' +
              '<a href="/#home">Home</a>' +
              '<a href="/#courses">All Courses</a>' +
              '<a href="/#live">Live Zoom Classes</a>' +
              '<a href="/#why">Why Learn With Us</a>' +
              '<a href="/#instructor">Instructor</a>' +
              '<a href="/#faq">FAQ</a>' +
            "</div>" +
          "</div>" +

          '<div>' +
            "<h4>Categories</h4>" +
            '<div class="footer-links">' + cats + "</div>" +
            "<h4 style=\"margin-top:22px\">Help</h4>" +
            '<div class="footer-links">' +
              '<a href="/#how">How to enroll</a>' +
              '<a href="/#faq">FAQ</a>' +
              '<a href="/#refund">Refund policy</a>' +
              '<a href="/#terms">Terms of service</a>' +
            "</div>" +
          "</div>" +

          '<div>' +
            "<h4>Contact</h4>" +
            '<div class="footer-contact">' +
              '<div class="contact-line"><i data-lucide="message-circle"></i><span>WhatsApp<br><a href="' + escapeHtml(waLink("Hi, I want to know about your courses")) + '" target="_blank" rel="noopener">+' + escapeHtml(CONFIG.whatsappNumber) + "</a></span></div>" +
              '<div class="contact-line"><i data-lucide="mail"></i><span><a href="mailto:' + escapeHtml(CONFIG.contact.email) + '">' + escapeHtml(CONFIG.contact.email) + "</a></span></div>" +
              '<div class="contact-line"><i data-lucide="clock"></i><span>' + escapeHtml(CONFIG.contact.hours) + "</span></div>" +
              '<div class="contact-line"><i data-lucide="map-pin"></i><span>' + escapeHtml(CONFIG.contact.address) + "</span></div>" +
            "</div>" +

            '<div class="enroll-mini">' +
              '<div class="enroll-mini-step"><b>1</b>Pick a course</div>' +
              '<div class="enroll-mini-step"><b>2</b>Send on WhatsApp</div>' +
              '<div class="enroll-mini-step"><b>3</b>Get access</div>' +
            "</div>" +

            '<div class="pay-badges">' +
              '<span class="pay-badge bkash">bKash</span>' +
              '<span class="pay-badge nagad">Nagad</span>' +
              '<span class="pay-badge bank">Bank transfer</span>' +
            "</div>" +

            '<div class="community-box">' +
              "<strong>Join our WhatsApp community</strong>" +
              "<p>Class updates, free resources and batch announcements.</p>" +
              '<a class="btn btn-wa btn-sm btn-block" href="' + escapeHtml(CONFIG.communityLink) + '" target="_blank" rel="noopener"><i data-lucide="users"></i>Join community</a>' +
            "</div>" +
          "</div>" +

        "</div>" +

        '<div class="footer-bottom">' +
          "<span>© " + year + " " + escapeHtml(CONFIG.brandName) + ". All rights reserved.</span>" +
          '<span class="legal" id="refund">' +
            "<span>Refund policy: full refund within 7 days if less than 25% of the course is watched.</span>" +
            '<a href="/#terms" id="terms">Terms</a>' +
          "</span>" +
        "</div>" +
      "</div>" +
    "</footer>"
  );
}

/* --------------------------------------------------------- chrome assembly */
function mountChrome() {
  var navHost = $("#site-nav");
  if (navHost) navHost.innerHTML = navHTML();

  var footerHost = $("#site-footer");
  if (footerHost) footerHost.innerHTML = footerHTML();

  var holder = document.createElement("div");
  holder.innerHTML = drawerHTML();
  while (holder.firstChild) document.body.appendChild(holder.firstChild);

  var wa = $("#waFloat");
  if (wa) wa.href = waLink("Hi, I want to know about your courses");

  // bag count badge
  syncCartBadges();
}

/* ------------------------------------------------------------ nav behaviour */
function initNav() {
  var nav = $("#siteNav");
  var toggle = $("#navToggle");
  var menu = $("#mobileMenu");

  function onScroll() {
    if (nav) nav.classList.toggle("is-stuck", window.scrollY > 12);
    var top = $("#toTop");
    if (top) top.classList.toggle("is-visible", window.scrollY > 620);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = '<i data-lucide="' + (open ? "x" : "menu") + '"></i>';
      if (window.lucide) lucide.createIcons();
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<i data-lucide="menu"></i>';
        if (window.lucide) lucide.createIcons();
      }
    });
  }

  var toTop = $("#toTop");
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    });
  }

  var bagBtn = $("#bagBtn");
  if (bagBtn) bagBtn.addEventListener("click", openDrawer);
}

/* ------------------------------------------------------------------ drawer */
var lastFocused = null;

function renderDrawer() {
  var body = $("#drawerBody");
  var foot = $("#drawerFoot");
  var countEl = $("#drawerCount");
  if (!body || !foot) return;

  var items = Cart.items();

  if (countEl) countEl.textContent = items.length + (items.length === 1 ? " item" : " items");

  if (!items.length) {
    body.innerHTML =
      '<div class="drawer-empty">' +
        '<div class="icon-ring"><i data-lucide="shopping-bag"></i></div>' +
        "<h3>Your bag is empty</h3>" +
        "<p>Browse our courses and add the one you want to start with.</p>" +
        '<a class="btn btn-primary" href="/#courses"><i data-lucide="compass"></i>Browse courses</a>' +
      "</div>";
    foot.innerHTML = "";
  } else {
    body.innerHTML = items
      .map(function (c) {
        return (
          '<div class="drawer-item">' +
            imgTag(c.image, c.title, "", false) +
            '<div class="drawer-item-main">' +
              '<div class="drawer-item-title">' + escapeHtml(c.title) + "</div>" +
              '<div class="drawer-item-meta">' +
                '<span class="type-badge ' + typeClass(c.type) + '">' + escapeHtml(c.type) + "</span>" +
                '<span class="drawer-item-price">' + formatPrice(c.price) + "</span>" +
                '<button class="remove-btn" data-remove-from-bag="' + escapeHtml(c.id) + '" aria-label="Remove ' + escapeHtml(c.title) + '">' +
                  '<i data-lucide="trash-2"></i>' +
                "</button>" +
              "</div>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    var savings = Cart.savings();
    foot.innerHTML =
      '<div class="total-row"><span>Total (no delivery charge)</span><strong>' +
        formatPrice(Cart.total()) + "</strong></div>" +
      (savings > 0 ? '<div class="save-row">You save ' + formatPrice(savings) + " on this order</div>" : '<div class="save-row">&nbsp;</div>') +
      '<a class="btn btn-primary btn-block" href="/checkout"><i data-lucide="arrow-right"></i>Proceed to Checkout</a>';
  }

  if (window.lucide) lucide.createIcons();
  refreshAddButtons();
}

function openDrawer() {
  lastFocused = document.activeElement;
  var drawer = $("#cartDrawer");
  var overlay = $("#drawerOverlay");
  var bagBtn = $("#bagBtn");
  renderDrawer();
  drawer.classList.add("is-open");
  overlay.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  if (bagBtn) bagBtn.setAttribute("aria-expanded", "true");
  var close = $("#drawerClose");
  if (close) close.focus();
}

function closeDrawer() {
  var drawer = $("#cartDrawer");
  var overlay = $("#drawerOverlay");
  var bagBtn = $("#bagBtn");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  overlay.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (bagBtn) bagBtn.setAttribute("aria-expanded", "false");
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}
window.openDrawer = openDrawer;
window.closeDrawer = closeDrawer;

function initDrawer() {
  var close = $("#drawerClose");
  var overlay = $("#drawerOverlay");

  if (close) close.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var drawer = $("#cartDrawer");
      if (drawer && drawer.classList.contains("is-open")) closeDrawer();
    }
  });

  document.addEventListener("click", function (e) {
    var removeBtn = e.target.closest("[data-remove-from-bag]");
    if (removeBtn) {
      Cart.remove(removeBtn.getAttribute("data-remove-from-bag"));
      renderDrawer();
      toast("Removed from your bag");
      return;
    }

    var addBtn = e.target.closest("[data-add-to-bag]");
    if (addBtn) {
      e.preventDefault();
      var id = addBtn.getAttribute("data-add-to-bag");
      var course = getCourseById(id);
      if (!course) return;

      if (Cart.has(id)) {
        toast("Already in your bag");
        return;
      }
      Cart.add(id);
      toast(course.title.slice(0, 42) + (course.title.length > 42 ? "…" : "") + " added to bag");
      refreshAddButtons(id);
      renderDrawer();
      popBadge();
    }
  });

  window.addEventListener("cart:change", renderDrawer);
}

function popBadge() {
  $$("[data-cart-count]").forEach(function (el) {
    el.classList.remove("pop");
    // restart the animation
    void el.offsetWidth;
    el.classList.add("pop");
    setTimeout(function () {
      el.classList.remove("pop");
    }, 450);
  });
}

/** Update every "Add to Bag" control for a course id (or all of them). */
function refreshAddButtons(id) {
  $$("[data-add-to-bag]").forEach(function (btn) {
    var btnId = btn.getAttribute("data-add-to-bag");
    if (id && btnId !== id) return;
    var inBag = Cart.has(btnId);
    btn.classList.toggle("is-added", inBag);
    var icon = inBag ? "check" : "shopping-bag";
    var label = inBag ? (btn.hasAttribute("data-label-long") ? "Added to Bag" : "In bag") : (btn.getAttribute("data-label-default") || "Add to Bag");
    btn.innerHTML = '<i data-lucide="' + icon + '"></i>' + label;
  });

  $$("[data-buy-add]").forEach(function (btn) {
    var inBag = Cart.has(btn.getAttribute("data-buy-add"));
    btn.disabled = inBag;
    btn.classList.toggle("is-added", inBag);
    btn.classList.toggle("btn-outline-mint", !inBag);
    btn.classList.toggle("btn-ghost", inBag);
    btn.innerHTML = '<i data-lucide="' + (inBag ? "check" : "shopping-bag") + '"></i>' +
      (inBag ? "Added to Bag" : "Add to Bag");
  });

  if (window.lucide) lucide.createIcons();
}
window.refreshAddButtons = refreshAddButtons;

/* --------------------------------------------------------------- hero 3D */
function initHero3D() {
  var stage = $(".hero-stage");
  var stack = $(".hero-stack");
  if (!stage || !stack) return;
  if (reducedMotion() || touchDevice()) return;

  var raf = null;

  stage.addEventListener("mousemove", function (e) {
    var r = stage.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      stack.style.setProperty("--sx", px.toFixed(3));
      stack.style.setProperty("--sy", py.toFixed(3));
    });
  });

  stage.addEventListener("mouseleave", function () {
    stack.style.setProperty("--sx", 0);
    stack.style.setProperty("--sy", 0);
  });
}

/* --------------------------------------------------------- card 3D tilt */
function initCardTilt() {
  if (reducedMotion() || touchDevice()) return;

  document.addEventListener("mousemove", function (e) {
    var card = e.target.closest(".course-card");
    if (!card) return;
    var r = card.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width;
    var py = (e.clientY - r.top) / r.height;
    var rx = (px - 0.5) * 9;   // rotateY
    var ry = (py - 0.5) * -9;  // rotateX

    card.classList.add("is-tilting");
    card.style.setProperty("--rx", rx.toFixed(2));
    card.style.setProperty("--ry", ry.toFixed(2));
    card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
    card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
  });

  document.addEventListener(
    "mouseleave",
    function (e) {
      var card = e.target.closest && e.target.closest(".course-card");
      if (card) resetCard(card);
    },
    true
  );

  document.addEventListener("mouseout", function (e) {
    var card = e.target.closest(".course-card");
    if (card && !card.contains(e.relatedTarget)) resetCard(card);
  });

  function resetCard(card) {
    card.classList.remove("is-tilting");
    card.style.setProperty("--rx", 0);
    card.style.setProperty("--ry", 0);
  }
}

/* ---------------------------------------------------------- scroll reveal */
function initReveal() {
  var nodes = $$(".reveal");
  if (!nodes.length) return;

  if (reducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach(function (n) {
      n.classList.add("is-in");
    });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
  );

  nodes.forEach(function (n) {
    io.observe(n);
  });
}

/** Re-observe any .reveal added after the first pass. */
function observeReveals(root) {
  var nodes = $$(".reveal:not(.is-in)", root);
  if (!nodes.length) return;
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach(function (n) {
      n.classList.add("is-in");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
  );
  nodes.forEach(function (n) {
    io.observe(n);
  });
}
window.observeReveals = observeReveals;

/* ------------------------------------------------------------- counters */
function initCounters() {
  var nodes = $$("[data-count]");
  if (!nodes.length) return;

  function run(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1500;
    var start = null;

    if (reducedMotion()) {
      el.innerHTML = target.toFixed(decimals) + (suffix ? '<span class="suffix">' + suffix + "</span>" : "");
      return;
    }

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.innerHTML =
        (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US")) +
        (suffix ? '<span class="suffix">' + suffix + "</span>" : "");
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) {
    nodes.forEach(run);
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  nodes.forEach(function (n) {
    io.observe(n);
  });
}

/* ------------------------------------------------------------------- FAQ */
function initAccordions() {
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-accordion]");
    if (!trigger) return;
    var item = trigger.closest(".faq-item, .cur-item");
    if (!item) return;
    var isOpen = item.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
}
window.initAccordions = initAccordions;

/* =======================================================================
   LANDING PAGE
   ======================================================================= */
var Landing = {
  state: { type: "All", category: "All", search: "", sort: "popular" },

  init: function () {
    var grid = $("#courseGrid");
    if (!grid) return;

    this.renderStats();
    this.buildTabs();
    this.bindControls();
    this.renderCourses();
    this.renderLive();
    this.renderReviews();
    this.initReviewSlider();
    this.initFaq();
    this.initInstructorFallback();
  },

  renderStats: function () {
    var host = $("#statsBand");
    if (!host) return;
    host.innerHTML = CONFIG.stats
      .map(function (s) {
        return (
          '<div class="stat">' +
            '<div class="stat-value" data-count="' + s.value + '" data-suffix="' + escapeHtml(s.suffix || "") + '"' +
              (s.decimals ? ' data-decimals="' + s.decimals + '"' : "") + ">0</div>" +
            '<div class="stat-label">' + escapeHtml(s.label) + "</div>" +
          "</div>"
        );
      })
      .join("");
    initCounters();
  },

  buildTabs: function () {
    var host = $("#tabList");
    if (!host) return;

    var tabs = [
      { key: "type", value: "All", label: "All Courses" },
      { key: "type", value: "Recorded", label: "Recorded" },
      { key: "type", value: "Live Zoom", label: "Live (Zoom)" },
      { key: "type", value: "Bundle", label: "Bundles" }
    ];

    getCategories().forEach(function (cat) {
      tabs.push({ key: "category", value: cat, label: cat });
    });

    host.innerHTML = tabs
      .map(function (t, i) {
        return (
          '<button class="tab' + (i === 0 ? " is-active" : "") + '" data-tab="' + t.key + '" data-value="' +
            escapeHtml(t.value) + '" role="tab" aria-selected="' + (i === 0) + '">' + escapeHtml(t.label) + "</button>"
        );
      })
      .join("");
  },

  bindControls: function () {
    var tabList = $("#tabList");
    var search = $("#courseSearch");
    var sort = $("#courseSort");
    var self = this;

    if (tabList) {
      tabList.addEventListener("click", function (e) {
        var tab = e.target.closest("[data-tab]");
        if (!tab) return;
        $$(".tab", tabList).forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        var key = tab.getAttribute("data-tab");
        var value = tab.getAttribute("data-value");
        self.state.type = key === "type" ? value : "All";
        self.state.category = key === "category" ? value : "All";
        self.renderCourses();
      });
    }

    if (search) {
      var debounce;
      search.addEventListener("input", function () {
        clearTimeout(debounce);
        debounce = setTimeout(function () {
          self.state.search = search.value.trim().toLowerCase();
          self.renderCourses();
        }, 160);
      });
    }

    if (sort) {
      sort.addEventListener("change", function () {
        self.state.sort = sort.value;
        self.renderCourses();
      });
    }
  },

  filtered: function () {
    var s = this.state;
    var list = COURSES.filter(function (c) {
      var typeOk = s.type === "All" || c.type === s.type;
      var catOk = s.category === "All" || c.category === s.category;
      var hay = (c.title + " " + c.category + " " + c.instructor + " " + c.type + " " + c.level).toLowerCase();
      var searchOk = !s.search || hay.indexOf(s.search) !== -1;
      return typeOk && catOk && searchOk;
    });

    if (s.sort === "price-low") list.sort(function (a, b) { return a.price - b.price; });
    else if (s.sort === "price-high") list.sort(function (a, b) { return b.price - a.price; });
    else if (s.sort === "newest") list = list.slice().reverse();
    else
      list.sort(function (a, b) {
        return (b.featured === true) - (a.featured === true) || b.students - a.students;
      });

    return list;
  },

  renderCourses: function () {
    var grid = $("#courseGrid");
    var count = $("#resultCount");
    if (!grid) return;

    var list = this.filtered();

    if (count) {
      count.textContent = list.length + (list.length === 1 ? " course" : " courses");
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<i data-lucide="search-x"></i>' +
          "<h3>No courses match that filter</h3>" +
          "<p>Try another keyword or switch back to “All Courses”.</p>" +
        "</div>";
    } else {
      grid.innerHTML = list.map(window.courseCardHTML).join("");
      refreshAddButtons();
      observeReveals(grid);
    }

    if (window.lucide) lucide.createIcons();
  },

  renderLive: function () {
    var host = $("#liveGrid");
    if (!host) return;

    var live = COURSES.filter(function (c) {
      return !!c.batch;
    }).slice(0, 3);

    host.innerHTML = live
      .map(function (c) {
        var filled = Math.min(96, Math.max(14, ((20 - c.batch.seatsLeft) / 20) * 100));
        return (
          '<article class="live-card reveal">' +
            '<div class="live-card-head">' +
              '<span class="live-tag"><span class="live-dot"></span>Live on Zoom</span>' +
              '<span class="type-badge ' + typeClass(c.type) + '">' + escapeHtml(c.type) + "</span>" +
            "</div>" +
            '<h3><a href="/course?id=' + encodeURIComponent(c.id) + '">' + escapeHtml(c.title) + "</a></h3>" +
            '<p class="batch-name">' + escapeHtml(c.batch.name) + "</p>" +
            '<div class="live-facts">' +
              '<div class="live-fact"><i data-lucide="calendar-days"></i>Starts ' + fmtDate(c.batch.startDate) + "</div>" +
              '<div class="live-fact"><i data-lucide="clock-4"></i>' + escapeHtml(c.batch.schedule) + "</div>" +
              '<div class="live-fact"><i data-lucide="users"></i>Instructor: ' + escapeHtml(c.instructor) + "</div>" +
            "</div>" +
            '<div class="seats-bar"><div class="seats-fill" style="width:' + filled.toFixed(0) + '%"></div></div>' +
            '<div class="seats-note"><span>Only <strong>' + c.batch.seatsLeft + " seats left</strong></span><span>" +
              formatPrice(c.price) + "</span></div>" +
            '<a class="btn btn-ghost btn-sm btn-block" href="/course?id=' + encodeURIComponent(c.id) + '">' +
              '<i data-lucide="door-open"></i>View batch details</a>' +
          "</article>"
        );
      })
      .join("");

    observeReveals(host);
    if (window.lucide) lucide.createIcons();
  },

  initInstructorFallback: function () {
    var img = $("#instructorImg");
    if (img) {
      img.addEventListener("error", function () {
        img.src = "/assets/img/instructor.svg";
      });
    }

    var social = $("#instructorSocial");
    if (social) {
      social.innerHTML =
        ['facebook', 'youtube', 'instagram', 'whatsapp'].map(function (k) {
          return '<a href="' + escapeHtml(CONFIG.socials[k] || waLink("Hi")) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + brandIcon(k) + "</a>";
        }).join("");
    }
  },

  initReviewSlider: function () {
    var track = $("#reviewsTrack");
    var prev = $("#reviewPrev");
    var next = $("#reviewNext");
    if (!track) return;

    function move(dir) {
      var step = track.querySelector(".review-card");
      var amount = step ? step.offsetWidth + 18 : 320;
      track.scrollBy({ left: amount * dir, behavior: reducedMotion() ? "auto" : "smooth" });
    }

    if (prev) prev.addEventListener("click", function () { move(-1); });
    if (next) next.addEventListener("click", function () { move(1); });
  },

  renderReviews: function () {
    var track = $("#reviewsTrack");
    if (!track) return;

    var reviews = [
      {
        name: "Mehedi Hasan",
        role: "Fiverr seller · Batch 09",
        stars: 5,
        text: "I had been “learning” freelancing for a year. This course made me actually send proposals. Got my first order after 19 days — and the WhatsApp group still answers my questions."
      },
      {
        name: "Sadia Afrin",
        role: "Graphic designer · Live batch",
        stars: 5,
        text: "The live Zoom classes are the best part. Nusrat apu corrected my designs in real time, and now I have three clients from Behance. Recordings helped me revise everything before my first project."
      },
      {
        name: "Rakib Hossain",
        role: "Marketing executive",
        stars: 5,
        text: "Rafid bhai audited my Facebook campaign live and found a targeting mistake that was eating my budget. That one session saved me more than the course price."
      },
      {
        name: "Tasnim Jahan",
        role: "React developer",
        stars: 4,
        text: "The React course is very practical — four projects you can actually push to GitHub. I used the e-commerce project in an interview and got the job."
      },
      {
        name: "Asif Chowdhury",
        role: "Student · Spoken English",
        stars: 5,
        text: "I was afraid of client calls. After ten live classes I can explain a project without freezing. The role-plays are exactly what happens on real calls."
      }
    ];

    track.innerHTML = reviews
      .map(function (r) {
        var initials = r.name
          .split(" ")
          .map(function (p) { return p.charAt(0); })
          .slice(0, 2)
          .join("");
        var stars = "";
        for (var i = 0; i < 5; i++) {
          stars += '<i data-lucide="star" style="' + (i < r.stars ? "" : "opacity:.22") + '"></i>';
        }
        return (
          '<article class="review-card">' +
            '<div class="review-stars">' + stars + "</div>" +
            '<p class="review-text">“' + escapeHtml(r.text) + "”</p>" +
            '<div class="review-person">' +
              '<span class="review-avatar">' + escapeHtml(initials) + "</span>" +
              "<div><strong>" + escapeHtml(r.name) + "</strong><span>" + escapeHtml(r.role) + "</span></div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  },

  initFaq: function () {
    var list = $("#faqList");
    if (!list) return;

    var faqs = [
      {
        q: "How do I pay for a course?",
        a: "Add a course to your bag, fill the enrollment form and send it to us on WhatsApp. We reply with the bKash / Nagad / bank details. Payment is confirmed on WhatsApp — no card is charged on this website."
      },
      {
        q: "How will I get the course access link?",
        a: "After we confirm your payment on WhatsApp, we manually send your private video access link (or Google Drive folder) and the WhatsApp support group invite. For live batches you also get the Zoom meeting link before each class."
      },
      {
        q: "How long can I watch the recorded lessons?",
        a: "Recorded courses come with lifetime access, so you can rewatch them as many times as you want. Live class recordings are available for the period mentioned in each course (usually 3–6 months)."
      },
      {
        q: "What if the schedule of a live batch does not suit me?",
        a: "You can choose a different batch on the checkout form, or message us on WhatsApp and we will put you on the waiting list for the next batch. No extra charge for a batch change before the first class."
      },
      {
        q: "Do I get a certificate?",
        a: "Yes. Every course includes a completion certificate. For recorded courses you submit the final project in the WhatsApp group; for live batches the instructor confirms attendance and your final work."
      },
      {
        q: "Can I get a refund?",
        a: "Yes — request a refund within 7 days of enrollment if you have watched less than 25% of the course. Live coaching fees are non-refundable once the first class has started."
      },
      {
        q: "Is there any delivery charge?",
        a: "No. Everything is online and there is no delivery charge. You only pay the course price shown on this page."
      }
    ];

    list.innerHTML = faqs
      .map(function (f, i) {
        return (
          '<div class="faq-item' + (i === 0 ? " is-open" : "") + '">' +
            '<button class="faq-q" data-accordion aria-expanded="' + (i === 0) + '">' +
              "<span>" + escapeHtml(f.q) + "</span>" +
              '<span class="chev"><i data-lucide="chevron-down"></i></span>' +
            "</button>" +
            '<div class="faq-a"><div><p>' + escapeHtml(f.a) + "</p></div></div>" +
          "</div>"
        );
      })
      .join("");
  }
};

/* =======================================================================
   BOOT
   ======================================================================= */
document.addEventListener("DOMContentLoaded", function () {
  mountChrome();
  initNav();
  initDrawer();
  initAccordions();
  initHero3D();
  initCardTilt();
  initReveal();
  Landing.init();
  initCategoryLinks();

  if (window.lucide) lucide.createIcons();
});

/* Footer category links preselect the matching tab. */
function initCategoryLinks() {
  var links = $$("[data-cat-link]");
  if (!links.length) return;

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      var cat = link.getAttribute("data-cat-link");
      setTimeout(function () {
        var tab = $('[data-tab="category"][data-value="' + cat + '"]');
        if (tab) tab.click();
      }, 220);
    });
  });
}
