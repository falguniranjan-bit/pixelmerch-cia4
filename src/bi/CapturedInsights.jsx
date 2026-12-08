import React from "react";
import { Bars, Cards, Panel, Table, num, pct } from "./ui.jsx";
import { percentage } from "./measured.js";

const date = new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
export const captureLabel = (a,social) => social
  ? "Captured "+date.format(new Date(a.captureDate))+" · Reporting period unavailable"
  : date.formatRange(new Date(a.fromDate),new Date(a.toDate))+" · Owner-supplied GA4 transcription";

export const instagramCards = (a) => [
  ["Views", a.views], ["Viewers", a.viewers], ["Interactions", a.interactions],
  ["Followers", a.followers], ["Profile visits", a.profileVisits], ["External link taps", a.linkTaps],
];

export const webCaptureCards = (a) => [
  ["Active users", a.activeUsers], ["Total users", a.totalUsers], ["New users", a.newUsers],
  ["Sessions", a.sessions], ["Engaged sessions", a.engagedSessions], ["Page views", a.pageViews],
  ["Total events", a.totalEvents], ["Engagement rate", pct(percentage(a.engagedSessions, a.sessions))],
  ["Avg. engagement per active user", a.averageEngagementSeconds+" sec"],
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

export function WebCapture({data:a}) {
  if (!a) return null;
  return <>
    <Panel title="Website performance" badge="Actual · GA4">
      <p>{captureLabel(a,false)} · {num(a.totalUsers)} reported user</p>
      <Cards entries={[...webCaptureCards(a),["Views per active user",num(a.pageViews/a.activeUsers,2)],
        ["Recorded revenue",new Intl.NumberFormat("en-GB",{style:"currency",currency:a.currency}).format(a.revenue)],["Key events",a.keyEvents]]}/>
      <p>Recorded acquisition channel: <strong>{a.channel}</strong> · Browser: <strong>{a.browser}</strong></p>
    </Panel>
    <Panel title="Recorded event activity">
      <Bars rows={a.events}/>
      <p>Counts include repeat actions. Three events had no individually visible names. This sample is too small to infer shopping behavior.</p>
    </Panel>
  </>;
}
