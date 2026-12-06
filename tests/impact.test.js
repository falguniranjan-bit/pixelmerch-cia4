import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {ga, historical} from "../src/bi/model.js";
import {difference, impactRows, projectImpact, scenarios} from "../src/bi/impact.js";
import {publicInstagram, validatePublicInstagram} from "../src/bi/instagram.js";

test("CIA 1 and CIA 2 match supplied historical reference JSON without mixing scopes",()=>{
 const data=JSON.parse(fs.readFileSync(new URL("../public/data/historical-reference.json",import.meta.url)));
 assert.deepEqual(data["Historical GA4 Reference"],ga);
 assert.deepEqual(data["Historical Synthetic Reference"],historical);
 assert.deepEqual(ga.period,["2026-09-24","2026-10-21"]);
 assert.deepEqual(ga.funnel.map(row=>row[1]),[90809,21670,6704,3625,1902]);
 assert.equal(ga.devices.reduce((total,row)=>total+row[1],0)-ga.funnel[0][1],250);
 assert.equal(ga.engagement,43.77);
});
test("impact scenario recalculates chained counts, acquisition, sales and margin",()=>{
 const result=projectImpact({...scenarios["Base case"],starts:1000,sessions:2000,growth:10,discovery:50,cart:50,checkout:50,finish:80,aov:40,margin:60,engagement:50,organic:25,social:5,unassigned:10});
 assert.deepEqual([result.starts,result.views,result.carts,result.checkouts,result.orders,result.completion],[1100,550,275,137.5,110,10]);
 assert.deepEqual([result.sessions,result.engaged,result.organic,result.social,result.unassigned,result.other],[2200,1100,550,110,220,1320]);
 assert.deepEqual([result.revenue,result.gross,result.cost],[4400,2640,1760]);
 assert.ok(projectImpact(scenarios.Optimistic).revenue > projectImpact(scenarios.Pessimistic).revenue);
});
test("impact deltas distinguish points and changes and preserve unavailable values",()=>{
 assert.deepEqual(difference(20,30,true),[null,10,50]);
 assert.deepEqual(difference(100,80),[-20,null,-20]);
 assert.deepEqual(difference(0,10),[10,null,null]);
 assert.deepEqual(difference(null,10),[null,null,null]);
 const a={...scenarios["Base case"],growth:-100,organic:100};
 assert.equal(projectImpact(a).other,null);
 assert.equal(projectImpact(a).completion,null);
 assert.equal(impactRows(a).find(row=>row[0]==="Product discovery")[3],null);
 assert.equal(impactRows(a).find(row=>row[0]==="Scenario-reconciled merchandise sales")[2],null);
});
test("Instagram export strips identifiers and validates reporting grain",()=>{
 const a=publicInstagram([{post_id:"private",reach:50,engagement:5,extra:"name"}],"post","2026-12-01","2026-12-02");
 assert.deepEqual(a,{type:"post",from:"2026-12-01",to:"2026-12-02",records:1,reach:50,interactions:5});
 assert.deepEqual(validatePublicInstagram([a]),[a]);
 assert.throws(()=>validatePublicInstagram([{...a,post_id:"private"}]));
 assert.throws(()=>validatePublicInstagram([a,a]));
 assert.throws(()=>publicInstagram([{reach:1,engagement:0}],"account","2026-02-30","2026-03-01"));
 assert.throws(()=>publicInstagram([{reach:1,engagement:0},{reach:1,engagement:0}],"account","2026-12-01","2026-12-02"));
 assert.throws(()=>publicInstagram([{post_id:"1",reach:1,engagement:0},{post_id:"1",reach:1,engagement:0}],"post","2026-12-01","2026-12-02"));
});
