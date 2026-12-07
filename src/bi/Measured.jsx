import React,{useEffect,useState} from "react";
import Papa from "papaparse";
import {reportFields,socialReports,mapRow,validateReport,validateSnapshot,funnelKPIs,percentage,interactions} from "./measured.js";
import {Panel,Table,Cards,Bars,Plot,num,pct,readLocal,writeLocal} from "./ui.jsx";

export const webTitle="Actual Web Analytics · PixelMerch GA4";
export const socialTitle="Actual Social Media Analytics · Instagram Insights";
const labels={audience:"Audience overview",acquisition:"Traffic acquisition",device:"Device categories",funnel:"Ordered user funnel",trend:"Daily web trends",events:"Storefront event activity",products:"Product views",account:"Account activity",post:"Post performance",reel:"Reel performance"};
const fileName=social=>social?"instagram-insights.json":"ga4-aggregate.json";
const sourceName=social=>social?"PixelMerch Instagram":"PixelMerch GA4";
const readable=k=>k.replaceAll("_"," ").replace(/^./,x=>x.toUpperCase());

export function useMeasured(social=false) {
  const name=fileName(social);
  const [published,P]=useState(null),[local,L]=useState(()=>readLocal(name,{}));
  const [error,E]=useState("");
  useEffect(()=>{
    const abort=new AbortController();
    fetch(import.meta.env.BASE_URL+"data/"+name,{signal:abort.signal})
      .then(r=>{if(!r.ok)throw Error("Published snapshot is unavailable.");return r.json()})
      .then(r=>P(validateSnapshot(r,social)))
      .catch(e=>{if(e.name!=="AbortError")E(e.message)});
    return ()=>abort.abort();
  },[name,social]);
  function save(next){writeLocal(name,next);L(next)}
  return {published:published||{},local,reports:{...published,...local},save,error};
}
const period=r=>r.from+" to "+r.to;
function summary(social,reports) {
  if(social){
    const latest=[...(reports.account?.rows||[])].sort((a,b)=>b.date.localeCompare(a.date))[0];
    return [reports.account,latest?[["Followers",num(latest.followers)],["Accounts reached",num(latest.reach)],["Content interactions",num(latest.interactions)]]:[]];
  }
  const a=reports.audience?.rows[0];
  return [reports.audience,a?[["Total users",num(a.total_users)],["Sessions",num(a.sessions)],["Engagement rate",pct(percentage(a.engaged_sessions,a.sessions))]]:[]];
}
export function ActualSummary({social=false,state}) {
  const [report,cards]=summary(social,state.published);
  return <Panel title={social?socialTitle:webTitle} badge="Actual · Published reports">
    <p>{report?period(report)+" · Updated "+report.updatedAt:"Awaiting genuine published "+(social?"Instagram Insights":"PixelMerch GA4 aggregates")+". Reporting period pending."}</p>
    {cards.length>0&&<Cards badge="Actual" entries={cards}/>}
    <a className="bi-link" href={social?"#/analytics/instagram":"#/analytics/actual"}>Open analytics and imports</a>
    <p>{social?"Review reach and interactions by published content format before selecting the next promotion.":"Use the measured acquisition and ordered funnel reports to identify where visitors need clearer navigation or checkout guidance."}</p>
  </Panel>;
}

function Report({type,report,local}) {
  const fields=reportFields[type].filter(k=>report.rows.some(r=>r[k]!=null));
  const renderRows=report.rows.map((r)=>{
    const row=fields.map(k=>r[k]);
    if(type==="audience"||type==="acquisition"||type==="device"||type==="trend")row.push(percentage(r.engaged_sessions,r.sessions));
    if(type==="post"||type==="reel")row.push(percentage(interactions(r),r.reach));
    return row;
  });
  const engagement=["audience","acquisition","device","trend","post","reel"].includes(type);
  const headers=fields.map(readable);
  if(engagement) headers.push(["post","reel"].includes(type)?"Interactions / reach (%)":"Engaged sessions / sessions (%)");
  const formats=engagement?{[headers.length-1]:pct}:{};
  if(fields.includes("thumbnail")) formats[fields.indexOf("thumbnail")]=v=>v?<img src={v} alt="Published content thumbnail" width="72"/>:"Unavailable";
  const chartMetric={acquisition:"sessions",device:"sessions",events:"event_count",products:"views",post:"reach",reel:"reach"}[type];
  const group=new Map();
  if(chartMetric)report.rows.forEach(row=>{
    const label=row.channel||row.device||row.event_name||row.sku||row.title;
    if(row[chartMetric]!=null)group.set(label,(group.get(label)||0)+row[chartMetric]);
  });
  const ranking=[...group].sort((a,b)=>b[1]-a[1]).slice(0,8);
  const timeMetric=type==="trend"?"sessions":type==="account"?"reach":null;
  const points=timeMetric?report.rows.filter(r=>r[timeMetric]!=null).sort((a,b)=>a.date.localeCompare(b.date)).map(r=>[r.date,r[timeMetric]]):[];
  return <Panel title={labels[type]} badge={local?"Actual · Browser-local import":"Actual · Published snapshot"}>
    <p>{period(report)} · {report.rows.length} aggregate rows · Updated {report.updatedAt}</p>
    {type==="funnel"&&<Cards badge="Ordered GA4 users" entries={funnelKPIs(report).map(([label,value])=>[label,pct(value)])}/>}
    {ranking.length>0&&<Bars rows={ranking}/>}
    {["post","reel"].includes(type)&&ranking.length>0&&<p>Highest summed reported reach in this report is {ranking[0][0]} ({num(ranking[0][1])}). Reach across different content can overlap.</p>}
    {points.length>0&&<Plot rows={points} ylabel={readable(timeMetric)}/>}
    <Table headers={headers} rows={renderRows} format={formats} name={"actual-"+type}/>
    {type==="events"&&<p>Event counts include repeat actions. Use the ordered user funnel for progression rates.</p>}
  </Panel>;
}

