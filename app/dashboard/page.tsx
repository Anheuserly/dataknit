import Link from "next/link";
import { ArrowRight, Braces, Check, Clock3, Database, FolderClosed, Radio, ShieldCheck, Zap } from "lucide-react";
import { Badge, PageHeader, Sparkline, StatCard } from "@/components/ui-console";

export default function Dashboard() {
  const services = [[Database,"Postgres","12 ms"],[Braces,"API Gateway","38 ms"],[Radio,"Realtime","21 ms"],[FolderClosed,"Storage","64 ms"]] as const;
  const activity = [["database","New migration applied","add_user_preferences","2 min ago"],["function","Function deployed","send-welcome-email v12","18 min ago"],["auth","New team member","maya@acme.dev","1 hr ago"],["storage","Bucket policy updated","product-assets","3 hrs ago"]];
  return <>
    <PageHeader eyebrow="PROJECT OVERVIEW" title="Good evening, Shubham." description="Here’s what’s happening with Frontend in production." actions={<><button className="btn-secondary">View API docs</button><button className="btn-primary">Connect project</button></>} />
    <div className="stats-grid"><StatCard label="API requests" value="2.14M" change="12.8%" detail="vs last month"/><StatCard label="Database size" value="4.82 GB" change="6.4%" detail="vs last month"/><StatCard label="Active users" value="12,842" change="18.2%" detail="vs last month"/><StatCard label="Error rate" value="0.024%" change="4.1%" positive={false} detail="vs last month"/></div>
    <div className="dash-grid two-thirds">
      <section className="panel traffic-panel"><div className="panel-head"><div><h2>Request volume</h2><p>API requests across all services</p></div><select><option>Last 7 days</option><option>Last 30 days</option></select></div><div className="chart-legend"><span><i className="green"/> Successful <b>2.12M</b></span><span><i className="red"/> Errors <b>514</b></span></div><Sparkline values={[21,25,23,31,28,37,33,40,38,51,47,55,52,61,57,69,65,73,68,81,76,87,82,91]} /><div className="chart-axis"><span>Jun 14</span><span>Jun 15</span><span>Jun 16</span><span>Jun 17</span><span>Jun 18</span><span>Jun 19</span><span>Today</span></div></section>
      <section className="panel health-panel"><div className="panel-head"><div><h2>System health</h2><p>All services operational</p></div><Badge>Healthy</Badge></div>{services.map(([Icon,name,latency])=><div className="service-row" key={name}><span className="service-icon"><Icon /></span><span><b>{name}</b><small>Operational</small></span><i /><em>{latency}</em></div>)}</section>
    </div>
    <div className="dash-grid half">
      <section className="panel"><div className="panel-head"><div><h2>Recent activity</h2><p>Latest events from your project</p></div><Link href="/dashboard/activity">View all <ArrowRight /></Link></div>{activity.map(([type,title,detail,time])=><div className="activity-row" key={detail}><span className={`activity-icon ${type}`}>{type==="database"?<Database/>:type==="function"?<Zap/>:type==="auth"?<ShieldCheck/>:<FolderClosed/>}</span><span><b>{title}</b><small>{detail}</small></span><time><Clock3 /> {time}</time></div>)}</section>
      <section className="panel"><div className="panel-head"><div><h2>Quick start</h2><p>Finish setting up your project</p></div><b className="setup-count">3/5</b></div><div className="setup-progress"><i /></div>{[true,true,true,false,false].map((done,i)=><div className="check-row" key={i}><span className={done?"done":""}>{done?<Check/>:i+1}</span><b>{["Create a database","Configure authentication","Make your first API request","Upload a file","Deploy a function"][i]}</b>{!done&&<ArrowRight/>}</div>)}</section>
    </div>
  </>;
}
