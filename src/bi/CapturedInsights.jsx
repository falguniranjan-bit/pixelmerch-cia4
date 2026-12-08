import React from "react";
import { Bars, Cards, Panel, Table, num, pct } from "./ui.jsx";
import { percentage } from "./measured.js";

const date = new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
export const captureLabel = (a,social) => social
  ? "Captured "+date.format(new Date(a.captureDate))+" · Reporting period unavailable"
  : date.formatRange(new Date(a.fromDate),new Date(a.toDate))+" · GA4 exports and Reports snapshot";

export const instagramCards = (a) => [
  ["Views", a.views], ["Viewers", a.viewers], ["Interactions", a.interactions],
  ["Followers", a.followers], ["Profile visits", a.profileVisits], ["External link taps", a.linkTaps],
];

export const webCaptureCards = (a) => [
  ["Active users", a.activeUsers], ["Total users", a.totalUsers], ["New users", a.newUsers],
  ["Sessions", a.sessions], ["Engaged sessions", a.engagedSessions], ["Page views", a.pageViews],
  ["Total events", a.totalEvents], ["Engagement rate", pct(percentage(a.engagedSessions, a.sessions))],
  ["Demo order completion events", a.demoEvents],
];

const rank = (campaigns, metric) => campaigns.map(row=>[row.title,row[metric]]).sort((a,b)=>b[1]-a[1]);

function Share({title, first, second}) {
  return <Panel title={title}>
    <div className="insight-share">
      <div className="insight-donut" aria-hidden="true" style={{"--share":first[1]+"%"}}/>
      <ul><li>{first[0]} <strong>{pct(first[1])}</strong></li><li>{second[0]} <strong>{pct(second[1])}</strong></li></ul>
    </div>
  </Panel>;
}

export function InstagramCapture({data}) {
  if (!data) return null;
  const {account:a,campaigns} = data;
  const views=rank(campaigns,"views"), interactions=rank(campaigns,"interactions"), discovery=rank(campaigns,"nonFollowerViewShare");
  return <>
    <Panel title="Account performance" badge="Actual · Instagram Insights">
      <p>{captureLabel(data,true)}</p>
      <Cards entries={[...instagramCards(a),["Profile activity",a.profileActivity],["Accounts engaged",a.accountsEngaged]]}/>
      <Cards entries={[
        ["Interactions per viewer",pct(percentage(a.interactions,a.viewers))],
        ["Account engagement ratio",pct(percentage(a.accountsEngaged,a.viewers))],
        ["Link taps per profile visit",percentage(a.linkTaps,a.profileVisits).toFixed(2)+"%"],
        ["Views per viewer",num(a.views/a.viewers,2)],
        ["Non-follower view share",pct(a.nonFollowerViewShare)],
        ["Reel interaction share",pct(a.reelInteractionShare)],
      ]}/>
    </Panel>
    <div className="bi-split">
      <Share title="Account views by audience" first={["Followers",a.followerViewShare]} second={["Non-followers",a.nonFollowerViewShare]}/>
      <Share title="Account interactions by audience" first={["Followers",a.followerInteractionShare]} second={["Non-followers",a.nonFollowerInteractionShare]}/>
    </div>
    <Panel title="Account interactions by format"><Bars rows={[["Reels",a.reelInteractionShare],["Posts",a.postInteractionShare]]} fmt={pct}/></Panel>
    <div className="bi-split">
      <Panel title="Campaign views"><Bars rows={views}/></Panel>
      <Panel title="Campaign interactions"><Bars rows={interactions}/></Panel>
    </div>
    <Panel title="Campaign discovery"><Bars rows={discovery} fmt={pct}/>
      <p><strong>{discovery[0][0]}</strong> led non-follower view share at {pct(discovery[0][1])}. <strong>{views[0][0]}</strong> led views ({views[0][1]}) and interactions ({interactions[0][1]}), and recorded one follow.</p>
    </Panel>
    <Panel title="Content performance" badge="Actual · Seven content snapshots">
      <p>The seven snapshots record {num(views.reduce((total,[,n])=>total+n,0))} views and {num(interactions.reduce((total,[,n])=>total+n,0))} interactions. Their scope differs from the account snapshot. Viewers can overlap across campaigns.</p>
      <Table name="instagram-capture-campaigns"
        headers={["Campaign","Format","Views","Viewers","Interactions","Likes","Comments","Engaged accounts","Non-follower views","Saves","Shares","Follows","Profile visits"]}
        rows={campaigns.map(c=>[c.title,c.format,c.views,c.viewers,c.interactions,c.likes,c.comments,c.accountsEngaged,c.nonFollowerViewShare,c.saves,c.shares,c.follows,c.profileVisits??"Unavailable"])}
        format={{8:pct}}/>
    </Panel>
    <Panel title="Campaign creatives">
      <div className="insight-gallery">{campaigns.map(c=><figure key={c.title}>
        <img src={c.creative} alt={c.title+" promotional creative"} loading="lazy"/>
        <figcaption>{c.title}</figcaption>
      </figure>)}</div>
    </Panel>
    <Panel title="Marketing recommendations">
      <p>Test another product-in-use reel for discovery. Use tagged links to test the profile call to action across comparable reporting windows. The three observed link taps provide a starting count for that test.</p>
    </Panel>
  </>;
}

export function ShoppingActivity({data}) {
  if (!data) return null;
  const order = ["view_item_list","select_item","view_item","add_to_cart","view_cart","remove_from_cart","view_promotion","select_promotion","begin_checkout","demo_order_complete"];
  const rows = order.map(name=>data.events.find(row=>row[0]===name)).filter(Boolean);
  return <Panel title="Recorded shopping behavior" badge="Actual · GA4 events">
    <p>{captureLabel(data,false)}. Users may appear in several event rows. These records do not establish event sequence or conversion. Demo completions are simulated.</p>
    <Table name="ga4-shopping" headers={["Event","Events","Total users"]} rows={rows}/>
  </Panel>;
}

