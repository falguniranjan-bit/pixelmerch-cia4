import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {ga, historical} from "../src/bi/model.js";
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
