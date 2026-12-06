import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
test("capture the academic evidence using an isolated demo visitor", async ({page}) => {
  const folder = "review-evidence/screenshots";
  await mkdir(folder, {recursive:true});
  await page.setViewportSize({width:1440,height:1000});
  async function capture(name:string) {
    await page.locator("h1").first().waitFor();
    await page.evaluate(async () => {await document.fonts.ready; await Promise.all([...document.images].filter(img=>img.loading!=="lazy").map(img=>img.decode().catch(()=>{})));});
    await page.screenshot({path:folder+"/"+name+".png", animations:"disabled"});
  }
  await page.goto("/"); await capture("01-home-desktop");
  await page.setViewportSize({width:390,height:844});await capture("02-home-mobile");
  await page.setViewportSize({width:1440,height:1000});
  for(const [route,name] of [["shop","03-catalogue"],["bundles","05-bundles"],["product/tee","04-product"]]) {
    await page.goto("/#/"+route);await capture(name);
  }
  await page.getByRole("button",{name:"M",exact:true}).click();
  await page.getByRole("button",{name:"Add to cart",exact:true}).click();
  await page.getByRole("link",{name:"View full cart"}).click();
  await page.getByPlaceholder("Enter code").fill("PIXEL10");
  await page.getByRole("button",{name:"Apply",exact:true}).click();
  await capture("06-cart");
  await page.getByRole("link",{name:"Proceed to checkout"}).click();await capture("07-checkout");
  await page.getByRole("button",{name:"Complete Demo Order"}).click();
  await expect(page.getByRole("heading",{name:"Demo order confirmed"})).toBeVisible();await capture("08-confirmation");
  for(const slug of ["overview","funnel","sales","social","campaigns","products","pricing","market","projections","monitor","actual","recommendations","methodology","historical-actual","kpi-strategy","comparison","impact-simulator","instagram"]) {
    await page.goto("/#/analytics/"+slug);await page.locator(".bi-content").waitFor();await capture("bi-"+slug);
  }
  await page.goto("/#/analytics/comparison");
  await page.locator(".bi-panel").filter({has:page.getByRole("heading",{name:"KPI comparison and interpretation"})})
    .screenshot({path:folder+"/bi-comparison-table.png",animations:"disabled"});
});
