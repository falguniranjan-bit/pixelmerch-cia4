import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { sign } from "node:crypto";
import { validateReport, validateAutomaticGA4 } from "../src/bi/measured.js";

const eventNames = ["session_start","page_view","view_item_list","select_item","view_item","add_to_cart","remove_from_cart","view_cart","begin_checkout","demo_order_complete","user_engagement","first_visit"];
const approvedChannels = ["Direct","Organic Search","Paid Search","Organic Social","Paid Social","Referral","Email","Display","Unassigned","Organic Shopping","Paid Shopping","Cross-network","Organic Video","Paid Video","Affiliates","Audio","SMS","Mobile Push Notifications"];
const safeSource = value => {
  const label = value.toLowerCase();
  if (/^(instagram|ig|instagram\.com|l\.instagram\.com|m\.instagram\.com)$/.test(label)) return "Instagram";
  if (/^(whatsapp|whatsapp\.com|l\.whatsapp\.com|wa\.me)$/.test(label)) return "WhatsApp";
  const known={"(direct)":"Direct",google:"Google",bing:"Bing",facebook:"Facebook","facebook.com":"Facebook"};
  return Object.hasOwn(known,label)?known[label]:"Other source";
};
const approvedMedia = new Set(["(none)","(not set)","organic","referral","social","organic_social","paid_social","cpc","ppc","email","display","messaging","sms"]);
const safeMedium = value => approvedMedia.has(value?.toLowerCase()) ? value.toLowerCase() : "Other medium";
const tokenEndpoint="https://oauth2.googleapis.com/token";
export async function readOnlyToken(credentials, fetcher=fetch){
  let account;
  try {account=JSON.parse(credentials||"");}catch{throw Error("GA4_SERVICE_ACCOUNT_JSON must contain a Google service account JSON key.");}
  if(account.type!=="service_account" || !account.client_email || !account.private_key)throw Error("GA4 service account JSON key is incomplete.");
  const encode=o=>Buffer.from(JSON.stringify(o)).toString("base64url");
  const now=Math.floor(Date.now()/1000);
  const assertion=encode({alg:"RS256",typ:"JWT"})+"."+encode({
    iss:account.client_email,scope:"https://www.googleapis.com/auth/analytics.readonly",
    aud:tokenEndpoint,iat:now,exp:now+600,
  });
  const signature=sign("sha256",Buffer.from(assertion),account.private_key).toString("base64url");
  const response=await fetcher(tokenEndpoint,{method:"POST",body:new URLSearchParams({
    grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:assertion+"."+signature,
  }),signal:AbortSignal.timeout(25000)});
  if(!response.ok)throw Error("Google token exchange failed with HTTP "+response.status+". Check the service account key.");
  const {access_token}=await response.json();
  if(!access_token)throw Error("Google token exchange did not return an access token.");
  return access_token;
}
const filter = (fieldName, values) => ({filter:{fieldName,inListFilter:{values,caseSensitive:true}}});
const fieldNames = names => names.map(name=>({name}));
const dates = timeZone => new Intl.DateTimeFormat("en-CA",{timeZone,year:"numeric",month:"2-digit",day:"2-digit"});
function offsetDay(day, offset) {
  const date=new Date(day+"T00:00:00Z");
  date.setUTCDate(date.getUTCDate()+offset);
  return date.toISOString().slice(0,10);
}
function propertyDay(date, zone) {
  const parts=Object.fromEntries(dates(zone).formatToParts(date).map(p=>[p.type,p.value]));
  return [parts.year,parts.month,parts.day].join("-");
}
function responseRows(response) {
  if (response.metadata?.subjectToThresholding || response.metadata?.samplingMetadatas?.some(s=>Number(s.samplesReadCount)<Number(s.samplingSpaceSize))) return null;
  if (response.metadata?.dataLossFromOtherRow || response.rowCount > (response.rows?.length ?? 0)) return null;
  return (response.rows||[]).map(row=>({
    dimensions:(row.dimensionValues||[]).map(v=>v.value),
    metrics:(row.metricValues||[]).map(v=>v.value===""||v.value==null?null:Number(v.value)),
  }));
}
function aggregate(rows, key, mapped) {
  const groups = new Map();
  for (const row of rows) {
    const label=key(row.dimensions);
    if (!label) continue;
    const current=groups.get(label)||mapped(label);
    for(const [index,name] of Object.keys(current).filter(name=>name==="sessions"||name==="engaged_sessions").entries()){
      const n=row.metrics[index];
      current[name]=n==null||current[name]===null?null:(current[name]??0)+n;
    }
    groups.set(label,current);
  }
  return [...groups.values()];
}
export async function syncGA4({property,stream,token,fetcher=fetch,clock=()=>new Date()}) {
  if(!/^\d+$/.test(property||"") || !/^\d+$/.test(stream||"") || !token) throw Error("GA4 property, stream and read-only token are required.");
  const time=clock(), updatedAt=time.toISOString();
  const streamFilter=filter("streamId",[stream]);
  async function request(realtime,dimensions,metrics,extra={}) {
    const endpoint=realtime?"runRealtimeReport":"runReport";
    const url="https://analyticsdata.googleapis.com/v1beta/properties/"+property+":"+endpoint;
    const response=await fetcher(url,{
      method:"POST",headers:{authorization:"Bearer "+token,"content-type":"application/json"},
      body:JSON.stringify({dimensions:fieldNames(dimensions),metrics:fieldNames(metrics),dimensionFilter:streamFilter,
        ...(realtime?{}:{dateRanges:[{startDate:"28daysAgo",endDate:"yesterday"}]}),...extra}),
      signal:AbortSignal.timeout(25000),
    });
    if(!response.ok)throw Error("GA4 "+endpoint+" returned HTTP "+response.status+". Check API activation, property access and stream configuration.");
    return response.json();
  }
  const campaign=["pixel_launch","campus_essentials","bundle_save","work_smarter","website_launch","redesign_qa"];
  const selectedEvents={andGroup:{expressions:[streamFilter,filter("eventName",eventNames)]}};
  const selectedCampaigns={andGroup:{expressions:[streamFilter,filter("sessionCampaignName",campaign)]}};
  const [audience,channels,sources,devices,trend,events,campaigns,recent,recentEvents]=await Promise.all([
    request(false,[],["totalUsers","activeUsers","newUsers","sessions","engagedSessions","screenPageViews","userEngagementDuration"]),
    request(false,["sessionDefaultChannelGroup"],["sessions","engagedSessions"]),
    request(false,["sessionSource","sessionMedium"],["sessions","engagedSessions"]),
    request(false,["deviceCategory"],["sessions","engagedSessions"]),
    request(false,["date"],["totalUsers","sessions","engagedSessions","eventCount"]),
    request(false,["eventName"],["eventCount"],{dimensionFilter:selectedEvents}),
    request(false,["sessionCampaignName"],["sessions","engagedSessions"],{dimensionFilter:selectedCampaigns}),
    request(true,[],["activeUsers","screenPageViews","eventCount"]),
    request(true,["eventName"],["eventCount"],{dimensionFilter:selectedEvents}),
  ]);
  const today=propertyDay(time,audience.metadata?.timeZone || "UTC");
  const to=offsetDay(today,-1), from=offsetDay(today,-28);
  const reports={};
  const notices=[];
  function add(type,response,convert) {
    const rows=responseRows(response);
    if(rows===null){notices.push(type);return;}
    const data=convert(rows);
    if(data.length)reports[type]=validateReport(type,{from,to,updatedAt,rows:data});
  }
  const pair=(dim,key)=>rows=>aggregate(rows,dim,v=>({[key]:v,sessions:undefined,engaged_sessions:undefined}));
  add("audience",audience,rows=>rows.map(({metrics:[total_users,active_users,new_users,sessions,engaged_sessions,views,duration]})=>({
    total_users,active_users,new_users,sessions,engaged_sessions,views,avg_engagement_seconds:active_users>0&&duration!=null?duration/active_users:null,
  })));
  add("acquisition",channels,pair(([d])=>approvedChannels.includes(d)?d:"Other channel","channel"));
  add("sources",sources,rows=>aggregate(
    rows,([source,medium])=>JSON.stringify([safeSource(source),safeMedium(medium)]),
    label=>{const [source,medium]=JSON.parse(label);return {source,medium,sessions:undefined,engaged_sessions:undefined};},
  ));
  add("device",devices,pair(([d])=>["mobile","desktop","tablet"].includes(d)?d:"other","device"));
  add("campaigns",campaigns,pair(([d])=>campaign.includes(d)?d:null,"campaign"));
  add("trend",trend,rows=>rows.map(({dimensions:[date],metrics:[users,sessions,engaged_sessions,event_count]})=>({date:date.replace(/^(\d{4})(\d\d)(\d\d)$/,"$1-$2-$3"),users,sessions,engaged_sessions,event_count})));
  add("events",events,rows=>rows.filter(r=>eventNames.includes(r.dimensions[0])).map(({dimensions:[event_name],metrics:[event_count]})=>({event_name,event_count})));
  const totals=responseRows(recent)?.[0]?.metrics ?? [];
  const realtime={
    from:new Date(+time-30*60*1000).toISOString(),to:updatedAt,
    activeUsers:totals[0]??null,views:totals[1]??null,eventCount:totals[2]??null,
    events:(responseRows(recentEvents)||[]).filter(r=>eventNames.includes(r.dimensions[0])&&r.metrics[0]!=null).map(r=>[r.dimensions[0],r.metrics[0]]),
  };
  return validateAutomaticGA4({source:"PixelMerch GA4 Data API",updatedAt,from,to,reports,realtime,notices});
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const preserve = process.argv.includes("--preserve");
  let data;
  if (preserve) {
    const publicSnapshot = "https://falguniranjan-bit.github.io/pixelmerch-cia4/data/ga4-auto.json";
    const response = await fetch(publicSnapshot + "?restore=" + Date.now(), {signal:AbortSignal.timeout(25000)});
    if (!response.ok) throw Error("Could not retain the public GA4 snapshot. HTTP " + response.status);
    data = validateAutomaticGA4(await response.json());
  } else {
    const secret=process.env.GA4_SERVICE_ACCOUNT_JSON;
    delete process.env.GA4_SERVICE_ACCOUNT_JSON;
    const token=process.env.GA4_ACCESS_TOKEN || await readOnlyToken(secret);
    delete process.env.GA4_ACCESS_TOKEN;
    data=await syncGA4({property:process.env.GA4_PROPERTY_ID,stream:process.env.GA4_STREAM_ID,token});
  }
  await writeFile("public/data/ga4-auto.json",JSON.stringify(data,null,2)+"\n");
  console.log(preserve ? "Existing public GA4 snapshot retained." : "Sanitized GA4 snapshot generated successfully.");
}
