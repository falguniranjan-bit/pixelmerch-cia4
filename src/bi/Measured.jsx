import React,{useEffect,useState} from "react";
import Papa from "papaparse";
import {reportFields,socialReports,mapRow,validateReport,validateSnapshot,validateAutomaticGA4,funnelKPIs,percentage,interactions} from "./measured.js";
import {Panel,Table,Cards,Bars,Plot,num,pct,readLocal,writeLocal} from "./ui.jsx";

import {InstagramCapture, WebCapture, instagramCards, webCaptureCards, captureLabel} from "./CapturedInsights.jsx";

export const webTitle="Actual Web Analytics · PixelMerch GA4";
export const socialTitle="Actual Social Media Analytics · Instagram Insights";
const labels={audience:"Audience overview",acquisition:"Traffic acquisition",sources:"Traffic sources",campaigns:"Campaign acquisition",device:"Device categories",funnel:"Ordered user funnel",trend:"Daily web trends",events:"Storefront event activity",products:"Product views",account:"Account activity",post:"Post performance",reel:"Reel performance"};
const fileName=social=>social?"instagram-insights.json":"ga4-aggregate.json";
const sourceName=social=>social?"PixelMerch Instagram":"PixelMerch GA4";
const readable=k=>k.replaceAll("_"," ").replace(/^./,x=>x.toUpperCase());

export function useMeasured(social=false) {
  const name=fileName(social);
  const [published,P]=useState(null),[local,L]=useState(()=>readLocal(name,{}));
  const [capture,setCapture]=useState(null);
  const [automatic,A]=useState(null),[error,E]=useState(""),[autoError,AE]=useState("");
  useEffect(()=>{
    const abort=new AbortController();
    fetch(import.meta.env.BASE_URL+"data/"+name,{signal:abort.signal})
      .then(r=>{if(!r.ok)throw Error("Published snapshot is unavailable.");return r.json()})
      .then(r=>P(validateSnapshot(r,social)))
      .catch(e=>{if(e.name!=="AbortError")E(e.message)});
    fetch(import.meta.env.BASE_URL+"data/"+(social?"instagram-capture.json":"ga4-capture.json"),{signal:abort.signal})
      .then(r=>r.ok?r.json():null).then(setCapture).catch(e=>{if(e.name!=="AbortError")E("Evidence snapshot is unavailable.");});
    if(!social)fetch(import.meta.env.BASE_URL+"data/ga4-auto.json",{signal:abort.signal,cache:"no-cache"})
      .then(r=>{if(!r.ok)throw Error("Automatic GA4 snapshot is unavailable.");return r.json();})
      .then(r=>A(validateAutomaticGA4(r))).catch(e=>{if(e.name!=="AbortError")AE(e.message)});
    return ()=>abort.abort();
  },[name,social]);
  function save(next){writeLocal(name,next);L(next)}
  const publicReports={...published,...automatic?.reports};
  return {published:publicReports,capture,automatic,manualPublished:published||{},local,reports:{...publicReports,...local},save,error,autoError};
}
const period=r=>r.from+" to "+r.to;
function SyncStatus({data}) {
  const age = Date.now() - Date.parse(data.updatedAt);
  const status = age > 90 * 60 * 1000 ? "Delayed" : "Recent snapshot";
  return <p><strong>{status}</strong> · Last successful sync {data.updatedAt} · Processed period {period(data)}</p>;
}
function Realtime({data,compact=false}){
  const r=data?.realtime;
  if(!r)return null;
  return <Panel title="GA4 Realtime snapshot" badge="Actual · 30-minute window">
    <p>{r.from} to {r.to} (UTC). Scheduled snapshots show activity as of the last sync.</p>
    <Cards badge="Realtime" entries={[["Active users",num(r.activeUsers)],["Views",num(r.views)],["Events",num(r.eventCount)]]}/>
    {!compact&&r.events.length>0&&<Table headers={["Event","Count"]} rows={r.events} format={{1:num}} name="ga4-realtime-events"/>}
  </Panel>;
}
function summary(social,reports) {
  if(social){
    const latest=[...(reports.account?.rows||[])].sort((a,b)=>b.date.localeCompare(a.date))[0];
    return [reports.account,latest?[["Followers",num(latest.followers)],["Accounts reached",num(latest.reach)],["Content interactions",num(latest.interactions)]]:[]];
  }
  const a=reports.audience?.rows[0];
  return [reports.audience,a?[["Total users",num(a.total_users)],["Active users",num(a.active_users)],["New users",num(a.new_users)],["Sessions",num(a.sessions)],["Engaged sessions",num(a.engaged_sessions)],["Engagement rate",pct(percentage(a.engaged_sessions,a.sessions))],["Bounce rate",pct(a.engaged_sessions==null?null:percentage(a.sessions-a.engaged_sessions,a.sessions))],["Page views",num(a.views)],["Avg. engagement (sec/user)",num(a.avg_engagement_seconds,2)]]:[]];
}
export function ActualSummary({social=false,state}) {
  const [report,cards]=summary(social,state.published);
  const capture=state.capture;
  const captured=social ? capture?.account : capture && (!report || report.to < capture.toDate);
  const entries=captured ? (social ? instagramCards(capture.account) : webCaptureCards(capture)) : cards;
  if (!entries.length) return !social&&<Realtime data={state.automatic} compact/>;
  const label=captured ? captureLabel(capture,social) : period(report);
  return <><Panel title={social?socialTitle:webTitle} badge="Actual">
    <p>{label}</p>
    {!social&&!captured&&state.automatic&&<SyncStatus data={state.automatic}/>}
    <Cards entries={entries.filter(([,value])=>value!=="Unavailable")}/>
    <a className="bi-link" href={social?"#/analytics/instagram":"#/analytics/actual"}>View {social?"campaign performance":"website analytics"}</a>
  </Panel>{!social&&<Realtime data={state.automatic} compact/>}</>;
}

