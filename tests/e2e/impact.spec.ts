import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("revised dashboard uses historical data without GA4 and shares edited assumptions", async ({page})=>{
  await page.goto("/#/analytics/historical-actual");
  await expect(page.getByText("90,809 in the overall funnel", {exact:false})).toBeVisible();
  await page.getByRole("link",{name:"KPI impact simulator",exact:true}).click();
  await page.getByLabel("Impact scenario").selectOption("Optimistic");
  await page.getByLabel("Starting funnel traffic").fill("1000");
  await page.getByLabel("Traffic growth (%)").fill("0");
  await expect(page.getByText("$3,510.00",{exact:true}).first()).toBeVisible();
  await page.getByRole("link",{name:"Actual vs projected",exact:true}).click();
  await expect(page.getByLabel("Impact scenario")).toHaveValue("Optimistic");
  await expect(page.getByText("$3,510.00",{exact:true}).first()).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  for(const slug of ["overview","historical-actual","kpi-strategy","comparison","impact-simulator","instagram"]){
    await page.goto("/#/analytics/"+slug);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  }
});

test("Instagram export keeps only reviewed aggregate fields",async({page})=>{
  await page.goto("/#/analytics/actual");
  await page.getByLabel("Report type").selectOption("post");
  await page.getByLabel("Choose CSV").setInputFiles({
    name:"test.csv", mimeType:"text/csv",
    buffer:Buffer.from("post_id,reach,engagement\nfixture-only,100,12")
  });
  await page.getByRole("button",{name:"Import 1 rows"}).click();
  await page.goto("/#/analytics/instagram");
  await expect(page.getByText("No verified Instagram aggregates have been published.")).toBeVisible();
  await page.getByLabel("Instagram report type").selectOption("post");
  await page.getByLabel("Period start").fill("2026-12-01");
  await page.getByLabel("Period end").fill("2026-12-02");
  const pending=page.waitForEvent("download");
  await page.getByRole("button",{name:"Export sanitized totals"}).click();
  const download=await pending;
  expect(JSON.parse(await readFile(await download.path(),"utf8"))).toEqual([{type:"post",from:"2026-12-01",to:"2026-12-02",records:1,reach:100,interactions:12}]);
});
