/* Grahko: your details, prices and offer. Used by every page of the site. */
const CONFIG = {
  whatsapp: "919999999999",                  // with country code, without +
  phoneText: "+91 99999 99999",
  email: "hello@grahko.in",
  payeeName: "Grahko",                      // name on the bank/UPI account
  upiId: "yourname@upi",                     // your UPI ID (the UPI option stays hidden until you change this)
  razorpayLink: "https://rzp.io/l/your-link" // Razorpay Payment Page / Link (hidden until you change this)
};

// One-time prices. A plan must cost less than its parts bought separately (see ADDON);
// the site works out "you save" from these numbers and hides it if there is no saving.
const PRICE = { web: 4999, app: 6999, all: 14999, big: 25000 };
// Monthly prices
const MONTHLY = { care: 999, boost: 2999, growth: 7999, pro: 9999 };
// Yearly renewal from year 2: domain, hosting, SSL
const RENEWAL = 2499;
// Add-ons that are also part of a plan
const ADDON = { maps: 1499, whatsapp: 999, logo: 999, review: 799, app: 6999, upi: 999, pages: 1999 };

// Festival offer. No offer is running while "until" is empty.
// To run one: put the offer price in PRICE, the normal price in OFFER.regular, and the last date in both places, e.g.
//   PRICE.web = 3999, OFFER = { until: "2027-03-20", name: { hi: "होली ऑफर", en: "Holi offer" }, regular: { web: 4999 } }
//   FESTIVAL = { hi: "होली", en: "Holi", orderBy: "2027-03-20" }
// After that date the site goes back to OFFER.regular by itself.
// Only show a cut price you will really charge afterwards; an offer that never ends is a fake discount.
const OFFER = { until: "", name: { hi: "", en: "" }, regular: {} };
const FESTIVAL = { hi: "", en: "", orderBy: "" };
