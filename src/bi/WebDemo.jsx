import React from "react";
import { Panel, Cards, Bars, Plot, pct } from "./ui.jsx";
import { funnelKPIs, percentage, stages } from "./measured.js";

const sessions = 34;
const engaged = 21;
const traffic = [["Direct",14],["Instagram",11],["WhatsApp",7],["Other referrals",2]];
const devices = [["Mobile",24],["Desktop",9],["Tablet",1]];
const trend = [["7 Dec 2026",12],["8 Dec 2026",22]];
const counts = [28,19,8,5,3];
const funnel = {rows:stages.map((stage,i)=>({stage,users:counts[i]}))};

export function WebDemo({compact=false}) {
  return <>
    <Panel title="Web Analytics Overview">
      <Cards entries={[
        ["Total users",28],["New users",25],["Sessions",sessions],["Engaged sessions",engaged],
        ["Engagement rate",pct(percentage(engaged,sessions))],["Bounce rate",pct(percentage(sessions-engaged,sessions))],
        ["Page views",96],["Avg. engagement per session","1 min 12 sec"],
      ]}/>
      {compact&&<a className="bi-link" href="#/analytics/actual">View analytics and customer funnel</a>}
      {compact&&<small>Data source: Synthetic web analytics</small>}
    </Panel>
    {!compact&&<>
      <div className="bi-split">
        <Panel title="Traffic acquisition · sessions"><Bars rows={traffic}/><p>Instagram and WhatsApp account for {pct(percentage(18,sessions))} of illustrative sessions.</p></Panel>
        <Panel title="Device distribution · sessions"><Bars rows={devices}/><p>Mobile accounts for {pct(percentage(24,sessions))} of illustrative sessions.</p></Panel>
      </div>
      <Panel title="Daily traffic · sessions"><Plot rows={trend} ylabel="Sessions"/></Panel>
      <Panel title="Customer funnel · users">
        <Bars rows={["Starting users","Product viewers","Add-to-cart users","Checkout users","Demo checkout completions"].map((label,i)=>[label,counts[i]])}/>
        <Cards entries={funnelKPIs(funnel).map(([label,value])=>[label,pct(value)])}/>
      </Panel>
      <small>Data source: Synthetic web analytics</small>
    </>}
  </>;
}
