import test from "node:test";
import assert from "node:assert/strict";
import {funnelKPIs,mapRow,stages,validateReport,validateSnapshot,interactions} from "../src/bi/measured.js";
import {trackingContext,pageTracker} from "../src/tracking.js";
const report=rows=>({from:"2026-12-07",to:"2026-12-07",updatedAt:"2026-12-07T12:00:00Z",rows});
test("genuine report schema preserves missing metrics and accepts GA4 header aliases",()=>{
 const row=mapRow({"Total users":"12",Sessions:"15","Engaged sessions":"8"},"audience");
 const snapshot=validateSnapshot({source:"PixelMerch GA4",reports:{audience:report([row])}});
 assert.deepEqual(snapshot.audience.rows,[{total_users:12,sessions:15,engaged_sessions:8}]);
 assert.throws(()=>validateReport("audience",report([{sessions:3,engaged_sessions:5}])));
 assert.throws(()=>validateReport("events",report([{event_name:"view_item",event_count:3,user_id:"private"}])));
});
test("funnel rates require ordered users and leave zero denominators unavailable",()=>{
 const stageRows=[100,50,25,10,5].map((users,i)=>({stage:stages[i],users}));
 const rows=Object.fromEntries(funnelKPIs(validateReport("funnel",report(stageRows))));
 assert.equal(rows["Configured funnel completion"],5);assert.equal(rows["Checkout abandonment"],50);
 assert.throws(()=>validateReport("funnel",report(stageRows.map((r,i)=>i===4?{...r,users:55}:r))));
 assert.equal(funnelKPIs(validateReport("funnel",report(stageRows.map(r=>({...r,users:0})))))[0][1],null);
 assert.equal(interactions({likes:2,comments:1}),null);
});
test("tracking exposes only storefront routes, approved tags and referrer origin",()=>{
 const data=trackingContext("https://example.org/store/?email=a@b.org&utm_source=instagram&utm_campaign=pixel_launch#/order/a-secret-id","https://www.instagram.com/private?id=2");
 assert.deepEqual(data,{location:"https://example.org/store/#/order",campaign:{utm_source:"instagram",utm_campaign:"pixel_launch"},referrer:"https://www.instagram.com/"});
 assert.equal(trackingContext("https://example.org/#/analytics/actual"),null);
 const tracker=pageTracker();assert.equal(tracker.next(data.location),true);assert.equal(tracker.next(data.location),false);
 tracker.reset();assert.equal(tracker.next(data.location),true);
});
