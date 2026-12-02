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
let ready = false;
export function event(name, params = {}) {
  if (!configured || consent() !== "yes") return;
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
      ...(env.VITE_GA4_DEBUG === "true" ? { debug_mode: true } : {}),
      allow_google_signals: false,
    });
    ready = true;
  }
  const utm = attribution(location.href);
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
    ...Object.fromEntries(Object.entries(tags).map(([k, v]) => [fields[k], v])),
    ...params,
  });
}
export function setConsent(value) {
  localStorage.setItem("pm-consent", value);
  if (configured) window["ga-disable-" + measurement] = value !== "yes";
  if (value === "no") sessionStorage.removeItem("pm-attribution");
}