export function Measured({social=false,state}) {
  const types=Object.keys(reportFields).filter(k=>socialReports.includes(k)===social);
  const [type,T]=useState(types[0]),[from,F]=useState(""),[to,U]=useState(""),[entry,S]=useState({}),[msg,M]=useState("");
  const {reports,local,published,save,error}=state;
  function store(rows,append=false) {
    const existing=local[type];
    if(append && existing && (existing.from!==from||existing.to!==to))throw Error("Use the saved reporting window when appending manual entries.");
    const report=validateReport(type,{from,to,updatedAt:new Date().toISOString(),rows:append?[...(existing?.rows||[]),...rows]:rows});
    save({...local,[type]:report});M("Saved "+report.rows.length+" validated aggregate rows in this browser.");
  }
  async function importCSV(e) {
    const file=e.target.files[0]; e.target.value="";
    if(!file)return;
    try{
      if(file.size>1000000)throw Error("Choose an aggregate CSV up to 1 MB.");
      const result=Papa.parse(await file.text(),{header:true,comments:"#",skipEmptyLines:"greedy"});
      if(result.errors.some(x=>x.code!=="UndetectableDelimiter"))throw Error("CSV columns could not be read.");
      store(result.data.map(row=>mapRow(row,type)));
    }catch(err){M(err.message)}
  }
  function download(name,body,mime) {
    const href=URL.createObjectURL(new Blob([body],{type:mime})),link=document.createElement("a");
    link.href=href;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(href),1000);
  }
  function exportSnapshot() {
    try {
      const snapshot={source:sourceName(social),reports:{...published,...local}};
      validateSnapshot(snapshot,social);
      download(fileName(social),JSON.stringify(snapshot,null,2),"application/json");
      M("Snapshot downloaded. Review dates, captions and dimensions for private information before approving publication.");
    }catch(err){M(err.message)}
  }
  return <>
    {!Object.keys(reports).length&&<Panel title={social?"Awaiting genuine Instagram Insights":"Awaiting genuine PixelMerch GA4 data"} badge="Actual · No reports"><p>Metrics appear after an authorized aggregate report is imported or published. Missing values remain unavailable.</p></Panel>}
    {error&&<p role="alert">{error}</p>}
    <Panel title="Import an aggregate report">
      <p>Set the exact reporting window before importing. Browser imports preview immediately. A reviewed snapshot in the public project enables the same data on other devices. Omit visitor identifiers, usernames, private captions, and summary rows mixed with breakdowns.</p>
      <div className="bi-filters">
        <label>Aggregate report type<select value={type} onChange={e=>{T(e.target.value);S({});M("")}}>{types.map(t=><option key={t} value={t}>{labels[t]}</option>)}</select></label>
        <label>Reporting start<input type="date" value={from} onChange={e=>F(e.target.value)}/></label>
        <label>Reporting end<input type="date" value={to} onChange={e=>U(e.target.value)}/></label>
        <label>Choose aggregate CSV<input type="file" accept=".csv,text/csv" onChange={importCSV}/></label>
        <button className="bi-small" onClick={()=>download(type+"_template.csv",reportFields[type].join(",")+"\n","text/csv")}>CSV template</button>
        <button className="bi-small" disabled={!Object.keys(local).length} onClick={exportSnapshot}>Download reviewed snapshot</button>
      </div>
      {social&&<form onSubmit={e=>{e.preventDefault();try{store([entry],true);S({})}catch(err){M(err.message)}}}>
        <h3>Enter metrics from Instagram Insights</h3>
        <div className="bi-input-grid">{reportFields[type].map(k=><label key={k}>{readable(k)}<input value={entry[k]||""} onChange={e=>S({...entry,[k]:e.target.value})}/></label>)}</div>
        <button className="bi-primary">Save insight row</button>
      </form>}
      <p role="status">{msg}</p>
    </Panel>
    {Object.entries(reports).map(([k,r])=><Report key={k} type={k} report={r} local={!!local[k]}/>)}
  </>;
}
