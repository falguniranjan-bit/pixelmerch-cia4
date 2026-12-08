import { test, expect } from "@playwright/test";

test("public GA4 snapshot distinguishes processed and Realtime metrics", async ({page})=>{
  const from="2026-11-10", to="2026-12-08", updatedAt="2026-12-08T12:00:00.000Z";
  await page.route("**/data/ga4-auto.json",route=>route.fulfill({json:{
    source:"PixelMerch GA4 Data API",from,to,updatedAt,notices:[],
    reports:{audience:{from,to,updatedAt,rows:[{sessions:20,engaged_sessions:11,total_users:18}]}},
    realtime:{from:"2026-12-08T11:30:00.000Z",to:updatedAt,activeUsers:3,views:7,eventCount:12,events:[["page_view",7]]},
  }}));
  await page.goto("/#/analytics");
  await expect(page.getByText("55%",{exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"GA4 Realtime snapshot"})).toBeVisible();
  await page.goto("/#/analytics/actual");
  await expect(page.getByRole("heading",{name:"GA4 processed reporting period"})).toBeVisible();
  await expect(page.getByRole("cell",{name:"page_view",exact:true})).toBeVisible();
  await expect(page.getByText("Actual · GA4 processed",{exact:true})).toBeVisible();
});

test("published analytics and local GA4 CSV render separately", async ({page})=>{
  await page.goto("/#/analytics/actual");
  await expect(page.getByRole("heading",{name:"Website performance"})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Browser Analytics"})).toBeVisible();
  await expect(page.getByText("93.33%",{exact:true}).first()).toBeVisible();
  await expect(page.getByRole("cell",{name:"codex_cloud / automation",exact:true})).toBeVisible();
  await expect(page.getByLabel("Choose aggregate CSV")).toHaveCount(0);
  await page.goto("/#/analytics/methodology");
  const imports = page.getByRole("heading",{name:"GA4 data imports"}).locator("..").locator("..");
  await imports.getByLabel("Reporting start").fill("2026-12-07");
  await imports.getByLabel("Reporting end").fill("2026-12-07");
  await imports.getByLabel("Choose aggregate CSV").setInputFiles({name:"test.csv",mimeType:"text/csv",buffer:Buffer.from("Total users,Sessions,Engaged sessions\n9,10,7")});
  await page.goto("/#/analytics/actual");
  await expect(page.getByText("70%",{exact:true})).toBeVisible();
  await page.reload();
  await expect(page.getByText("70%",{exact:true})).toBeVisible();
});

test("Instagram charts and source capture coexist with local imports",async({page})=>{
  await page.goto("/#/analytics/instagram");
  await expect(page.getByText("58.82%",{exact:true})).toBeVisible();
  await expect(page.getByText("3.90%",{exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Campaign views"})).toBeVisible();
  await expect(page.getByRole("img",{name:/promotional creative/})).toHaveCount(7);
  await page.goto("/#/analytics/methodology");
  const imports = page.getByRole("heading",{name:"Instagram data imports"}).locator("..").locator("..");
  await imports.getByLabel("Reporting start").fill("2026-12-07");
  await imports.getByLabel("Reporting end").fill("2026-12-07");
  await imports.getByLabel("Date",{exact:true}).fill("2026-12-07");
  await imports.getByLabel("Followers",{exact:true}).fill("12");
  await imports.getByRole("button",{name:"Save insight row"}).click();
  await expect(imports.getByText("Saved 1 validated aggregate rows in this browser.")).toBeVisible();
});

test("the retired social route redirects and campaigns use actual evidence",async({page})=>{
  await page.goto("/#/analytics/social");
  await expect(page).toHaveURL(/#\/analytics\/instagram$/);
  await expect(page.getByRole("heading",{name:"Account performance"})).toBeVisible();
  await page.goto("/#/analytics/campaigns");
  await expect(page.getByRole("heading",{name:"Instagram campaign performance"})).toBeVisible();
  await expect(page.getByText("Campaign clicks",{exact:true})).toHaveCount(0);
  await expect(page.getByRole("heading",{name:"Campaign link builder"})).toBeVisible();
});
