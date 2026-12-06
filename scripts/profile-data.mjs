import fs from 'node:fs';
import Papa from 'papaparse';
import assert from 'node:assert/strict';
import {generate,metrics,assumptions,project} from '../src/bi/model.js';
import {validatePublicInstagram} from '../src/bi/instagram.js';
const summaries=['# Audit of distributed data','', 'Counts exclude CSV headers. Missing counts refer to blank cells. Duplicate counts compare entire rows. Data classifications and column meanings are detailed in DATA_DICTIONARY.md.',''];
const gen=generate();
for (const folder of ['data','templates']) {
 for(const filename of fs.readdirSync('public/'+folder).sort()){
  const path='public/'+folder+'/'+filename, raw=fs.readFileSync(path,'utf8');
  summaries.push('## '+path,'');
  if(filename.endsWith('.json')){
    const db=JSON.parse(raw);
    if(filename==='instagram-aggregate.json'){
      const records=validatePublicInstagram(db);
      summaries.push('Actual Instagram aggregate reports. Rows **'+records.length+'**. Validated fields: type, from, to, records, reach, interactions. Duplicate type/date windows are rejected. An empty file indicates no approved publication.','');
      continue;
    }
    summaries.push('Two nested supplied reference objects cover 24 September to 21 October 2026. They have different grains and cannot be counted as transaction rows.','');
    for(const [key,fields] of Object.entries(db)){
      summaries.push('**'+key+'**','');
      for(const [name,value] of Object.entries(fields))summaries.push('- '+name+' — '+(Array.isArray(value)?value.length+' entries, '+(Array.isArray(value[0])?'nested aggregate rows':'ordered field values')+'; '+(new Set(value.map(x=>JSON.stringify(x))).size===value.length?'unique entries':'repeated values'):typeof value));
    }
    summaries.push('','Null values preserve unavailable channel revenue or engagement. The reported device and overall starting populations differ by 250.','');continue;
  }
  const parsed=Papa.parse(raw.trim(),{header:true,skipEmptyLines:true});
  const rows=parsed.data,cols=parsed.meta.fields;
  const missing=rows.reduce((s,r)=>s+Object.values(r).filter(v=>v==='').length,0);
  const dates=rows.map(r=>r.date).filter(Boolean).sort();
  const duplicate=rows.length-new Set(rows.map(r=>JSON.stringify(r))).size;
  const strings=['classification','campaign','scenario','channel','device','stage','event_name','period','post_id','reel_id','Source','Topic','Geography','URL','Unit','Value'];
  const types=cols.map(k=>{const sample=rows[0]?.[k];return k+' ('+(/date|published|collected/i.test(k)?'date':sample!=null?(Number.isFinite(Number(sample))?'number':'text'):strings.includes(k)?'text':'number')+')'});
  summaries.push('Rows **'+rows.length+'**. Blank cells **'+missing+'**. Duplicate rows **'+duplicate+'**.','',types.join(', ')+'.','');
  if(folder==='templates')summaries.push('Header-only input schema. The reporting period, measured values and uniqueness of imported dimension keys depend on the owner’s export. The market template accepts external research. Other templates accept actual aggregate reports.','');
  else if(dates.length){const key=filename.includes('sales')?'sales':'social',id=key==='sales'?'lineId':'postId';assert.equal(rows.length,new Set(rows.map(r=>r[id])).size); assert.equal(rows.length,gen[key].length);
    for(let i=0;i<rows.length;i++)for(const [k,v] of Object.entries(gen[key][i]))assert.equal(rows[i][k],String(v));
    summaries.push('Reconstructed with seed 426. Dates '+dates[0]+' through '+dates.at(-1)+'. Unique '+id+' values verified. Every generated field matched the distributed CSV. Use for interactive breakdowns. Historical attribution is unavailable.','');
  }else summaries.push('Projected data. Three hypothetical scenarios each cover month 1 through 12. Sessions denote each month’s traffic. See FORECAST_METHODOLOGY.md for starting assumptions.','');
 }
}
const {orders,sales,aov}=metrics(gen.sales);
summaries.push('## Reconciliation','','Delivered orders '+orders+', delivered merchandise sales $'+sales.toFixed(2)+', average delivered order value $'+aov.toFixed(2)+'. Source aggregates and reconstructed output remain separate.','','| Scenario | Month 1 revenue | First 3 months | First 12 months | Year operating result |','|---|---:|---:|---:|---:|');
for(const [key,a] of Object.entries(assumptions)){const rows=project(a,12);summaries.push('| '+key+' | '+[rows[0].revenue,rows[2].cumulative,rows[11].cumulative,rows.reduce((n,r)=>n+r.result,0)].map(n=>'$'+n.toFixed(2)).join(' | ')+' |');}
fs.writeFileSync('docs/DATA_AUDIT.md',summaries.join('\n')+'\n');
console.log('Verified CSV field-level reproduction and recorded dataset profiles.');
