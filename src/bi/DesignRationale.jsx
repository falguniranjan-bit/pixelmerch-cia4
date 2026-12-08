import React from "react";
import { Panel, Table, pct } from "./ui.jsx";
import { ga, ratio } from "./model.js";

const users = ga.funnel.map(([, count]) => count);
const [mobile, desktop] = ga.devices.map(([, start, complete]) => pct(ratio(complete, start)));
const step = (index) => pct(ratio(users[index], users[index - 1]));
const evidence = "./evidence/redesign/";
const google = "https://shop.merch.google/";
const referenceCheckout = google + "checkout?show=basket";
const referenceProduct = google + "product/google-cloud-signature-tumbler-gmsscdnq124199";

const changes = [
  {
    title: "Lifestyle-led discovery",
    finding: step(1) + " progressed to product viewing. Early drop-off was " + pct(100 - ratio(users[1], users[0])) + ". Reported engagement was " + pct(ga.engagement) + ".",
    problem: "Many funnel starters left before viewing a product.",
    reference: ["google-home", "Google Merch Shop homepage", google],
    pixelmerch: ["pixelmerch-home", "PixelMerch redesigned homepage", "#/"],
    improvement: "The editorial hero opens the shop directly. Campus, Work and Everyday entry points complement search, categories and the featured edit.",
    measure: "Ordered product viewers divided by initial funnel users. Report engaged sessions divided by sessions separately.",
    target: "40% discovery progression, from the existing KPI strategy. Engagement remains a monitored KPI.",
    benefit: "Help visitors reach a relevant product sooner.",
  },
  {
    title: "Product detail and add to cart",
    finding: step(2) + " of product-stage users progressed to cart.",
    problem: "A product view rarely progressed to an add-to-cart action in the historical funnel.",
    reference: ["google-product", "Google Merch Shop tumbler product page", referenceProduct],
    pixelmerch: ["pixelmerch-product", "PixelMerch backpack product detail", "#/product/backpack"],
    improvement: "Price, benefits and variants sit close to the primary cart action. Related kits show the bundle price and dollar savings.",
    measure: "Ordered add-to-cart users divided by ordered product-view users.",
    target: "40% progression, from the existing KPI strategy.",
    benefit: "Make variant choice and total value easier to assess before adding an item.",
  },
  {
    title: "Transparent cart",
    finding: step(3) + " of cart-stage users started checkout.",
    problem: "Nearly half of historical cart-stage users did not start checkout.",
    reference: ["google-cart", "Google Merch Shop shopping cart drawer", referenceProduct],
    pixelmerch: ["pixelmerch-cart", "PixelMerch cart and order summary", "#/cart"],
    improvement: "The cart keeps quantity controls, coupon discounts, bundle savings and simulated shipping together beside the checkout action.",
    measure: "Ordered checkout starters divided by ordered add-to-cart users.",
    target: "65% progression, from the existing KPI strategy.",
    benefit: "Explain the total before visitors enter checkout.",
  },
  {
    title: "Guest demo checkout",
    finding: step(4) + " completed the historical checkout stage. Overall configured funnel completion was " + pct(ratio(users[4], users[0])) + ".",
    problem: "About half of historical checkout starters reached the final stage.",
    reference: ["google-checkout", "Google Merch Shop basket review at checkout entry", referenceCheckout],
    pixelmerch: ["pixelmerch-checkout", "PixelMerch guest checkout and progress indicator", "#/checkout"],
    improvement: "A cart-to-confirmation progress indicator, fixed demo profile and order review make guest checkout a single confirmation step.",
    measure: "Ordered demo completions divided by ordered checkout starters. Overall completion uses initial funnel users.",
    target: "75% checkout completion and 7.8% implied overall completion, from the existing KPI strategy.",
    benefit: "Reduce the work needed to review and complete an educational order.",
  },
  {
    title: "Mobile shopping",
    finding: "Historical completion was " + mobile + " on mobile and " + desktop + " on desktop.",
    problem: "Mobile visitors progressed through the configured funnel less often in the historical data.",
    reference: ["google-mobile", "Google Merch Shop mobile product page", referenceProduct],
    pixelmerch: ["pixelmerch-mobile", "PixelMerch mobile product page and sticky cart action", "#/product/backpack"],
    improvement: "Larger navigation controls and a mobile sticky cart action keep shopping controls within reach.",
    measure: "Ordered final-stage users divided by ordered starting users by device, using the same date window and rules.",
    target: "Proposed direction is a smaller device gap. The strategy gives no numeric device target.",
    benefit: "Make the primary shopping action available while visitors read product details.",
  },
];

export default function DesignRationale() {
  return <>
    <Panel title="Evidence and scope">
      <p>The historical metrics are from CIA 1, 24 September–21 October 2026. The reference screenshots show the public Google Merch Shop during the redesign review. The screenshots document visible layouts and the targets remain proposals. The Google checkout reference shows basket review at checkout entry.</p>
      <p><a className="bi-link" href="https://shop.googlemerchandisestore.com/">Google Merch Shop</a> · <a className="bi-link" href="#/">PixelMerch storefront</a> · <a className="bi-link" href="#/analytics/historical-actual">CIA 1 figures</a></p>
    </Panel>
    <Panel title="Historical finding to measurement">
      <Table name="design-mapping" headers={["Historical finding","Proposed improvement","Implemented feature","KPI to monitor"]}
        rows={[
          ...changes.map(c=>[c.finding,c.benefit,c.improvement,c.measure]),
          ["Unassigned traffic in CIA 1","Improve attribution","Tagged campaigns and dedicated collection landing routes","Unassigned session share and tagged sessions"],
          ["Retention measurement gap","Measure repeat visits","Persistent wishlist and integrated reporting","Deduplicated returning-user share"],
        ]}/>
      <a className="bi-link" href="#/analytics/funnel">View recorded shopping activity</a>
    </Panel>
    {changes.map(({title, finding, problem, reference, pixelmerch, improvement, measure, target, benefit}) => (
      <Panel key={title} title={title}>
        <p><strong>{finding}</strong> {problem}</p>
        <div className="bi-split design-evidence">
          {[reference, pixelmerch].map(([file, label, url]) => (
            <figure key={file}>
              <a href={evidence + file + ".jpg"} aria-label={"View full screenshot of " + label}><img src={evidence + file + ".jpg"} alt={label} loading="lazy" /></a>
              <figcaption><a href={url}>{label}</a></figcaption>
            </figure>
          ))}
        </div>
        <dl className="design-rationale">
          <div><dt>Implemented improvement</dt><dd>{improvement}</dd></div>
          <div><dt>KPI measurement</dt><dd>{measure}</dd></div>
          <div><dt>Proposed target</dt><dd>{target}</dd></div>
          <div><dt>Expected benefit</dt><dd>{benefit}</dd></div>
        </dl>
      </Panel>
    ))}
  </>;
}
