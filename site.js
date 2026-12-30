/* Shared by every page: price helpers and contact details. Loaded after config.js. */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const rupee = n => "₹" + Math.round(n).toLocaleString("en-IN");
const waLink = msg => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);

// Offer price until OFFER.until, regular price after that (automatically)
const offerOn  = () => !!OFFER.until && new Date() <= new Date(OFFER.until + "T23:59:59+05:30");
const priceNow = k => (offerOn() || !OFFER.regular[k]) ? PRICE[k] : OFFER.regular[k];
const priceWas = k => (offerOn() && OFFER.regular[k]) ? OFFER.regular[k] : null;
const offerDate = l => new Date(OFFER.until + "T12:00:00+05:30")
  .toLocaleDateString(l === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

// What a plan saves against buying the website and the same add-ons one by one
const BUNDLE = { app: ["whatsapp", "logo", "review"], all: ["whatsapp", "logo", "review", "app", "upi", "pages"] };
const bundleSave = k => BUNDLE[k] ? BUNDLE[k].reduce((sum, a) => sum + ADDON[a], priceNow("web")) - priceNow(k) : 0;

// <span data-rate="care"> and friends always show the number from config.js
function renderRates(){
  const all = { ...ADDON, ...MONTHLY, renewal: RENEWAL };
  $$("[data-rate]").forEach(el => el.textContent = rupee(all[el.dataset.rate]));
  $$(".js-from").forEach(el => el.textContent = rupee(priceNow("web")));
}

// Festival pill in the nav: only while an offer is really running
function festival(){
  const end = new Date(FESTIVAL.orderBy + "T23:59:59+05:30");
  const days = Math.ceil((end - new Date()) / 86400000);
  const on = offerOn() && days >= 1;
  $("#fest").classList.toggle("on", on);
  if (!on) return;
  $$(".js-fest-count").forEach(el => {
    const hi = !!el.closest(".hi");
    el.textContent = days === 1 ? (hi ? "आज ऑर्डर का आखिरी दिन!" : "Today is the last day to order!")
                   : days === 2 ? (hi ? "कल ऑर्डर का आखिरी दिन!" : "Tomorrow is the last day to order!")
                   : (hi ? `ऑर्डर के लिए बस ${days} दिन बाकी` : `Only ${days} days left to order`);
  });
  $$(".js-fest-name").forEach(el => el.textContent = FESTIVAL[el.closest(".hi") ? "hi" : "en"]);
  const save = Math.max(0, ...Object.keys(OFFER.regular).map(k => priceWas(k) ? priceWas(k) - priceNow(k) : 0));
  $$(".js-fest-save").forEach(el => el.textContent = rupee(save));
  $(".op-big").style.display = save ? "" : "none";
}

// Contact details
function contactDetails(){
  $$(".js-call").forEach(a => a.href = "tel:+" + CONFIG.whatsapp);
  $$(".js-mail").forEach(a => a.href = "mailto:" + CONFIG.email);
  $$(".js-phone-text").forEach(s => s.textContent = CONFIG.phoneText);
  $$(".js-mail-text").forEach(s => s.textContent = CONFIG.email);
  $$(".js-year").forEach(s => s.textContent = new Date().getFullYear());
}

// Call / WhatsApp bar on phones. It steps aside where the page already has its own button ([data-nodock]).
function dock(){
  const bar = $("#dock");
  if (!("IntersectionObserver" in window)) { bar.classList.add("show"); return; }
  const seen = new Set();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    bar.classList.toggle("show", !seen.size);
    bar.inert = seen.size > 0;
  });
  $$("[data-nodock], footer").forEach(el => io.observe(el));
}

const savedLang = () => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "hi") return q;
  try { return localStorage.getItem("grahko-lang") === "hi" ? "hi" : "en"; } catch (e) { return "en"; }
};