export function CampaignCapture({data,web}) {
  if (!data) return null;
  const {account,campaigns}=data;
  const top=rank(campaigns,"views")[0];
  const discovery=rank(campaigns,"nonFollowerViewShare")[0];
  const sessions=web?.traffic.find(row=>row[0]==="Organic Social")?.[1];
  return <>
    <Panel title="Instagram campaign performance" badge="Actual · Instagram Insights">
      <p>{captureLabel(data,true)}</p>
      <Cards entries={[["Reel share of interactions",pct(account.reelInteractionShare)],["External link taps",account.linkTaps]]}/>
      <Bars rows={rank(campaigns,"views")}/>
      <p>{top[0]} led content views and interactions. {discovery[0]} led non-follower view share at {pct(discovery[1])}.</p>
      <a className="bi-link" href="#/analytics/instagram">View Instagram Insights</a>
    </Panel>
    {sessions!=null&&<Panel title="Website acquisition context" badge="Actual · GA4">
      <p>{sessions} Organic Social sessions · {captureLabel(web,false)}. The exports do not link Instagram taps to individual GA4 sessions.</p>
    </Panel>}
  </>;
}

export function WebCapture({data:a}) {
  if (!a) return null;
  const gbp=value=>new Intl.NumberFormat("en-GB",{style:"currency",currency:a.currency}).format(value);
  const decimals=value=>num(value,2);
  const share=value=>pct(value*100);
  return <>
    <Panel title="Website performance" badge="Actual · GA4">
      <p>{captureLabel(a,false)} · Includes recorded demonstration activity</p>
      <Cards entries={[...webCaptureCards(a),
        ["Bounce rate",pct(percentage(a.sessions-a.engagedSessions,a.sessions))],
        ["Avg. engagement per active user",num(a.averageEngagementSeconds,1)+" sec"],
        ["Avg. session engagement",decimals(a.averageSessionEngagementSeconds)+" sec"],
        ["Views per active user",num(a.viewsPerActiveUser,1)],
        ["Events per session",decimals(a.totalEvents/a.sessions)],
        ["Sessions per active user",decimals(a.sessions/a.activeUsers)],
        ["Recorded revenue",gbp(a.revenue)],["Key events",a.keyEvents],["Users associated with demo completions",a.demoUsers]]}/>
      <p>The Reports snapshot displays {a.snapshotEngagementLabel} average engagement per active user. The pages export reports {num(a.averageEngagementSeconds,1)} seconds.</p>
    </Panel>
    <Panel title="Traffic acquisition">
      <Bars rows={a.traffic.map(([channel,sessions])=>[channel,sessions])}/>
      <Table name="ga4-traffic" headers={["Session channel","Sessions","Engaged sessions","Engagement","Events","Avg. session engagement (sec)","Session share"]}
        rows={a.traffic.map(row=>[...row,percentage(row[1],a.sessions)])} format={{3:share,5:decimals,6:pct}}/>
      <p>Direct and Organic Social tied at six sessions each. Channel labels alone cannot distinguish human and automated activity.</p>
    </Panel>
    <Panel title="Session source and medium">
      <Table name="ga4-session-source" headers={["Session source / medium","Sessions"]} rows={a.sourceMedium}/>
      <p>The codex_cloud / automation row identifies one tagged automation session. The activity type of the other sessions is unverified.</p>
    </Panel>
    <Panel title="First-user acquisition">
      <Table name="ga4-first-user" headers={["First-user channel","Total users","New users","Returning users","Events","Avg. engagement (sec)","Engaged sessions per active user"]}
        rows={a.userAcquisition} format={{5:decimals,6:decimals}}/>
      <p>New and returning users can overlap. First-user channels differ in scope from session channels.</p>
    </Panel>
    <Panel title="Page performance">
      <Table name="ga4-base-path" headers={["Page path","Views","Active users","Views per active user","Avg. engagement (sec)","Events","Key events","Revenue"]}
        rows={a.pages} format={{3:decimals,4:decimals,7:gbp}}/>
      <Bars rows={a.topPages.map(([label,views])=>[label,views])}/>
      <Table name="ga4-top-pages" headers={["Visible page title","Views","Active users","Events"]} rows={a.topPages}/>
      <p>Hash routes share the base path in the path report. The Reports snapshot shows seven top titles. Their user counts can overlap.</p>
    </Panel>
    <Panel title="Recorded event activity">
      <Bars rows={a.events.map(([name,count])=>[name,count])}/>
      <Table name="ga4-events" headers={["Event","Event count","Total users"]} rows={a.events}/>
    </Panel>
    <ShoppingActivity data={a}/>
    <Panel title="Browser Analytics">
      <div className="bi-split">
        <div><h3>Active users by browser</h3><Bars rows={a.browsers.map(([label,users])=>[label,users])}/></div>
        <div><h3>Engagement by browser</h3><Bars rows={a.browsers.map(([label,,,rate])=>[label,100*rate])} fmt={pct}/></div>
      </div>
      <Table name="ga4-browsers" headers={["Browser","Active users","Engaged sessions","Engagement","Events","Avg. engagement (sec)"]}
        rows={a.browsers} format={{3:share,5:decimals}}/>
      <p>The source export uses Browser. Device categories require a separate report.</p>
    </Panel>
    <Panel title="Landing page">
      <Table name="ga4-landing" headers={["Landing page","Sessions","Active users","New users","Avg. session engagement (sec)","Key events","Revenue"]}
        rows={a.landing} format={{4:decimals,6:gbp}}/>
    </Panel>
  </>;
}
