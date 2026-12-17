/* =========================================================================
   CART ("BAG") — localStorage backed, no quantities (one purchase per course)
   ========================================================================= */

(function () {
  var KEY = CONFIG.storageKeys.cart;

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function write(ids) {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch (e) {
      /* localStorage may be blocked (private mode / file:// restrictions) */
    }
    window.dispatchEvent(new CustomEvent("cart:change"));
  }

  var Cart = {
    /** Raw array of course ids. */
    ids: function () {
      return read();
    },

    /** Full course objects currently in the bag. */
    items: function () {
      return read()
        .map(function (id) {
          return getCourseById(id);
        })
        .filter(Boolean);
    },

    count: function () {
      return read().length;
    },

    has: function (id) {
      return read().indexOf(id) !== -1;
    },

    /** Returns true if added, false if it was already there. */
    add: function (id) {
      if (!getCourseById(id)) return false;
      var list = read();
      if (list.indexOf(id) !== -1) return false;
      list.push(id);
      write(list);
      return true;
    },

    remove: function (id) {
      var list = read().filter(function (x) {
        return x !== id;
      });
      write(list);
    },

    clear: function () {
      write([]);
    },

    total: function () {
      return this.items().reduce(function (sum, c) {
        return sum + Number(c.price || 0);
      }, 0);
    },

    /** Total saved amount (oldPrice - price) across the bag. */
    savings: function () {
      return this.items().reduce(function (sum, c) {
        if (c.oldPrice && c.oldPrice > c.price) sum += c.oldPrice - c.price;
        return sum;
      }, 0);
    },

    /** Items that require a batch choice (live classes / bundles). */
    batchItems: function () {
      return this.items().filter(function (c) {
        return !!c.batch;
      });
    }
  };

  window.Cart = Cart;

  /* Keep every badge on the page in sync. */
  function syncBadges() {
    var n = Cart.count();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = n;
      el.classList.toggle("is-empty", n === 0);
    });
    document.querySelectorAll("[data-cart-total]").forEach(function (el) {
      el.textContent = formatPrice(Cart.total());
    });
  }

  window.syncCartBadges = syncBadges;

  document.addEventListener("DOMContentLoaded", syncBadges);
  window.addEventListener("cart:change", syncBadges);
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) syncBadges();
  });
})();
