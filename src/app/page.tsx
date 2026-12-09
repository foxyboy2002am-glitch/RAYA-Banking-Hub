import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const modules = [
  ["Banks","/banks"],["Tasks","/tasks"],["DN Tickets","/dn-tickets"],["Products","/products"],
  ["Servers","/servers"],["Licenses","/licenses"],["Fixes & Solutions","/fixes"],
  ["Knowledge Base","/knowledge"],["Team","/team"],["Reports","/reports"]
] as const;

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await (supabase.from("profiles") as any).select("full_name,job_title,role,is_active").eq("id",user.id).maybeSingle();
  if (!profile || !profile.is_active) return <main className="login-shell"><section className="login-card"><h1>Account awaiting activation</h1><p>Your Raya account exists, but an administrator must activate your profile before you can access operational data.</p><form action="/auth/signout" method="post"><button>Sign out</button></form></section></main>;

  const count = async (table: string, filter?: (q:any)=>any) => {
    let q:any = (supabase.from(table as any) as any).select("*",{count:"exact",head:true});
    if (filter) q=filter(q);
    const {count:total,error}=await q;
    return error ? 0 : (total ?? 0);
  };
  const [banks,tasks,tickets,products,servers,licenses,fixes,knowledge] = await Promise.all([
    count("banks"), count("tasks",(q:any)=>q.in("status",["open","in_progress","pending"])),
    count("dn_tickets",(q:any)=>q.in("status",["open","in_progress","waiting_dn","waiting_bank"])),
    count("products"), count("servers"), count("licenses",(q:any)=>q.not("expires_at","is",null).lte("expires_at",new Date(Date.now()+30*86400000).toISOString().slice(0,10))),
    count("fixes"), count("knowledge_files")
  ]);
  const {data:recentTasks}=await (supabase.from("tasks") as any).select("id,title,status,priority,due_at,banks(name)").order("created_at",{ascending:false}).limit(6);
  const {data:recentTickets}=await (supabase.from("dn_tickets") as any).select("id,ticket_number,title,status,priority,last_dn_response_at,banks(name)").order("updated_at",{ascending:false}).limit(6);

  const metrics=[["Active banks",banks],["Open tasks",tasks],["Open DN tickets",tickets],["Products",products],["Servers",servers],["Licenses expiring ≤30d",licenses],["Fix records",fixes],["Knowledge files",knowledge]];
  return <main className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark">R</div><div><strong>RAYA</strong><small>BANKING SOLUTIONS</small></div></div><div className="workspace"><span className="workspace-dot"/> INTERNAL WORKSPACE</div><div className="nav-label">WORKSPACE</div><nav>{modules.map(([label,href])=><Link className="nav-item" href={href} key={href}>{label}</Link>)}</nav><div className="sidebar-bottom"><div className="profile"><span className="avatar">{String(profile.full_name??"R").split(" ").map((x:string)=>x[0]).join("").slice(0,2)}</span><div><strong>{profile.full_name}</strong><small>{profile.job_title??profile.role}</small></div></div><form action="/auth/signout" method="post"><button className="nav-item">Sign out</button></form></div></aside>
  <section className="main-area"><header className="topbar"><div className="breadcrumb">Workspace <strong> / Overview</strong></div><div className="top-user"><span>{profile.full_name} · {profile.role}</span></div></header><div className="content"><div className="page-heading"><div><div className="eyebrow">BANKING OPERATIONS / LIVE DATA</div><h1>Good day, {String(profile.full_name??"").split(" ")[0]}</h1><p>Live operational records from the RAYA Supabase workspace.</p></div></div><div className="metric-grid">{metrics.map(([label,value])=><div className="metric-card" key={label}><div className="metric-top"><span>{label}</span></div><div className="metric-value">{value}</div><div className="metric-detail">Live database count</div></div>)}</div><div className="dashboard-grid"><section className="panel"><div className="panel-title"><div><h2>Recently created tasks</h2><p>Latest operational work items</p></div><Link href="/tasks">View all →</Link></div><div className="table-wrap"><table><thead><tr><th>Task</th><th>Bank</th><th>Priority</th><th>Status</th><th>Due</th></tr></thead><tbody>{(recentTasks??[]).map((t:any)=><tr key={t.id}><td><strong>{t.title}</strong></td><td>{t.banks?.name??"—"}</td><td>{t.priority}</td><td>{t.status}</td><td>{t.due_at?new Date(t.due_at).toLocaleDateString():"—"}</td></tr>)}</tbody></table>{!recentTasks?.length&&<div className="empty">No tasks have been added yet.</div>}</div></section><section className="panel"><div className="panel-title"><div><h2>Recent DN tickets</h2><p>Latest ticket updates</p></div><Link href="/dn-tickets">View all →</Link></div><div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Bank</th><th>Status</th><th>Priority</th></tr></thead><tbody>{(recentTickets??[]).map((t:any)=><tr key={t.id}><td><strong>{t.ticket_number}</strong><small className="cell-sub">{t.title}</small></td><td>{t.banks?.name??"—"}</td><td>{t.status}</td><td>{t.priority}</td></tr>)}</tbody></table>{!recentTickets?.length&&<div className="empty">No DN tickets have been added yet.</div>}</div></section></div><footer>© 2026 RAYA Banking Solutions <span>Internal use only · Access controlled by Supabase RLS</span></footer></div></section></main>;
}
