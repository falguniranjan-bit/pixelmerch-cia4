"""Build the sanitized December GA4 snapshot from the six owner exports."""
import argparse
import csv
import json
import math
from datetime import datetime
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source_directory", type=Path)
parser.add_argument("--output", type=Path, default=Path("public/data/ga4-capture.json"))
args = parser.parse_args()

def report(filename, dimension, labels, fields):
    lines = (args.source_directory / filename).read_text(encoding="utf-8-sig").splitlines()
    metadata = dict(line[2:].split(": ", 1) for line in lines if line.startswith("# ") and ": " in line)
    dates = tuple(datetime.strptime(metadata[key], "%Y%m%d").date().isoformat()
                  for key in ("Start date", "End date"))
    assert dates == ("2026-12-01", "2026-12-08")
    assert metadata["Property"].strip() == "Akash"
    raw = csv.DictReader(line for line in lines if line and not line.startswith("#"))
    assert raw.fieldnames[0] == dimension
    rows = []
    for row in raw:
        label = row[dimension]
        assert label in labels, f"Unexpected dimension in {filename}"
        numbers = [float(row[k]) if "." in row[k] or "e" in row[k].lower() else int(row[k])
                   for k in fields]
        assert all(math.isfinite(n) and n >= 0 for n in numbers)
        rows.append([label, *numbers])
    assert len(rows) == len(labels) and set(row[0] for row in rows) == set(labels)
    return rows

channels = ["Direct", "Organic Social", "AI Assistant", "Unassigned"]
traffic_file = "Traffic_acquisition_Session_primary_channel_group_(Default_channel_group).csv"
traffic = report(traffic_file, "Session primary channel group (Default channel group)", channels,
                 ["Sessions","Engaged sessions","Engagement rate","Event count","Average online session engagement"])
users = report("03_user_acquisition.csv", "First user primary channel group (Default channel group)", channels,
               ["Total users","New users","Returning users","Event count","Average online active user engagement time","Engaged online sessions per active user"])
pages = report("04_pages_and_screens.csv", "Page path and screen class", ["/pixelmerch-cia4/"],
               ["Views","Active users","Online active user views","Average online active user engagement time","Event count","Key events","Total revenue"])
event_names = "page_view view_item_list add_to_cart view_cart view_promotion begin_checkout demo_order_complete session_start scroll view_item select_item first_visit select_promotion remove_from_cart add_to_wishlist form_start user_engagement search".split()
events = report("05_events.csv", "Event name", event_names, ["Event count","Total users"])
browser = report("06_device_category.csv", "Browser", ["Chrome","Safari","Android Webview","Edge","Firefox"],
                 ["Active users","Engaged sessions","Engagement rate","Event count","Average online active user engagement time"])
landing = report("07_landing_page.csv", "Landing page", ["/pixelmerch-cia4"],
                 ["Sessions","Active users","New users","Average online session engagement","Key events","Total revenue"])
sessions, active, new, session_seconds, keys, revenue = landing[0][1:]
views, page_active, views_per_active, active_seconds, total_events, page_keys, page_revenue = pages[0][1:]
engaged = sum(row[2] for row in traffic)
assert (sessions,engaged,views,active,new,total_events,keys,revenue)==(15,14,144,10,10,390,0,0)
assert (page_active,page_keys,page_revenue)==(active,keys,revenue)
assert sessions == sum(row[1] for row in traffic)
assert total_events == sum(row[4] for row in traffic) == sum(row[4] for row in users) == sum(row[1] for row in events) == sum(row[4] for row in browser)
assert engaged == sum(row[2] for row in browser)
assert dict((row[0],row[1:]) for row in events)["page_view"]==[views,active]
assert math.isclose(sum(row[1]*row[5] for row in traffic)/sessions,session_seconds)
assert all(math.isclose(row[3],row[2]/row[1]) for row in traffic)
source_medium = [["(direct) / (none)",6],["ig / social",5],["chatgpt.com / ai-assistant",2],["(not set) / social",1],["codex_cloud / automation",1]]
assert sum(row[1] for row in source_medium)==sessions
top_pages = [["Everyday Essentials / Homepage",40,9,79],["Shop",28,7,100],["Checkout",19,7,52],["Order",19,7,22],["Bundles",14,6,65],["Collections",6,2,6],["Cart",3,3,11]]
demo = next(row for row in events if row[0]=="demo_order_complete")
assert demo[1:]==[15,7]
snapshot = dict(source="Google Analytics 4 exports and supporting Reports snapshot",
                fromDate="2026-12-01",toDate="2026-12-08",totalUsers=sum(row[1] for row in users),activeUsers=active,newUsers=new,
                sessions=sessions,engagedSessions=engaged,pageViews=views,totalEvents=total_events,
                averageEngagementSeconds=active_seconds,averageSessionEngagementSeconds=session_seconds,
                snapshotEngagementLabel="1m 38s",viewsPerActiveUser=views_per_active,keyEvents=keys,revenue=revenue,currency="GBP",
                demoEvents=demo[1],demoUsers=demo[2],traffic=traffic,sourceMedium=source_medium,userAcquisition=users,
                pages=pages,topPages=top_pages,events=events,browsers=browser,landing=landing)
assert snapshot["totalUsers"] == 10
args.output.write_text(json.dumps(snapshot,indent=2)+"\n",encoding="utf-8")
print("Validated six exports (1–8 December 2026), 18 event rows and GA4 aggregate totals.")
