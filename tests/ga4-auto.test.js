import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync,verify} from "node:crypto";
import {syncGA4,readOnlyToken} from "../scripts/sync-ga4.mjs";
import {validateAutomaticGA4} from "../src/bi/measured.js";
const row=(dimensions,metrics)=>({dimensionValues:dimensions.map(value=>({value})),metricValues:metrics.map(value=>({value:String(value)}))});

test("GA4 report queries use the approved stream and produce separate dated snapshots",async()=>{
  let calls=0;
  const stamp="2026-12-08T20:30:00.000Z";
  const data=await syncGA4({property:"326562638",stream:"16490289573",token:"fixture",clock:()=>new Date(stamp),fetcher:async(url,options)=>{
    calls++;
    assert.equal(new URL(url).host,"analyticsdata.googleapis.com");
    assert.match(options.body, /"streamId".*"16490289573"/);
    const body=JSON.parse(options.body);
    const realtime=url.endsWith("runRealtimeReport");
    assert.equal(Boolean(body.dateRanges),!realtime);
    const dimension=body.dimensions[0]?.name;
    const response={metadata:{timeZone:"Asia/Kolkata"},rows:[]};
    if(realtime && !dimension)response.rows=[row([],[3,7,12])];
    if(realtime && dimension==="eventName")response.rows=[row(["page_view"],[7])];
    if(!realtime && !dimension)response.rows=[row([],[8,6,2,9,4,10,60])];
    if(dimension==="sessionSource")response.rows=[row(["user@example.com","private@example.com"],[2,1]),row(["random-secret","random-private-medium"],[1,0]),row(["instagram","social"],[4,2])];
    if(dimension==="deviceCategory")response.metadata.subjectToThresholding=true;
    return {ok:true,json:async()=>response};
  }});
  assert.equal(calls,9);
  assert.deepEqual([data.from,data.to],["2026-11-11","2026-12-08"]);
  assert.equal(data.reports.audience.rows[0].avg_engagement_seconds,10);
  assert.deepEqual(data.reports.sources.rows,[{source:"Other source",medium:"Other medium",sessions:3,engaged_sessions:1},{source:"Instagram",medium:"social",sessions:4,engaged_sessions:2}]);
  assert.deepEqual(data.notices,["device"]);
  assert.equal(data.realtime.activeUsers,3);
  assert.doesNotMatch(JSON.stringify(data),/user@example|random-secret|fixture/);
  assert.equal(validateAutomaticGA4(null),null);
  assert.throws(()=>validateAutomaticGA4({...data,from:"2000-01-01"}));
});

test("failed GA4 credentials prevent snapshot generation",async()=>{
  await assert.rejects(syncGA4({property:"1",stream:"2",token:"secret",fetcher:async()=>({ok:false,status:403})}), /HTTP 403/);
});

test("OAuth assertion is signed, scoped read-only, and sent only to the fixed Google endpoint",async()=>{
  const {privateKey,publicKey}=generateKeyPairSync("rsa",{modulusLength:2048});
  const payload={type:"service_account",client_email:"fixture@example.invalid",private_key:privateKey.export({type:"pkcs8",format:"pem"}),token_uri:"https://example.invalid"};
  const token=await readOnlyToken(JSON.stringify(payload),async(url,{body})=>{
    assert.equal(url,"https://oauth2.googleapis.com/token");
    const [head,claims,sig]=body.get("assertion").split(".");
    assert.ok(verify("sha256",Buffer.from(head+"."+claims),publicKey,Buffer.from(sig,"base64url")));
    assert.equal(JSON.parse(Buffer.from(claims,"base64url")).scope,"https://www.googleapis.com/auth/analytics.readonly");
    return {ok:true,json:async()=>({access_token:"fixture-token"})};
  });
  assert.equal(token,"fixture-token");
});