function Report({type,report,local,automatic}) {
  const fields=reportFields[type].filter(k=>report.rows.some(r=>r[k]!=null));
  const renderRows=report.rows.map((r)=>{
    const row=fields.map(k=>r[k]);
    if(["audience","acquisition","sources","campaigns","device","trend"].includes(type))row.push(percentage(r.engaged_sessions,r.sessions));
    if(type==="post"||type==="reel")row.push(percentage(interactions(r),r.reach));
    return row;
  });
  const engagement=["audience","acquisition","sources","campaigns","device","trend","post","reel"].includes(type);
  const headers=fields.map(readable);
  if(engagement) headers.push(["post","reel"].includes(type)?"Interactions / reach (%)":"Engaged sessions / sessions (%)");
  const formats=engagement?{[headers.length-1]:pct}:{};
  if(type==="audience") {
    headers.push("Bounce rate");
    formats[headers.length-1]=pct;
    renderRows.forEach((row,i)=>{
      const {sessions,engaged_sessions}=report.rows[i];
      row.push(engaged_sessions==null?null:percentage(sessions-engaged_sessions,sessions));
    });
  }
  if(fields.includes("thumbnail")) formats[fields.indexOf("thumbnail")]=v=>v?<img src={v} alt="Published content thumbnail" width="72"/>:"Unavailable";
  const chartMetric={acquisition:"sessions",sources:"sessions",campaigns:"sessions",device:"sessions",events:"event_count",products:"views",post:"reach",reel:"reach"}[type];
  const group=new Map();
  if(chartMetric)report.rows.forEach(row=>{
    const label=row.channel||(row.medium?row.source+" / "+row.medium:row.source)||row.campaign||row.device||row.event_name||row.sku||row.title;
    if(row[chartMetric]!=null)group.set(label,(group.get(label)||0)+row[chartMetric]);
  });
  const ranking=[...group].sort((a,b)=>b[1]-a[1]).slice(0,8);
  const timeMetric=type==="trend"?"sessions":type==="account"?"reach":null;
  const points=timeMetric?report.rows.filter(r=>r[timeMetric]!=null).sort((a,b)=>a.date.localeCompare(b.date)).map(r=>[r.date,r[timeMetric]]):[];
  return <Panel title={labels[type]} badge={local?"Actual · Browser-local import":automatic?"Actual · GA4 processed":"Actual · Published snapshot"}>
    <p>{period(report)} · {report.rows.length} aggregate rows · Updated {report.updatedAt}</p>
    {type==="funnel"&&<Cards badge="Ordered GA4 users" entries={funnelKPIs(report).map(([label,value])=>[label,pct(value)])}/>}
    {ranking.length>0&&<Bars rows={ranking}/>}
    {["post","reel"].includes(type)&&ranking.length>0&&<p>Highest summed reported reach in this report is {ranking[0][0]} ({num(ranking[0][1])}). Reach across different content can overlap.</p>}
    {points.length>0&&<Plot rows={points} ylabel={readable(timeMetric)}/>}
    <Table headers={headers} rows={renderRows} format={formats} name={"actual-"+type}/>
    {type==="events"&&<p>Event counts include repeat actions. Demo checkout events represent simulated completions. Funnel progression requires a separate ordered user report.</p>}
  </Panel>;
}

export function Measured({social=false,state,management=false}) {
  const types=Object.keys(reportFields).filter(k=>socialReports.includes(k)===social);
  const [type,T]=useState(types[0]),[from,F]=useState(""),[to,U]=useState(""),[entry,S]=useState({}),[msg,M]=useState("");
  const {reports,local,manualPublished,automatic,capture,save,error,autoError}=state;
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
      const snapshot={source:sourceName(social),reports:{...manualPublished,...local}};
      validateSnapshot(snapshot,social);
      download(fileName(social),JSON.stringify(snapshot,null,2),"application/json");
      M("Snapshot downloaded. Review dates, captions and dimensions for private information before approving publication.");
    }catch(err){M(err.message)}
  }
  if (!management) {
    const showWebCapture=!social&&capture&&(!reports.audience||reports.audience.to<capture.toDate);
    return <>
      {social&&<InstagramCapture data={capture}/>}
      {showWebCapture&&<WebCapture data={capture}/>}
      {!social&&<Realtime data={automatic}/>}
      {automatic&&<Panel title="GA4 processed reporting period" badge="Actual · GA4 Data API">
        <SyncStatus data={automatic}/>
        {automatic.notices.length>0&&<p>Some reports are unavailable due to GA4 reporting limits: {automatic.notices.map(k=>labels[k]).join(", ")}.</p>}
      </Panel>}
      {Object.entries(reports).map(([k,r])=><Report key={k} type={k} report={r} local={!!local[k]} automatic={!!automatic?.reports[k]}/>)}
      {!capture&&!automatic&&!Object.keys(reports).length&&<p>Metrics unavailable.</p>}
    </>;
  }
  return <>
    {error&&<p role="alert">{error}</p>}
    {!social&&autoError&&<p role="status">{autoError}</p>}
    <Panel title={social?"Instagram data imports":"GA4 data imports"}>
      <p>Select the reporting dates and import an aggregate CSV without personal identifiers. Imports preview in this browser.</p>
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
  </>;
}
