export const reportFields = {
  audience: ["total_users","active_users","new_users","sessions","engaged_sessions","views","avg_engagement_seconds"],
  acquisition: ["channel","source","medium","campaign","sessions","engaged_sessions"],
  sources: ["source","medium","sessions","engaged_sessions"],
  campaigns: ["campaign","sessions","engaged_sessions"],
  device: ["device","sessions","engaged_sessions"],
  funnel: ["stage","users"],
  trend: ["date","users","sessions","engaged_sessions","event_count"],
  events: ["event_name","event_count"],
  products: ["sku","views"],
  account: ["date","followers","reach","views","accounts_engaged","interactions","profile_visits","link_taps","follower_growth"],
  post: ["title","date","format","thumbnail","views","reach","likes","comments","shares","saves","interactions"],
  reel: ["title","date","format","thumbnail","views","reach","watch_seconds","avg_watch_seconds","likes","comments","shares","saves","interactions"],
};
export const socialReports = ["account","post","reel"];
export const stages = ["session_start","view_item","add_to_cart","begin_checkout","demo_order_complete"];
const strings = new Set(["channel","source","medium","campaign","device","stage","date","event_name","sku","title","format","thumbnail"]);
const labels = {
  "sessionprimarychannelgroupdefaultchannelgroup":"channel","sessiondefaultchannelgroup":"channel",
  "sessionsource":"source","sessionmedium":"medium","sessioncampaign":"campaign","devicecategory":"device",
  "dateyyyymmdd":"date","step":"stage","averageengagementtimepersession":"avg_engagement_seconds",
  "averageengagementtime":"avg_engagement_seconds","itemid":"sku","itemsviewed":"views",
};
const stageLabels = ["sessionstart","viewitem","addtocart","begincheckout","demoordercomplete"];
export const dateOK = s => typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
const key = s => s.toLowerCase().replace(/[^a-z0-9]/g,"");
export function mapRow(row, type) {
  const known = Object.fromEntries(reportFields[type].map(k=>[key(k),k]));
  const mapped = {};
  for (const [label,v] of Object.entries(row)) {
    const k = known[key(label)] || labels[key(label)];
    if (reportFields[type].includes(k)) mapped[k] = v;
  }
  if (type==="funnel" && typeof mapped.stage==="string") {
    const i=stageLabels.indexOf(key(mapped.stage).replace(/^\d+/,""));
    if(i>=0) mapped.stage=stages[i];
  }
  if (/^\d{8}$/.test(mapped.date || "")) mapped.date=mapped.date.replace(/^(\d{4})(\d\d)(\d\d)$/,"$1-$2-$3");
  return mapped;
}
export function validateReport(type, report) {
  const fields=reportFields[type];
  if (!Object.hasOwn(reportFields,type) || !report || !dateOK(report.from) || !dateOK(report.to) ||
      report.from>report.to || typeof report.updatedAt!=="string" || !Number.isFinite(Date.parse(report.updatedAt)) ||
      !Array.isArray(report.rows) || !report.rows.length || report.rows.length>2000)
    throw Error("Provide valid report dates and 1–2,000 aggregate rows.");
  const primary={acquisition:"channel",sources:"source",campaigns:"campaign",device:"device",funnel:"stage",trend:"date",events:"event_name",products:"sku",account:"date",post:"title",reel:"title"}[type];
  const seen=new Set();
  const rows=report.rows.map((row,i)=>{
    if (!row || Array.isArray(row) || Object.keys(row).some(k=>!fields.includes(k))) throw Error("Unexpected report field.");
    const clean={};
    for (const [k,value] of Object.entries(row)) {
      if (value==null || String(value).trim()==="") continue;
      if (strings.has(k)) {
        const s=String(value).trim();
        const thumbnail=k==="thumbnail" && /^\.\/images\/[a-z0-9_-]+\.(webp|jpg|png)$/.test(s);
        if (!thumbnail && (k==="thumbnail" || !/^[\p{L}\p{N} ()_.,'&:+\-/]{1,100}$/u.test(s) || /(?:\d[ .-]?){8,}/.test(s.replace(/^\d{4}-\d\d-\d\d$/,""))))
          throw Error("Row "+(i+1)+" contains an unsupported or private dimension.");
        clean[k]=s;
      } else {
        const n=Number(String(value).replace(/,/g,""));
        const decimal=k.includes("seconds");
        if (!Number.isFinite(n) || Math.abs(n)>Number.MAX_SAFE_INTEGER || (!decimal && !Number.isInteger(n)) || (n<0 && k!=="follower_growth")) throw Error("Row "+(i+1)+" contains an invalid numeric metric.");
        clean[k]=n;
      }
    }
    if (primary && !clean[primary]) throw Error("Missing "+primary+" in row "+(i+1)+".");
    if ((clean.date && (!dateOK(clean.date) || clean.date<report.from || clean.date>report.to)) || (clean.engaged_sessions!=null && clean.sessions!=null && clean.engaged_sessions>clean.sessions) || (clean.channel && /^(total|grand total)$/i.test(clean.channel))) throw Error("Check period, engaged-session counts and repeated total rows.");
    if (!fields.some(k=>!strings.has(k) && clean[k]!=null)) throw Error("Every row needs a reported metric.");
    const identity=type==="acquisition"?JSON.stringify([clean.channel,clean.source,clean.medium,clean.campaign]):JSON.stringify([clean[primary],type==="sources"?clean.medium:socialReports.includes(type)?clean.date:null]);
    if(seen.has(identity)) throw Error("Duplicate aggregate row.");
    seen.add(identity);
    return clean;
  });
  if(type==="funnel") {
    const counts=stages.map(s=>rows.find(r=>r.stage===s)?.users);
    if(rows.length!==5 || counts.some((v,i)=>v==null || (i>0 && v>counts[i-1]))) throw Error("Use five ordered funnel stages with nonincreasing user counts.");
  }
  return {from:report.from,to:report.to,updatedAt:new Date(report.updatedAt).toISOString(),rows};
}
export function validateSnapshot(value, social=false) {
  if (!value || value.source!==(social?"PixelMerch Instagram":"PixelMerch GA4") ||
      Object.keys(value).sort().join()!=="reports,source" || !value.reports ||
      typeof value.reports!=="object" || Array.isArray(value.reports)) throw Error("Invalid report snapshot.");
  return Object.fromEntries(Object.entries(value.reports).map(([type,report])=>{
    if(socialReports.includes(type)!==social) throw Error("Use the matching analytics source.");
    return [type,validateReport(type,report)];
  }));
}
export const percentage=(n,d)=>n!=null&&d>0?100*n/d:null;
export function funnelKPIs(report) {
  if(!report) return [];
  const counts=stages.map(s=>report.rows.find(r=>r.stage===s).users);
  const [,view,cart,checkout,complete]=counts;
  const progress=percentage(checkout,cart), finish=percentage(complete,checkout);
  return [
    ["Product discovery",percentage(view,counts[0])],["Add-to-cart progression",percentage(cart,view)],
    ["Checkout progression",progress],["Demo checkout completion",finish],
    ["Configured funnel completion",percentage(complete,counts[0])],
    ["Cart abandonment",progress==null?null:100-progress],["Checkout abandonment",finish==null?null:100-finish],
  ];
}
export const interactions=row=>row.interactions ?? (["likes","comments","shares","saves"].every(k=>row[k]!=null)?row.likes+row.comments+row.shares+row.saves:null);

export function validateAutomaticGA4(data) {
  const count = n => n === null || (Number.isSafeInteger(n) && n >= 0);
  const instant = x => typeof x === "string" && Number.isFinite(Date.parse(x)) && new Date(x).toISOString() === x;
  if (data === null) return null;
  const r=data?.realtime;
  if(data?.source!=="PixelMerch GA4 Data API" || !instant(data.updatedAt) || !dateOK(data.from) || !dateOK(data.to) ||
    data.from>data.to || !data.reports || !r || !instant(r.from) || !instant(r.to) || r.to!==data.updatedAt ||
    Date.parse(r.to)-Date.parse(r.from)!==1800000 || ![r.activeUsers,r.views,r.eventCount].every(count) ||
    !Array.isArray(r.events) || r.events.some(row=>!Array.isArray(row)||row.length!==2||!/^[a-z][a-z0-9_]{0,39}$/.test(row[0])||!count(row[1])||row[1]===null) ||
    !Array.isArray(data.notices) || data.notices.some(type=>!Object.hasOwn(reportFields,type))) throw Error("Invalid automatic GA4 snapshot.");
  const reports=validateSnapshot({source:"PixelMerch GA4",reports:data.reports});
  if(Object.values(reports).some(report=>report.from!==data.from||report.to!==data.to||report.updatedAt!==data.updatedAt)) throw Error("Inconsistent automatic GA4 report dates.");
  return {source:data.source,updatedAt:data.updatedAt,from:data.from,to:data.to,reports,realtime:r,notices:data.notices};
}
