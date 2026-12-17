/* =========================================================================
   CONFIG — THIS IS THE ONLY FILE YOU NEED TO EDIT FOR BRAND / WHATSAPP
   =========================================================================
   After editing, save the file and reload the page (Ctrl+R).
   ========================================================================= */

const CONFIG = {
  /* Your business / brand name (shows in navbar, footer, WhatsApp messages) */
  brandName: "SkillKhana Academy",

  /* WhatsApp number in international format.
     No "+" sign, no spaces, no dashes.
     Bangladesh example: 8801817807594  (880 + 1817807594) */
  whatsappNumber: "8801817807594",

  /* Currency symbol used in prices */
  currency: "৳",

  /* Shown on checkout + footer. Keep it short and clear. */
  paymentNote:
    "Payment via bKash / Nagad / bank will be confirmed on WhatsApp.",

  /* Contact details shown in the footer */
  contact: {
    email: "hello@skillkhana.academy",
    hours: "Sat – Thu, 10:00 AM – 8:00 PM",
    address: "Dhaka, Bangladesh (online classes worldwide)"
  },

  /* Social links — replace "#" with your real profile URLs */
  socials: {
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    instagram: "https://instagram.com/",
    telegram: "https://t.me/"
  },

  /* Community invite link used by the footer CTA button */
  communityLink: "https://chat.whatsapp.com/",

  /* Trust strip numbers on the landing page (edit freely) */
  stats: [
    { value: 4200, suffix: "+", label: "Students enrolled" },
    { value: 12, suffix: "", label: "Expert courses" },
    { value: 38, suffix: "+", label: "Live Zoom classes" },
    { value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 }
  ],

  /* localStorage keys — change only if you know what you are doing */
  storageKeys: { cart: "cs_cart", student: "cs_student" }
};

/* Small helpers shared by every page. */
window.CONFIG = CONFIG;

/** Format a number as "৳1,200" */
window.formatPrice = function (amount) {
  return CONFIG.currency + Number(amount || 0).toLocaleString("en-US");
};

/** Build a wa.me link with a pre-filled message. */
window.waLink = function (message) {
  return (
    "https://wa.me/" +
    CONFIG.whatsappNumber +
    "?text=" +
    encodeURIComponent(message || "")
  );
};
