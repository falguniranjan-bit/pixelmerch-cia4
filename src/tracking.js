import { product } from "./catalog.js";

const env = import.meta.env || {};
const measurement = env.VITE_GA4_MEASUREMENT_ID || "";
export const configured =
  /^G-[A-Z0-9]+$/.test(measurement) && measurement !== "G-XXXXXXXXXX";
export const consent = () => localStorage.getItem("pm-consent");
export function attribution(href) {
  const url = new URL(href),
    hash = new URLSearchParams(url.hash.split("?")[1] || "");
  return Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .map((k) => [k, url.searchParams.get(k) || hash.get(k)])
      .filter(([, v]) => v),
  );
}
export function eventItem(p, variant = "", quantity = 1) {
  return {
    item_id: p.sku || p.id,
    item_name: p.name,
    item_category: p.category || "Bundles",
    item_variant: variant,
    price: p.price / 100,
    quantity,
  };
}
const storefrontPages = new Set(["", "shop", "collections", "bundles", "wishlist", "cart", "checkout", "order", "about", "privacy", "product"]);
const campaignValues = {
  utm_source: /^(instagram|facebook|whatsapp|social|email|newsletter|google|direct)$/i,
  utm_medium: /^(social|organic_social|paid_social|organic|cpc|email|referral|messaging)$/i,
  utm_campaign: /^(pixel_launch|campus_essentials|bundle_save|work_smarter|website_launch|redesign_qa)$/i,
  utm_content: /^(post_[1-9][0-9]?|reel_[1-9][0-9]?|carousel_kit_01|brand_reel|college_bag_reel|anatomy_carousel|campus_bundle|three_lifestyles|checkout_reel|bio|profile|story|reel|carousel|feed)$/i,
};
export function trackingContext(href, referrer = "") {
  const url = new URL(href);
  const [page, id] = url.hash.replace(/^#\/?/, "").split("?")[0].split("/");
  if (!storefrontPages.has(page) || (page === "product" && !product(id))) return null;
  const route = page === "product" ? page + "/" + id : page;
  const location = url.origin + url.pathname + "#/" + route;
  const campaign = Object.fromEntries(Object.entries(attribution(href))
    .filter(([key, value]) => campaignValues[key]?.test(value)));
  let origin = "";
  try {
    const ref = new URL(referrer);
    if (["http:", "https:"].includes(ref.protocol) && ref.origin !== url.origin) origin = ref.origin + "/";
  } catch {}
  return { location, campaign, referrer: origin };
}
export function pageTracker() {
  let last = null;
  return {
    reset() { last = null; },
    next(location) {
      if (last === location) return false;
      last = location;
      return true;
    },
  };
}
const views = pageTracker();
let ready = false;
export function syncTrackingRoute() {
  const context = trackingContext(location.href);
  if (configured) window["ga-disable-" + measurement] = consent() !== "yes" || !context;
  if (!context) views.reset();
}
export function event(name, params = {}) {
  if (!configured || consent() !== "yes") return;
  const context = trackingContext(location.href, document.referrer);
  if (!context) return;
  if (name === "page_view" && !views.next(context.location)) return;
  // Searches can contain names, email addresses or other private input.
  const { page_location, page_referrer, search_term, ...safe } = params;
  syncTrackingRoute();
  if (!ready) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurement;
    document.head.append(script);
    window.gtag("js", new Date());
    window.gtag("config", measurement, {
      send_page_view: false,
      page_location: context.location,
      page_referrer: context.referrer,
      ...(env.VITE_GA4_DEBUG === "true" ? { debug_mode: true } : {}),
      allow_google_signals: false,
    });
    ready = true;
  }
  const utm = context.campaign;
  if (Object.keys(utm).length)
    sessionStorage.setItem("pm-attribution", JSON.stringify(utm));
  const tags = JSON.parse(sessionStorage.getItem("pm-attribution") || "{}");
  const fields = {
    utm_source: "campaign_source",
    utm_medium: "campaign_medium",
    utm_campaign: "campaign_name",
    utm_content: "campaign_content",
  };
  window.gtag("event", name, {
    ...Object.fromEntries(Object.entries(tags)
      .filter(([key, value]) => campaignValues[key]?.test(value))
      .map(([key, value]) => [fields[key], value])),
    ...safe,
    page_location: context.location,
    page_referrer: context.referrer,
  });
}
export function setConsent(value) {
  localStorage.setItem("pm-consent", value);
  syncTrackingRoute();
  if (value === "no") {
    sessionStorage.removeItem("pm-attribution");
    views.reset();
  }
}
