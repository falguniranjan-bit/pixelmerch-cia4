import { test, expect } from "@playwright/test";

test("actual reports await genuine data and valid aggregate CSV previews locally", async ({page})=>{
  await page.goto("/#/analytics/actual");
  await expect(page.getByRole("heading",{name:"Awaiting genuine PixelMerch GA4 data"})).toBeVisible();
  await page.getByLabel("Reporting start").fill("2026-12-07");
  await page.getByLabel("Reporting end").fill("2026-12-07");
  await page.getByLabel("Choose aggregate CSV").setInputFiles({name:"test.csv",mimeType:"text/csv",buffer:Buffer.from("Total users,Sessions,Engaged sessions\n9,10,7")});
  await expect(page.getByText("70%",{exact:true})).toBeVisible();
  await page.reload();
  await expect(page.getByText("70%",{exact:true})).toBeVisible();
});

test("Instagram Insights supports manual aggregate entry",async({page})=>{
  await page.goto("/#/analytics/instagram");
  await expect(page.getByText("Awaiting genuine Instagram Insights",{exact:true})).toBeVisible();
  await page.getByLabel("Reporting start").fill("2026-12-07");
  await page.getByLabel("Reporting end").fill("2026-12-07");
  await page.getByLabel("Date",{exact:true}).fill("2026-12-07");
  await page.getByLabel("Followers",{exact:true}).fill("12");
  await page.getByRole("button",{name:"Save insight row"}).click();
  await expect(page.getByText("Saved 1 validated aggregate rows in this browser.")).toBeVisible();
});
